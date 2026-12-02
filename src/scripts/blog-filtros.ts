export function iniciarFiltrosBlog(): void {
  const chips = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-filtro]'));
  if (!chips.length) return;
  const lista = document.querySelector<HTMLElement>('[data-lista]');
  const vazio = document.querySelector<HTMLElement>('.vazio');
  const dest = document.querySelector<HTMLElement>('.blog-dest .post');

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const filtro = chip.dataset.filtro ?? '';
      chips.forEach((outro) => outro.setAttribute('aria-pressed', String(outro === chip)));
      let visiveis = 0;

      if (lista) {
        lista.querySelectorAll<HTMLElement>('.post').forEach((post) => {
          const ok = !filtro || post.dataset.cat === filtro;
          post.hidden = !ok;
          if (ok) visiveis += 1;
        });
      }

      if (dest) {
        const ok = !filtro || dest.dataset.cat === filtro;
        const caixa = dest.closest<HTMLElement>('.blog-dest');
        if (caixa) caixa.hidden = !ok;
        if (ok) visiveis += 1;
      }

      if (vazio) vazio.hidden = visiveis > 0;
    });
  });
}
