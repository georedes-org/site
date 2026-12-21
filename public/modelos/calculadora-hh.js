/* Calculadora de homem-hora da georedes. JS puro, sem dependência, sem enviar nem guardar nada. */
(function () {
  var f = document.getElementById('hh');
  var o = document.getElementById('hh-r');
  if (!f || !o) return;
  var nf = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 });
  var nomes = { pessoas: 'pessoas', horas: 'horas por dia', dias: 'dias', pontos: 'pontos' };
  var obrig = ['pessoas', 'horas', 'dias'];

  function ler(k) {
    var s = f.elements[k].value.trim().replace(',', '.');
    return s === '' ? null : Number(s);
  }
  function valido(x) {
    return x !== null && isFinite(x) && x > 0;
  }
  function marcar(k, ruim) {
    if (ruim) f.elements[k].setAttribute('aria-invalid', 'true');
    else f.elements[k].removeAttribute('aria-invalid');
  }
  function aviso(texto) {
    o.textContent = '';
    var p = document.createElement('p');
    p.className = 'hh-msg';
    p.textContent = texto;
    o.appendChild(p);
  }
  function item(rotulo, valor, un) {
    return '<div><dt>' + rotulo + '</dt><dd>' + nf.format(valor) + '<small> ' + un + '</small></dd></div>';
  }

  function calcular(ev) {
    var enviado = !!ev && ev.type === 'submit';
    if (ev) ev.preventDefault();
    var v = {};
    Object.keys(nomes).forEach(function (k) { v[k] = ler(k); });

    var ruins = Object.keys(nomes).filter(function (k) {
      if (v[k] === null) return enviado && obrig.indexOf(k) > -1;
      return !valido(v[k]);
    });
    Object.keys(nomes).forEach(function (k) { marcar(k, ruins.indexOf(k) > -1); });

    if (ruins.length) {
      aviso('Confira ' + ruins.map(function (k) { return nomes[k]; }).join(', ') + ': use números maiores que zero.');
      if (enviado) f.elements[ruins[0]].focus();
      return;
    }
    if (obrig.some(function (k) { return v[k] === null; })) {
      aviso('Informe pessoas, horas por dia e dias para ver o resultado.');
      return;
    }
    var porDia = v.pessoas * v.horas;
    var total = porDia * v.dias;
    var html = '<p class="hh-conta">' + nf.format(v.pessoas) + ' × ' + nf.format(v.horas) + ' × ' +
      nf.format(v.dias) + ' = ' + nf.format(total) + ' HH</p><dl>' +
      item('HH total', total, 'HH') + item('HH por dia', porDia, 'HH');
    if (v.pontos !== null) html += item('HH por ponto', total / v.pontos, 'HH');
    o.innerHTML = html + '</dl>';
  }

  f.addEventListener('submit', calcular);
  f.addEventListener('input', calcular);
  f.addEventListener('reset', function () {
    setTimeout(function () { calcular(); }, 0);
  });
  calcular();
})();
