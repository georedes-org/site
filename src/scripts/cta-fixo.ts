/**
 * Barra "Agendar demonstracao" fixa no celular (so na inicial, ate 960 px).
 * Aparece depois que os botoes da abertura saem da tela e some quando o formulario do fecho ou o rodape entram.
 * Fica ao lado do botao de voltar ao topo, sem cobri-lo.
 */
export function iniciarBarraCta(): void {
  const barra = document.querySelector<HTMLElement>('[data-barra-cta]');
  const abertura = document.querySelector('.abertura .acoes');
  if (!barra || !abertura || !('IntersectionObserver' in window)) return;
  const fim = [document.querySelector('#contato'), document.querySelector('.rodape')].filter(
    (e): e is Element => e !== null,
  );
  const vistos = new Map<Element, boolean>();
  const atualizar = () => {
    const heroVisivel = vistos.get(abertura) ?? true;
    const fimVisivel = fim.some((e) => vistos.get(e));
    const mostrar = !heroVisivel && !fimVisivel;
    barra.classList.toggle('on', mostrar);
    barra.toggleAttribute('inert', !mostrar);
  };
  const io = new IntersectionObserver((entradas) => {
    for (const e of entradas) vistos.set(e.target, e.isIntersecting);
    atualizar();
  });
  [abertura, ...fim].forEach((e) => io.observe(e));
  barra.setAttribute('inert', '');
}
