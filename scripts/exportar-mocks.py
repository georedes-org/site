"""Exporta os mocks de produto do gerador atual (direcao/) ja expandidos para o projeto Astro.

Le a pasta do gerador antigo (variavel GEO_DIRECAO) em modo somente leitura (sem alterar nada la) e grava:
  - src/styles/prumo.css (base visual dos mocks, com URLs das fontes em /fontes/)
  - src/mocks/<nome>.html (cada mock com <!--INC-->, <!--PRANCHA--> e macros do prumo.py resolvidas)

Uso: python3 -I scripts/exportar-mocks.py
"""
import importlib.util
import pathlib
import re
import sys

# Garante que nenhuma importacao gere __pycache__ dentro de direcao/
sys.dont_write_bytecode = True

import os
if not os.environ.get("GEO_DIRECAO"):
    sys.exit("defina GEO_DIRECAO com a pasta direcao/ do gerador antigo")
ORIGEM = pathlib.Path(os.environ["GEO_DIRECAO"])
DESTINO = pathlib.Path(__file__).resolve().parents[1]

MOCKS = [
    "app-planejamento",
    "app-programacao",
    "app-boletim",
    "app-fotos",
    "app-medicao",
    "app-painel",
    "app-almox",
    "app-frota",
    "app-seguranca",
    "app-financeiro",
    "app-pessoal",
    "app-chamados",
    "app-comunicacao",
    "app-admin",
    "app-automacao",
    "tablet-hoje",
    "campo-celulares",
    "bussola-chat",
    "ao-vivo",
    "tour-areas",
]

LINKS_INTERNOS = {
    'href="plataforma.html#areas"': 'href="/plataforma/#areas"',
    'href="plataforma.html"': 'href="/plataforma/"',
}


def carregar_prumo():
    spec = importlib.util.spec_from_file_location("prumo", ORIGEM / "tools/prumo.py")
    if spec is None or spec.loader is None:
        raise RuntimeError(f"Nao foi possivel carregar {ORIGEM / 'tools/prumo.py'}")
    modulo = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(modulo)
    return modulo


def ler_origem(rel: str) -> str:
    return (ORIGEM / rel).read_text(encoding="utf-8")


def remover_inc_prumo(texto: str) -> str:
    """Remove o include de prumo.css para evitar duplicacao (prumo.css e servido como stylesheet)."""
    texto = re.sub(
        r"/\* Base do Prumo para todos os mocks do site:.*?\*/\s*\n?",
        "",
        texto,
        flags=re.S,
    )
    texto = re.sub(r"<!--INC src/parts/prumo\.css-->\s*\n?", "", texto)
    return texto


def neutralizar_titulos_mock(texto: str) -> str:
    """Troca <h1>..<h6> decorativos dentro dos mocks por <div data-mh="N"> para nao quebrar a hierarquia SEO/A11y."""
    def ajustar_style(m: re.Match) -> str:
        css = m.group(1)
        css = re.sub(
            r"(?<=[\s,>+~])h([1-6])(?=\s*[{,.:#\[>+~])",
            r'[data-mh="\1"]',
            css,
        )
        return f"<style>{css}</style>"

    texto = re.sub(r"<style>(.*?)</style>", ajustar_style, texto, flags=re.S)

    # Troca tags <h1..6> fora de <style> e <script>
    partes = re.split(r"(<style>.*?</style>|<script>.*?</script>)", texto, flags=re.S)
    for i in range(0, len(partes), 2):
        partes[i] = re.sub(r"<h([1-6])(\b[^>]*)>", r'<div data-mh="\1"\2>', partes[i])
        partes[i] = re.sub(r"</h[1-6]>", "</div>", partes[i])
    return "".join(partes)


def carregar_ajustes():
    """Ajustes de acessibilidade e HTML valido (scripts/ajustes-a11y.py, proposta P1-03)."""
    spec = importlib.util.spec_from_file_location("ajustes_a11y", DESTINO / "scripts/ajustes-a11y.py")
    modulo = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(modulo)
    return modulo


