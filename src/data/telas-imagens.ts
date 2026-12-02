import type { ImageMetadata } from 'astro';

const modulosTelas = import.meta.glob<{ default: ImageMetadata }>('../assets/telas/*.jpg', {
  eager: true,
});

const mapaTelas: Record<string, ImageMetadata> = {};

for (const [caminho, mod] of Object.entries(modulosTelas)) {
  const nome = caminho.split('/').pop()?.replace(/\.jpg$/, '');
  if (nome) {
    mapaTelas[nome] = mod.default;
  }
}

export function imagemTela(nome?: string): ImageMetadata | undefined {
  return mapaTelas[nome ?? 'app-planejamento'] ?? mapaTelas['app-planejamento'];
}
