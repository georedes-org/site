"""Ajustes de acessibilidade e de HTML valido para os mocks de tela (proposta P1-03).

Uso como modulo (no exportar-mocks.py):
    texto = ajustar(texto, nome)      # cada mock
    css = ajustar_css(css)            # prumo.css
Uso na linha de comando, nos arquivos ja exportados:
    python3 -I scripts/ajustes-a11y.py src/mocks/*.html src/styles/prumo.css

O que faz nos mocks, e so fora de <style> e <script>:
  1. <main> dentro do mock vira <div> (o site ja tem o seu <main id="conteudo">); o CSS usa a classe, nao o elemento.
  2. aria-selected, aria-checked e role="switch" em elementos decorativos (sem role="tab") viram data-sel e data-on.
     A tela inteira ja e role="img" com aria-label: o ARIA de dentro nao ajuda ninguem e reprova no Lighthouse.
     Os botoes role="tab" do tour de areas continuam como estao (sao reais).
  3. Comentarios HTML saem (o de app-programacao tem "--", invalido em HTML estrito, e todos so pesam).
  4. ids repetidos entre telas da mesma pagina: gm-p (mascara do logo) ganha o nome do mock como sufixo; postes e equipe
     eram so ganchos de CSS e viram as classes pr-postes e pr-equipe (o CSS igual nas duas telas continua igual,
     o que mantem a deduplicacao de <style> da pagina inicial).
No prumo.css: os seletores do ARIA decorativo passam para data-sel e data-on, e --gf-texto-3 escurece para 4,6:1 no pior fundo.
"""
import pathlib
import re
import sys

PARTES = re.compile(r"(<style\b.*?</style>|<script\b.*?</script>)", re.S)
TAG = re.compile(r"<([a-zA-Z][a-zA-Z0-9-]*)\b([^<>]*)>")
IDS_REPETIDOS = ("gm-p",)
IDS_SO_GANCHO_DE_CSS = ("postes", "equipe")


def _tag(m: re.Match) -> str:
    nome, attrs = m.group(1), m.group(2)
    if 'role="tab"' in attrs:
        return m.group(0)
    novo = re.sub(r'\saria-selected="(true|false)"', r' data-sel="\1"', attrs)
    novo = re.sub(r'\saria-checked="(true|false)"', r' data-on="\1"', novo)
    novo = re.sub(r'\srole="switch"', "", novo)
    return m.group(0) if novo == attrs else f"<{nome}{novo}>"


def ajustar(texto: str, nome: str) -> str:
    partes = PARTES.split(texto)
    for i in range(0, len(partes), 2):  # indices pares: fora de <style> e <script>
        p = re.sub(r"<!--.*?-->", "", partes[i], flags=re.S)
        p = re.sub(r"<main\b", "<div", p)
        p = p.replace("</main>", "</div>")
        partes[i] = TAG.sub(_tag, p)
    texto = "".join(partes)
    sufixo = "tour" if nome == "tour-areas" else nome.removeprefix("app-")
    for ident in IDS_REPETIDOS:
        ocorrencias = texto.count(f'id="{ident}"')
        if ocorrencias <= 1:
            novo = f"{ident}-{sufixo}"
            texto = texto.replace(f'id="{ident}"', f'id="{novo}"').replace(f"url(#{ident})", f"url(#{novo})")
            texto = re.sub(rf"(?<![\w-])#{ident}(?![\w-])", f"#{novo}", texto)
        else:  # o tour repete a mesma tela varias vezes: cada copia leva o seu numero (a referencia vem depois do id)
            trechos = re.split(rf'(?=<[a-z]+ id="{ident}")', texto)
            for k in range(1, len(trechos)):
                novo = f"{ident}-{sufixo}{k}"
                trechos[k] = trechos[k].replace(f'id="{ident}"', f'id="{novo}"', 1).replace(f"url(#{ident})", f"url(#{novo})")
            texto = "".join(trechos)
    for ident in IDS_SO_GANCHO_DE_CSS:
        texto = texto.replace(f'<g id="{ident}"', f'<g class="pr-{ident}"')
        texto = re.sub(rf"(?<![\w-])#{ident}(?![\w-])", f".pr-{ident}", texto)
    return texto


def ajustar_css(css: str) -> str:
    css = re.sub(
        r"(\.gf-(?:visao|aba|linha|chave|check))\[aria-(selected|checked)=\"true\"\]",
        lambda m: f'{m.group(1)}[data-{"sel" if m.group(2) == "selected" else "on"}="true"]',
        css,
    )
    return css.replace("--gf-texto-3: #626978;", "--gf-texto-3: #5f6675;")


def principal(arquivos: list[str]) -> None:
    for a in arquivos:
        p = pathlib.Path(a)
        antes = p.read_text(encoding="utf-8")
        depois = ajustar_css(antes) if p.suffix == ".css" else ajustar(antes, p.stem)
        if depois != antes:
            p.write_text(depois, encoding="utf-8")
            print(f"{p.name}: {len(antes)} -> {len(depois)} bytes")


if __name__ == "__main__":
    principal(sys.argv[1:])