def expandir_mock(texto: str, prumo, prancha_svg: str, nome: str = "") -> str:
    texto = remover_inc_prumo(texto)
    for _ in range(8):
        novo = re.sub(
            r"<!--INC (\S+?)-->",
            lambda m: remover_inc_prumo(ler_origem(m.group(1)))
            if (ORIGEM / m.group(1)).exists()
            else f"<!-- FALTA {m.group(1)} -->",
            texto,
        )
        if novo == texto:
            break
        texto = novo

    texto = texto.replace("<!--PRANCHA-->", prancha_svg)
    texto = prumo.expandir(texto)
    texto = neutralizar_titulos_mock(texto)

    # Caminhos de imagens para public/fotos/ em WebP com dimensoes, lazy e decoding="async"
    texto = texto.replace("assets/foto-ponto14.jpg", "/fotos/foto-ponto14.webp")
    texto = texto.replace("assets/fotos/", "/fotos/")
    texto = re.sub(r"(/fotos/[a-z0-9-]+)\.jpg", r"\1.webp", texto)

    dimensoes_fotos = {
        "/fotos/p-renata-alves.webp": (256, 256),
        "/fotos/foto-ponto14.webp": (720, 640),
        "/fotos/f-antes.webp": (640, 480),
        "/fotos/f-cesto.webp": (640, 480),
        "/fotos/f-cruzeta.webp": (640, 480),
        "/fotos/f-poste15.webp": (640, 480),
        "/fotos/f-trafo.webp": (640, 480),
    }

    def enriquecer_img(m: re.Match) -> str:
        tag = m.group(0)
        src_m = re.search(r'src="([^"]+)"', tag)
        if not src_m:
            return tag
        src = src_m.group(1)
        extras = []
        if "loading=" not in tag:
            extras.append('loading="lazy"')
        if "decoding=" not in tag:
            extras.append('decoding="async"')
        if src in dimensoes_fotos and "width=" not in tag and "height=" not in tag:
            w, h = dimensoes_fotos[src]
            extras.append(f'width="{w}" height="{h}"')
        if not extras:
            return tag
        return tag[:-1] + " " + " ".join(extras) + ">"

    texto = re.sub(r"<img\b[^>]*>", enriquecer_img, texto)

    # Links internos limpos
    for antigo, novo in LINKS_INTERNOS.items():
        texto = texto.replace(antigo, novo)

    # Evita forced layout sincrono quando o tour esta dentro de secao com content-visibility: auto
    texto = texto.replace(
        "const ajustar = () => { const k = Math.min(1, caixa.clientWidth / 1160); esc.style.transform = `scale(${k})`; caixa.style.height = `${660 * k}px`; };\n    ajustar(); addEventListener('resize', ajustar); new ResizeObserver(ajustar).observe(caixa);",
        "const ajustar = () => { const w = caixa.clientWidth; if (w <= 0) return; const k = Math.min(1, w / 1160); esc.style.transform = `scale(${k})`; caixa.style.height = `${660 * k}px`; };\n    const secCv = tour.closest('[data-cv]');\n    let ativo = !(secCv && 'oncontentvisibilityautostatechange' in window);\n    if (!ativo) {\n      secCv.addEventListener('contentvisibilityautostatechange', (ev) => { ativo = !ev.skipped; if (ativo) ajustar(); });\n    } else {\n      ajustar();\n    }\n    addEventListener('resize', () => { if (ativo) ajustar(); });\n    new ResizeObserver(() => { if (ativo) ajustar(); }).observe(caixa);",
    )

    return carregar_ajustes().ajustar(texto, nome)


def conferir_mock(nome: str, texto: str) -> None:
    pendentes = re.findall(
        r"<!--(?:INC|PRANCHA|FALTA|I |S |R |G |AV |POSTES |TRILHO )[^>]*-->",
        texto,
    )
    if pendentes:
        raise ValueError(f"{nome}: macros nao expandidas: {pendentes[:5]}")

    assets_soltos = re.findall(r"(?:\.\./)?assets/[^\s\"')>]+", texto)
    if assets_soltos:
        raise ValueError(f"{nome}: caminhos assets/ nao reescritos: {assets_soltos[:5]}")

    sem_script = re.sub(r"<script>.*?</script>", "", texto, flags=re.S)
    titulos = re.findall(r"<h[1-6]\b", sem_script)
    if titulos:
        raise ValueError(f"{nome}: tags de titulo nao neutralizadas: {titulos[:5]}")


def exportar_prumo_css() -> pathlib.Path:
    css = ler_origem("src/parts/prumo.css")
    css = css.replace("url(assets/fontes/", "url(/fontes/")
    css = css.replace(
        ".gf h1, .gf h2, .gf h3, .gf h4, .gf h5,",
        ".gf h1, .gf h2, .gf h3, .gf h4, .gf h5, .gf [data-mh],",
    )
    css = css.replace(
        ".gf h1, .gf h2, .gf h3, .gf h4, .gf h5 {",
        ".gf h1, .gf h2, .gf h3, .gf h4, .gf h5, .gf [data-mh] {",
    )
    css = css.replace(
        ".gf .gf-secao-cab h2, .gf .gf-secao-cab h3, .gf .gf-secao-cab h4 {",
        ".gf .gf-secao-cab h2, .gf .gf-secao-cab h3, .gf .gf-secao-cab h4, .gf .gf-secao-cab [data-mh] {",
    )
    cabecalho = (
        "/* Gerado por scripts/exportar-mocks.py a partir de direcao/src/parts/prumo.css.\n"
        "   Carregado apenas nas paginas que renderizam mocks do produto. */\n"
    )
    css = carregar_ajustes().ajustar_css(css)
    destino = DESTINO / "src/styles/prumo.css"
    destino.parent.mkdir(parents=True, exist_ok=True)
    destino.write_text(cabecalho + css, encoding="utf-8")
    return destino


def main() -> None:
    if not ORIGEM.is_dir():
        raise SystemExit(f"Pasta de origem nao encontrada: {ORIGEM}")

    prumo = carregar_prumo()
    prancha_svg = ler_origem("assets/prancha.svg")

    css_path = exportar_prumo_css()
    mocks_dir = DESTINO / "src/mocks"
    mocks_dir.mkdir(parents=True, exist_ok=True)

    total_bytes = 0
    for nome in MOCKS:
        bruto = ler_origem(f"src/parts/{nome}.html")
        expandido = expandir_mock(bruto, prumo, prancha_svg, nome)
        conferir_mock(nome, expandido)
        saida = mocks_dir / f"{nome}.html"
        saida.write_text(expandido, encoding="utf-8")
        total_bytes += saida.stat().st_size

    print(
        f"Exportados {len(MOCKS)} mocks ({total_bytes / 1024:.1f} KB) em {mocks_dir.relative_to(DESTINO)}"
    )
    print(
        f"Exportado {css_path.relative_to(DESTINO)} ({css_path.stat().st_size / 1024:.1f} KB)"
    )


if __name__ == "__main__":
    main()
