export function iniciarBuscaLista(): void {
  const campo = document.querySelector<HTMLInputElement>('#busca-ajuda, #busca-glossario');
  if (!campo) return;

  const itens = Array.from(document.querySelectorAll<HTMLElement>('[data-busca]'));
  const grupos = Array.from(document.querySelectorAll<HTMLElement>('[data-grupo]'));
  const vazio = document.querySelector<HTMLElement>('.vazio');
  const norm = (s: string) =>
    s
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();

  campo.addEventListener('input', () => {
    const q = norm(campo.value.trim());
    let visiveis = 0;

    itens.forEach((item) => {
      const ok = !q || norm(item.dataset.busca ?? '').includes(q);
      item.hidden = !ok;
      if (ok) visiveis += 1;
    });

    grupos.forEach((grupo) => {
      const temVisivel = Array.from(grupo.querySelectorAll<HTMLElement>('[data-busca]')).some(
        (item) => !item.hidden,
      );
      grupo.hidden = !temVisivel;
    });

    if (vazio) vazio.hidden = visiveis > 0;
  });
}
