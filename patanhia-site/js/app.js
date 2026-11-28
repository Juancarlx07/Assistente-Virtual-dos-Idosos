(() => {
  // ===== CONFIGURAÇÃO: número real (DDI + DDD + número, só dígitos) =====
  const WHATSAPP = "5521966645489";
  const MSG_PADRAO = "Olá! Vim pelo site e quero agendar um banho para o meu pet.";

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const desktop = matchMedia('(min-width: 1021px)');
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* WhatsApp */
  const wa = msg => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg || MSG_PADRAO)}`;
  $$('.js-wa').forEach(a => { a.href = wa(a.dataset.msg); a.target = '_blank'; a.rel = 'noopener'; });
  $('#askForm').addEventListener('submit', e => {
    e.preventDefault();
    const n = $('#petInput').value.trim();
    window.open(wa(n ? `Olá! Quero ver os horários livres para o banho do(a) ${n}.` : MSG_PADRAO), '_blank', 'noopener');
  });


  /* ===== Agendamento no hero: próximos 4 dias úteis (sem domingo) ===== */
  const book = $('#book'), daysBox = $('#days');
  const WD = ['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'];
  const WS = ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
  (function buildDays(){
    const out = []; const d = new Date(); d.setHours(12,0,0,0);
    while (out.length < 4) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0) out.push(new Date(d)); }
    const fmt = x => String(x.getDate()).padStart(2,'0') + '/' + String(x.getMonth()+1).padStart(2,'0');
    daysBox.innerHTML = out.map((x, i) =>
      `<label class="pick"><input type="radio" name="dia" value="${WD[x.getDay()]} (${fmt(x)})"${i===0?' checked':''}><span>${WS[x.getDay()]}<small>${fmt(x)}</small></span></label>`
    ).join('');
  })();
  book.addEventListener('submit', e => {
    e.preventDefault();
    const dia = book.querySelector('input[name="dia"]:checked').value;
    const per = book.querySelector('input[name="periodo"]:checked').value;
    window.open(wa(`Olá! Quero agendar um banho para o meu pet na ${dia}, no período da ${per}.`), '_blank', 'noopener');
  });


  /* ===== Frase rotativa do hero (para quando sai da tela ou a aba fica oculta) ===== */
  const rot = $('#rot');
  if (rot && !reduce) {
    const items = $$('span', rot); let i = 0, timer = null, visible = true;
    const step = () => {
      const cur = items[i]; i = (i + 1) % items.length; const nxt = items[i];
      cur.classList.add('out'); cur.classList.remove('on');
      setTimeout(() => cur.classList.remove('out'), 260);
      nxt.classList.add('on');
    };
    const run = () => { clearInterval(timer); if (visible && !document.hidden) timer = setInterval(step, 2800); };
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); }).observe(rot);
    document.addEventListener('visibilitychange', run);
  }

  /* Menu mobile (popover com origem no botão) */
  const toggle = $('#menuToggle'), menu = $('#mobileMenu');
  const setMenu = open => { menu.classList.toggle('open', open); toggle.setAttribute('aria-expanded', open); };
  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  $$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  document.addEventListener('click', e => { if (!menu.contains(e.target) && !toggle.contains(e.target)) setMenu(false); });

  /* Header: material escuro quando passa sobre seções escuras (apple-design §12) */
  const header = $('.site-header'), darkHits = new Set();
  const ho = new IntersectionObserver(es => {
    es.forEach(e => e.isIntersecting ? darkHits.add(e.target) : darkHits.delete(e.target));
    header.classList.toggle('on-dark', darkHits.size > 0);
  }, { rootMargin: '-46px 0px -94% 0px' });
  $$('.hero, .method, .changes, .final-panel').forEach(el => ho.observe(el));

  /* Botão flutuante: aparece quando o hero sai da tela */
  const fab = $('#fab');
  new IntersectionObserver(([e]) => fab.classList.toggle('show', !e.isIntersecting), { threshold: 0 }).observe($('#hero'));

  /* ===== Como funciona: passo ativo ↔ mensagens no celular ===== */
  const steps = $$('.step'), msgs = $$('#chat .msg'), chat = $('#chat'), view = $('#chatView'), rail = $('#rail');
  let current = -1;
  function setStep(i) {
    if (i === current) return;
    current = i;
    steps.forEach((s, k) => { s.classList.toggle('on', k === i); s.classList.toggle('done', k < i); });
    rail.style.transform = `scaleY(${(i + 1) / steps.length})`;
    let last = null;
    msgs.forEach(m => { const on = +m.dataset.s <= i; m.classList.toggle('hidden', !on); if (on) last = m; });
    // rola o chat só o suficiente para a última mensagem visível ficar à vista
    const offset = last ? Math.max(0, last.offsetTop + last.offsetHeight + 18 - view.clientHeight) : 0;
    chat.style.transform = `translateY(${-offset}px)`;
  }
  function initSteps() {
    if (!desktop.matches) { msgs.forEach(m => m.classList.remove('hidden')); chat.style.transform = ''; return; }
    msgs.forEach(m => m.classList.add('hidden'));
    current = -1; setStep(0);
  }
  const so = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting && desktop.matches) setStep(+e.target.dataset.step);
  }), { rootMargin: '-48% 0px -48% 0px' });
  steps.forEach(s => so.observe(s));
  initSteps();
  desktop.addEventListener('change', initSteps);

  /* ===== Método: segmented control com clip-path (emil: tabs com cor perfeita) ===== */
  const tabs = $$('#seg .seg-list:not(.active-copy) button'), copy = $('#seg .active-copy'), seg = $('#seg');
  const oldBox = $('#oldBox'), newBox = $('#newBox');
  const data = [
    ['Uber, caixa de transporte e trânsito','Você perde a manhã e ele chega já estressado. O banho começa no pior momento.','Buscamos e devolvemos na sua porta','Carro climatizado, só com ele dentro. Você não precisa sair de casa.'],
    ['Salão cheio, secadores e latidos','Barulho e cheiro de dezenas de animais deixam qualquer pet em alerta o tempo todo.','Um espaço silencioso só para ele','Ambiente calmo, secador de baixo ruído e nenhum outro animal na sala.'],
    ['Horas numa baia esperando a vez','O banho leva uma hora, mas ele passa a manhã inteira preso, esperando ser chamado.','Chegou, foi atendido','O horário é dele. Sem fila, sem baia e sem espera.'],
    ['Quem estiver livre no momento','Cada vez um profissional diferente, que não conhece o histórico do seu pet.','Sempre o mesmo profissional','Alguém que já conhece o jeitinho, as manias e a pele do seu pet.'],
    ['"Pode buscar, ele está pronto"','E você nunca sabe direito o que aconteceu lá dentro.','Entregue na porta, com recado','Fotos, vídeos e um recado contando como foi o dia dele.']
  ];
  function clipTo(btn, animate = true) {
    const c = copy.children[tabs.indexOf(btn)];
    const l = c.offsetLeft, r = copy.offsetWidth - (l + c.offsetWidth);
    if (!animate) copy.style.transition = 'none';
    copy.style.clipPath = `inset(0 ${r}px 0 ${l}px round 999px)`;
    if (!animate) { copy.offsetWidth; copy.style.transition = ''; }
  }
  let active = 0, swapTimer;
  function selectTab(i, focus) {
    if (i === active) return;
    active = i;
    tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; });
    clipTo(tabs[i]);
    if (focus) tabs[i].focus();
    const [ot, op, nt, np] = data[i];
    clearTimeout(swapTimer);
    if (reduce) { fill(); return; }
    oldBox.classList.add('out'); newBox.classList.add('out');
    swapTimer = setTimeout(() => { fill(); oldBox.classList.remove('out'); newBox.classList.remove('out'); }, 140);
    function fill(){ oldBox.innerHTML = `<h3>${ot}</h3><p>${op}</p>`; newBox.innerHTML = `<h3>${nt}</h3><p>${np}</p>`; }
  }
  tabs.forEach((t, k) => {
    t.tabIndex = k === 0 ? 0 : -1;
    t.addEventListener('click', () => selectTab(k));
    t.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') selectTab((active + 1) % tabs.length, true);
      if (e.key === 'ArrowLeft') selectTab((active - 1 + tabs.length) % tabs.length, true);
    });
  });
  const placeClip = () => clipTo(tabs[active], false);
  addEventListener('resize', placeClip);
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(placeClip);
  placeClip();

  /* ===== Antes e depois: slider por clip-path ===== */
  const ba = $('#ba'), after = $('.after', ba), handle = $('#baHandle');
  let pos = 50, dragging = false;
  function setPos(p) {
    pos = Math.min(100, Math.max(0, p));
    after.style.clipPath = `inset(0 0 0 ${pos}%)`;
    handle.style.transform = `translateX(${ba.clientWidth * pos / 100}px)`;
    ba.setAttribute('aria-valuenow', Math.round(pos));
  }
  const fromEvent = e => { const r = ba.getBoundingClientRect(); return (e.clientX - r.left) / r.width * 100; };
  ba.addEventListener('pointerdown', e => {
    if (dragging) return;                // proteção multi-toque
    dragging = true; ba.classList.add('dragging');
    ba.setPointerCapture(e.pointerId);   // continua mesmo se o dedo sair da área
    setPos(fromEvent(e));
  });
  ba.addEventListener('pointermove', e => { if (dragging) setPos(fromEvent(e)); });
  const end = () => { dragging = false; ba.classList.remove('dragging'); };
  ba.addEventListener('pointerup', end); ba.addEventListener('pointercancel', end);
  ba.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { setPos(pos - 5); e.preventDefault(); }
    if (e.key === 'ArrowRight') { setPos(pos + 5); e.preventDefault(); }
  });
  addEventListener('resize', () => setPos(pos));
  setPos(50);
  // dica única na direção do gesto quando o slider aparece pela primeira vez
  if (!reduce) {
    new IntersectionObserver(([e], o) => {
      if (!e.isIntersecting) return; o.disconnect();
      const t0 = performance.now(), dur = 1100;
      const ease = t => t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3) / 2;
      (function tick(now){
        if (dragging) return;
        const t = Math.min(1, (now - t0) / dur);
        setPos(50 + Math.sin(ease(t) * Math.PI) * 14);
        if (t < 1) requestAnimationFrame(tick);
      })(t0);
    }, { threshold: .6 }).observe(ba);
  }
  const imgB = $('.before', ba), imgA = $('.after', ba);
  const pets = {
    mel:  { name:'Mel, shih-tzu', serv:'Banho e tosa higiênica. Chegou depois de um passeio no parque e voltou para casa assim.', before:imgB.src, after:imgA.src },
    thor: { name:'Thor, golden', serv:'Banho e hidratação de pelagem. Uma manhã de terra no quintal, resolvida antes do almoço.', before:'assets/img/thor-antes.webp', after:'assets/img/thor-depois.webp' },
    luna: { name:'Luna, vira-lata', serv:'Banho e desembolo. Pelo preto que volta a brilhar, sem nenhuma hora de espera.', before:'assets/img/luna-antes.webp', after:'assets/img/luna-depois.webp' }
  };
  // pré-carrega para a troca não piscar
  Object.values(pets).forEach(p => { [p.before, p.after].forEach(src => { const i = new Image(); i.src = src; }); });
  let swapT;
  $$('.pet-pick button').forEach(b => b.addEventListener('click', () => {
    if (b.getAttribute('aria-pressed') === 'true') return;
    const p = pets[b.dataset.pet], k = b.dataset.pet;
    $$('.pet-pick button').forEach(x => x.setAttribute('aria-pressed', x === b));
    $('#petName').textContent = p.name; $('#petServ').textContent = p.serv;
    const nm = p.name.split(',')[0];
    const apply = () => {
      imgB.src = p.before; imgA.src = p.after;
      imgB.alt = `${nm} antes do banho, com o pelo sujo de terra`;
      imgA.alt = `${nm} depois do banho, com o pelo limpo e escovado`;
      Promise.all([imgB.decode(), imgA.decode()]).catch(() => {}).then(() => ba.classList.remove('swapping'));
    };
    clearTimeout(swapT);
    if (reduce) { apply(); return; }
    ba.classList.add('swapping');
    swapT = setTimeout(apply, 180);
  }));

  /* ===== FAQ: acordeão (altura + opacidade, 220ms) ===== */
  $$('.qa').forEach(q => {
    const b = $('button', q);
    b.addEventListener('click', () => {
      const open = q.dataset.open !== 'true';
      q.dataset.open = open; b.setAttribute('aria-expanded', open);
    });
  });

  $('#year').textContent = new Date().getFullYear();

  /* ===== Janelas legais ===== */
  const dlgs = { privacidade: $('#dlg-privacidade'), termos: $('#dlg-termos'), sobre: $('#dlg-sobre') };
  const clearHash = () => { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} };
  function openLegal(name, anchor) {
    const d = dlgs[name]; if (!d) return;
    Object.values(dlgs).forEach(x => x.open && x.close());
    d.showModal();
    const body = $('.dlg-body', d);
    body.scrollTop = 0;
    if (anchor) { const el = $('#' + anchor, d); if (el) body.scrollTop = el.offsetTop - body.offsetTop - 12; }
    try { history.replaceState(null, '', '#' + name); } catch (e) {}
  }
  Object.values(dlgs).forEach(d => {
    d.addEventListener('close', clearHash);
    d.addEventListener('click', e => {
      const g = e.target.closest('[data-goto]');
      if (g) { e.preventDefault(); d.close(); const t = $(g.dataset.goto); if (t) setTimeout(() => t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }), 60); return; }
      if (e.target.closest('[data-close]')) { e.preventDefault(); d.close(); return; }
      if (e.target === d && !d.classList.contains('page')) d.close();
    });
  });

  /* ===== Cookies e medição: nada de rastreamento sem aceite ===== */
  // Para ligar: preencha os IDs (ex.: ga4: "G-XXXXXXXXXX", metaPixel: "1234567890").
  // Com os dois vazios, nenhum script externo é carregado e o aviso não aparece.
  const TRACK = { ga4: "", metaPixel: "" };
  const CK = 'patanhia-cookies';
  const hasTracking = !!(TRACK.ga4 || TRACK.metaPixel);
  const getChoice = () => { try { return JSON.parse(localStorage.getItem(CK) || 'null'); } catch (e) { return null; } };
  const setChoice = on => { try { localStorage.setItem(CK, JSON.stringify({ medicao: on, em: new Date().toISOString().slice(0, 10) })); } catch (e) {} };
  let trackingOn = false;

  function loadTracking() {
    if (trackingOn || !hasTracking) return;
    trackingOn = true;
    if (TRACK.ga4) {
      const s = document.createElement('script');
      s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(TRACK.ga4);
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { dataLayer.push(arguments); };
      gtag('js', new Date()); gtag('config', TRACK.ga4, { anonymize_ip: true });
    }
    if (TRACK.metaPixel) {
      (function (f, b, e, v, n, t, s) {
        if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
        if (!f._fbq) f._fbq = n; n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
        t = b.createElement(e); t.async = true; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
      })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
      fbq('init', TRACK.metaPixel); fbq('track', 'PageView');
    }
  }
  const track = name => {
    if (!trackingOn) return;
    if (window.gtag) gtag('event', name);
    if (window.fbq) fbq('track', 'Contact');
  };
  document.addEventListener('click', e => { if (e.target.closest('.js-wa')) track('clique_whatsapp'); });
  ['#askForm', '#book'].forEach(sel => { const f = $(sel); if (f) f.addEventListener('submit', () => track('agendar_whatsapp')); });

  const bar = $('#cookie');
  function showBar() {
    bar.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => bar.classList.add('in')));
    $('[data-cookie="aceitar"]', bar).focus({ preventScroll: true });
  }
  function hideBar() {
    bar.classList.remove('in');
    setTimeout(() => { bar.hidden = true; }, reduce ? 0 : 260);
  }
  $$('[data-cookie]', bar).forEach(b => b.addEventListener('click', () => {
    const on = b.dataset.cookie === 'aceitar';
    const wasOn = trackingOn;
    setChoice(on); hideBar();
    if (on) loadTracking(); else if (wasOn) location.reload();
  }));
  $$('[data-cookie-open]').forEach(b => { b.hidden = !hasTracking; b.addEventListener('click', () => { Object.values(dlgs).forEach(x => x.open && x.close()); showBar(); }); });

  if (hasTracking) {
    const c = getChoice();
    if (c && c.medicao) loadTracking();
    else if (!c) setTimeout(showBar, reduce ? 0 : 900);
  }

  /* Links para as janelas (rodapé, avisos dos formulários, aviso de cookies) */
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-legal]'); if (!a) return;
    e.preventDefault();
    const k = a.dataset.legal;
    if (k === 'cookies') { hasTracking ? showBar() : openLegal('privacidade', 'priv-cookies'); }
    else if (k === 'privacidade-cookies') openLegal('privacidade', 'priv-cookies');
    else openLegal(k);
  });
  const fromHash = () => { const h = location.hash.slice(1); if (dlgs[h]) openLegal(h); else if (h === 'cookies') openLegal('privacidade', 'priv-cookies'); };
  addEventListener('hashchange', fromHash); fromHash();


  /* ===== Formulário de agendamento → mensagem pronta no WhatsApp ===== */
  const cform = $('#cform');
  if (cform) {
    (function fillDays() {
      const out = []; const d = new Date(); d.setHours(12, 0, 0, 0);
      while (out.length < 6) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0) out.push(new Date(d)); }
      const fmt = x => String(x.getDate()).padStart(2, '0') + '/' + String(x.getMonth() + 1).padStart(2, '0');
      const sel = $('#c-dia');
      out.forEach(x => {
        const o = document.createElement('option');
        o.value = WD[x.getDay()] + ' (' + fmt(x) + ')';
        o.textContent = WS[x.getDay()] + ', ' + fmt(x);
        sel.appendChild(o);
      });
    })();
    const clean = v => String(v || '').trim().replace(/\s+/g, ' ');
    $$('input[type=radio]', cform).forEach(r => r.addEventListener('change', () => {
      const g = r.closest('fieldset'); g.classList.remove('bad'); const er = $('.err', g); if (er) er.hidden = true;
    }));
    cform.addEventListener('submit', e => {
      e.preventDefault();
      const f = new FormData(cform);
      const faltando = ['porte', 'vacinas'].map(n => $(`[data-group="${n}"]`, cform)).filter(g => !f.get(g.dataset.group));
      $$('[data-group]', cform).forEach(g => { const bad = faltando.includes(g); g.classList.toggle('bad', bad); const er = $('.err', g); if (er) er.hidden = !bad; });
      if (faltando.length) {
        const g = faltando[0]; $('input', g).focus({ preventScroll: true });
        g.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
        return;
      }
      const nome = clean(f.get('nome')), pet = clean(f.get('pet')), raca = clean(f.get('raca')), bairro = clean(f.get('bairro'));
      const dia = clean(f.get('dia')), periodo = f.get('periodo') || 'tanto faz', obs = clean(f.get('obs'));
      const linhas = [
        'Olá! Vim pelo site da Patanhia e quero agendar um atendimento.',
        '',
        `*Tutor:* ${nome}`,
        `*Cão:* ${pet}${raca ? ' (' + raca + ')' : ''}, porte ${f.get('porte')}`,
        `*Serviço:* ${f.get('servico')}`,
        `*Bairro:* ${bairro}`,
        dia ? `*Dia e período:* ${dia}, ${periodo}` : `*Dia:* ainda não sei, *período:* ${periodo}`,
        `*Vacinas em dia:* ${f.get('vacinas')}`
      ];
      if (obs) linhas.push(`*Observações:* ${obs}`);
      linhas.push('', 'Pode me mandar os horários livres?');
      const url = wa(linhas.join('\n'));
      const ok = $('#cform-ok'); $('#cform-link').href = url; ok.hidden = false;
      window.open(url, '_blank', 'noopener');
      track('agendar_whatsapp');
    });
  }

})();
