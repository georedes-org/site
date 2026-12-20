// A entidade "GEO, da georedes" em dados estruturados: um Organization, um WebSite e um
// SoftwareApplication com @id, ligados entre si. SEO.astro emite este grafo em toda página
// indexável; as páginas apontam para ele pelo @id (publisher, isPartOf, about).
//
// Só entra aqui o que o site já diz. Dado legal e perfil externo vêm de src/data/empresa.ts e só
// aparecem quando preenchidos: nunca placeholder no JSON-LD. Sem sameAs enquanto não houver perfil
// verificado.
import { EMPRESA } from './empresa';

export const BASE = 'https://georedes.com.br';
export const ID_ORG = `${BASE}/#organizacao`;
export const ID_SITE = `${BASE}/#site`;
export const ID_GEO = `${BASE}/#geo`;

// A frase de definição: a mesma da /sobre/ e da abertura da home.
export const DEFINICAO =
  'O GEO, da georedes, é o sistema de gestão de obras de rede elétrica para empreiteiras e prestadoras que constroem e mantêm redes de distribuição.';

export const DESAMBIGUACAO =
  'Sistema de gestão de obras de rede elétrica. Não é o Laboratório GeoRedes da UnB, o GeoRede (saneamento) nem a GeoReDUS (dados urbanos).';

type No = Record<string, unknown>;

export function grafoDaEntidade(): No {
  const organizacao: No = {
    '@type': 'Organization',
    '@id': ID_ORG,
    name: 'georedes',
    alternateName: ['GEO', 'GEO da georedes'],
    url: `${BASE}/`,
    logo: `${BASE}/assets/georedes-logo.png`,
    description: DEFINICAO,
    disambiguatingDescription: DESAMBIGUACAO,
    ...(EMPRESA.razaoSocial ? { legalName: EMPRESA.razaoSocial } : {}),
    ...(EMPRESA.cnpj ? { taxID: EMPRESA.cnpj } : {}),
    ...(EMPRESA.inicio ? { foundingDate: EMPRESA.inicio } : {}),
    ...(EMPRESA.sede ? { address: EMPRESA.sede } : {}),
    ...(EMPRESA.email ? { email: EMPRESA.email } : {}),
    ...(EMPRESA.telefone ? { telephone: EMPRESA.telefone } : {}),
    ...(EMPRESA.linkedin ? { sameAs: [EMPRESA.linkedin] } : {}),
  };

  const site: No = {
    '@type': 'WebSite',
    '@id': ID_SITE,
    name: 'georedes',
    alternateName: ['GEO', 'GEO da georedes'],
    url: `${BASE}/`,
    inLanguage: 'pt-BR',
    description: DEFINICAO,
    publisher: { '@id': ID_ORG },
    about: { '@id': ID_GEO },
  };

  // Sem offers e sem aggregateRating: o site não publica preço nem avaliação, e não se inventa nenhum.
  const produto: No = {
    '@type': 'SoftwareApplication',
    '@id': ID_GEO,
    name: 'GEO',
    alternateName: 'GEO da georedes',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web, Android, iOS',
    url: `${BASE}/`,
    description: DEFINICAO,
    inLanguage: 'pt-BR',
    publisher: { '@id': ID_ORG },
    isPartOf: { '@id': ID_SITE },
  };

  return { '@context': 'https://schema.org', '@graph': [organizacao, site, produto] };
}

const TIPOS_DA_ENTIDADE = new Set(['Organization', 'WebSite', 'SoftwareApplication']);

// Páginas que ainda trazem o próprio Organization, WebSite ou SoftwareApplication sem @id
// (home, /plataforma/, /contato/) não geram uma segunda entidade: o que elas têm de a mais
// (contactPoint, por exemplo) entra no nó do grafo com o mesmo tipo, e o que já existe lá vale.
export function juntarComAEntidade(paginas: No[]): { grafo: No; outros: No[] } {
  const grafo = grafoDaEntidade();
  const nos = grafo['@graph'] as No[];
  const outros: No[] = [];
  for (const item of paginas) {
    const tipo = item['@type'];
    const alvo = typeof tipo === 'string' && !item['@id'] ? nos.find((n) => n['@type'] === tipo) : undefined;
    if (!alvo || !TIPOS_DA_ENTIDADE.has(tipo as string)) {
      outros.push(item);
      continue;
    }
    for (const [chave, valor] of Object.entries(item)) {
      if (chave !== '@context' && !(chave in alvo)) alvo[chave] = valor;
    }
  }
  return { grafo, outros };
}
