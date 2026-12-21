/**
 * Formularios de contato e demonstracao (`form[data-envio]`).
 * Estados: pronto, erro por campo, enviando, falha de envio e pedido enviado.
 * O destino vem do atributo `action` do formulario (a equipe define). Sem resposta 2xx, nunca se mostra "enviado".
 */

type Campo = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const TEXTO_FALHA_REDE = 'Sem conexão no momento. Seus dados continuam aqui: envie de novo quando o sinal voltar.';
const TEXTO_FALHA = 'Não conseguimos enviar o pedido agora. Seus dados continuam aqui: tente de novo.';
const LIMITE_MS = 15000;

let contador = 0;

// "carla@empresa" passa no type=email do navegador; aqui exige tambem um ponto depois do @
const FORMATO_EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

function valido(c: Campo): boolean {
  if (c instanceof HTMLInputElement && c.type === 'checkbox') return c.checked;
  if (c instanceof HTMLInputElement && c.type === 'email' && !FORMATO_EMAIL.test(c.value.trim())) return false;
  return c.value.trim() !== '' && c.checkValidity();
}

function mensagem(c: Campo): string {
  const vazio = !(c instanceof HTMLInputElement && c.type === 'checkbox') && c.value.trim() === '';
  if (!vazio && c instanceof HTMLInputElement && c.type === 'email') {
    return c.dataset.erroFormato ?? 'Use um e-mail como voce@empresa.com.br.';
  }
  return c.dataset.erro ?? 'Preencha este campo.';
}

function marcar(c: Campo, texto: string | null): void {
  const rotulo = c.closest('label');
  if (!rotulo) return;
  rotulo.classList.toggle('erro', texto !== null);
  const idMsg = c.dataset.idErro ?? `erro-${++contador}`;
  c.dataset.idErro = idMsg;
  let msg = document.getElementById(idMsg);
  if (texto === null) {
    c.removeAttribute('aria-invalid');
    c.removeAttribute('aria-describedby');
    msg?.remove();
    return;
  }
  if (!msg) {
    msg = document.createElement('small');
    msg.id = idMsg;
    msg.className = 'campo-erro';
    // no checkbox o texto fica ao lado da caixa, dentro do <span>
    (rotulo.classList.contains('ck') ? (rotulo.querySelector('span') ?? rotulo) : rotulo).append(msg);
  }
  msg.textContent = texto;
  c.setAttribute('aria-invalid', 'true');
  c.setAttribute('aria-describedby', idMsg);
}

function ocupado(f: HTMLFormElement, sim: boolean): void {
  const bt = f.querySelector<HTMLButtonElement>('button[type="submit"]');
  if (sim) f.setAttribute('aria-busy', 'true');
  else f.removeAttribute('aria-busy');
  if (!bt) return;
  if (sim) {
    bt.dataset.rotulo = bt.textContent ?? '';
    bt.setAttribute('aria-disabled', 'true');
    bt.classList.add('enviando');
    bt.innerHTML = '<span class="gira" aria-hidden="true"></span>Enviando…';
  } else {
    bt.removeAttribute('aria-disabled');
    bt.classList.remove('enviando');
    bt.textContent = bt.dataset.rotulo || 'Enviar';
  }
}

export function iniciarFormularioEnvio(raiz: Document | HTMLElement = document): void {
  raiz.querySelectorAll<HTMLFormElement>('form[data-envio]').forEach((f) => {
    if (f.dataset.envioPronto === '1') return;
    f.dataset.envioPronto = '1';

    const resumo = f.querySelector<HTMLElement>('.form-msg');
    const falha = f.querySelector<HTMLElement>('.form-falha');
    const ok = f.querySelector<HTMLElement>('.form-ok');
    const obrigatorios = () => Array.from(f.querySelectorAll<Campo>('[required]'));

    // depois do primeiro erro, cada campo se corrige na hora em que a pessoa mexe nele
    const revalidar = (e: Event) => {
      const c = e.target as Campo;
      if (!c.closest('label.erro')) return;
      if (valido(c)) marcar(c, null);
      const restantes = f.querySelectorAll('label.erro').length;
      if (resumo && !restantes) resumo.hidden = true;
    };
    f.addEventListener('input', revalidar);
    f.addEventListener('change', revalidar);

    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (f.getAttribute('aria-busy') === 'true') return;
      if (falha) falha.hidden = true;

      const invalidos = obrigatorios().filter((c) => !valido(c));
      obrigatorios().forEach((c) => marcar(c, valido(c) ? null : mensagem(c)));
      if (invalidos.length) {
        if (resumo) {
          resumo.hidden = false;
          resumo.className = 'form-msg erro';
          resumo.textContent =
            invalidos.length === 1
              ? 'Falta 1 campo. Ele está marcado em vermelho.'
              : `Faltam ${invalidos.length} campos. Eles estão marcados em vermelho.`;
        }
        invalidos[0]?.focus();
        return;
      }
      if (resumo) resumo.hidden = true;

      const destino = f.getAttribute('action');
      ocupado(f, true);
      try {
        if (!navigator.onLine) throw new Error('offline');
        if (!destino) throw new Error('sem destino');
        const ctl = new AbortController();
        const t = setTimeout(() => ctl.abort(), LIMITE_MS);
        const r = await fetch(destino, {
          method: 'POST',
          body: new FormData(f),
          headers: { Accept: 'application/json' },
          signal: ctl.signal,
        });
        clearTimeout(t);
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        ocupado(f, false);
        const email = f.querySelector<HTMLInputElement>('input[type="email"]')?.value.trim() ?? '';
        const alvo = ok?.querySelector<HTMLElement>('[data-email]');
        if (alvo) alvo.textContent = email;
        f.classList.add('enviado');
        if (ok) {
          ok.hidden = false;
          ok.focus();
        }
      } catch (err) {
        ocupado(f, false);
        if (falha) {
          const p = falha.querySelector<HTMLElement>('[data-motivo]');
          if (p) p.textContent = navigator.onLine ? TEXTO_FALHA : TEXTO_FALHA_REDE;
          falha.hidden = false;
          falha.focus();
        }
        const bt = f.querySelector<HTMLButtonElement>('button[type="submit"]');
        if (bt) {
          bt.textContent = 'Tentar de novo';
          bt.dataset.rotulo = 'Tentar de novo';
        }
        console.warn('[form-envio] falha no envio:', err);
      }
    });
  });
}
