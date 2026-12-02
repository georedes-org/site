// Ajusta a escala das telas do produto para caber na largura disponivel.
// No celular, evita reduzir demais: mantem tamanho legivel e habilita arraste horizontal.

function atualizarDica(caixa: HTMLElement, visivel: boolean): void {
  let d = caixa.nextElementSibling as HTMLElement | null;
  if (!d || !d.classList.contains('arrasta-dica')) {
    if (!visivel) return;
    d = document.createElement('p');
    d.className = 'arrasta-dica';
    d.textContent = 'Arraste a tela para os lados para ver tudo.';
    d.style.cssText =
      'margin:8px 16px 0;font:500 13px/1.4 "Inter",system-ui,sans-serif;color:#5E6661';
    caixa.after(d);
  }
  d.hidden = !visivel;
}

const largurasVistas = new WeakMap<HTMLElement, number>();
const cvIgnorado = new WeakSet<Element>();

function ajustarCaixa(caixa: HTMLElement): void {
  const cv = caixa.closest('[data-cv]');
  if (cv && cvIgnorado.has(cv)) return;
  const esc = caixa.querySelector<HTMLElement>('.escala');
  if (!esc) return;
  const W = Number(esc.dataset.w || 1160);
  const H = Number(esc.dataset.h || 660);
  const cs = getComputedStyle(caixa);
  const cw =
    caixa.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
  if (cw <= 0) return;

  largurasVistas.set(caixa, cw);
  esc.style.width = `${W}px`;
  const kMin = Number(esc.dataset.kmin || (W === 1160 ? 0.92 : W === 1080 ? 0.62 : 0.82));
  let k = Math.min(1, cw / W);
  const arrasta = window.innerWidth < 760 && k < kMin;

  caixa.classList.toggle('arrasta', arrasta);
  if (arrasta) {
    k = kMin;
    esc.style.transform = `scale(${k})`;
    esc.style.marginLeft = '0px';
    caixa.style.height = `${H * k + 14}px`;
    const fim = caixa.scrollWidth - caixa.clientWidth;
    if (!caixa.dataset.posto) {
      caixa.scrollLeft = esc.dataset.ancora === 'esq' ? 0 : fim;
      caixa.dataset.posto = '1';
    }
    atualizarDica(caixa, true);
    return;
  }

  esc.style.transform = `scale(${k})`;
  esc.style.marginLeft = `${(cw - W * k) / 2}px`;
  caixa.style.height = `${H * k}px`;
  atualizarDica(caixa, false);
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
      document.querySelectorAll('[data-cv]').forEach((sec) => {
        cvIgnorado.add(sec);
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
