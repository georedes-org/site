/* Bússola: toca uma conversa de exemplo uma vez, ao entrar na tela. Sem dependências.
   HTML estático já vem no estado final (sem JS, ou com "reduzir movimento", nada se move).
   Uso: <div class="bu" data-bussola="/bussola/conversas/m1.html"></div> + <script src="bussola.js" defer data-css="/bussola/bussola.css">.
   Convenções do fragmento: [data-p="n"] passo (ordem n); .bu-eu fala digitada no .bu-comp-t (data-voz = ditado); .bu-ela com data-trab="rótulo|rótulo"
   mostra o trabalho antes de responder; [data-fases="pend:1700,grav:1000,feito"] percorre data-e; [data-v="pend grav"] mostra o filho só nessas fases. */
(() => {
  'use strict';
  if (window.Bussola) return;
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const css = document.currentScript && document.currentScript.dataset.css;
  const cache = new Map();
  const ic = (n, t) => `<i class="bu-i bu-i-${n}"></i><span>${t}</span>`;

  function montar(el) {
    if (el._bu) return el._bu;
    const q = (s, r = el) => [...r.querySelectorAll(s)];
    const corpo = el.querySelector('.bu-corpo') || el, comp = el.querySelector('.bu-comp-t');
    const passos = q('[data-p]').sort((a, b) => a.dataset.p - b.dataset.p);
    const todasFases = q('[data-fases]');
    let cancela = false, tocando = false, tocou = false;
    const pend = new Set();
    const w = (ms) => new Promise((ok) => { const o = { ok }; o.t = setTimeout(() => { pend.delete(o); ok(); }, ms); pend.add(o); });
    const ctl = document.createElement('button');
    ctl.type = 'button'; ctl.className = 'bu-ctl'; ctl.hidden = true;
    (el.querySelector('.bu-cab') || el).append(ctl);
    const botao = (n, t) => { ctl.innerHTML = ic(n, t); ctl.hidden = false; };
    const fases = async (f) => {
      const l = f.dataset.fases.split(',').map((x) => x.split(':'));
      for (const [nome, ms] of l) { if (cancela) return; f.dataset.e = nome; rola(); if (ms) await w(+ms); }
    };
    // no celular (.bu--fone) a conversa rola dentro do aparelho, que tem altura de celular: cada mensagem nova leva a rolagem até o fim.
    // Rola só o corpo da conversa (scrollTo no elemento), nunca a página.
    const rola = () => { if (corpo !== el && corpo.scrollHeight > corpo.clientHeight) corpo.scrollTo({ top: corpo.scrollHeight, behavior: reduz ? 'auto' : 'smooth' }); };
    const entra = (x) => { x.classList.remove('bu-fora'); x.classList.add('bu-entra'); rola(); };
    const digita = async (p) => {
      const txt = (p.querySelector('p') || p).textContent.trim();
      if (comp) {
        comp.classList.add('is-vez');
        const mic = el.querySelector('.bu-comp .bu-i-mic');
        if (p.dataset.voz != null) {
          mic && mic.classList.add('is-ouve');
          await w(900);
          for (const pal of txt.split(' ')) { if (cancela) return; comp.textContent += (comp.textContent ? ' ' : '') + pal; await w(230); }
          mic && mic.classList.remove('is-ouve');
        } else {
          const passo = Math.max(10, Math.min(26, 1500 / txt.length));
          for (let i = 1; i <= txt.length; i++) { if (cancela) return; comp.textContent = txt.slice(0, i); await w(passo); }
        }
        await w(380); comp.textContent = ''; comp.classList.remove('is-vez');
      } else await w(500);
      if (!cancela) entra(p);
    };
    const responde = async (p) => {
      const c = p.querySelector('.bu-ela-c'), det = c.querySelector('.bu-etapas');
      const blocos = [...c.children].filter((x) => x !== det);
      const fs = q('[data-fases]', p);
      blocos.forEach((b) => b.classList.add('bu-fora'));
      fs.forEach((f) => { f.dataset.e = f.dataset.fases.split(',')[0].split(':')[0]; });
      const sm = det && det.querySelector('summary span');
      const rotulos = (p.dataset.trab || '').split('|').filter(Boolean);
      let trab;
      entra(p);
      if (rotulos.length) {
        trab = document.createElement('div'); trab.className = 'bu-trab';
        trab.innerHTML = '<span class="bu-pontos"><i></i><i></i><i></i></span><span></span>';
        c.prepend(trab); p.classList.add('is-trab'); el.classList.add('is-pensa');
        for (const r of rotulos) { if (cancela) return; trab.lastChild.textContent = r + '…'; await w(780); }
        trab.remove(); p.classList.remove('is-trab'); el.classList.remove('is-pensa');
      }
      for (const b of blocos) {
        if (cancela) return;
        entra(b); await w(260 + Math.min(b.textContent.length * 4, 640));
      }
      if (fs.length) await Promise.all(fs.map(fases));
    };
    const passo = async (p) => {
      if (p.classList.contains('bu-eu')) return digita(p);
      if (p.classList.contains('bu-ela')) return responde(p);
      entra(p);
      if (p.dataset.fases) { await fases(p); } else await w(900);
    };
    const final = () => {
      cancela = true; pend.forEach((o) => { clearTimeout(o.t); o.ok(); }); pend.clear();
      q('.bu-fora').forEach((x) => x.classList.remove('bu-fora'));
      q('.bu-trab').forEach((x) => x.remove());
      q('.is-trab,.is-pensa', el).concat([el]).forEach((x) => x.classList.remove('is-trab', 'is-pensa'));
      todasFases.forEach((f) => { f.dataset.e = f.dataset.fases.split(',').pop().split(':')[0]; });
      if (comp) { comp.textContent = ''; comp.classList.remove('is-vez'); }
      corpo.style.minHeight = '';
      rola();
      el.removeAttribute('aria-busy'); tocando = false;
      if (!reduz) botao('refaz', 'Repetir');
      el.dispatchEvent(new CustomEvent('bussola:fim'));
    };
    // reserva a maior altura entre as fases (cartão pendente, tela em revisão) para a conversa não empurrar o que vem depois
    const reserva = () => {
      let max = corpo.offsetHeight;
      todasFases.forEach((f) => {
        const fim = f.dataset.e;
        f.dataset.fases.split(',').forEach((x) => { f.dataset.e = x.split(':')[0]; max = Math.max(max, corpo.offsetHeight); });
        if (fim) f.dataset.e = fim; else f.removeAttribute('data-e');
      });
      return max;
    };
    const toca = async () => {
      if (tocando || reduz) return;
      tocando = tocou = true; cancela = false;
      el.setAttribute('aria-busy', 'true');
      // a reserva evita empurrar a página; quando a conversa rola dentro de uma caixa de altura fixa (celular), não é preciso
      if (getComputedStyle(corpo).overflowY === 'visible') corpo.style.minHeight = reserva() + 'px';
      passos.forEach((p) => p.classList.add('bu-fora'));
      todasFases.forEach((f) => { f.dataset.e = f.dataset.fases.split(',')[0].split(':')[0]; });
      botao('pula', 'Pular');
      for (const p of passos) { if (cancela) break; await passo(p); }
      if (!cancela) { await w(400); final(); }
    };
    ctl.addEventListener('click', () => (tocando ? final() : toca()));
    el._bu = { toca, final, jaTocou: () => tocou };
    if (!reduz && el.dataset.auto !== '0') {
      new IntersectionObserver((es, io) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); toca(); } }, { rootMargin: '0px 0px -30% 0px' }).observe(el);
    } else if (!reduz) botao('toca', 'Tocar');
    return el._bu;
  }

  // o CSS só é pedido quando a primeira conversa chega a 900 px da tela (a página que não chega lá não paga os 47 KB)
  function folha() {
    if (css && !document.querySelector(`link[href="${css}"]`)) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = css; document.head.append(l); }
  }
  function carregar(el) {
    folha();
    const url = el.dataset.bussola;
    if (!url) return montar(el);
    if (!cache.has(url)) cache.set(url, fetch(url).then((r) => { if (!r.ok) throw 0; return r.text(); }));
    cache.get(url).then((h) => { el.innerHTML = h.replace(/^<meta name="robots"[^>]*>\s*/, ''); el.classList.remove('bu--vazio'); el.style.minHeight = ''; el.removeAttribute('data-bussola'); montar(el); },
      () => { el.innerHTML = `<p class="bu-erro">Não deu para carregar a conversa. <a href="${url}">Abrir em outra página</a></p>`; });
  }

  function iniciar(raiz = document) {
    const els = [...raiz.querySelectorAll('.bu')];
    const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); carregar(e.target); } }), { rootMargin: '900px 0px' }) : null;
    els.forEach((el) => { if (el._bu) return; io ? io.observe(el) : carregar(el); });
  }

  window.Bussola = { iniciar, montar: carregar };
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', () => iniciar()); else iniciar();
})();
