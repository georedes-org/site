/**
 * Destaca o item ativo do indice lateral (`.art-indice a`) conforme a leitura da pagina.
 */
export function iniciarIndiceLeitura(raiz: Document | HTMLElement = document): void {
  const links = Array.from(raiz.querySelectorAll<HTMLAnchorElement>('.art-indice a'));
  if (!links.length || !('IntersectionObserver' in window)) return;

  const alvos = links
    .map((a) => {
      const href = a.getAttribute('href');
      return href ? document.querySelector<HTMLElement>(href) : null;
    })
    .filter((el): el is HTMLElement => el !== null);

  if (!alvos.length) return;

  const io = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        const alvoHash = `#${entrada.target.id}`;
        links.forEach((a) => a.classList.toggle('on', a.getAttribute('href') === alvoHash));
      });
    },
    { rootMargin: '-20% 0px -70% 0px' },
  );

  alvos.forEach((alvo) => io.observe(alvo));
}
