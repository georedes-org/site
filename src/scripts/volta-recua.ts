/**
 * "Voltar ao topo" (.topo-volta) sai de cena enquanto um botao de acao esta na janela.
 * Medido em 390 px: o botao fixo de 44x44 cobria a ponta direita de "Pedir demonstracao" (721 px2) e dos dois botoes do
 * CTA de /plataforma/, /para-quem-e/ e /implantacao/ (cerca de 976 px2, metade do botao de voltar).
 * O mesmo gesto serve nos dois lados: quando o CTA esta na tela, voltar ao topo nao ajuda e atrapalha.
 */
export function voltaRecua(alvos: Iterable<Element>): void {
  const lista = Array.from(alvos);
  if (!lista.length || !('IntersectionObserver' in window)) return;
  const visiveis = new Set<Element>();
  const io = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (e.isIntersecting) visiveis.add(e.target);
      else visiveis.delete(e.target);
    }
    document.documentElement.classList.toggle('cta-na-tela', visiveis.size > 0);
  });
  lista.forEach((a) => io.observe(a));
}
