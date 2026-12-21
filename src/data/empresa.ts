// Dados da empresa: uma fonte só para /sobre/, rodapé, schema, termos e privacidade.
// Preencher com os do contrato social (`foro`: cidade da comarca eleita nos Termos). Campo vazio não aparece em produção;
// num build de revisão (PUBLIC_MOSTRAR_PENDENTES=1) aparece como espaço marcado.

export interface Pessoa {
  nome: string;
  cargo: string;
  trajetoria: string;
  linkedin?: string;
  foto?: string;
}

export const EMPRESA = {
  razaoSocial: '',
  cnpj: '',
  sede: '',
  inicio: '',
  email: '',
  telefone: '',
  encarregado: '',
  emailEncarregado: '',
  foro: '',
  trajetoria: '',
  linkedin: '',
};

export const PESSOAS: Pessoa[] = [];

export const MOSTRAR_PENDENTES = import.meta.env.PUBLIC_MOSTRAR_PENDENTES === '1';

export const TEM_IDENTIDADE = EMPRESA.razaoSocial !== '' && EMPRESA.cnpj !== '';

// Formulário de demonstração e contato (D1). Sem destino, o envio falha com aviso honesto:
// o site nunca diz "Pedido enviado" sem resposta 2xx (src/scripts/form-envio.ts).
export const FORMULARIO = {
  destino: '',
  prazoResposta: '',
};

export const CONTATO_DIRETO = [EMPRESA.email, EMPRESA.telefone].filter(Boolean).join(' ou ');

// Implantação (D10): prazo típico e esforço pedido ao cliente. Vazio não aparece em produção.
export const IMPLANTACAO = {
  prazoTipico: '',
  esforcoCliente: '',
};
