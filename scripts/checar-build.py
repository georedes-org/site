"""Confere a saida estatica em dist/ (SEO/GEO, assets locais e, opcionalmente, links internos).

Uso:
  python3 -I scripts/checar-build.py
  python3 -I scripts/checar-build.py --links-internos
"""
import html.parser
import json
import pathlib
import re
import sys

RAIZ = pathlib.Path(__file__).resolve().parents[1]
DIST = RAIZ / "dist"


class InspetorHTML(html.parser.HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.in_head = False
        self.in_title = False
        self.title = ""
        self.description = ""
        self.canonical = ""
        self.og_image = ""
        self.h1_count = 0
        self.in_jsonld = False
        self.jsonld_buf = ""
        self.jsonld_blocks: list[str] = []
        self.srcs: list[str] = []
        self.hrefs: list[str] = []
        self.asset_hrefs: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        a = dict(attrs)
        if tag == "head":
            self.in_head = True
        elif tag == "title" and self.in_head:
            self.in_title = True
        elif tag == "meta":
            name = (a.get("name") or "").lower()
            prop = (a.get("property") or "").lower()
            content = a.get("content") or ""
            if name == "description":
                self.description = content
            elif prop == "og:image":
                self.og_image = content
        elif tag == "link":
            rel = (a.get("rel") or "").lower()
            href = a.get("href") or ""
            if rel == "canonical":
                self.canonical = href
            elif href.startswith("/"):
                self.asset_hrefs.append(href)
        elif tag == "h1":
            self.h1_count += 1
        elif tag == "script" and (a.get("type") or "").lower() == "application/ld+json":
            self.in_jsonld = True
            self.jsonld_buf = ""
        elif tag == "a":
            href = a.get("href") or ""
            if href:
                self.hrefs.append(href)
        elif tag in ("img", "script", "source"):
            src = a.get("src") or ""
            if src:
                self.srcs.append(src)
            srcset = a.get("srcset") or ""
            for parte in srcset.split(","):
                u = parte.strip().split(" ")[0]
                if u:
                    self.srcs.append(u)

    def handle_endtag(self, tag: str) -> None:
        if tag == "head":
            self.in_head = False
        elif tag == "title":
            self.in_title = False
        elif tag == "script" and self.in_jsonld:
            self.in_jsonld = False
            self.jsonld_blocks.append(self.jsonld_buf)

    def handle_data(self, data: str) -> None:
        if self.in_title:
            self.title += data
        if self.in_jsonld:
            self.jsonld_buf += data


def existe_em_dist(caminho_url: str) -> bool:
    limpo = caminho_url.split("#", 1)[0].split("?", 1)[0]
    if not limpo.startswith("/"):
        return True
    rel = limpo.lstrip("/")
    if not rel:
        return (DIST / "index.html").is_file()
    alvo = DIST / rel
    if alvo.is_file():
        return True
    if (alvo / "index.html").is_file():
        return True
    return False


def main() -> None:
    checar_links_internos = "--links-internos" in sys.argv[1:]
    erros: list[str] = []

    if not DIST.is_dir():
        raise SystemExit("dist/ nao encontrado. Rode npm run build primeiro.")

    for obrigatorio in ["index.html", "CNAME", "robots.txt", "llms.txt", "sitemap-index.xml", "og-georedes.png", "assets/georedes-logo.png"]:
        if not (DIST / obrigatorio).is_file():
            erros.append(f"Arquivo obrigatorio ausente em dist/: {obrigatorio}")

    cname_path = DIST / "CNAME"
    if cname_path.is_file():
        cname = cname_path.read_text(encoding="utf-8")
        if cname != "georedes.com.br":
            erros.append(f"dist/CNAME invalido: {cname!r} (esperado 'georedes.com.br' sem quebra de linha)")

    # dist/telas/*.html e dist/bussola/conversas/*.html sao fragmentos (carregados por fetch), nao paginas:
    # cada um tem de abrir com a meta noindex, e nao passa pelas regras de pagina
    pastas_fragmento = [DIST / "telas", DIST / "bussola" / "conversas"]
    fragmentos = set()
    for pasta in pastas_fragmento:
        for frag in sorted(pasta.glob("*.html")):
            fragmentos.add(frag)
            if not frag.read_text(encoding="utf-8").startswith('<meta name="robots" content="noindex'):
                erros.append(f"{frag.relative_to(DIST)}: fragmento sem a meta robots noindex na primeira linha")
    paginas = [p for p in sorted(DIST.rglob("*.html")) if p not in fragmentos]
    if not paginas:
        erros.append("Nenhuma pagina HTML encontrada em dist/.")

    for html_path in paginas:
        rel = html_path.relative_to(DIST)
        insp = InspetorHTML()
        insp.feed(html_path.read_text(encoding="utf-8"))

        titulo = insp.title.strip()
        if not titulo:
            erros.append(f"{rel}: <title> vazio")
        elif len(titulo) > 60:
            erros.append(f"{rel}: <title> com {len(titulo)} caracteres (limite 60): {titulo}")

        desc = insp.description.strip()
        if not desc:
            erros.append(f"{rel}: meta description ausente")
        elif len(desc) > 155:
            erros.append(f"{rel}: meta description com {len(desc)} caracteres (limite 155)")

        if not insp.canonical.startswith("https://georedes.com.br/"):
            erros.append(f"{rel}: canonical invalido ({insp.canonical!r})")

        if not insp.og_image.startswith("https://georedes.com.br/"):
            erros.append(f"{rel}: og:image invalido ({insp.og_image!r})")

        if insp.h1_count != 1:
            erros.append(f"{rel}: esperado 1 <h1>, encontrado {insp.h1_count}")

        for idx, bloco in enumerate(insp.jsonld_blocks, 1):
            try:
                json.loads(bloco)
            except json.JSONDecodeError as exc:
                erros.append(f"{rel}: JSON-LD #{idx} invalido: {exc}")

        for src in insp.srcs + insp.asset_hrefs:
            if src.startswith("/") and not existe_em_dist(src):
                erros.append(f"{rel}: asset quebrado: {src}")

        if checar_links_internos:
            for href in insp.hrefs:
                if href.startswith("/") and not href.startswith("//"):
                    if not existe_em_dist(href):
                        erros.append(f"{rel}: link interno quebrado: {href}")

    # Confere URLs em arquivos CSS empacotados
    for css_path in sorted(DIST.rglob("*.css")):
        rel = css_path.relative_to(DIST)
        css = css_path.read_text(encoding="utf-8")
        for u in re.findall(r"url\(([^)]+)\)", css):
            limpo = u.strip().strip("\"'")
            if limpo.startswith("data:") or limpo.startswith("http"):
                continue
            if limpo.startswith("/"):
                if not existe_em_dist(limpo):
                    erros.append(f"{rel}: asset CSS ausente: {limpo}")
            else:
                alvo = (css_path.parent / limpo.split("?", 1)[0].split("#", 1)[0]).resolve()
                if not alvo.is_file():
                    erros.append(f"{rel}: asset CSS relativo ausente: {limpo}")

    if erros:
        print(f"Falha na checagem do build ({len(erros)} problema(s)):")
        for e in erros:
            print(" -", e)
        raise SystemExit(1)

    modo = "com links internos" if checar_links_internos else "assets e SEO/GEO"
    print(f"Build OK ({len(paginas)} pagina(s) conferidas, modo: {modo}).")


if __name__ == "__main__":
    main()
