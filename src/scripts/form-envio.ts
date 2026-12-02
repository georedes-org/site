/**
 * Validacao client-side para formularios de contato/demonstracao (`form[data-envio]`).
 * Mantem o mesmo comportamento de `direcao/src/site/form.js`: confere campos obrigatorios,
 * exibe mensagem de erro ou confirmacao na propria pagina sem enviar para servico externo.
 */
export function iniciarFormularioEnvio(raiz: Document | HTMLElement = document): void {
  const formularios = raiz.querySelectorAll<HTMLFormElement>('form[data-envio]');
  formularios.forEach((f) => {
    if (f.dataset.envioPronto === '1') return;
    f.dataset.envioPronto = '1';

    f.addEventListener('submit', (e) => {
      e.preventDefault();
      let ok = true;
      f.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('[required]').forEach(
        (c) => {
          const vale =
            c instanceof HTMLInputElement && c.type === 'checkbox'
              ? c.checked
              : c.value.trim() !== '' && c.checkValidity();
          c.closest('label')?.classList.toggle('erro', !vale);
          if (!vale) ok = false;
        },
      );

      const msg = f.querySelector<HTMLElement>('.form-msg');
      if (!ok) {
        if (msg) {
          msg.hidden = false;
          msg.textContent = 'Preencha os campos marcados para enviar.';
          msg.className = 'form-msg erro';
        }
        f.querySelector<HTMLElement>('.erro input, .erro select, .erro textarea')?.focus();
        return;
      }

      f.classList.add('enviado');
      const conf = f.querySelector<HTMLElement>('.form-ok');
      if (conf) {
        conf.hidden = false;
        conf.focus?.();
      }
    });
  });
}
