// Monta as telas do produto so quando chegam perto da janela.
// Contrato: qualquer elemento com data-src="/telas/<nome>.html" (um .escala dentro de .escala-caixa, ou um .tela-slot) recebe o
// fragmento. Em celular (<= 640 px), se tiver data-src-m, busca a versao de celular da tela (proposta P1-01).
// Sem JavaScript, o <noscript> do componente mostra a imagem da tela.
import { ajustarEscalas } from './escala';

const MQ_CELULAR = '(max-width: 640px)';
const respostas = new Map<string, Promise<string>>();
const estilosNoHead = new Set<string>();
let sequencia = 0;

function buscar(url: string): Promise<string> {
  let p = respostas.get(url);
  if (!p) {
    p = fetch(url).then((r) => {
      if (!r.ok) throw new Error(`${r.status} ${url}`);
      return r.text();
    });
    p.catch(() => respostas.delete(url));
    respostas.set(url, p);
  }
  return p;
}

function urlDe(alvo: HTMLElement): string {
  if (alvo.dataset.srcZoom) return alvo.dataset.srcZoom;
  const celular = matchMedia(MQ_CELULAR).matches && alvo.dataset.srcM;
  return (celular ? alvo.dataset.srcM : alvo.dataset.src) as string;
}

async function montar(alvo: HTMLElement): Promise<void> {
  const url = urlDe(alvo);
  if (!url || alvo.dataset.montada === url) return;
  alvo.dataset.montada = url;
  let html: string;
  try {
    html = await buscar(url);
  } catch {
    if (alvo.dataset.montada === url) delete alvo.dataset.montada;
    return;
  }
  // Se a largura mudou durante a busca (celular <-> completa), outra montagem já pediu a outra versão: a resposta que
  // chega por último não pode sobrescrever a certa. Sem isto, em 1440 px a aba 1 de "Como uma obra anda" às vezes
  // ficava com a tela de celular (data-montada dizia completa, data-modo dizia celular).
  if (alvo.dataset.montada !== url) return;
  sequencia += 1;
  const n = sequencia;
  // o <style> de cada mock vai uma vez para o <head> (assim sobrevive a trocar de versao e nao se repete); os ids de mascara ganham numero
  // a meta robots noindex vale para o fragmento aberto sozinho; dentro da pagina ela nao pode entrar no DOM
  html = html
    .replace(/^<meta name="robots"[^>]*>\s*/, '')
    .replace(/<style\b[^>]*>([\s\S]*?)<\/style>/g, (_bloco, corpo: string) => {
      const chave = corpo.trim();
      if (!estilosNoHead.has(chave)) {
        estilosNoHead.add(chave);
        const estilo = document.createElement('style');
        estilo.textContent = corpo;
        document.head.appendChild(estilo);
      }
      return '';
    })
    .replace(/(id="|url\(#)(gm-p-[a-z0-9-]+)/g, `$1$2-i${n}`);
  alvo.innerHTML = html;
  alvo.dataset.modo = url === alvo.dataset.srcM ? 'celular' : 'completa';
  // innerHTML nao executa <script>: recria os que o fragmento trouxer (ao-vivo e tour de areas)
  alvo.querySelectorAll('script').forEach((velho) => {
    const novo = document.createElement('script');
    for (const a of velho.attributes) novo.setAttribute(a.name, a.value);
    novo.textContent = velho.textContent;
    velho.replaceWith(novo);
  });
  alvo.removeAttribute('aria-busy');
  alvo.closest<HTMLElement>('.tela-slot')?.style.removeProperty('min-height');
  ajustarEscalas();
}

// "Ver a tela inteira" (celular): abre a imagem grande da tela num <dialog>, que rola para os lados e para baixo.
// A imagem so e pedida ao abrir (nada de peso na pagina).
let ampliarLigado = false;
function iniciarAmpliar(): void {
  if (ampliarLigado) return;
  ampliarLigado = true;
  document.addEventListener('click', (ev) => {
    const botao = (ev.target as HTMLElement).closest<HTMLButtonElement>('.tela-ampliar');
    if (!botao) return;
    const caixa = botao.closest('figure')?.querySelector<HTMLDialogElement>('.tela-zoom');
    const tela = caixa?.querySelector<HTMLElement>('.tela-zoom-tela');
    if (!caixa || !tela) return;
    caixa.showModal();
    caixa.querySelector<HTMLElement>('.tela-zoom-rolagem')?.focus();
    void montar(tela); // o HTML da tela completa so e pedido ao abrir (e reaproveita o que ja veio)
  });
}

export function iniciarTelasSobDemanda(): void {
  iniciarAmpliar();
  const alvos = document.querySelectorAll<HTMLElement>('[data-src]');
  if (!alvos.length) return;
  if (typeof IntersectionObserver === 'undefined') {
    alvos.forEach((a) => void montar(a));
    return;
  }
  // 900 px de folga: a tela ja esta montada quando a pessoa chega nela. Painel de aba escondido (hidden) so entra quando abrir.
  const io = new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) if (e.isIntersecting) void montar(e.target as HTMLElement);
    },
    { rootMargin: '900px 0px' },
  );
  alvos.forEach((a) => io.observe(a));
  // virar o celular de lado (ou redimensionar a janela) pode trocar entre a tela completa e a de celular
  matchMedia(MQ_CELULAR).addEventListener('change', () => {
    alvos.forEach((a) => {
      if (a.dataset.montada && a.dataset.srcM) void montar(a);
    });
  });
}
