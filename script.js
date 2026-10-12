/* ==========================================================
   REVICA — landing page interactions
   ========================================================== */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(pointer: fine)').matches;
  const wait = (ms) => new Promise((r) => setTimeout(r, reduceMotion ? 0 : ms));

  // localStorage can throw (private mode, blocked storage) — never let it break the page
  const store = {
    get(key, fallback) {
      try { const v = localStorage.getItem('revica:' + key); return v === null ? fallback : JSON.parse(v); }
      catch { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem('revica:' + key, JSON.stringify(value)); } catch { /* ignore */ }
    },
    remove(key) {
      try { localStorage.removeItem('revica:' + key); } catch { /* ignore */ }
    },
  };

  /* ---------- hero: split "remembered." into letters ---------- */
  const word = $('#remembered');
  if (word) {
    const text = word.textContent;
    const tones = ['', 'is-pink', 'is-blue'];
    word.innerHTML = `<span class="sr-only">${text}</span>` + [...text]
      .map((c, i) => `<span class="ch ${tones[i % 3]}" style="--i:${i + 11}" aria-hidden="true">${c}</span>`)
      .join('');
    word.removeAttribute('aria-label');
  }

  /* ---------- hero: draggable verb stickers (positions remembered) ---------- */
  const stickerBox = $('#stickers');
  const stickers = $$('.sticker', stickerBox);
  const defaults = {};
  stickers.forEach((el, i) => {
    el.style.setProperty('--d', i);
    defaults[el.dataset.id] = { x: el.style.getPropertyValue('--x'), y: el.style.getPropertyValue('--y') };
  });

  const saved = store.get('stickers', null);
  if (saved) {
    stickers.forEach((el) => {
      const p = saved[el.dataset.id];
      if (p) { el.style.setProperty('--x', p.x); el.style.setProperty('--y', p.y); }
    });
  }

  const saveStickers = () => {
    const out = {};
    stickers.forEach((el) => {
      out[el.dataset.id] = { x: el.style.getPropertyValue('--x'), y: el.style.getPropertyValue('--y') };
    });
    store.set('stickers', out);
  };

  let topZ = 2;
  stickers.forEach((el) => {
    let start = null;
    el.addEventListener('pointerdown', (e) => {
      const box = stickerBox.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      start = { dx: e.clientX - r.left, dy: e.clientY - r.top, box, moved: false };
      el.setPointerCapture(e.pointerId);
      el.classList.add('is-dragging');
      el.style.zIndex = ++topZ;
    });
    el.addEventListener('pointermove', (e) => {
      if (!start) return;
      const { box, dx, dy } = start;
      const x = ((e.clientX - dx - box.left) / box.width) * 100;
      const y = ((e.clientY - dy - box.top) / box.height) * 100;
      const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
      el.style.setProperty('--x', clamp(x, -12, 88).toFixed(2) + '%');
      el.style.setProperty('--y', clamp(y, -6, 94).toFixed(2) + '%');
      start.moved = true;
    });
    const end = () => {
      if (!start) return;
      if (start.moved) saveStickers();
      start = null;
      el.classList.remove('is-dragging');
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);

    // keyboard nudging for accessibility
    el.addEventListener('keydown', (e) => {
      const step = e.shiftKey ? 5 : 1.5;
      const move = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
      if (!move) return;
      e.preventDefault();
      const x = parseFloat(el.style.getPropertyValue('--x')) + move[0];
      const y = parseFloat(el.style.getPropertyValue('--y')) + move[1];
      el.style.setProperty('--x', x.toFixed(2) + '%');
      el.style.setProperty('--y', y.toFixed(2) + '%');
      saveStickers();
    });
  });

  $('#resetStickers')?.addEventListener('click', () => {
    stickers.forEach((el) => {
      const d = defaults[el.dataset.id];
      el.style.setProperty('--x', d.x);
      el.style.setProperty('--y', d.y);
    });
    store.remove('stickers');
  });

  /* ---------- hero: subtle tilt / parallax ---------- */
  const art = $('#heroArt');
  const frame = $('#heroFrame');
  if (art && frame && finePointer && !reduceMotion) {
    const img = $('img', frame);
    art.addEventListener('pointermove', (e) => {
      const r = art.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      frame.style.setProperty('--ry', `${nx * 6}deg`);
      frame.style.setProperty('--rx', `${-ny * 6}deg`);
      img.style.setProperty('--px', `${-nx * 14}px`);
      img.style.setProperty('--py', `${-ny * 14}px`);
    });
    art.addEventListener('pointerleave', () => {
      ['--rx', '--ry'].forEach((p) => frame.style.setProperty(p, '0deg'));
      ['--px', '--py'].forEach((p) => img.style.setProperty(p, '0px'));
    });
  }

  /* ---------- marquee: duplicate content for a seamless loop ---------- */
  const track = $('#marquee');
  if (track) track.innerHTML += track.innerHTML;

  /* ---------- nav: solid on scroll + current chapter ---------- */
  const nav = $('#nav');
  const chapterNum = $('#chapterNum');
  const chapterName = $('#chapterName');
  const onScroll = () => nav.classList.toggle('is-solid', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const chapters = $$('[data-chapter]');
  const chapterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      chapterNum.textContent = el.dataset.chapter;
      chapterName.textContent = el.dataset.name;
      if (el.dataset.chapter !== '00') store.set('lastChapter', { id: el.id, num: el.dataset.chapter, name: el.dataset.name });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  chapters.forEach((c) => chapterObserver.observe(c));

  /* ---------- scroll reveals (staggered among siblings) ---------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach((el) => {
    const siblings = $$(':scope > .reveal', el.parentElement);
    el.style.setProperty('--delay', `${Math.max(0, siblings.indexOf(el)) * 90}ms`);
    revealObserver.observe(el);
  });

  /* ---------- 02: six verbs ---------- */
  const verbWord = $('#verbWord');
  const verbObj = $('#verbObj');
  const verbs = $$('.verb');
  const setVerb = (el) => {
    if (verbWord.textContent === el.dataset.verb) return;
    verbWord.textContent = el.dataset.verb;
    verbObj.textContent = el.dataset.obj;
    verbWord.classList.remove('swap');
    void verbWord.offsetWidth; // restart animation
    verbWord.classList.add('swap');
    const accent = { blue: 'var(--peri)', pink: 'var(--pink)', lime: 'var(--lime)' }[el.dataset.accent];
    verbWord.style.color = accent;
  };
  let hoveringVerbs = false;
  verbs.forEach((el) => {
    el.tabIndex = 0;
    el.addEventListener('pointerenter', () => { hoveringVerbs = true; setVerb(el); });
    el.addEventListener('pointerleave', () => { hoveringVerbs = false; });
    el.addEventListener('focus', () => setVerb(el));
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });
  if (!reduceMotion) {
    let vi = 0;
    setInterval(() => {
      if (hoveringVerbs || document.hidden) return;
      vi = (vi + 1) % verbs.length;
      setVerb(verbs[vi]);
    }, 2400);
  }

  /* ---------- 03: AI agent demo ---------- */
  const AR_DIGITS = (s) => s.replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);
  const AGENT = {
    en: {
      hello: [`Marhaba — I'm your store's agent. I read your orders, leads and WhatsApp chats. Ask me anything.`],
      next: 'Next step',
      note: 'Sample data — your agent runs on your own.',
      prompts: [
        {
          q: 'What sold best this week?',
          a: ['', { b: 'Medjool 1kg boxes' }, ' led the week — 412 orders, up 18% on last week. Sukkari gift packs came second.'],
          bars: [['Medjool 1kg', 412], ['Sukkari gift', 268], ['Ajwa 500g', 191], ['Mixed tray', 140]],
          step: 'Restock Medjool 1kg before Thursday — at this pace it runs out in 4 days.',
        },
        {
          q: "Send me today's report",
          a: ["Here's today, as of 18:00. ", { b: 'Two WhatsApp orders' }, ' are still waiting for confirmation.'],
          stats: [['38', 'orders'], ['9', 'new leads'], ['2m', 'avg reply']],
          step: "I'll send this to your WhatsApp every evening at 18:00.",
        },
        {
          q: 'Qualify the newest lead',
          a: ['A ', { b: 'hotel group in Riyadh' }, ' — 3 properties, asking for bulk gift boxes before Ramadan. High intent.'],
          score: 86,
          step: "I've drafted a reply with wholesale pricing and booked a follow-up for 10:00.",
        },
      ],
    },
    ar: {
      hello: ['مرحباً — أنا وكيل متجرك. أقرأ طلباتك وعملاءك ومحادثات واتساب. اسألني أي شيء.'],
      next: 'الخطوة التالية',
      note: 'بيانات تجريبية — وكيلك يعمل على بياناتك أنت.',
      prompts: [
        {
          q: 'ما الأكثر مبيعاً هذا الأسبوع؟',
          a: [{ b: 'علب المجهول ١ كغ' }, ' تصدّرت الأسبوع — ٤١٢ طلباً، بزيادة ١٨٪ عن الأسبوع الماضي. علب السكري للهدايا في المرتبة الثانية.'],
          bars: [['مجهول ١ كغ', 412], ['سكري هدايا', 268], ['عجوة ٥٠٠غ', 191], ['تشكيلة', 140]],
          step: 'أعد تعبئة مخزون المجهول ١ كغ قبل الخميس — بهذا المعدل سينفد خلال ٤ أيام.',
        },
        {
          q: 'أرسل لي تقرير اليوم',
          a: ['هذا تقرير اليوم حتى الساعة ١٨:٠٠. ', { b: 'طلبان عبر واتساب' }, ' بانتظار التأكيد.'],
          stats: [['٣٨', 'طلباً'], ['٩', 'عملاء جدد'], ['٢د', 'متوسط الرد']],
          step: 'سأرسل لك هذا التقرير على واتساب كل مساء الساعة ١٨:٠٠.',
        },
        {
          q: 'قيّم آخر عميل محتمل',
          a: [{ b: 'مجموعة فنادق في الرياض' }, ' — ٣ فروع، تطلب علب هدايا بالجملة قبل رمضان. نية شراء عالية.'],
          score: 86,
          step: 'جهّزت مسودة رد بأسعار الجملة وحجزت موعد متابعة الساعة ١٠:٠٠.',
        },
      ],
    },
  };

  const agentWin = $('#agentWindow');
  const agentLog = $('#agentLog');
  const agentPrompts = $('#agentPrompts');
  const agentNote = $('#agentNote');
  let lang = 'en';
  let runId = 0;

  const scrollLog = () => { agentLog.scrollTop = agentLog.scrollHeight; };

  async function stream(el, parts, id) {
    for (const part of parts) {
      const isBold = typeof part === 'object';
      const text = isBold ? part.b : part;
      const node = isBold ? document.createElement('strong') : document.createTextNode('');
      el.appendChild(node);
      const step = reduceMotion ? text.length : 2;
      for (let i = 0; i < text.length; i += step) {
        if (id !== runId) return false;
        node.textContent = text.slice(0, i + step);
        scrollLog();
        await wait(16);
      }
    }
    return id === runId;
  }

  function addMsg(kind) {
    const m = document.createElement('div');
    m.className = `msg msg--${kind}`;
    agentLog.appendChild(m);
    scrollLog();
    return m;
  }

  async function botSay(parts, id, extra) {
    const typing = addMsg('bot');
    typing.classList.add('typing');
    typing.innerHTML = '<i></i><i></i><i></i>';
    await wait(750);
    if (id !== runId) return;
    typing.remove();
    const m = addMsg('bot');
    const body = document.createElement('div');
    m.appendChild(body);
    if (!(await stream(body, parts, id))) return;
    if (extra) await extra(m, id);
  }

  function renderBars(m, rows) {
    const max = Math.max(...rows.map((r) => r[1]));
    const wrap = document.createElement('div');
    wrap.className = 'bars';
    wrap.innerHTML = rows.map(([label, v]) => `
      <div class="bar"><span>${label}</span>
        <span class="bar__track"><span class="bar__fill" data-w="${(v / max) * 100}"></span></span>
        <span class="bar__v">${lang === 'ar' ? AR_DIGITS(String(v)) : v}</span></div>`).join('');
    m.appendChild(wrap);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      $$('.bar__fill', wrap).forEach((f) => { f.style.width = f.dataset.w + '%'; });
    }));
  }

  function renderStats(m, rows) {
    const wrap = document.createElement('div');
    wrap.className = 'stats';
    wrap.innerHTML = rows.map(([v, l]) => `<div class="stat"><b>${v}</b><span>${l}</span></div>`).join('');
    m.appendChild(wrap);
  }

  function renderScore(m, score) {
    const wrap = document.createElement('div');
    wrap.className = 'score';
    const label = lang === 'ar' ? 'تقييم العميل من ١٠٠' : 'Lead score out of 100';
    wrap.innerHTML = `<div class="score__ring"><span>${lang === 'ar' ? AR_DIGITS(String(score)) : score}</span></div><span>${label}</span>`;
    m.appendChild(wrap);
    requestAnimationFrame(() => requestAnimationFrame(() => $('.score__ring', wrap).style.setProperty('--p', score)));
  }

  async function ask(p) {
    const id = ++runId;
    $$('.prompt', agentPrompts).forEach((b) => { b.disabled = true; });
    addMsg('user').textContent = p.q;
    await wait(250);
    await botSay(p.a, id, async (m) => {
      if (p.bars) renderBars(m, p.bars);
      if (p.stats) renderStats(m, p.stats);
      if (p.score) renderScore(m, p.score);
      scrollLog();
      await wait(500);
      const next = document.createElement('div');
      next.className = 'msg__next';
      next.innerHTML = `<b>${AGENT[lang].next}</b>`;
      m.appendChild(next);
      await stream(next, [p.step], id);
    });
    if (id === runId) $$('.prompt', agentPrompts).forEach((b) => { b.disabled = false; });
  }

  function setLang(next) {
    lang = next;
    runId++;
    agentWin.dir = lang === 'ar' ? 'rtl' : 'ltr';
    agentWin.lang = lang;
    $$('.lang__btn').forEach((b) => {
      const on = b.dataset.lang === lang;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on);
    });
    agentLog.innerHTML = '';
    agentNote.textContent = AGENT[lang].note;
    agentPrompts.innerHTML = '';
    AGENT[lang].prompts.forEach((p) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'prompt';
      b.textContent = p.q;
      b.addEventListener('click', () => ask(p));
      agentPrompts.appendChild(b);
    });
    const id = runId;
    botSay(AGENT[lang].hello, id);
  }

  $$('.lang__btn').forEach((b) => b.addEventListener('click', () => b.dataset.lang !== lang && setLang(b.dataset.lang)));

  // start the demo the first time it scrolls into view
  const agentEl = $('#agent');
  let agentStarted = false;
  new IntersectionObserver((entries, obs) => {
    if (!entries[0].isIntersecting || agentStarted) return;
    agentStarted = true;
    obs.disconnect();
    setLang('en');
    setTimeout(() => {
      const first = $('.prompt', agentPrompts);
      if (first && !agentLog.querySelector('.msg--user')) first.click();
    }, reduceMotion ? 0 : 2600);
  }, { threshold: 0.35 }).observe(agentEl);

  /* ---------- 04: projects accordion + cursor preview ---------- */
  const projects = $$('.project');
  projects.forEach((p) => {
    const row = $('.project__row', p);
    row.addEventListener('click', () => {
      const open = !p.classList.contains('is-open');
      projects.forEach((o) => { o.classList.remove('is-open'); $('.project__row', o).setAttribute('aria-expanded', 'false'); });
      p.classList.toggle('is-open', open);
      row.setAttribute('aria-expanded', open);
    });
  });

  const peek = $('#peek');
  if (peek && finePointer) {
    const peekUrl = $('#peekUrl');
    const peekName = $('#peekName');
    const peekScreen = $('#peekScreen');
    const accents = { blue: 'var(--blue)', pink: 'var(--pink)', lime: 'var(--lime)' };
    projects.forEach((p) => {
      const row = $('.project__row', p);
      row.addEventListener('pointerenter', () => {
        peekUrl.textContent = p.dataset.url;
        peekName.textContent = $('.project__name', p).textContent;
        peekScreen.style.setProperty('--accent', accents[p.dataset.accent]);
        peek.classList.add('is-on');
      });
      row.addEventListener('pointerleave', () => peek.classList.remove('is-on'));
      row.addEventListener('pointermove', (e) => {
        const x = Math.min(e.clientX + 28, innerWidth - 360);
        peek.style.setProperty('--tx', `${x}px`);
        peek.style.setProperty('--ty', `${e.clientY - 120}px`);
      });
    });
  }

  /* ---------- contact: background drift ---------- */
  const contact = $('#contact');
  const contactImg = $('.contact__bg img');
  if (contact && contactImg && !reduceMotion) {
    addEventListener('scroll', () => {
      const r = contact.getBoundingClientRect();
      if (r.top > innerHeight || r.bottom < 0) return;
      const progress = 1 - r.top / innerHeight;
      contactImg.style.setProperty('--cy', `${progress * 30}px`);
    }, { passive: true });
  }

  /* ---------- memory: "built to be remembered" ---------- */
  const visits = store.get('visits', 0) + 1;
  const last = store.get('lastChapter', null);
  store.set('visits', visits);

  const memoryLine = $('#memoryLine');
  if (memoryLine) {
    memoryLine.textContent = visits === 1
      ? 'First visit — nice to meet you.'
      : `Visit no. ${visits}. We remember.`;
  }

  const toast = $('#toast');
  if (visits > 1 && last && last.id && toast) {
    $('#toastText').textContent = `Welcome back. Last time you stopped at ${last.num} — ${last.name}.`;
    const jump = $('#toastJump');
    jump.href = `#${last.id}`;
    const hide = () => { toast.classList.remove('is-on'); setTimeout(() => { toast.hidden = true; }, 500); };
    jump.addEventListener('click', hide);
    $('#toastClose').addEventListener('click', hide);
    setTimeout(() => {
      toast.hidden = false;
      requestAnimationFrame(() => toast.classList.add('is-on'));
    }, 1800);
    setTimeout(hide, 14000);
  }
})();
