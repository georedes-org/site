export function iniciarArtigo(): void {
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.art-indice a'));
  if (links.length && 'IntersectionObserver' in window) {
    const alvos = links
      .map((a) => {
        const href = a.getAttribute('href');
        return href?.startsWith('#') ? document.getElementById(href.slice(1)) : null;
      })
      .filter((el): el is HTMLElement => el !== null);

    const io = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            const alvoHref = `#${entrada.target.id}`;
            links.forEach((a) => a.classList.toggle('on', a.getAttribute('href') === alvoHref));
          }
        });
      },
      { rootMargin: '-20% 0px -70% 0px' },
    );

    alvos.forEach((alvo) => io.observe(alvo));
  }

  document.querySelectorAll<HTMLButtonElement>('[data-copiar]').forEach((botao) => {
    botao.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        botao.textContent = 'Link copiado';
      } catch {
        botao.textContent = 'Copie o endereço da barra';
      }
      window.setTimeout(() => {
        botao.textContent = 'Copiar link';
      }, 2200);
    });
  });

  document.querySelectorAll<HTMLElement>('[data-util]').forEach((caixa) => {
    caixa.querySelectorAll<HTMLButtonElement>('button').forEach((botao) => {
      botao.addEventListener('click', () => {
        caixa.querySelectorAll<HTMLButtonElement>('button').forEach((x) => {
          x.hidden = true;
        });
        const p = caixa.querySelector<HTMLElement>('p');
        if (p) p.hidden = true;
        const obg = caixa.querySelector<HTMLElement>('.obrigado');
        if (obg) obg.hidden = false;
      });
    });
  });
}
