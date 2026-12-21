// Versoes de celular das telas: /telas/<nome>.m.html (ver src/data/telas-celular.ts).
// - app-medicao, app-programacao e app-painel: fragmentos proprios em src/mocks-celular/ (layout do GEO no celular);
// - campo-celulares-hoje e campo-celulares-camera: o proprio mock dos celulares de campo, mostrando um aparelho so, em tamanho natural
//   (texto de 16 px; no mock de dois aparelhos reduzido para caber ele ficava com 9 px).
import type { APIRoute, GetStaticPaths } from 'astro';
import { NAO_INDEXAR } from './[nome].html';
import cssCelular from '../../styles/celular-telas.css?raw';

const proprios = import.meta.glob<string>('../../mocks-celular/*.html', { query: '?raw', import: 'default', eager: true });
const celulares = import.meta.glob<string>('../../mocks/campo-celulares.html', { query: '?raw', import: 'default', eager: true });
const campo = Object.values(celulares)[0] as string;

// O CSS base das telas de celular (.mf*) viaja no proprio fragmento, e nao numa folha da pagina: a home e /plataforma/ montam a tela
// sem passar pelo <Tela>, e la a folha nunca chegava (a tela saia sem estilo, com os SVG em tamanho natural). O carregador poe o <style> no <head>
// uma vez so, por conteudo, entao varios fragmentos nao repetem. Fica junto de quem usa e so baixa em <= 640 px.
const BASE_MF = `<style>${cssCelular}</style>\n`;

const nomeDe = (caminho: string) => caminho.split('/').pop()!.replace(/\.html$/, '');
const DERIVADOS = ['campo-celulares-hoje', 'campo-celulares-camera'];

function umAparelho(qual: 'hoje' | 'camera'): string {
  // o <style> de cada fragmento vai para o <head> da pagina e vale para tudo: por isso as regras ficam presas ao invólucro .so-hoje / .so-camera
  const esconde = qual === 'hoje' ? '.aparelho.camera' : '.aparelho:not(.camera)';
  const css = `<style>.so-${qual} .gf.par { width: 300px; height: 624px; } .so-${qual} .gf.par .aparelho { left: 0; right: auto; top: 0; } .so-${qual} .gf.par ${esconde} { display: none; }</style>`;
  const mock = campo.replace('style="right:0; top:36px"', '').replace('style="left:0; top:0"', '');
  return `${css}<div class="so-${qual}">${mock}</div>`;
}

export const getStaticPaths = (() =>
  [...Object.keys(proprios).map(nomeDe), ...DERIVADOS].map((nome) => ({ params: { nome } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ params }) => {
  const nome = params.nome as string;
  const corpo = nome === 'campo-celulares-hoje' ? umAparelho('hoje') : nome === 'campo-celulares-camera' ? umAparelho('camera') : BASE_MF + proprios[`../../mocks-celular/${nome}.html`];
  return new Response(NAO_INDEXAR + corpo, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
};
