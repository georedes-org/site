"""Exporta os mocks de produto do gerador atual (direcao/) ja expandidos para o projeto Astro.

Le /home/guilherme/geo-landing/direcao em modo somente leitura (sem alterar nada la) e grava:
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

ORIGEM = pathlib.Path("/home/guilherme/geo-landing/direcao")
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


def expandir_mock(texto: str, prumo, prancha_svg: str) -> str:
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

    # Caminhos de imagens para public/fotos/
    texto = texto.replace("assets/foto-ponto14.jpg", "/fotos/foto-ponto14.jpg")
    texto = texto.replace("assets/fotos/", "/fotos/")

    # Links internos limpos
    for antigo, novo in LINKS_INTERNOS.items():
        texto = texto.replace(antigo, novo)

    return texto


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
        expandido = expandir_mock(bruto, prumo, prancha_svg)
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
