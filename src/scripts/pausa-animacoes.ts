// "Pausar animações" (WCAG 2.2.2): um só estado para a demonstração da abertura, o tour pelas áreas e a troca
// automática das abas da home. O estado vive no atributo data-anim-pausadas do <html>; quem anima pergunta com
// animacoesPausadas(), espera com aguardarRetomada() e reage ao evento geo:pausa (o tour é um fragmento carregado
// por fetch e usa o mesmo atributo e o mesmo evento, sem importar este módulo).
const ATRIBUTO = 'data-anim-pausadas';
const EVENTO = 'geo:pausa';

export const animacoesPausadas = (): boolean => document.documentElement.hasAttribute(ATRIBUTO);

export function aguardarRetomada(): Promise<void> {
  if (!animacoesPausadas()) return Promise.resolve();
  return new Promise((ok) => {
    const ver = () => {
      if (animacoesPausadas()) return;
      window.removeEventListener(EVENTO, ver);
      ok();
    };
    window.addEventListener(EVENTO, ver);
  });
}

export function aoMudarPausa(fn: () => void): void {
  window.addEventListener(EVENTO, fn);
}

export function iniciarBotaoPausa(): void {
  // Com "reduzir movimento" nada se mexe sozinho: o botão nem aparece
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const botoes = document.querySelectorAll<HTMLButtonElement>('[data-pausa-animacoes]');
  botoes.forEach((bt) => {
    bt.hidden = false;
    bt.addEventListener('click', () => {
      const pausar = !animacoesPausadas();
      document.documentElement.toggleAttribute(ATRIBUTO, pausar);
      botoes.forEach((b) => (b.textContent = pausar ? 'Retomar animações' : 'Pausar animações'));
      window.dispatchEvent(new Event(EVENTO));
    });
  });
}
