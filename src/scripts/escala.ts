// Ajusta a escala das telas do produto para caber na largura disponivel.
// Em toda largura a tela aparece inteira, reduzida para caber. Antes, no celular, ela ficava num tamanho minimo e se
// arrastava para os lados: na janela aparecia so um pedaco, com o resto cortado nas bordas (achado de 02/12).

const largurasVistas = new WeakMap<HTMLElement, number>();
const cvIgnorado = new WeakSet<Element>();

function ajustarCaixa(caixa: HTMLElement): void {
  const cv = caixa.closest('[data-cv]');
  if (cv && cvIgnorado.has(cv)) return;
  const esc = caixa.querySelector<HTMLElement>('.escala');
  if (!esc) return;
  // Em celular a tela e a versao de celular (tamanho de verdade): nada de escala. Vale tambem antes de ela chegar.
  if (esc.dataset.modo === 'celular' || (esc.dataset.srcM && matchMedia('(max-width: 640px)').matches)) {
    esc.style.width = '';
    esc.style.transform = '';
    esc.style.marginLeft = '';
    caixa.style.height = '';
    return;
  }
  const W = Number(esc.dataset.w || 1160);
  const H = Number(esc.dataset.h || 660);
  const cs = getComputedStyle(caixa);
  const cw =
    caixa.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
  if (cw <= 0) return;

  largurasVistas.set(caixa, cw);
  esc.style.width = `${W}px`;
  const k = Math.min(1, cw / W);
  esc.style.transform = `scale(${k})`;
  esc.style.marginLeft = `${(cw - W * k) / 2}px`;
  caixa.style.height = `${H * k}px`;
}

export function ajustarEscalas(): void {
  document.querySelectorAll<HTMLElement>('.escala-caixa').forEach(ajustarCaixa);
}

let iniciado = false;

export function iniciarEscalas(): void {
  if (!iniciado) {
    iniciado = true;
    // Secoes com content-visibility: auto so medem escala ao entrar perto da tela,
    // evitando forcar layout sincrono durante a primeira pintura.
    const suportaCV =
      typeof CSS !== 'undefined' &&
      CSS.supports('content-visibility', 'auto') &&
      'oncontentvisibilityautostatechange' in window;

    if (suportaCV) {
      // O evento acima pode chegar antes deste ouvinte (ou nao chegar): a secao ficava ignorada para sempre e a tela do
      // produto ficava sem escala, cortada pela moldura (medido em 768, 1024 e 1440 px). Ao entrar na tela, a secao ja
      // esta desenhada: o IntersectionObserver a libera e ajusta, sem forcar layout na primeira pintura.
      const io =
        typeof IntersectionObserver !== 'undefined'
          ? new IntersectionObserver((entradas) => {
              for (const entrada of entradas) {
                if (!entrada.isIntersecting) continue;
                const sec = entrada.target;
                requestAnimationFrame(() => {
                  cvIgnorado.delete(sec);
                  sec.querySelectorAll<HTMLElement>('.escala-caixa').forEach(ajustarCaixa);
                });
              }
            })
          : null;
      document.querySelectorAll('[data-cv]').forEach((sec) => {
        cvIgnorado.add(sec);
        io?.observe(sec);
        sec.addEventListener('contentvisibilityautostatechange', (ev) => {
          const skipped = (ev as Event & { skipped?: boolean }).skipped;
          if (skipped) {
            cvIgnorado.add(sec);
          } else {
            cvIgnorado.delete(sec);
            sec.querySelectorAll<HTMLElement>('.escala-caixa').forEach(ajustarCaixa);
          }
        });
      });
    }

    window.addEventListener('resize', ajustarEscalas);
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const caixa = entry.target as HTMLElement;
          const cv = caixa.closest('[data-cv]');
          if (cv && cvIgnorado.has(cv)) continue;
          const cs = getComputedStyle(caixa);
          const cw =
            caixa.clientWidth -
            (parseFloat(cs.paddingLeft) || 0) -
            (parseFloat(cs.paddingRight) || 0);
          if (cw > 0 && largurasVistas.get(caixa) !== cw) {
            ajustarCaixa(caixa);
          }
        }
      });
      document.querySelectorAll<HTMLElement>('.escala-caixa').forEach((c) => ro.observe(c));
    }
    if (document.fonts) {
      document.fonts.ready.then(ajustarEscalas);
    }
  }
  ajustarEscalas();
}
