// Ajusta a escala das telas do produto para caber na largura disponivel.
// No celular, evita reduzir demais: mantem tamanho legivel e habilita arraste horizontal.

const SETAS =
  '<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M6 6 2 10l4 4M14 6l4 4-4 4M2 10h16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function atualizarDica(caixa: HTMLElement, visivel: boolean): void {
  let d = caixa.nextElementSibling as HTMLElement | null;
  if (!d || !d.classList.contains('arrasta-dica')) {
    if (!visivel) return;
    d = document.createElement('p');
    d.className = 'arrasta-dica';
    d.innerHTML = `${SETAS}<span>Arraste a tela para os lados para ver tudo.</span>`;
    caixa.after(d);
  }
  d.hidden = !visivel;
  d.classList.toggle('visto', caixa.classList.contains('arrastou'));
}

// O aviso some depois que a pessoa arrasta de verdade; o posicionamento inicial feito aqui nao conta.
function observarArraste(caixa: HTMLElement): void {
  if (caixa.dataset.inicio) return;
  caixa.dataset.inicio = String(caixa.scrollLeft);
  const visto = () => {
    if (Math.abs(caixa.scrollLeft - Number(caixa.dataset.inicio)) < 24) return;
    caixa.removeEventListener('scroll', visto);
    caixa.classList.add('arrastou');
    const d = caixa.nextElementSibling;
    if (d?.classList.contains('arrasta-dica')) d.classList.add('visto');
  };
  caixa.addEventListener('scroll', visto, { passive: true });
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
    // scale() nao encolhe a caixa de layout: sem a margem negativa, a rolagem termina numa faixa vazia
    esc.style.marginRight = `${W * (k - 1)}px`;
    caixa.style.height = `${H * k + 14}px`;
    const fim = caixa.scrollWidth - caixa.clientWidth;
    if (!caixa.dataset.posto) {
      caixa.scrollLeft = esc.dataset.ancora === 'esq' ? 0 : fim;
      caixa.dataset.posto = '1';
    }
    observarArraste(caixa);
    atualizarDica(caixa, true);
    return;
  }

  esc.style.transform = `scale(${k})`;
  esc.style.marginLeft = `${(cw - W * k) / 2}px`;
  esc.style.marginRight = '';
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
