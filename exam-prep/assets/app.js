/* Econometrics exam-prep app: hash router + views. No build step. */
(function () {
  'use strict';
  const C = window.COURSE;
  const CH = C.chapters.slice().sort((a, b) => a.num - b.num);
  const CW = C.courseworks;
  const BANK = C.bank;
  const chById = Object.fromEntries(CH.map(c => [c.id, c]));
  const cwById = Object.fromEntries(CW.map(c => [c.id, c]));
  const qById = Object.fromEntries(BANK.map(q => [q.id, q]));

  /* ------------------------------------------------------------ utils */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const stripHtml = (() => { const d = document.createElement('div'); return s => { d.innerHTML = s || ''; return (d.textContent || '').replace(/\s+/g, ' ').trim(); }; })();
  const fmtTime = s => { s = Math.max(0, Math.round(s)); const m = Math.floor(s / 60), r = s % 60; return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r; };
  const ago = ts => { const s = (Date.now() - ts) / 1000; if (s < 60) return 'just now'; if (s < 3600) return Math.floor(s / 60) + ' min ago'; if (s < 86400) return Math.floor(s / 3600) + ' h ago'; return Math.floor(s / 86400) + ' d ago'; };
  const icon = name => `<svg class="ico" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  const diffLabel = d => ['', 'Easy', 'Medium', 'Hard'][d] || '';
  const typeLabel = t => ({ mcq: 'Multiple choice', tf: 'True / False', num: 'Numerical', short: 'Short answer' }[t]);

  /* ------------------------------------------------------------ storage */
  const KEY = 'ecmt-progress-v1';
  const blank = () => ({ theme: null, chapters: {}, cw: {}, quiz: {}, chapterQuiz: {}, exams: [], examActive: null, cards: {}, recent: [], topics: {}, tq: {} });
  let ST;
  try { ST = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { ST = blank(); }
  let saveT = null;
  function save(now) { clearTimeout(saveT); const f = () => { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) { console.warn('save failed', e); } }; if (now) f(); else saveT = setTimeout(f, 150); }
  window.addEventListener('beforeunload', () => save(true));
  const chState = id => (ST.chapters[id] = ST.chapters[id] || { sections: {}, done: false, visited: 0 });
  function pushRecent(label, href, kind) {
    ST.recent = [{ label, href, kind, ts: Date.now() }].concat(ST.recent.filter(r => r.href !== href)).slice(0, 8); save();
  }
  function recordAnswer(q, ok) {
    const r = ST.quiz[q.id] = ST.quiz[q.id] || { n: 0, c: 0 };
    r.n++; if (ok) r.c++; r.last = ok; r.ts = Date.now(); save();
  }

  /* ------------------------------------------------------------ chapter derived data */
  const lessonsOf = ch => (C.lessons || {})[ch.id] || null;
  const looseSections = ch => { const L = lessonsOf(ch); if (!L) return ch.sections; const used = new Set(L.topics.flatMap(t => t.secs)); return ch.sections.filter(s => !used.has(s.id)); };
  const topicDone = (ch, t) => !!ST.topics[ch.id + '/' + t.id];
  const anchorList = ch => {
    const L = lessonsOf(ch);
    const a = [['overview', 'Overview'], ['objectives', 'Learning objectives']];
    if (L) { if (L.prereq) a.push(['prereq', 'Before you start']); L.topics.forEach((t, k) => a.push(['t-' + t.id, `${ch.num}.${k + 1} ${t.title}`, t])); }
    looseSections(ch).forEach(s => a.push(['sec-' + s.id, s.title]));
    a.push(['definitions', 'Key definitions'], ['formulas', 'Formula guide'], ['examples', L ? 'More examples (slides)' : 'Worked examples'], ['practice', L ? 'Quick review questions' : 'Practice problems'], ['mistakes', 'Common mistakes'], ['summary', 'Summary'], ['memorize', 'Memorize'], ['quiz', 'Chapter quiz']);
    return a;
  };
  function chProgress(ch) {
    const s = ST.chapters[ch.id]; if (s && s.done) return 100;
    const L = lessonsOf(ch);
    const seen = s ? ch.sections.filter(x => s.sections[x.id]).length / ch.sections.length : 0;
    const qz = ST.chapterQuiz[ch.id] ? 1 : 0;
    if (L) { const td = L.topics.filter(t => topicDone(ch, t)).length / L.topics.length; return Math.min(L.topics.length && td === 1 ? 100 : 95, Math.round(60 * td + 25 * seen + 15 * qz)); }
    if (!s) return 0;
    return Math.min(95, Math.round(80 * seen + 20 * qz));
  }
  function cwTaskCount(cw) { return cw.tasks.length; }
  function cwDone(cw) { return cw.tasks.filter(t => ST.cw[cw.id + '/' + t.id]).length; }

  /* ------------------------------------------------------------ math + viz */
  function typeset(root) {
    if (window.renderMathInElement) {
      try { window.renderMathInElement(root, { delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }], throwOnError: false, ignoredClasses: ['no-math'] }); } catch (e) { console.warn(e); }
    }
  }
  function vizGuides(root) {
    const G = C.vizGuide || {};
    root.querySelectorAll('[data-viz]').forEach(el => {
      const g = G[el.dataset.viz]; if (!g || (el.nextElementSibling && el.nextElementSibling.classList.contains('vg'))) return;
      const d = document.createElement('details'); d.className = 'vg'; d.open = true;
      d.innerHTML = `<summary>How to read this graph</summary><div class="vg-body"><p><b>What it shows:</b> ${g.what}</p><ul><li><b>Horizontal axis (x):</b> ${g.x}</li><li><b>Vertical axis (y):</b> ${g.y}</li><li><b>Curves, bars and points:</b> ${g.curves}</li><li><b>Move the controls:</b> ${g.change}</li></ul><p class="vg-exam"><b>In the exam:</b> ${g.exam}</p></div>`;
      el.insertAdjacentElement('afterend', d);
    });
  }
  function enhance(root) { vizGuides(root); typeset(root); if (window.mountViz) window.mountViz(root); }

  /* ------------------------------------------------------------ theme */
  function applyTheme() {
    const t = ST.theme || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', t);
    const b = $('#themeBtn'); if (b) { b.innerHTML = icon(t === 'dark' ? 'sun' : 'moon'); b.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'); b.title = b.getAttribute('aria-label'); }
  }

  /* ------------------------------------------------------------ sidebar */
  function renderSidebar() {
    const r = parse(); const cur = '#/' + r.parts.join('/');
    const link = (href, label, ic, extra = '') => `<a href="${href}" class="nav-link${cur === href || (href !== '#/' && cur.startsWith(href + '/')) ? ' active' : ''}">${icon(ic)}<span>${label}</span>${extra}</a>`;
    $('#sidebar').innerHTML = `
      <div class="brand"><a href="#/"><span class="brand-mark">β̂</span><span><b>Econometrics</b><small>Exam Prep · Fall 2026</small></span></a></div>
      <nav>
        ${link('#/', 'Dashboard', 'home')}
        <div class="nav-group">Learn</div>
        ${link('#/chapters', 'All chapters', 'book')}
        <div class="nav-chapters">${CH.map(c => { const p = chProgress(c); return `<a href="#/chapter/${c.id}" class="nav-ch${cur === '#/chapter/' + c.id ? ' active' : ''}"><span class="num">${c.num}</span><span class="t">${esc(c.short)}${c.supplementary ? ' <em class="pill tiny">supp.</em>' : ''}</span><span class="ring" style="--p:${p}" title="${p}% complete"></span></a>`; }).join('')}</div>
        ${link('#/courseworks', 'Course Works', 'clipboard', `<span class="count">${CW.reduce((a, c) => a + cwDone(c), 0)}/${CW.reduce((a, c) => a + cwTaskCount(c), 0)}</span>`)}
        <div class="nav-group">Exam preparation</div>
        ${link('#/practice', 'Practice by chapter', 'target')}
        ${link('#/exam', 'Mock exam', 'timer', ST.examActive ? '<span class="dot-live" title="Exam in progress"></span>' : '')}
        ${link('#/flashcards', 'Flashcards', 'cards')}
        ${link('#/revision', 'Quick revision', 'bolt')}
        <div class="nav-group">About</div>
        ${link('#/coverage', 'Coverage & source notes', 'check')}
      </nav>`;
  }

  /* ------------------------------------------------------------ router */
  function parse() {
    const h = location.hash.replace(/^#/, '') || '/';
    const [path, qs] = h.split('?');
    return { parts: path.split('/').filter(Boolean), params: new URLSearchParams(qs || '') };
  }
  let cleanup = [];
  function onCleanup(f) { cleanup.push(f); }
  function render() {
    cleanup.forEach(f => { try { f(); } catch (e) { } }); cleanup = [];
    const { parts, params } = parse();
    const view = $('#view');
    const r = parts[0] || '';
    let title = 'Dashboard';
    try {
      if (!r) title = viewDashboard(view);
      else if (r === 'chapters') title = viewChapters(view);
      else if (r === 'chapter' && chById[parts[1]]) title = viewChapter(view, chById[parts[1]], params);
      else if (r === 'courseworks') title = viewCourseworks(view);
      else if (r === 'coursework' && cwById[parts[1]]) title = viewCoursework(view, cwById[parts[1]], params);
      else if (r === 'practice') title = viewPractice(view, parts[1], params);
      else if (r === 'exam') title = viewExam(view, params);
      else if (r === 'flashcards') title = viewFlashcards(view, params);
      else if (r === 'revision') title = viewRevision(view, params);
      else if (r === 'search') title = viewSearch(view, params);
      else if (r === 'coverage') title = viewCoverage(view);
      else { view.innerHTML = `<div class="empty"><h1>Page not found</h1><p><a href="#/">Back to the dashboard</a></p></div>`; title = 'Not found'; }
    } catch (e) { console.error(e); view.innerHTML = `<div class="callout warn">Something went wrong rendering this page: ${esc(e.message)}</div>`; }
    document.title = title + ' · Econometrics Exam Prep';
    enhance(view);
    renderSidebar();
    document.body.classList.remove('nav-open');
    const target = params.get('s');
    if (target) { requestAnimationFrame(() => { const el = document.getElementById(target); if (el) { if (el.tagName === 'DETAILS') el.open = true; el.scrollIntoView({ block: 'start' }); el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 1800); } }); }
    else window.scrollTo(0, 0);
    const si = $('#searchInput'); if (si && r !== 'search') si.value = '';
  }

  /* ================================================================ DASHBOARD */
  function viewDashboard(v) {
    const chDone = CH.filter(c => ST.chapters[c.id] && ST.chapters[c.id].done).length;
    const avgProg = Math.round(CH.reduce((a, c) => a + chProgress(c), 0) / CH.length);
    const cwT = CW.reduce((a, c) => a + cwTaskCount(c), 0), cwD = CW.reduce((a, c) => a + cwDone(c), 0);
    const qs = Object.values(ST.quiz); const att = qs.reduce((a, r) => a + r.n, 0), cor = qs.reduce((a, r) => a + r.c, 0);
    const best = ST.exams.length ? Math.max(...ST.exams.map(e => e.pct)) : null;
    const weak = weakTopics().slice(0, 6);
    const exams = ST.exams.slice(-10);
    const allT = CH.flatMap(c => { const L = lessonsOf(c); return L ? L.topics.map(t => [c, t]) : []; });
    const tDone = allT.filter(([c, t]) => topicDone(c, t)).length;
    const tqs = Object.values(ST.tq || {}), tqOk = tqs.filter(r => r.ok).length;
    v.innerHTML = `
      <header class="page-head"><div><div class="eyebrow">Econometrics · Fall 2026</div><h1>Your exam-prep dashboard</h1><p class="lead">10 chapters taught in ${allT.length} step-by-step topics, 3 course works, ${BANK.length} bank questions and a timed mock exam, built from your course files. Progress is saved in this browser.</p></div>
      ${ST.examActive ? `<a class="btn btn-primary" href="#/exam">${icon('timer')} Resume mock exam</a>` : `<a class="btn btn-primary" href="#/exam">${icon('timer')} Start a mock exam</a>`}</header>
      <section class="tiles">
        <div class="tile"><div class="tile-k">Chapter progress</div><div class="tile-v">${avgProg}%</div><div class="bar"><i style="width:${avgProg}%"></i></div><div class="tile-s">${tDone} of ${allT.length} topics complete · ${chDone} of ${CH.length} chapters</div></div>
        <div class="tile"><div class="tile-k">Course Work tasks</div><div class="tile-v">${cwD}<small>/${cwT}</small></div><div class="bar"><i style="width:${pct(cwD, cwT)}%"></i></div><div class="tile-s">tasks marked done</div></div>
        <div class="tile"><div class="tile-k">Practice accuracy</div><div class="tile-v">${att ? pct(cor, att) + '%' : '—'}</div><div class="bar"><i style="width:${pct(cor, att)}%"></i></div><div class="tile-s">${att} answers · ${qs.length}/${BANK.length} questions seen${tqs.length ? ` · topic questions: ${tqOk}/${tqs.length} solved` : ''}</div></div>
        <div class="tile"><div class="tile-k">Mock exams</div><div class="tile-v">${ST.exams.length}</div><div class="tile-s">${best === null ? 'none taken yet' : 'best score ' + best + '%'}</div></div>
      </section>
      <div class="grid-dash">
        <section class="card"><div class="card-h"><h2>Chapters</h2><a href="#/chapters" class="muted-link">All chapters →</a></div>
          <div class="ch-progress">${CH.map(c => { const p = chProgress(c); const qz = ST.chapterQuiz[c.id]; return `<a href="#/chapter/${c.id}" class="chp-row"><span class="num">${c.num}</span><span class="t">${esc(c.title)}${c.supplementary ? ' <em class="pill tiny warnpill">supplementary</em>' : ''}</span><span class="bar small"><i style="width:${p}%"></i></span><span class="p">${p}%</span><span class="q" title="Best chapter-quiz score">${qz ? qz.best + '%' : '—'}</span></a>`; }).join('')}</div>
          <div class="legend-row"><span>Bar: reading progress (sections viewed, quiz taken, marked complete)</span><span>Right: best chapter-quiz score</span></div>
        </section>
        <section class="card"><div class="card-h"><h2>Weakest topics</h2><a href="#/practice" class="muted-link">Practice →</a></div>
          ${weak.length ? `<ul class="weak">${weak.map(w => `<li><a href="#/practice/${w.ch}?topic=${encodeURIComponent(w.topic)}"><span>${esc(w.topic)}</span><small>Ch ${chById[w.ch].num} · ${w.c}/${w.n} correct</small></a><span class="bar small bad"><i style="width:${pct(w.c, w.n)}%"></i></span></li>`).join('')}</ul>` : `<p class="muted">Answer some practice or mock-exam questions and the topics you miss most will appear here.</p>`}
          <div class="card-h mt"><h2>Recently studied</h2></div>
          ${ST.recent.length ? `<ul class="recent">${ST.recent.map(r => `<li><a href="${r.href}">${icon(r.kind === 'cw' ? 'clipboard' : 'book')}<span>${esc(r.label)}</span><small>${ago(r.ts)}</small></a></li>`).join('')}</ul>` : `<p class="muted">Nothing yet. <a href="#/chapter/ch1">Start with Chapter 1</a>.</p>`}
        </section>
        <section class="card"><div class="card-h"><h2>Mock exam results</h2><a href="#/exam" class="muted-link">Mock exam →</a></div>
          ${exams.length ? examChart(exams) + `<ul class="recent">${ST.exams.slice(-4).reverse().map((e, i) => `<li><a href="#/exam?r=${ST.exams.length - 1 - i}">${icon('timer')}<span>${e.score}/${e.total} · ${e.pct}%</span><small>${new Date(e.ts).toLocaleDateString()} · ${e.total} q · ${Math.round(e.cfg.minutes)} min</small></a></li>`).join('')}</ul>` : `<p class="muted">No mock exams yet. A mock exam draws random questions from the bank, runs a countdown and shows weak topics at the end.</p>`}
        </section>
        <section class="card"><div class="card-h"><h2>Course Works</h2><a href="#/courseworks" class="muted-link">Open →</a></div>
          ${CW.map(c => { const d = cwDone(c), t = cwTaskCount(c); return `<a class="cw-row" href="#/coursework/${c.id}"><span><b>${esc(c.title)}</b><small>${esc(c.file)}</small></span><span class="bar small"><i style="width:${pct(d, t)}%"></i></span><span class="p">${d}/${t}</span></a>`; }).join('')}
        </section>
        <section class="card span2"><div class="card-h"><h2>Final-exam scope: 18 key concepts</h2><a href="#/revision" class="muted-link">Quick revision →</a></div>
          <p class="muted small">From <code>Summary of Key Concepts.pdf</code>: “The scope of the final exam will not exceed the concepts listed.”</p>
          <ol class="kc-list">${C.keyConcepts.map((k, i) => { const chs = CH.filter(c => c.keyConcepts.includes(i + 1)); const avg = chs.length ? Math.round(chs.reduce((a, c) => a + chProgress(c), 0) / chs.length) : 0; return `<li><span class="kc-t">${esc(k)}</span><span class="kc-ch">${chs.map(c => `<a href="#/chapter/${c.id}" class="pill">Ch ${c.num}</a>`).join('')}</span><span class="ring sm" style="--p:${avg}" title="${avg}% of related chapters read"></span></li>`; }).join('')}</ol>
        </section>
      </div>`;
    return 'Dashboard';
  }
  function examChart(exams) {
    const W = 520, H = 150, m = { l: 34, r: 8, t: 10, b: 24 }, n = exams.length, bw = (W - m.l - m.r) / Math.max(n, 5);
    const sy = v => H - m.b - v / 100 * (H - m.t - m.b);
    let s = `<svg viewBox="0 0 ${W} ${H}" class="plot" role="img" aria-label="Mock exam scores, percent, oldest to newest">`;
    [0, 50, 100].forEach(v => { s += `<line x1="${m.l}" x2="${W - m.r}" y1="${sy(v)}" y2="${sy(v)}" class="grid"/><text x="${m.l - 6}" y="${sy(v) + 4}" class="tick" text-anchor="end">${v}%</text>`; });
    exams.forEach((e, i) => { const x = m.l + i * bw + 3, w = bw - 6, y = sy(e.pct), b = sy(0), r = Math.min(4, w / 2, b - y); s += `<path class="bar s1" d="M${x},${b}V${y + r}Q${x},${y} ${x + r},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${b}Z" data-tip="Exam ${ST.exams.length - n + i + 1}: <b>${e.pct}%</b> (${e.score}/${e.total})<br>${new Date(e.ts).toLocaleString()}"/>`; });
    s += `<line x1="${m.l}" x2="${W - m.r}" y1="${sy(0)}" y2="${sy(0)}" class="axis"/></svg>`;
    return `<div class="mini-chart">${s}<div class="viz-caption">Score of each mock exam (last ${n}), oldest → newest. Hover a bar for details.</div></div>`;
  }
  function weakTopics() {
    const agg = {};
    for (const id in ST.quiz) { const q = qById[id]; if (!q) continue; const k = q.ch + '|' + q.topic; const a = agg[k] = agg[k] || { ch: q.ch, topic: q.topic, n: 0, c: 0 }; a.n += ST.quiz[id].n; a.c += ST.quiz[id].c; }
    return Object.values(agg).filter(a => a.n >= 1 && a.c / a.n < 0.75).sort((a, b) => a.c / a.n - b.c / b.n || b.n - a.n);
  }

  /* ================================================================ CHAPTERS LIST */
  function viewChapters(v) {
    v.innerHTML = `<header class="page-head"><div><div class="eyebrow">Learn</div><h1>Chapters</h1><p class="lead">Each chapter follows the lecture slides: overview, objectives, theory, definitions, formulas, worked examples, practice, common mistakes, summary and a chapter quiz.</p></div></header>
    <div class="ch-grid">${CH.map(c => { const p = chProgress(c); return `<a class="ch-card" href="#/chapter/${c.id}"><div class="ch-card-top"><span class="num big">${c.num}</span><span class="ring" style="--p:${p}"></span></div><h3>${esc(c.title)}</h3><p class="muted small">${esc(c.lecture)}${c.files.length ? ' · ' + c.files.map(esc).join(', ') : ''}</p>${c.supplementary ? '<span class="pill warnpill">Supplementary: slides not uploaded</span>' : ''}<div class="ch-card-meta"><span>${c.sections.length} sections</span><span>${c.formulas.length} formulas</span><span>${BANK.filter(q => q.ch === c.id).length} questions</span></div></a>`; }).join('')}</div>`;
    return 'Chapters';
  }

  /* ================================================================ CHAPTER */
  function viewChapter(v, ch, params) {
    const s = chState(ch.id); s.visited = Date.now(); save();
    pushRecent(`Ch ${ch.num} · ${ch.title}`, '#/chapter/' + ch.id, 'ch');
    const idx = CH.indexOf(ch), prev = CH[idx - 1], next = CH[idx + 1];
    const toc = anchorList(ch);
    const L = lessonsOf(ch);
    const kc =ch.keyConcepts.map(i => `<span class="pill" title="Key concept #${i}">#${i} ${esc(C.keyConcepts[i - 1])}</span>`).join('');
    v.innerHTML = `
    <div class="chapter-layout">
      <article class="chapter">
        <header class="page-head ch-head"><div>
          <div class="eyebrow">Chapter ${ch.num} · ${esc(ch.lecture)}</div>
          <h1>${esc(ch.title)}</h1>
          <div class="src-files">${ch.files.length ? ch.files.map(f => `<span class="file">${icon('file')}${esc(f)}</span>`).join('') : '<span class="pill warnpill">No source file uploaded</span>'}</div>
          ${kc ? `<div class="kc-row"><span class="muted small">Exam key concepts:</span> ${kc}</div>` : ''}
        </div>
        <label class="done-toggle"><input type="checkbox" id="chDone" ${s.done ? 'checked' : ''}> Mark chapter complete</label></header>

        <section id="overview" class="block">${ch.overview}</section>
        <section id="objectives" class="block"><h2>Learning objectives</h2><ul class="checks">${ch.objectives.map(o => `<li>${o}</li>`).join('')}</ul></section>
        ${L && L.prereq ? `<section id="prereq" class="block prereq"><h2>Before you start</h2>${L.prereq}</section>` : ''}
        ${L ? `<section class="block topic-map"><h2>How this chapter is organized</h2><p class="muted small">Work through the topics in order. Each one goes: the idea in plain English → the lecture material → key terms → formulas → three worked examples (easy, intermediate, exam-level) → mistakes &amp; exam tips → nine practice questions → key takeaways. Tick “Topic complete” when you can do the exam-level practice on your own.</p><ol class="tmap">${L.topics.map((t, k) => `<li class="${topicDone(ch, t) ? 'done' : ''}" data-tmap="${t.id}"><a href="#/chapter/${ch.id}?s=t-${t.id}"><span class="tno">${ch.num}.${k + 1}</span><span>${esc(t.title)}</span><span class="tck" aria-label="complete">✓</span></a></li>`).join('')}</ol></section>` : ''}
        ${L ? L.topics.map((t, k) => topicHtml(ch, t, k)).join('') : ''}
        ${looseSections(ch).map(sec => secHtml(ch, sec, 'block')).join('')}
        <section id="definitions" class="block"><h2>Key definitions</h2><dl class="defs">${ch.definitions.map(([t, d], i) => `<div id="def-${i}"><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl></section>
        ${L ? `<section id="formulas" class="block"><h2>Formula sheet</h2><p class="muted small">All formulas of the chapter on one screen. Click one to jump to the topic where it is introduced and fully explained (symbols, logic, when to use it, mistakes, worked example).</p>${formulaSheet(ch)}</section>` : `<section id="formulas" class="block"><h2>Formula guide</h2><div class="formulas fg">${ch.formulas.map((f, i) => formulaCard(ch, f, i)).join('')}</div></section>`}
        <section id="examples" class="block"><h2>${L ? 'More examples (from the slides and my own)' : 'Worked examples'}</h2>${ch.examples.map((e, i) => `<details class="example" id="ex-${i}" ${i === 0 && !L ? 'open' : ''}><summary><span class="src ${e.src}">${e.src === 'slides' ? 'From the slides' : 'My worked example'}</span> ${esc(e.title)}</summary><div class="ex-body"><div class="ex-problem"><b>Problem.</b> ${e.problem}</div><div class="ex-sol"><b>Solution.</b> ${e.solution}</div></div></details>`).join('')}</section>
        <section id="practice" class="block"><h2>${L ? 'Quick review questions' : 'Practice problems'}</h2><p class="muted small">Try each one first, then reveal the answer. Answers are my own.</p>${ch.practice.map((p, i) => `<details class="practice" id="pr-${i}"><summary><span class="qn">P${i + 1}</span> ${p.q}</summary><div class="ans">${p.a}</div></details>`).join('')}</section>
        <section id="mistakes" class="block"><h2>Common mistakes</h2><ul class="mistakes">${ch.mistakes.map(m => `<li>${m}</li>`).join('')}</ul></section>
        <section id="summary" class="block"><h2>Summary</h2>${ch.summary}</section>
        <section id="memorize" class="block"><h2>Key concepts to memorize</h2><ul class="memo">${ch.memorize.map(m => `<li>${m}</li>`).join('')}</ul><div class="btn-row"><a class="btn" href="#/flashcards?ch=${ch.id}">${icon('cards')} Flashcards for this chapter</a></div></section>
        <section id="quiz" class="block"><h2>Chapter quiz</h2><div id="chQuiz"></div></section>
        <nav class="pager">${prev ? `<a href="#/chapter/${prev.id}" class="btn">← Ch ${prev.num} ${esc(prev.short)}</a>` : '<span></span>'}${next ? `<a href="#/chapter/${next.id}" class="btn">Ch ${next.num} ${esc(next.short)} →</a>` : '<a href="#/courseworks" class="btn">Course Works →</a>'}</nav>
      </article>
      <aside class="toc"><div class="toc-in"><div class="toc-h">On this page</div>${toc.map(([id, t, tp]) => `<a href="#/chapter/${ch.id}?s=${id}" data-toc="${id}" class="${tp ? 'toc-topic' + (topicDone(ch, tp) ? ' done' : '') : ''}">${esc(t)}</a>`).join('')}</div></aside>
    </div>`;
    $('#chDone', v).addEventListener('change', e => { s.done = e.target.checked; save(); renderSidebar(); });
    if (L) bindLessons(v, ch, L);
    // TOC: smooth in-page scroll without a re-render
    $$('.toc a', v).forEach(a => a.addEventListener('click', ev => { ev.preventDefault(); const el = document.getElementById(a.dataset.toc); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); history.replaceState(null, '', a.getAttribute('href')); }));
    // track viewed sections + active TOC entry
    const io = new IntersectionObserver(ents => {
      ents.forEach(en => { if (en.isIntersecting) { const id = en.target.id; $$('.toc a', v).forEach(a => a.classList.toggle('on', a.dataset.toc === id)); const sid = en.target.dataset.sec; if (sid && !s.sections[sid]) { s.sections[sid] = 1; save(); renderSidebar(); } } });
    }, { rootMargin: '-20% 0px -65% 0px' });
    $$('section.block, section.sub', v).forEach(sec => io.observe(sec));
    onCleanup(() => io.disconnect());
    // chapter quiz
    const qs = BANK.filter(q => q.ch === ch.id);
    quizIntro($('#chQuiz', v), ch, qs);
    return `Ch ${ch.num} ${ch.title}`;
  }
  /* ------------------------------------------------------------ lessons (deep teaching layer) */
  const LVL = ['', 'Easy', 'Intermediate', 'Exam-level'];
  const PLVL = ['', 'Beginner', 'Intermediate', 'Exam-level'];
  function secHtml(ch, sec, cls) {
    const i = ch.sections.indexOf(sec);
    const h = cls === 'sub' ? 'h3' : 'h2';
    return `<section id="sec-${sec.id}" class="${cls} theory" data-sec="${sec.id}"><${h}><span class="secno">${ch.num}.${i + 1}</span> ${esc(sec.title)}</${h}>${sec.html}</section>`;
  }
  function exHtml(t, e, j) {
    return `<div class="wex${j === 0 ? ' on' : ''}" data-wex="${j}" role="tabpanel">
      <div class="wex-q"><span class="lvl lvl${e.lvl}">${LVL[e.lvl]}</span> <b>${e.title}</b><div>${e.q}</div></div>
      <div class="wex-try"><span class="muted small">Try it on paper first. Then reveal the solution one step at a time.</span> <button type="button" class="btn sm" data-wnext>Reveal next step</button> <button type="button" class="btn sm ghost" data-wall>Show everything</button></div>
      <ol class="wsteps">
        <li class="ws"><div class="ws-h">Step 1 · Understand the question</div><p><b>What is asked:</b> ${e.ask}</p><p><b>Given:</b></p><ul>${e.given.map(g => `<li>${g}</li>`).join('')}</ul><p><b>To find:</b> ${e.find}</p></li>
        <li class="ws"><div class="ws-h">Step 2 · Identify the method</div><p><b>Method:</b> ${e.method}</p><p><b>Why this method:</b> ${e.why}</p><p class="spot"><b>How to recognise it in an exam:</b> ${e.spot}</p></li>
        <li class="ws"><div class="ws-h">Step 3 · Solve step by step</div><ol class="calc">${e.steps.map(s => `<li>${s}</li>`).join('')}</ol></li>
        <li class="ws"><div class="ws-h">Step 4 · Final answer</div><div class="final">${e.answer}</div></li>
        <li class="ws"><div class="ws-h">Step 5 · Understand the logic</div>${e.logic}</li>
      </ol></div>`;
  }
  function pqHtml(ch, t, p, j) {
    const id = `${ch.id}/${t.id}/${j}`; const r = ST.tq[id];
    let input;
    if (p.type === 'mcq') input = `<div class="pq-opts">${p.options.map((o, k) => `<label><input type="radio" name="pq-${ch.id}-${t.id}-${j}" value="${k}"> <span>${o}</span></label>`).join('')}</div>`;
    else if (p.type === 'tf') input = `<div class="pq-opts tf"><label><input type="radio" name="pq-${ch.id}-${t.id}-${j}" value="true"> <span>True</span></label><label><input type="radio" name="pq-${ch.id}-${t.id}-${j}" value="false"> <span>False</span></label></div>`;
    else input = `<div class="pq-num"><input type="text" inputmode="decimal" autocomplete="off" placeholder="Your answer${p.unit ? ' (' + p.unit + ')' : ''}" aria-label="Your answer">${p.unit ? `<span class="muted small">${p.unit}</span>` : ''}</div>`;
    return `<div class="pq${r && r.ok ? ' solved' : ''}" data-pq="${j}"><div class="pq-q"><span class="qn">Q${j + 1}</span> ${p.q}${r && r.ok ? ' <span class="pill ok-pill">solved</span>' : ''}</div>${input}
      <div class="pq-act"><button type="button" class="btn sm btn-primary" data-check>Check answer</button>${p.hint ? '<button type="button" class="btn sm ghost" data-hint>Hint</button>' : ''}<button type="button" class="btn sm ghost" data-sol disabled title="Make an attempt first">Show solution</button></div>
      <div class="pq-fb" aria-live="polite"></div>${p.hint ? `<div class="pq-hint" hidden><b>Hint.</b> ${p.hint}</div>` : ''}
      <div class="pq-sol" hidden><b>Solution.</b> ${Array.isArray(p.sol) ? `<ol>${p.sol.map(s => `<li>${s}</li>`).join('')}</ol>` : p.sol}</div></div>`;
  }
  function topicHtml(ch, t, k) {
    const secs = t.secs.map(id => ch.sections.find(s => s.id === id)).filter(Boolean);
    const fs = (t.formulas || []).map(n => [ch.formulas.findIndex(f => f.name === n), n]).filter(x => x[0] >= 0);
    const nav = [['idea', 'The idea'], ['lec', 'Lecture']].concat(fs.length ? [['fx', 'New formulas']] : []).concat([['terms', 'Key terms'], ['wex', 'Worked examples'], ['tips', 'Mistakes & tips'], ['prac', 'Practice'], ['take', 'Takeaways']]);
    return `<section id="t-${t.id}" class="block topic" data-topic="${t.id}">
      <header class="topic-h"><div><div class="eyebrow">Topic ${ch.num}.${k + 1}</div><h2>${esc(t.title)}</h2></div><label class="done-toggle"><input type="checkbox" data-tdone="${t.id}" ${topicDone(ch, t) ? 'checked' : ''}> Topic complete</label></header>
      <nav class="topic-nav">${nav.map(([a, l]) => `<a href="#/chapter/${ch.id}?s=${t.id}-${a}">${l}</a>`).join('')}</nav>
      <div id="${t.id}-idea" class="lesson-idea"><h3>Start here: the idea in plain English</h3>${t.intro}</div>
      <div id="${t.id}-lec" class="lesson-lec"><h3 class="lh">From the lecture</h3>${secs.map(s => secHtml(ch, s, 'sub')).join('')}</div>
      ${fs.length ? `<div id="${t.id}-fx"><h3 class="lh">New formulas, explained one by one</h3><p class="muted small">For each formula: what every symbol means, why the formula looks the way it does, when to use it (and when not), and a solved example right underneath.</p><div class="formulas fg inline">${fs.map(([i]) => formulaCard(ch, ch.formulas[i], i, true)).join('')}</div></div>` : ''}
      <div id="${t.id}-terms"><h3 class="lh">Key terms in plain English</h3><dl class="terms">${t.terms.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div>
      <div id="${t.id}-wex"><h3 class="lh">Worked examples</h3><div class="wex-tabs" role="tablist">${t.examples.map((e, j) => `<button type="button" role="tab" class="${j === 0 ? 'on' : ''}" data-wtab="${j}"><span class="lvl lvl${e.lvl}">${LVL[e.lvl]}</span> ${e.title}</button>`).join('')}</div>${t.examples.map((e, j) => exHtml(t, e, j)).join('')}</div>
      <div id="${t.id}-tips" class="tips"><h3 class="lh">Common mistakes &amp; exam tips</h3>
        <div class="mist">${t.mistakes.map(([m, w, f]) => `<div class="mist-card"><div class="mist-m">✗ ${m}</div><div><b>Why students do it:</b> ${w}</div><div class="mist-f"><b>How to avoid it:</b> ${f}</div></div>`).join('')}</div>
        ${t.confuse && t.confuse.length ? `<h4>Don’t confuse</h4><div class="tbl-wrap"><table class="tbl confuse"><thead><tr><th>This</th><th>vs this</th><th>The difference</th></tr></thead><tbody>${t.confuse.map(([a, b, d]) => `<tr><td>${a}</td><td>${b}</td><td>${d}</td></tr>`).join('')}</tbody></table></div>` : ''}
        <h4>Exam tips and question patterns</h4><ul class="examtips">${t.tips.map(x => `<li>${x}</li>`).join('')}</ul></div>
      <div id="${t.id}-prac"><h3 class="lh">Practice: check yourself</h3><p class="muted small">Answer, press <b>Check</b>, and retry as often as you like. The solution unlocks after your first attempt. For numbers, round as the question says (small rounding differences are accepted).</p>
        ${[1, 2, 3].map(l => { const ps = t.practice.map((p, j) => [p, j]).filter(([p]) => p.lvl === l); return ps.length ? `<div class="pq-group"><h4><span class="lvl lvl${l}">${PLVL[l]}</span></h4>${ps.map(([p, j]) => pqHtml(ch, t, p, j)).join('')}</div>` : ''; }).join('')}</div>
      <div id="${t.id}-take" class="takeaways"><h3 class="lh">Key takeaways</h3><ul>${t.take.map(x => `<li>${x}</li>`).join('')}</ul></div>
    </section>`;
  }
  function checkPq(p, given) {
    if (p.type === 'mcq') return +given === p.answer;
    if (p.type === 'tf') return (given === 'true') === p.answer;
    const x = parseFloat(String(given).replace(/\s/g, '').replace(',', '.').replace('−', '-').replace('%', ''));
    if (!isFinite(x)) return null;
    const tol = p.tol != null ? p.tol : Math.max(Math.abs(p.answer) * 0.01, 0.005);
    return Math.abs(x - p.answer) <= tol + 1e-12;
  }
  function wrongWhy(p, given) {
    if (p.type === 'mcq') return p.why && p.why[+given] ? p.why[+given] : 'That option is not right. Re-read the question and compare the options carefully.';
    if (p.type === 'tf') return p.why || 'Think again about what the statement claims.';
    const x = parseFloat(String(given).replace(/\s/g, '').replace(',', '.').replace('−', '-').replace('%', ''));
    for (const [val, msg] of (p.wrong || [])) if (Math.abs(x - val) <= Math.max(Math.abs(val) * 0.01, 0.005)) return msg;
    return p.why || 'Not the right value. Check each step of your calculation' + (p.hint ? ' (use the hint).' : '.');
  }
  function bindLessons(v, ch, L) {
    // completion toggles
    $$('[data-tdone]', v).forEach(cb => cb.addEventListener('change', () => {
      const key = ch.id + '/' + cb.dataset.tdone;
      if (cb.checked) ST.topics[key] = Date.now(); else delete ST.topics[key];
      save(); renderSidebar();
      const li = $(`[data-tmap="${cb.dataset.tdone}"]`, v); if (li) li.classList.toggle('done', cb.checked);
      const a = $(`.toc a[data-toc="t-${cb.dataset.tdone}"]`, v); if (a) a.classList.toggle('done', cb.checked);
    }));
    // in-topic nav: smooth scroll without a re-render
    $$('.topic-nav a, .fs-row, .tmap a', v).forEach(a => a.addEventListener('click', ev => { const id = a.getAttribute('href').split('?s=')[1]; const el = document.getElementById(id); if (!el) return; ev.preventDefault(); if (el.tagName === 'DETAILS') el.open = true; el.scrollIntoView({ behavior: 'smooth', block: 'start' }); el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 1500); }));
    // worked examples: tabs + step reveal
    $$('.topic', v).forEach(tp => {
      $$('[data-wtab]', tp).forEach(b => b.addEventListener('click', () => {
        $$('[data-wtab]', tp).forEach(x => x.classList.toggle('on', x === b));
        $$('.wex', tp).forEach(x => x.classList.toggle('on', x.dataset.wex === b.dataset.wtab));
      }));
    });
    $$('.wex', v).forEach(w => {
      const steps = $$('.ws', w);
      const upd = () => { const n = steps.filter(s => s.classList.contains('shown')).length; $('[data-wnext]', w).disabled = n === steps.length; $('[data-wall]', w).disabled = n === steps.length; };
      $('[data-wnext]', w).addEventListener('click', () => { const s = steps.find(x => !x.classList.contains('shown')); if (s) { s.classList.add('shown'); s.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } upd(); });
      $('[data-wall]', w).addEventListener('click', () => { steps.forEach(s => s.classList.add('shown')); upd(); });
    });
    // practice
    $$('.topic', v).forEach(tp => {
      const t = L.topics.find(x => x.id === tp.dataset.topic);
      $$('.pq', tp).forEach(box => {
        const j = +box.dataset.pq, p = t.practice[j], id = `${ch.id}/${t.id}/${j}`;
        const fb = $('.pq-fb', box), sol = $('.pq-sol', box), solBtn = $('[data-sol]', box);
        const val = () => { if (p.type === 'num') return $('.pq-num input', box).value.trim(); const r = $('input[type=radio]:checked', box); return r ? r.value : ''; };
        $('[data-check]', box).addEventListener('click', () => {
          const g = val();
          if (g === '') { fb.className = 'pq-fb warn'; fb.innerHTML = p.type === 'num' ? 'Type a number first.' : 'Choose an answer first.'; return; }
          const ok = checkPq(p, g);
          if (ok === null) { fb.className = 'pq-fb warn'; fb.innerHTML = 'Please enter a number (for example 0.25 or -1.3).'; return; }
          const r = ST.tq[id] = ST.tq[id] || { n: 0, ok: false }; r.n++; if (ok) r.ok = true; save();
          solBtn.disabled = false; solBtn.title = '';
          if (ok) { fb.className = 'pq-fb good'; fb.innerHTML = `<b>Correct!</b> ${p.type === 'mcq' && p.why && p.why[p.answer] ? p.why[p.answer] : ''} Compare your reasoning with the full solution below.`; sol.hidden = false; box.classList.add('solved'); }
          else { fb.className = 'pq-fb bad'; fb.innerHTML = `<b>Not yet.</b> ${wrongWhy(p, g)} <span class="muted">Fix it and press Check again, or open the solution.</span>`; }
          typeset(fb); typeset(sol);
        });
        const hb = $('[data-hint]', box); if (hb) hb.addEventListener('click', () => { $('.pq-hint', box).hidden = false; });
        solBtn.addEventListener('click', () => { sol.hidden = !sol.hidden; solBtn.textContent = sol.hidden ? 'Show solution' : 'Hide solution'; });
      });
    });
  }
  /* ------------------------------------------------------------ formula guide */
  function formulaTopic(ch, f) { const L = lessonsOf(ch); if (!L) return null; const k = L.topics.findIndex(t => (t.formulas || []).includes(f.name)); return k < 0 ? null : [L.topics[k], k]; }
  function formulaSheet(ch) {
    return `<div class="fsheet">${ch.formulas.map((f, i) => { const tk = formulaTopic(ch, f); if (!tk) return `<div class="fs-full">${formulaCard(ch, f, i, true)}</div>`; return `<a class="fs-row" href="#/chapter/${ch.id}?s=f-${i}"><span class="fs-n">${esc(f.name)}</span><span class="f-tex">\\(${f.tex}\\)</span><span class="fs-t">explained in Topic ${ch.num}.${tk[1] + 1} →</span></a>`; }).join('')}</div>`;
  }
  function formulaCard(ch, f, i, inline) {
    const g = ((C.formulaGuide || {})[ch.id] || {})[f.name];
    const gHtml = g ? `<div class="fg-body">
        <div class="fg-sym"><div class="fg-h">What every symbol means</div><table class="tbl sym"><tbody>${g.sym.map(([s, m]) => `<tr><td class="s">\\(${s}\\)</td><td>${m}</td></tr>`).join('')}</tbody></table></div>
        <div class="fg-logic"><div class="fg-h">The logic behind it</div>${g.logic}</div>
        <div class="fg-2"><div class="fg-use"><div class="fg-h">✓ When to use it</div>${g.use}</div><div class="fg-dont"><div class="fg-h">✗ When NOT to use it</div>${g.dont}</div></div>
        <div class="fg-mist"><div class="fg-h">Common mistakes</div><ul>${g.mistakes.map(m => `<li>${m}</li>`).join('')}</ul></div>
        <div class="fg-spot"><div class="fg-h">How to recognise a question that needs it</div>${g.spot}</div>
        ${g.compare ? `<div class="fg-cmp"><div class="fg-h">Similar formulas: which one?</div>${g.compare}</div>` : ''}
      </div>` : '';
    return `<div class="formula" id="f-${i}"><div class="f-name">${esc(f.name)}</div><div class="f-tex">\\[${f.tex}\\]</div><div class="f-exp">${f.explain}</div>${g ? `<details class="fgd" open><summary>Understand this formula</summary>${gHtml}</details>` : ''}${fxHtml(ch.id, f, inline)}</div>`;
  }
  function fxHtml(chId, f, open) {
    const x = (C.formulaExamples && C.formulaExamples[chId] || {})[f.name];
    if (!x) return '';
    return `<details class="fx"${open ? ' open' : ''}><summary>Worked example: the formula in action</summary><div class="fx-body"><div class="fx-q"><b>Problem.</b> ${x.q}</div><ol class="fx-steps">${x.steps.map(s => `<li>${s}</li>`).join('')}</ol><div class="fx-a"><b>Answer.</b> ${x.a}</div></div></details>`;
  }
  if (C.formulaExamples) CH.forEach(c => c.formulas.forEach(f => { if (!(C.formulaExamples[c.id] || {})[f.name]) console.warn('No worked example for', c.id, f.name); }));
  function quizIntro(host, ch, qs) {
    const best = ST.chapterQuiz[ch.id];
    host.innerHTML = `<div class="quiz-intro"><p>${qs.length} questions (${['mcq', 'tf', 'num', 'short'].map(t => [t, qs.filter(q => q.type === t).length]).filter(x => x[1]).map(([t, n]) => n + ' ' + typeLabel(t).toLowerCase()).join(', ')}), in random order, with instant feedback and explanations.${best ? ` Best score so far: <b>${best.best}%</b>.` : ''}</p><button class="btn btn-primary" type="button">${icon('target')} Start chapter quiz</button></div>`;
    $('button', host).addEventListener('click', () => new QuizRunner(host, shuffle(qs), { ch: ch.id, onExit: () => quizIntro(host, ch, qs) }));
  }

  /* ------------------------------------------------------------ quiz engine (practice mode) */
  function grade(q, given) {
    if (given === null || given === undefined || given === '') return false;
    if (q.type === 'mcq') return +given === q.answer;
    if (q.type === 'tf') return given === q.answer;
    if (q.type === 'num') { const x = parseFloat(String(given).replace(',', '.').replace('−', '-')); return isFinite(x) && Math.abs(x - q.answer) <= (q.tol || 1e-9) + 1e-12; }
    return given === true; // short: self-marked
  }
  function answerText(q) { if (q.type === 'mcq') return q.options[q.answer]; if (q.type === 'tf') return q.answer ? 'True' : 'False'; if (q.type === 'num') return String(q.answer) + (q.tol ? ` (accepted within ±${q.tol})` : ''); return q.answer; }
  function givenText(q, g) { if (g === null || g === undefined || g === '') return '<i>no answer</i>'; if (q.type === 'mcq') return q.options[g]; if (q.type === 'tf') return g ? 'True' : 'False'; if (q.type === 'short') return g ? 'Self-marked correct' : 'Self-marked incorrect'; return esc(g); }
  function qMeta(q) { const c = chById[q.ch]; return `<span class="pill">Ch ${c.num} · ${esc(q.topic)}</span><span class="pill">${typeLabel(q.type)}</span><span class="pill d${q.diff}">${diffLabel(q.diff)}</span>`; }

  function QuizRunner(host, qs, opts) {
    let i = 0; const res = [];
    const finish = () => {
      const auto = res.filter(r => r.q.type !== 'short');
      const sc = res.filter(r => r.ok).length;
      const p = pct(sc, res.length);
      if (opts.ch && res.length === qs.length) { const prev = ST.chapterQuiz[opts.ch]; ST.chapterQuiz[opts.ch] = { best: Math.max(p, prev ? prev.best : 0), last: p, ts: Date.now() }; save(); renderSidebar(); }
      const wrong = res.filter(r => !r.ok);
      host.innerHTML = `<div class="quiz-done"><div class="score-big ${p >= 70 ? 'good' : p >= 50 ? 'mid' : 'bad'}">${sc}/${res.length}<small>${p}%</small></div>
        <p>${p >= 80 ? 'Excellent: you know this material well.' : p >= 60 ? 'Good. Review the missed questions below.' : 'Worth another pass through the chapter before retrying.'}${auto.length < res.length ? ' Short answers were self-marked.' : ''}</p>
        ${wrong.length ? `<h3>Review</h3><div class="review">${wrong.map(r => reviewItem(r.q, r.given, false)).join('')}</div>` : ''}
        <div class="btn-row"><button class="btn btn-primary" data-a="again">${icon('refresh')} Try again</button>${wrong.length ? `<button class="btn" data-a="wrong">Retry the ${wrong.length} missed</button>` : ''}<button class="btn" data-a="exit">Done</button></div></div>`;
      typeset(host);
      host.querySelector('[data-a=again]').onclick = () => new QuizRunner(host, shuffle(qs), opts);
      const w = host.querySelector('[data-a=wrong]'); if (w) w.onclick = () => new QuizRunner(host, wrong.map(r => r.q), Object.assign({}, opts, { ch: null }));
      host.querySelector('[data-a=exit]').onclick = () => opts.onExit ? opts.onExit() : (host.innerHTML = '');
    };
    const show = () => {
      if (i >= qs.length) return finish();
      const q = qs[i];
      host.innerHTML = `<div class="quiz">
        <div class="quiz-top"><span class="muted">Question ${i + 1} of ${qs.length}</span><span class="bar small"><i style="width:${pct(i, qs.length)}%"></i></span><span class="metas">${qMeta(q)}</span></div>
        <div class="quiz-q">${q.q}</div>
        <div class="quiz-a">${answerInput(q)}</div>
        <div class="quiz-fb" aria-live="polite"></div>
        <div class="quiz-nav"><button class="btn btn-ghost" data-a="skip">Skip</button><button class="btn btn-ghost" data-a="quit">End quiz</button><button class="btn btn-primary" data-a="next" hidden>Next →</button></div></div>`;
      typeset(host);
      const fb = $('.quiz-fb', host), nextB = $('[data-a=next]', host);
      const done = (given, ok) => {
        res.push({ q, given, ok }); recordAnswer(q, ok);
        $$('.quiz-a button, .quiz-a input', host).forEach(b => b.disabled = true);
        if (q.type === 'mcq') { $$('.opt', host).forEach((b, k) => { if (k === q.answer) b.classList.add('correct'); else if (k === +given) b.classList.add('wrong'); }); }
        if (q.type === 'tf') { $$('.opt', host).forEach(b => { const v = b.dataset.v === 'true'; if (v === q.answer) b.classList.add('correct'); else if (v === given) b.classList.add('wrong'); }); }
        fb.innerHTML = q.type === 'short' ? `<div class="fb ${ok ? 'good' : 'bad'}">${ok ? 'Marked as correct.' : 'Marked as missed. Review the model answer.'}</div>` :
          `<div class="fb ${ok ? 'good' : 'bad'}"><b>${ok ? '✓ Correct' : '✗ Not quite'}</b>${ok ? '' : ` · Correct answer: <b>${esc(answerText(q))}</b>`}${q.explain ? `<div class="fb-exp">${q.explain}</div>` : ''}</div>`;
        typeset(fb);
        nextB.hidden = false; $('[data-a=skip]', host).hidden = true; nextB.focus();
      };
      bindAnswer(q, host, done, true);
      $('[data-a=skip]', host).onclick = () => { res.push({ q, given: null, ok: false }); i++; show(); };
      $('[data-a=quit]', host).onclick = () => finish();
      nextB.onclick = () => { i++; show(); };
    };
    if (!qs.length) { host.innerHTML = '<p class="muted">No questions match this selection.</p>'; return; }
    show();
  }
  function answerInput(q, selected) {
    if (q.type === 'mcq') return `<div class="opts">${q.options.map((o, k) => `<button type="button" class="opt${selected === k ? ' sel' : ''}" data-k="${k}"><span class="key">${'ABCD'[k]}</span><span>${o}</span></button>`).join('')}</div>`;
    if (q.type === 'tf') return `<div class="opts tf">${[true, false].map(v => `<button type="button" class="opt${selected === v ? ' sel' : ''}" data-v="${v}"><span>${v ? 'True' : 'False'}</span></button>`).join('')}</div>`;
    if (q.type === 'num') return `<div class="num-in"><input type="text" inputmode="decimal" placeholder="Your answer" value="${selected != null ? esc(selected) : ''}" aria-label="Numerical answer"><button type="button" class="btn btn-primary check">Check</button></div><p class="muted small">Give a number (decimals with “.”). Rounding within the stated tolerance is accepted.</p>`;
    return `<textarea rows="4" placeholder="Write your answer (optional), then reveal the model answer." aria-label="Your answer"></textarea><div class="btn-row"><button type="button" class="btn reveal">Show model answer</button></div><div class="model" hidden></div>`;
  }
  function bindAnswer(q, host, done, practice) {
    if (q.type === 'mcq') $$('.opt', host).forEach(b => b.onclick = () => done(+b.dataset.k, grade(q, +b.dataset.k)));
    else if (q.type === 'tf') $$('.opt', host).forEach(b => b.onclick = () => { const v = b.dataset.v === 'true'; done(v, grade(q, v)); });
    else if (q.type === 'num') { const inp = $('.num-in input', host), go = () => { if (inp.value.trim() === '') { inp.focus(); return; } done(inp.value.trim(), grade(q, inp.value.trim())); }; $('.check', host).onclick = go; inp.addEventListener('keydown', e => { if (e.key === 'Enter') go(); }); inp.focus(); }
    else {
      const m = $('.model', host);
      $('.reveal', host).onclick = () => {
        m.hidden = false; m.innerHTML = `<div class="callout key"><b>Model answer.</b> ${q.answer}</div><div class="btn-row"><span class="muted small">How did you do?</span><button class="btn good-b" data-s="1">I got it</button><button class="btn bad-b" data-s="0">I missed it</button></div>`;
        typeset(m); $('.reveal', host).hidden = true;
        $$('[data-s]', m).forEach(b => b.onclick = () => { $$('[data-s]', m).forEach(x => x.disabled = true); done(b.dataset.s === '1', b.dataset.s === '1'); });
      };
    }
  }
  function reviewItem(q, given, showOk = true) {
    const ok = grade(q, given);
    return `<div class="rev ${ok ? 'ok' : 'no'}"><div class="rev-h"><span class="badge ${ok ? 'good' : 'bad'}">${ok ? '✓' : '✗'}</span>${qMeta(q)}</div><div class="rev-q">${q.q}</div>
      ${q.type === 'mcq' ? `<ol class="rev-opts" type="A">${q.options.map((o, k) => `<li class="${k === q.answer ? 'right' : ''}${given === k && k !== q.answer ? ' picked' : ''}">${o}</li>`).join('')}</ol>` : ''}
      <div class="rev-a"><span>Your answer: <b>${givenText(q, given)}</b></span>${q.type !== 'short' ? `<span>Correct: <b>${esc(answerText(q))}</b></span>` : ''}</div>
      ${q.type === 'short' ? `<div class="callout key small"><b>Model answer.</b> ${q.answer}</div>` : q.explain ? `<div class="rev-exp">${q.explain}</div>` : ''}
      <a class="muted-link small" href="#/chapter/${q.ch}">Study Chapter ${chById[q.ch].num} →</a></div>`;
  }

  /* ================================================================ PRACTICE */
  function viewPractice(v, chId, params) {
    if (chId === 'mixed' || chId === 'mistakes' || chById[chId]) {
      let qs, title;
      if (chId === 'mixed') { qs = shuffle(BANK).slice(0, 15); title = 'Mixed practice: 15 random questions'; }
      else if (chId === 'mistakes') { qs = shuffle(BANK.filter(q => ST.quiz[q.id] && ST.quiz[q.id].last === false)); title = 'Review your mistakes'; }
      else { const ch = chById[chId]; const topic = params.get('topic'); qs = shuffle(BANK.filter(q => q.ch === chId && (!topic || q.topic === topic))); title = `Ch ${ch.num} · ${ch.title}${topic ? ' · ' + topic : ''}`; }
      v.innerHTML = `<header class="page-head"><div><div class="eyebrow"><a href="#/practice">Practice</a></div><h1>${esc(title)}</h1><p class="lead">Instant feedback after each question. Answers count toward your dashboard statistics.</p></div></header><div class="card" id="pq"></div>`;
      if (!qs.length) $('#pq', v).innerHTML = `<p class="muted">${chId === 'mistakes' ? 'No mistakes recorded. Nice work! Try mixed practice.' : 'No questions for this selection.'}</p><a class="btn" href="#/practice">Back to practice</a>`;
      else new QuizRunner($('#pq', v), qs, { ch: chById[chId] && !params.get('topic') ? chId : null, onExit: () => location.hash = '#/practice' });
      return 'Practice';
    }
    const mist = BANK.filter(q => ST.quiz[q.id] && ST.quiz[q.id].last === false).length;
    v.innerHTML = `<header class="page-head"><div><div class="eyebrow">Exam preparation</div><h1>Practice by chapter</h1><p class="lead">${BANK.length} questions written from the lecture content: multiple choice, true/false, numerical and short answer, each with an explanation. No official question bank was provided, so all questions are self-made.</p></div></header>
    <div class="btn-row mb"><a class="btn btn-primary" href="#/practice/mixed">${icon('shuffle')} Mixed practice (15 random)</a><a class="btn" href="#/practice/mistakes">${icon('refresh')} Review mistakes (${mist})</a><a class="btn" href="#/exam">${icon('timer')} Timed mock exam</a></div>
    <div class="ch-grid">${CH.map(c => { const qs = BANK.filter(q => q.ch === c.id); const seen = qs.filter(q => ST.quiz[q.id]); const n = seen.reduce((a, q) => a + ST.quiz[q.id].n, 0), k = seen.reduce((a, q) => a + ST.quiz[q.id].c, 0); const topics = [...new Set(qs.map(q => q.topic))]; return `<div class="ch-card static"><div class="ch-card-top"><span class="num big">${c.num}</span><span class="muted small">${qs.length} questions</span></div><h3>${esc(c.title)}</h3><div class="ch-card-meta"><span>Seen ${seen.length}/${qs.length}</span><span>Accuracy ${n ? pct(k, n) + '%' : '—'}</span></div><div class="topics">${topics.map(t => `<a class="pill" href="#/practice/${c.id}?topic=${encodeURIComponent(t)}">${esc(t)}</a>`).join('')}</div><a class="btn btn-primary btn-block" href="#/practice/${c.id}">Practice chapter ${c.num}</a></div>`; }).join('')}</div>`;
    return 'Practice';
  }

  /* ================================================================ MOCK EXAM */
  let examTimer = null;
  function viewExam(v, params) {
    clearInterval(examTimer);
    if (params.has('r') && ST.exams[+params.get('r')]) return examResults(v, ST.exams[+params.get('r')], +params.get('r'));
    if (ST.examActive) return examRun(v);
    const last = ST.examCfg || { minutes: 45, count: 20, diff: 'mixed', chs: CH.map(c => c.id) };
    v.innerHTML = `<header class="page-head"><div><div class="eyebrow">Exam preparation</div><h1>Mock exam</h1><p class="lead">Random questions from the bank under a countdown. Navigate freely, flag questions for review, then submit for a score, explanations, weak topics and recommended chapters.</p></div></header>
    <div class="callout note"><b>About the format.</b> The course materials give the grading weight (closed-book final exam, 55%) and the exam scope (18 key concepts) but <b>no official exam format, length or question types</b>. This mock exam is a self-designed simulation. It auto-grades multiple-choice, true/false and numerical questions; practise short-answer questions in Practice mode.</div>
    <form class="card exam-cfg" id="cfg">
      <div class="cfg-row"><label>Duration<select name="minutes">${[15, 30, 45, 60, 90, 120].map(m => `<option value="${m}" ${m === last.minutes ? 'selected' : ''}>${m} minutes</option>`).join('')}</select></label>
      <label>Number of questions<select name="count">${[10, 15, 20, 30, 40, 60].map(n => `<option value="${n}" ${n === last.count ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      <label>Difficulty<select name="diff">${[['mixed', 'Mixed'], ['1', 'Easy only'], ['2', 'Medium only'], ['3', 'Hard only'], ['23', 'Medium + Hard']].map(([v2, t]) => `<option value="${v2}" ${v2 === last.diff ? 'selected' : ''}>${t}</option>`).join('')}</select></label></div>
      <fieldset><legend>Chapters</legend><div class="chk-grid">${CH.map(c => `<label class="chk"><input type="checkbox" name="ch" value="${c.id}" ${last.chs.includes(c.id) ? 'checked' : ''}> <span>Ch ${c.num} ${esc(c.short)}</span></label>`).join('')}</div>
      <div class="btn-row"><button type="button" class="btn btn-sm" data-all="1">Select all</button><button type="button" class="btn btn-sm" data-all="0">Clear</button></div></fieldset>
      <p class="muted small" id="poolInfo"></p>
      <div class="btn-row"><button class="btn btn-primary" type="submit">${icon('timer')} Start exam</button></div>
    </form>
    ${ST.exams.length ? `<section class="card mt"><h2>Previous attempts</h2><ul class="recent">${ST.exams.map((e, i) => ({ e, i })).reverse().map(({ e, i }) => `<li><a href="#/exam?r=${i}">${icon('timer')}<span>${e.score}/${e.total} · ${e.pct}%</span><small>${new Date(e.ts).toLocaleString()} · ${e.cfg.minutes} min · used ${fmtTime(e.used)}</small></a></li>`).join('')}</ul></section>` : ''}`;
    const form = $('#cfg', v);
    const pool = () => { const fd = new FormData(form); const chs = fd.getAll('ch'); const d = fd.get('diff'); return { cfg: { minutes: +fd.get('minutes'), count: +fd.get('count'), diff: d, chs }, qs: BANK.filter(q => q.type !== 'short' && chs.includes(q.ch) && (d === 'mixed' || d.includes(String(q.diff)))) }; };
    const info = () => { const { cfg, qs } = pool(); $('#poolInfo', v).textContent = `${qs.length} eligible questions in the pool.` + (qs.length < cfg.count ? ` The exam will use all ${qs.length}.` : ''); };
    form.addEventListener('change', info); info();
    $$('[data-all]', form).forEach(b => b.onclick = () => { $$('input[name=ch]', form).forEach(c => c.checked = b.dataset.all === '1'); info(); });
    form.addEventListener('submit', e => {
      e.preventDefault(); const { cfg, qs } = pool();
      if (!qs.length) { $('#poolInfo', v).textContent = 'Select at least one chapter with eligible questions.'; return; }
      const pick = shuffle(qs).slice(0, cfg.count);
      ST.examCfg = cfg;
      ST.examActive = { cfg, qids: pick.map(q => q.id), answers: {}, flags: {}, idx: 0, start: Date.now(), end: Date.now() + cfg.minutes * 60000 };
      save(true); render();
    });
    return 'Mock exam';
  }
  function examRun(v) {
    const X = ST.examActive; const qs = X.qids.map(id => qById[id]).filter(Boolean);
    v.innerHTML = `<div class="exam">
      <div class="exam-bar"><div><b>Mock exam</b><span class="muted small"> · ${qs.length} questions · ${X.cfg.minutes} min</span></div><div class="timer" id="timer" role="timer" aria-live="off">--:--</div><button class="btn btn-primary" id="submitBtn">Submit exam</button></div>
      <div class="exam-body"><div class="exam-main card" id="eq"></div>
      <aside class="exam-side card"><div class="side-h">Questions</div><div class="qgrid" id="qgrid"></div>
        <div class="legend-q"><span><i class="lq lq-ans"></i>Answered</span><span><i class="lq lq-flag"></i>Flagged</span><span><i class="lq lq-cur"></i>Current</span></div>
        <button class="btn btn-ghost btn-block" id="abandon">Abandon exam</button></aside></div>
      <div class="modal" id="modal" hidden></div></div>`;
    const grid = () => { $('#qgrid', v).innerHTML = qs.map((q, k) => `<button type="button" class="qb${X.answers[q.id] !== undefined && X.answers[q.id] !== '' ? ' ans' : ''}${X.flags[q.id] ? ' flag' : ''}${k === X.idx ? ' cur' : ''}" data-k="${k}" aria-label="Question ${k + 1}">${k + 1}</button>`).join(''); $$('.qb', v).forEach(b => b.onclick = () => { X.idx = +b.dataset.k; save(); showQ(); }); };
    const showQ = () => {
      const q = qs[X.idx]; const sel = X.answers[q.id];
      $('#eq', v).innerHTML = `<div class="quiz-top"><span class="muted">Question ${X.idx + 1} of ${qs.length}</span><span class="metas"><span class="pill">Ch ${chById[q.ch].num}</span><span class="pill">${typeLabel(q.type)}</span><span class="pill d${q.diff}">${diffLabel(q.diff)}</span></span></div>
        <div class="quiz-q">${q.q}</div><div class="quiz-a">${answerInput(q, sel)}</div>
        <div class="quiz-nav"><button class="btn" id="prevQ" ${X.idx === 0 ? 'disabled' : ''}>← Previous</button><label class="flag-t"><input type="checkbox" id="flagQ" ${X.flags[q.id] ? 'checked' : ''}> ${icon('flag')} Mark for review</label><button class="btn btn-primary" id="nextQ">${X.idx === qs.length - 1 ? 'Review & submit' : 'Next →'}</button></div>`;
      typeset($('#eq', v));
      if (q.type === 'num') { const b = $('.check', v); b.textContent = 'Save'; const inp = $('.num-in input', v); const st = () => { X.answers[q.id] = inp.value.trim(); save(); grid(); }; inp.addEventListener('input', st); b.onclick = st; inp.focus(); }
      else $$('.opt', v).forEach(b => b.onclick = () => { $$('.opt', v).forEach(o => o.classList.remove('sel')); b.classList.add('sel'); X.answers[q.id] = q.type === 'mcq' ? +b.dataset.k : b.dataset.v === 'true'; save(); grid(); });
      $('#prevQ', v).onclick = () => { X.idx--; save(); showQ(); };
      $('#nextQ', v).onclick = () => { if (X.idx < qs.length - 1) { X.idx++; save(); showQ(); } else confirmSubmit(); };
      $('#flagQ', v).onchange = e => { if (e.target.checked) X.flags[q.id] = 1; else delete X.flags[q.id]; save(); grid(); };
      grid();
    };
    const tick = () => { const left = (X.end - Date.now()) / 1000; const t = $('#timer', v); if (!t) return; t.textContent = fmtTime(left); t.classList.toggle('low', left < 300); t.classList.toggle('crit', left < 60); if (left <= 0) { clearInterval(examTimer); submitExam(true); } };
    const confirmSubmit = () => {
      const un = qs.filter(q => X.answers[q.id] === undefined || X.answers[q.id] === '').length, fl = Object.keys(X.flags).length;
      const m = $('#modal', v); m.hidden = false;
      m.innerHTML = `<div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="mt"><h3 id="mt">Submit your exam?</h3><p>${un ? `<b>${un}</b> unanswered question${un > 1 ? 's' : ''}. ` : 'All questions answered. '}${fl ? `<b>${fl}</b> flagged for review.` : ''}</p><p class="muted small">Time remaining: ${fmtTime((X.end - Date.now()) / 1000)}</p><div class="btn-row"><button class="btn" id="mc">Keep working</button><button class="btn btn-primary" id="ms">Submit</button></div></div>`;
      $('#mc', m).onclick = () => m.hidden = true; $('#ms', m).onclick = () => submitExam(false); $('#ms', m).focus();
    };
    $('#submitBtn', v).onclick = confirmSubmit;
    $('#abandon', v).onclick = () => { const m = $('#modal', v); m.hidden = false; m.innerHTML = `<div class="modal-card"><h3>Abandon this exam?</h3><p>Your answers will be discarded and nothing will be recorded.</p><div class="btn-row"><button class="btn" id="mc">Cancel</button><button class="btn bad-b" id="ma">Abandon</button></div></div>`; $('#mc', m).onclick = () => m.hidden = true; $('#ma', m).onclick = () => { clearInterval(examTimer); ST.examActive = null; save(true); render(); }; };
    showQ(); tick(); examTimer = setInterval(tick, 1000); onCleanup(() => clearInterval(examTimer));
    return 'Mock exam (in progress)';
  }
  function submitExam(timeUp) {
    clearInterval(examTimer);
    const X = ST.examActive; if (!X) return;
    const items = X.qids.filter(id => qById[id]).map(id => { const q = qById[id], g = X.answers[id]; const ok = grade(q, g); if (g !== undefined && g !== '') recordAnswer(q, ok); return { id, given: g === undefined ? null : g, ok }; });
    const score = items.filter(i => i.ok).length;
    const used = Math.min((Date.now() - X.start) / 1000, X.cfg.minutes * 60);
    ST.exams.push({ ts: Date.now(), cfg: X.cfg, items, score, total: items.length, pct: pct(score, items.length), used, timeUp: !!timeUp, flags: Object.keys(X.flags) });
    ST.examActive = null; save(true);
    location.hash = '#/exam?r=' + (ST.exams.length - 1);
  }
  function examResults(v, E, idx) {
    const byCh = {}, byTopic = {};
    E.items.forEach(it => { const q = qById[it.id]; if (!q) return; const a = byCh[q.ch] = byCh[q.ch] || { n: 0, c: 0 }; a.n++; if (it.ok) a.c++; const k = q.ch + '|' + q.topic; const t = byTopic[k] = byTopic[k] || { ch: q.ch, topic: q.topic, n: 0, c: 0 }; t.n++; if (it.ok) t.c++; });
    const weak = Object.values(byTopic).filter(t => t.c / t.n < 0.7).sort((a, b) => a.c / a.n - b.c / b.n);
    const rec = Object.entries(byCh).filter(([, a]) => a.c / a.n < 0.7).sort((a, b) => a[1].c / a[1].n - b[1].c / b[1].n).map(([ch]) => chById[ch]);
    const unanswered = E.items.filter(i => i.given === null || i.given === '').length;
    v.innerHTML = `<header class="page-head"><div><div class="eyebrow"><a href="#/exam">Mock exam</a> · attempt ${idx + 1}</div><h1>Results</h1><p class="lead">${new Date(E.ts).toLocaleString()}${E.timeUp ? ' · submitted automatically when time ran out' : ''}</p></div><a class="btn btn-primary" href="#/exam">${icon('refresh')} New mock exam</a></header>
      <section class="tiles">
        <div class="tile"><div class="tile-k">Score</div><div class="tile-v ${E.pct >= 70 ? 'good' : E.pct >= 50 ? 'mid' : 'bad'}">${E.pct}%</div><div class="tile-s">${E.score} of ${E.total} correct</div></div>
        <div class="tile"><div class="tile-k">Incorrect</div><div class="tile-v">${E.total - E.score - unanswered}</div><div class="tile-s">${unanswered} unanswered</div></div>
        <div class="tile"><div class="tile-k">Time used</div><div class="tile-v">${fmtTime(E.used)}</div><div class="tile-s">of ${E.cfg.minutes}:00</div></div>
        <div class="tile"><div class="tile-k">Flagged</div><div class="tile-v">${(E.flags || []).length}</div><div class="tile-s">marked for review</div></div>
      </section>
      <div class="grid-dash">
        <section class="card"><h2>By chapter</h2><div class="ch-progress">${Object.entries(byCh).sort((a, b) => chById[a[0]].num - chById[b[0]].num).map(([ch, a]) => `<a class="chp-row" href="#/chapter/${ch}"><span class="num">${chById[ch].num}</span><span class="t">${esc(chById[ch].short)}</span><span class="bar small ${a.c / a.n < 0.7 ? 'bad' : ''}"><i style="width:${pct(a.c, a.n)}%"></i></span><span class="p">${a.c}/${a.n}</span></a>`).join('')}</div></section>
        <section class="card"><h2>Weak topics</h2>${weak.length ? `<ul class="weak">${weak.map(w => `<li><a href="#/practice/${w.ch}?topic=${encodeURIComponent(w.topic)}"><span>${esc(w.topic)}</span><small>Ch ${chById[w.ch].num} · ${w.c}/${w.n} correct</small></a><span class="bar small bad"><i style="width:${pct(w.c, w.n)}%"></i></span></li>`).join('')}</ul>` : '<p class="muted">No weak topics in this attempt (every topic ≥ 70%).</p>'}
          <h2 class="mt">Recommended chapters</h2>${rec.length ? `<div class="btn-col">${rec.map(c => `<a class="btn" href="#/chapter/${c.id}">Ch ${c.num} · ${esc(c.title)}</a>`).join('')}</div>` : '<p class="muted">Nothing urgent. Try a harder difficulty or more chapters.</p>'}</section>
      </div>
      <section class="card mt"><div class="card-h"><h2>Question review</h2><label class="chk"><input type="checkbox" id="onlyWrong"> Show only incorrect</label></div><div class="review" id="rev">${E.items.map((it, k) => qById[it.id] ? `<div class="rev-wrap ${it.ok ? 'is-ok' : 'is-no'}"><div class="rev-n">Q${k + 1}${(E.flags || []).includes(it.id) ? ' ' + icon('flag') : ''}</div>${reviewItem(qById[it.id], it.given)}</div>` : '').join('')}</div></section>`;
    $('#onlyWrong', v).onchange = e => $('#rev', v).classList.toggle('only-wrong', e.target.checked);
    return 'Mock exam results';
  }

  /* ================================================================ FLASHCARDS */
  function buildDeck() {
    const d = [];
    CH.forEach(c => {
      c.definitions.forEach(([t, def], i) => d.push({ id: c.id + 'd' + i, ch: c.id, kind: 'Definition', front: t, back: def }));
      c.formulas.forEach((f, i) => d.push({ id: c.id + 'f' + i, ch: c.id, kind: 'Formula', front: f.name, back: `\\[${f.tex}\\]<p class="muted small">${f.explain}</p>` }));
    });
    (C.flashcardsExtra || []).forEach((x, i) => d.push({ id: 'x' + i, ch: x.ch, kind: 'Concept', front: x.front, back: x.back }));
    return d;
  }
  const DECK = buildDeck();
  function viewFlashcards(v, params) {
    const chF = params.get('ch') || 'all', mode = params.get('mode') || 'all';
    let deck = DECK.filter(c => (chF === 'all' || c.ch === chF) && (mode === 'all' || (mode === 'new' && ST.cards[c.id] !== 'learned') || (mode === 'difficult' && ST.cards[c.id] === 'difficult')));
    if (params.get('shuffle') === '1') deck = shuffle(deck);
    let i = 0;
    const counts = list => ({ l: list.filter(c => ST.cards[c.id] === 'learned').length, d: list.filter(c => ST.cards[c.id] === 'difficult').length });
    const scope = DECK.filter(c => chF === 'all' || c.ch === chF); const cnt = counts(scope);
    const href = (o) => { const p = new URLSearchParams({ ch: chF, mode, ...o }); return '#/flashcards?' + p.toString(); };
    v.innerHTML = `<header class="page-head"><div><div class="eyebrow">Exam preparation</div><h1>Flashcards</h1><p class="lead">${DECK.length} cards from every chapter’s definitions and formulas, plus frequently confused pairs. Click a card or press Space to flip; ←/→ to move; 1 = difficult, 2 = learned.</p></div></header>
    <div class="fc-filters card">
      <label>Chapter<select id="fcCh"><option value="all">All chapters</option>${CH.map(c => `<option value="${c.id}" ${chF === c.id ? 'selected' : ''}>Ch ${c.num} ${esc(c.short)}</option>`).join('')}</select></label>
      <div class="seg" role="group" aria-label="Review mode">${[['all', 'All cards'], ['new', 'Not learned'], ['difficult', 'Difficult only']].map(([m, t]) => `<a href="${href({ mode: m })}" class="${mode === m ? 'on' : ''}">${t}</a>`).join('')}</div>
      <a class="btn btn-sm" href="${href({ shuffle: '1', r: Date.now() })}">${icon('shuffle')} Shuffle</a>
      <div class="fc-stats"><span class="pill good">${cnt.l} learned</span><span class="pill bad">${cnt.d} difficult</span><span class="pill">${scope.length - cnt.l - cnt.d} new</span></div>
    </div>
    <div id="fcStage"></div>`;
    $('#fcCh', v).onchange = e => location.hash = href({ ch: e.target.value });
    const stage = $('#fcStage', v);
    const draw = () => {
      if (!deck.length) { stage.innerHTML = `<div class="card empty"><p>${mode === 'difficult' ? 'No cards marked difficult. Great!' : mode === 'new' ? 'Every card here is marked learned.' : 'No cards.'}</p><a class="btn" href="${href({ mode: 'all' })}">Show all cards</a></div>`; return; }
      const c = deck[i], st = ST.cards[c.id];
      stage.innerHTML = `<div class="fc-meta"><span>${i + 1} / ${deck.length}</span><span class="pill">Ch ${chById[c.ch].num} · ${c.kind}</span>${st ? `<span class="pill ${st === 'learned' ? 'good' : 'bad'}">${st}</span>` : ''}</div>
        <div class="fc-wrap"><div class="fc" id="fc" tabindex="0" role="button" aria-label="Flashcard: press to flip"><div class="fc-face fc-front"><div class="fc-kind">${c.kind}</div><div class="fc-text">${c.front}</div><div class="fc-hint">click to flip</div></div><div class="fc-face fc-back"><div class="fc-kind">Answer</div><div class="fc-text">${c.back}</div><a class="muted-link small" href="#/chapter/${c.ch}">Open Chapter ${chById[c.ch].num} →</a></div></div></div>
        <div class="fc-actions"><button class="btn" id="fcPrev" ${i === 0 ? 'disabled' : ''}>← Prev</button><button class="btn bad-b" id="fcDiff">${icon('flag')} Difficult</button><button class="btn good-b" id="fcLearn">${icon('check')} Learned</button><button class="btn" id="fcNext" ${i === deck.length - 1 ? 'disabled' : ''}>Next →</button></div>
        <div class="bar small"><i style="width:${pct(i + 1, deck.length)}%"></i></div>`;
      typeset(stage);
      const fc = $('#fc', stage); fc.onclick = e => { if (e.target.closest('a')) return; fc.classList.toggle('flipped'); };
      $('#fcPrev', stage).onclick = () => { if (i > 0) { i--; draw(); } };
      $('#fcNext', stage).onclick = () => { if (i < deck.length - 1) { i++; draw(); } };
      const mark = s => { ST.cards[c.id] = ST.cards[c.id] === s ? undefined : s; if (!ST.cards[c.id]) delete ST.cards[c.id]; save(); if (i < deck.length - 1) i++; draw(); const sc = counts(scope); const fs = $('.fc-stats', v); if (fs) fs.innerHTML = `<span class="pill good">${sc.l} learned</span><span class="pill bad">${sc.d} difficult</span><span class="pill">${scope.length - sc.l - sc.d} new</span>`; };
      $('#fcDiff', stage).onclick = () => mark('difficult'); $('#fcLearn', stage).onclick = () => mark('learned');
    };
    const key = e => { if (/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return; const fc = $('#fc'); if (!fc) return; if (e.key === ' ') { e.preventDefault(); fc.classList.toggle('flipped'); } else if (e.key === 'ArrowRight') $('#fcNext').click(); else if (e.key === 'ArrowLeft') $('#fcPrev').click(); else if (e.key === '1') $('#fcDiff').click(); else if (e.key === '2') $('#fcLearn').click(); };
    document.addEventListener('keydown', key); onCleanup(() => document.removeEventListener('keydown', key));
    draw();
    return 'Flashcards';
  }

  /* ================================================================ QUICK REVISION */
  function viewRevision(v, params) {
    const t = params.get('t') || 'concepts';
    const tabs = [['concepts', 'Key concepts'], ['formulas', 'Formula sheet'], ['glossary', 'Glossary'], ['summaries', 'Chapter summaries']];
    let body = '';
    if (t === 'concepts') body = `<p class="muted">The 18 concepts listed in <code>Summary of Key Concepts.pdf</code> define the final-exam scope. Each links to where it is taught.</p><div class="kc-cards">${C.keyConcepts.map((k, i) => { const chs = CH.filter(c => c.keyConcepts.includes(i + 1)); return `<div class="kc-card"><span class="kc-n">${i + 1}</span><div><b>${esc(k)}</b><div class="kc-links">${chs.map(c => `<a class="pill" href="#/chapter/${c.id}">Ch ${c.num} ${esc(c.short)}</a>`).join('')}</div></div></div>`; }).join('')}</div>`;
    else if (t === 'formulas') body = CH.map(c => `<section class="rev-sec"><h2><a href="#/chapter/${c.id}?s=formulas">Ch ${c.num} · ${esc(c.title)}</a></h2><div class="formulas compact">${c.formulas.map(f => `<div class="formula"><div class="f-name">${esc(f.name)}</div><div class="f-tex">\\[${f.tex}\\]</div><div class="f-exp">${f.explain}</div>${fxHtml(c.id, f)}</div>`).join('')}</div></section>`).join('');
    else if (t === 'glossary') { const all = []; CH.forEach(c => c.definitions.forEach(([term, d], i) => all.push({ term, d, c, i }))); all.sort((a, b) => stripHtml(a.term).localeCompare(stripHtml(b.term))); body = `<input class="filter" id="glossF" placeholder="Filter ${all.length} terms…" aria-label="Filter glossary"><dl class="defs gloss">${all.map(x => `<div data-k="${esc((stripHtml(x.term) + ' ' + stripHtml(x.d)).toLowerCase())}"><dt>${x.term} <a class="pill" href="#/chapter/${x.c.id}?s=def-${x.i}">Ch ${x.c.num}</a></dt><dd>${x.d}</dd></div>`).join('')}</dl>`; }
    else body = CH.map(c => `<section class="rev-sec"><h2><a href="#/chapter/${c.id}">Ch ${c.num} · ${esc(c.title)}</a></h2>${c.summary}<h3>Memorize</h3><ul class="memo">${c.memorize.map(m => `<li>${m}</li>`).join('')}</ul></section>`).join('');
    v.innerHTML = `<header class="page-head"><div><div class="eyebrow">Exam preparation</div><h1>Quick revision</h1><p class="lead">Everything on one page for the night before the exam.</p></div><button class="btn" id="printBtn">${icon('print')} Print</button></header>
      <div class="tabs" role="tablist">${tabs.map(([k, n]) => `<a role="tab" aria-selected="${k === t}" class="${k === t ? 'on' : ''}" href="#/revision?t=${k}">${n}</a>`).join('')}</div><div class="rev-body">${body}</div>`;
    $('#printBtn', v).onclick = () => window.print();
    const gf = $('#glossF', v); if (gf) gf.addEventListener('input', () => { const s = gf.value.toLowerCase(); $$('.gloss > div', v).forEach(d => d.hidden = s && !d.dataset.k.includes(s)); });
    return 'Quick revision';
  }

  /* ================================================================ COURSE WORKS */
  function viewCourseworks(v) {
    v.innerHTML = `<header class="page-head"><div><div class="eyebrow">Learn</div><h1>Course Works</h1><p class="lead">Every course work from your files, with the original questions preserved, step-by-step solutions, links to chapters and similar practice questions.</p></div></header>
    <div class="cw-grid">${CW.map(c => { const d = cwDone(c), t = cwTaskCount(c); return `<a class="cw-card" href="#/coursework/${c.id}"><div class="eyebrow">${esc(c.file)}</div><h3>${esc(c.title)}</h3><p class="muted">${esc(c.subtitle)}</p><div class="pill-row">${c.chapters.map(ch => `<span class="pill">Ch ${chById[ch].num}</span>`).join('')}</div><div class="bar"><i style="width:${pct(d, t)}%"></i></div><div class="muted small">${d}/${t} tasks done</div></a>`; }).join('')}</div>`;
    return 'Course Works';
  }
  function approachHtml(cwId, t) {
    const a = ((C.cwApproach || {})[cwId] || {})[t.id]; if (!a) return '';
    const links = (a.topics || []).map(s => { const [cid, tid] = s.split('/'), ch = chById[cid], L = ch && lessonsOf(ch); if (!L) return ''; const k = L.topics.findIndex(x => x.id === tid); if (k < 0) return ''; return `<a class="pill" href="#/chapter/${cid}?s=t-${tid}">Topic ${ch.num}.${k + 1} ${esc(L.topics[k].title)}</a>`; }).join('');
    return `<details class="approach" open><summary>How to approach it (try before opening the solution)</summary><ul>
      <li><b>What is asked:</b> ${a.ask}</li><li><b>Which method:</b> ${a.method}</li><li><b>Why this method:</b> ${a.why}</li><li><b>How to recognise it in an exam:</b> ${a.spot}</li><li><b>Watch out:</b> ${a.trap}</li></ul>
      ${links ? `<div class="pill-row"><span class="muted small">Learn it first:</span> ${links}</div>` : ''}</details>`;
  }
  function viewCoursework(v, cw, params) {
    pushRecent(cw.title, '#/coursework/' + cw.id, 'cw');
    let lastGroup = null;
    const srcBadge = s => s === 'given' ? '<span class="src slides">Answer given in the course file</span>' : '<span class="src own">My solution (not from the course materials)</span>';
    v.innerHTML = `<header class="page-head"><div><div class="eyebrow"><a href="#/courseworks">Course Works</a> · ${esc(cw.file)}</div><h1>${esc(cw.title)}</h1><p class="lead">${esc(cw.subtitle)}</p>
      <div class="meta-row">${cw.meta.map(([k, val]) => `<span><small>${esc(k)}</small><b>${esc(val)}</b></span>`).join('')}</div></div></header>
      <section class="block">${cw.intro}</section>
      <div class="task-nav">${cw.tasks.map(t => `<a href="#/coursework/${cw.id}?s=task-${t.id}" class="pill${ST.cw[cw.id + '/' + t.id] ? ' good' : ''}">${esc(t.label)}</a>`).join('')}</div>
      ${cw.tasks.map(t => { const g = t.group && t.group !== lastGroup ? `<h2 class="task-group">${esc(t.group)}</h2>` : ''; if (t.group) lastGroup = t.group; const key = cw.id + '/' + t.id; return `${g}<section class="task card" id="task-${t.id}">
        <div class="task-h"><h3>${esc(t.label)}${t.points ? ` <span class="muted small">[${t.points} points]</span>` : ''}</h3><div class="pill-row">${t.chapters.map(ch => `<a class="pill" href="#/chapter/${ch}">Ch ${chById[ch].num} ${esc(chById[ch].short)}</a>`).join('')}</div><label class="done-toggle"><input type="checkbox" data-task="${key}" ${ST.cw[key] ? 'checked' : ''}> Done</label></div>
        <div class="orig"><div class="orig-h">Original question</div>${t.question}</div>
        ${approachHtml(cw.id, t)}
        <details class="solution"><summary>Show step-by-step solution ${srcBadge(t.src)}</summary><div class="sol-body">${t.solution}</div></details>
        ${t.practice && t.practice.length ? `<div class="similar"><div class="orig-h">Similar practice</div>${t.practice.map((p, i) => `<details class="practice"><summary><span class="qn">S${i + 1}</span> ${p.q}</summary><div class="ans">${p.a}</div></details>`).join('')}</div>` : ''}
      </section>`; }).join('')}`;
    $$('[data-task]', v).forEach(cb => cb.onchange = () => { if (cb.checked) ST.cw[cb.dataset.task] = Date.now(); else delete ST.cw[cb.dataset.task]; save(); renderSidebar(); const p = $(`.task-nav a[href$="task-${cb.dataset.task.split('/')[1]}"]`, v); if (p) p.classList.toggle('good', cb.checked); });
    return cw.title;
  }

  /* ================================================================ SEARCH */
  let INDEX = null;
  function buildIndex() {
    const I = [];
    const add = (type, title, html, href, ch) => I.push({ type, title: stripHtml(title), text: stripHtml(html), href, ch });
    CH.forEach(c => {
      const b = `#/chapter/${c.id}`;
      add('Chapter', `Ch ${c.num} · ${c.title}`, c.overview, b, c);
      c.sections.forEach(s => add('Section', s.title, s.html, `${b}?s=sec-${s.id}`, c));
      c.definitions.forEach(([t, d], i) => add('Definition', t, d, `${b}?s=def-${i}`, c));
      c.formulas.forEach((f, i) => { const x = (C.formulaExamples && C.formulaExamples[c.id] || {})[f.name]; add('Formula', f.name, f.tex + ' ' + f.explain + (x ? ' Example: ' + x.q + ' ' + x.steps.join(' ') + ' ' + x.a : ''), `${b}?s=f-${i}`, c); });
      c.examples.forEach((e, i) => add('Example', e.title, e.problem + ' ' + e.solution, `${b}?s=ex-${i}`, c));
      c.practice.forEach((p, i) => add('Practice', p.q, p.a, `${b}?s=pr-${i}`, c));
      add('Mistakes', `Common mistakes · Ch ${c.num}`, c.mistakes.join(' '), `${b}?s=mistakes`, c);
      const L = lessonsOf(c);
      if (L) L.topics.forEach((t, k) => {
        add('Lesson', `Topic ${c.num}.${k + 1} · ${t.title}`, t.intro + ' ' + t.terms.map(x => x.join(' ')).join(' ') + ' ' + t.take.join(' '), `${b}?s=t-${t.id}`, c);
        t.examples.forEach(e => add('Worked example', `${t.title}: ${e.title}`, e.q + ' ' + e.steps.join(' ') + ' ' + e.answer, `${b}?s=${t.id}-wex`, c));
        add('Lesson practice', `Practice · ${t.title}`, t.practice.map(p => p.q).join(' '), `${b}?s=${t.id}-prac`, c);
      });
    });
    CW.forEach(cw => { add('Course Work', cw.title, cw.subtitle + ' ' + cw.intro, `#/coursework/${cw.id}`); cw.tasks.forEach(t => { const ap = ((C.cwApproach || {})[cw.id] || {})[t.id]; add('Course Work', `${cw.title} · ${t.label}`, t.question + ' ' + (ap ? [ap.ask, ap.method, ap.spot, ap.trap].join(' ') + ' ' : '') + t.solution, `#/coursework/${cw.id}?s=task-${t.id}`); }); });
    C.keyConcepts.forEach((k, i) => add('Key concept', `#${i + 1} ${k}`, k, '#/revision?t=concepts'));
    (C.flashcardsExtra || []).forEach(x => add('Flashcard', x.front, x.back, `#/flashcards?ch=${x.ch}`, chById[x.ch]));
    const TEXMAP = { beta: 'β', hat: '', bar: '', tilde: '', sigma: 'σ', mu: 'μ', rho: 'ρ', delta: 'δ', alpha: 'α', theta: 'θ', varepsilon: 'ε', epsilon: 'ε', sum: 'Σ', frac: '', sqrt: '√', mid: '|', le: '≤', ge: '≥', neq: '≠', approx: '≈', infty: '∞', cdot: '·', times: '×', pm: '±', Rightarrow: '⇒', to: '→', text: '', mathbf: '', boxed: '', left: '', right: '', quad: ' ', qquad: ' ', underbrace: '', underset: '', overset: '', partial: '∂', ln: 'ln', log: 'log', Delta: 'Δ', chi: 'χ', lambda: 'λ', gamma: 'γ', xrightarrow: '→' };
    const detex = s => s.replace(/\\[()\[\]]/g, ' ').replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)').replace(/\\([A-Za-z]+)/g, (m, w) => w in TEXMAP ? TEXMAP[w] : w).replace(/\\[,;!]/g, ' ').replace(/[{}]/g, '').replace(/\s+/g, ' ').trim();
    I.forEach(it => { it.title = detex(it.title); it.text = detex(it.text); it.lt = it.title.toLowerCase(); it.lx = it.text.toLowerCase(); });
    return I;
  }
  function viewSearch(v, params) {
    const q = (params.get('q') || '').trim();
    INDEX = INDEX || buildIndex();
    const toks = q.toLowerCase().split(/\s+/).filter(Boolean);
    let res = [];
    if (toks.length) {
      res = INDEX.map(it => { let s = 0; for (const t of toks) { const inT = it.lt.includes(t), inX = it.lx.includes(t); if (!inT && !inX) return null; s += inT ? 10 : 0; s += inX ? 1 + Math.min(4, it.lx.split(t).length - 1) * 0.5 : 0; } if (it.lt.includes(q.toLowerCase())) s += 15; if (it.type === 'Definition' || it.type === 'Formula') s += 2; return { it, s }; }).filter(Boolean).sort((a, b) => b.s - a.s).slice(0, 60);
    }
    const hl = s => { let out = esc(s); toks.forEach(t => { out = out.replace(new RegExp('(' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi'), '<mark>$1</mark>'); }); return out; };
    const snip = it => { const p = it.lx.indexOf(toks[0]); const a = Math.max(0, p - 70); return (a > 0 ? '…' : '') + it.text.slice(a, a + 200) + (it.text.length > a + 200 ? '…' : ''); };
    v.innerHTML = `<header class="page-head"><div><div class="eyebrow">Search</div><h1>${q ? `Results for “${esc(q)}”` : 'Search the course'}</h1><p class="lead">${q ? `${res.length}${res.length === 60 ? '+' : ''} matches across chapters, formulas, definitions, examples and Course Works.` : 'Type in the search box above (press / to focus). Try “partialling out”, “VIF”, “WLS”, “p-value”, “turning point”.'}</p></div></header>
      ${q && !res.length ? '<div class="card empty"><p>No matches. Try fewer or different words (e.g. “hetero” instead of “heteroskedasticity-robust standard errors”).</p></div>' : ''}
      <div class="results no-math">${res.map(({ it }) => `<a class="result" href="${it.href}"><div class="r-top"><span class="pill">${it.type}</span>${it.ch ? `<span class="muted small">Ch ${it.ch.num} · ${esc(it.ch.short)}</span>` : ''}</div><div class="r-title">${hl(it.title)}</div><div class="r-snip">${hl(snip(it))}</div></a>`).join('')}</div>`;
    return q ? 'Search: ' + q : 'Search';
  }

  /* ================================================================ COVERAGE */
  function viewCoverage(v) {
    const L = (href, t) => `<a href="${href}">${t}</a>`;
    const files = [
      ['Summary of Key Concepts.pdf', 'Final-exam scope (18 concepts)', `${L('#/revision?t=concepts', 'Quick revision › Key concepts')}; ${L('#/', 'Dashboard')} scope panel; key-concept badges on every chapter`, 'full'],
      ['ecmt-lec1.pdf', 'Lecture 1: Introduction (35 pp.)', L('#/chapter/ch1', 'Chapter 1'), 'full'],
      ['ecmt-lec2.pdf', 'Lecture 2: Basic statistics (16 pp.)', L('#/chapter/ch2', 'Chapter 2'), 'full'],
      ['ecmt-lec3.pdf', 'Lecture 3: Probability (48 pp.)', L('#/chapter/ch3', 'Chapter 3'), 'full'],
      ['ecmt-lec4.pdf', 'Lecture 4: Sampling distribution, LLN, CLT (18 pp.)', L('#/chapter/ch4', 'Chapter 4'), 'full'],
      ['ecmt-lec5.pdf', 'Lecture 5: Simple regression (45 pp.)', L('#/chapter/ch5', 'Chapter 5'), 'full'],
      ['ecmt-lec6.pdf', 'Lecture 6: Multiple regression, estimation (44 pp.)', L('#/chapter/ch6', 'Chapter 6'), 'full'],
      ['ecmt-lec7.pdf', 'Further issues / functional form (32 pp.)', `${L('#/chapter/ch7', 'Chapter 7')} (same slides as lec8.pptx, merged)`, 'full'],
      ['ecmt-lec8.pptx', 'Further issues / functional form (32 slides)', `${L('#/chapter/ch7', 'Chapter 7')} (duplicate of lec7.pdf)`, 'full'],
      ['ecmt-lec9.pdf', 'Inference + OLS asymptotics (75 pp.)', `${L('#/chapter/ch9', 'Chapter 9')} (incl. vote1.dta Stata output)`, 'full'],
      ['ecmt-lec10.pdf', 'Heteroskedasticity, robust SE, WLS (43 pp.)', L('#/chapter/ch10', 'Chapter 10'), 'full'],
      ['Assignment.pdf', 'Written assignment Q1–Q8', `${L('#/coursework/cw2', 'Course Works › Assignment')}; Q4 also in ${L('#/chapter/ch8', 'Chapter 8')}; Q5 in ${L('#/chapter/ch10', 'Chapter 10')}`, 'full'],
      ['Exercise1.pdf', 'In-class exercise (joint distribution)', `${L('#/coursework/cw1', 'Course Works › In-class Exercise')}; questions in ${L('#/practice/ch3', 'Ch 3 practice')}`, 'full'],
      ['Excel_Instruction_1_to stu.xlsx', 'Lab 1: Sheet1 example, Sheets 2–4 exercises', `${L('#/coursework/cw3', 'Course Works › Lab Assignment 1')}; interactive charts (bus, weights, metro)`, 'full'],
      ['Lab Assignment Submission Requirements.docx', 'Lab submission rules (EN + CN)', L('#/coursework/cw3', 'Lab Assignment 1 › requirements'), 'full'],
      ['Group Assignment List-zhang.xlsx', 'Class roster + lab schedule', `${L('#/coursework/cw3', 'Lab schedule only')}. <b>Names and student IDs deliberately excluded</b> (personal data)`, 'partial'],
      ['Group Assignment List：2026-2027-1-ECON2010E-002.xlsx', 'Class roster + lab schedule', `${L('#/coursework/cw3', 'Lab schedule only')}. <b>Names and student IDs deliberately excluded</b> (personal data)`, 'partial']
    ];
    const flags = [
      ['Missing material', 'No slides on <b>dummy variables</b> (course outline lecture 9; key concept #14). Chapter 8 is supplementary, based on the textbook (Wooldridge Ch. 7), and clearly labelled.', '#/chapter/ch8'],
      ['Missing material', 'Lecture 10 refers to the linear probability model “as in Lecture 8”; that discussion is not in the uploaded files. It is covered briefly in Chapter 8 and Chapter 10.', '#/chapter/ch10?s=sec-lpm'],
      ['Missing material', 'Course outline lecture 12 (specification and data issues) has no file and is not among the 18 key concepts, so it is not covered.', '#/chapter/ch1?s=sec-admin'],
      ['Numbering', 'File numbers ≠ outline numbers: lec7.pdf and lec8.pptx are the same “Further Issues” slides; lec9.pdf contains outline lectures 7 (inference) and 10 (asymptotics).', '#/chapters'],
      ['Possible slide typo', 'Lecture 1, slides 7–8: “Norway economist Fisher”, most likely Ragnar <b>Frisch</b>.', '#/chapter/ch1?s=sec-what'],
      ['Wording', 'Lecture 1, slide 13: “education and schooling” should be earnings and schooling.', '#/chapter/ch1?s=sec-cef'],
      ['Slide typo', 'Lecture 2, slides 10/12: population variance summed to n but divided by N.', '#/chapter/ch2?s=sec-disp'],
      ['Slide error', 'Lecture 3, slide 29: the independence condition is written with a conditional probability on the left; the correct form is P(X=x, Y=y) = P(X=x)P(Y=y).', '#/chapter/ch3?s=sec-indep'],
      ['Notation', 'Lecture 5, slide 17: “E(u|x) = x(y − β₀ − β₁x) = 0” should be E[x(y − β₀ − β₁x)] = 0.', '#/chapter/ch5?s=sec-ols'],
      ['Naming conflict', 'Slides: SSE = explained, SSR = residual sum of squares. Assignment Q6 calls the minimized quantity “SSE”.', '#/chapter/ch5?s=sec-fit'],
      ['Formula check', 'Lecture 7/8, slide 23: turning point shown as |β̂₁/(2β̂₂)| (image) or β̂₁/(2β̂₂) (text). Correct general form: −β̂₁/(2β̂₂).', '#/chapter/ch7?s=sec-quad'],
      ['Garbled text', 'Lecture 9, slide 42: “it is impossible be individually significant”.', '#/chapter/ch9?s=sec-ftest'],
      ['Lost symbol', 'Lecture 9, slide 26: the α in the critical-value statement did not survive extraction; 1.96 corresponds to α = 5% two-sided.', '#/chapter/ch9?s=sec-ttest'],
      ['Notation', 'Lecture 10, slide 3: A5 written as Var(u|x) = σ²I (matrix notation for a scalar statement).', '#/chapter/ch10?s=sec-what'],
      ['Likely typo', 'Assignment Q3: sat coefficient 0.0148 gives GPA = 16.66 on a 4-point scale; the textbook version (0.00148) gives 2.676. Both shown.', '#/coursework/cw2?s=task-q3'],
      ['Contradiction', 'Lab requirements: English says copy the PDF to the teacher’s computer; Chinese says send by email. The Chinese file-naming line is blank.', '#/coursework/cw3'],
      ['Ambiguity', 'Lab Sheet2 Q1: English “median” vs Chinese 下中位数 (lower median): 20.55 vs 20.5. Both given.', '#/coursework/cw3?s=task-s2q1'],
      ['Ambiguity', 'Lab Sheet2 Q4: “measure of center for position”: position is categorical (mode = guard); PPG by position also given.', '#/coursework/cw3?s=task-s2q4'],
      ['Data note', 'Lecture 5 cookies/happiness scatter: numbers read off the slide figure (the slide shows no table).', '#/chapter/ch5?s=examples'],
      ['No official format', 'No exam format, past papers or official solutions were provided. The mock exam, question bank and all solutions marked “my solution” are self-made.', '#/exam'],
      ['Academic integrity', 'Assignment.pdf prohibits AI assistance. Its due date (Dec 3) has passed; solutions are for revision only.', '#/coursework/cw2']
    ];
    const counts = { q: BANK.length, f: DECK.length, s: CH.reduce((a, c) => a + c.sections.length, 0), fo: CH.reduce((a, c) => a + c.formulas.length, 0), ex: CH.reduce((a, c) => a + c.examples.length, 0), t: CW.reduce((a, c) => a + c.tasks.length, 0) };
    v.innerHTML = `<header class="page-head"><div><div class="eyebrow">About</div><h1>Content coverage &amp; source notes</h1><p class="lead">Every uploaded file mapped to where it appears on this site, plus contradictions, possible errors and missing material found while building it.</p></div></header>
    <section class="tiles"><div class="tile"><div class="tile-k">Files processed</div><div class="tile-v">${files.length}<small>/${files.length}</small></div></div><div class="tile"><div class="tile-k">Theory sections</div><div class="tile-v">${counts.s}</div><div class="tile-s">${counts.fo} formulas · ${counts.ex} worked examples</div></div><div class="tile"><div class="tile-k">Course Work tasks</div><div class="tile-v">${counts.t}</div></div><div class="tile"><div class="tile-k">Questions · cards</div><div class="tile-v">${counts.q}<small> · ${counts.f}</small></div></div></section>
    <section class="card"><h2>File → site checklist</h2><div class="tbl-wrap"><table class="tbl cov"><thead><tr><th></th><th>File</th><th>Content</th><th>Where on this site</th></tr></thead><tbody>${files.map(([f, c, w, st]) => `<tr><td><span class="badge ${st === 'full' ? 'good' : 'mid'}" title="${st === 'full' ? 'Fully covered' : 'Partially used by design'}">${st === 'full' ? '✓' : '◐'}</span></td><td><code>${esc(f)}</code></td><td>${c}</td><td>${w}</td></tr>`).join('')}</tbody></table></div>
      <p class="muted small">✓ fully covered · ◐ used partially on purpose (personal data removed)</p></section>
    <section class="card mt"><h2>Key concepts → chapters</h2><div class="tbl-wrap"><table class="tbl"><thead><tr><th>#</th><th>Key concept (exam scope)</th><th>Covered in</th></tr></thead><tbody>${C.keyConcepts.map((k, i) => `<tr><td>${i + 1}</td><td>${esc(k)}</td><td>${CH.filter(c => c.keyConcepts.includes(i + 1)).map(c => `<a class="pill" href="#/chapter/${c.id}">Ch ${c.num}</a>`).join(' ')}</td></tr>`).join('')}</tbody></table></div></section>
    <section class="card mt"><h2>Contradictions, possible errors and missing information</h2><ul class="flags">${flags.map(([k, t, h]) => `<li><span class="pill warnpill">${k}</span><span>${t}</span><a class="muted-link small" href="${h}">View →</a></li>`).join('')}</ul></section>
    <section class="card mt"><h2>How solutions are labelled</h2><p><span class="src slides">From the slides</span> worked examples and numbers taken from the lecture slides. <span class="src own">My worked example / My solution</span> written for this site where the materials give no answer; verify with your instructor if in doubt. <span class="src slides">Answer given in the course file</span> only the Sheet1 example of the lab file.</p></section>`;
    return 'Coverage';
  }

  /* ------------------------------------------------------------ shell wiring */
  function init() {
    applyTheme();
    $('#themeBtn').onclick = () => { ST.theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'; save(); applyTheme(); };
    if (window.matchMedia) matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (!ST.theme) applyTheme(); });
    $('#menuBtn').onclick = () => document.body.classList.toggle('nav-open');
    $('#scrim').onclick = () => document.body.classList.remove('nav-open');
    const si = $('#searchInput'); let st = null;
    si.addEventListener('input', () => { clearTimeout(st); st = setTimeout(() => { const q = si.value.trim(); if (q) { const h = '#/search?q=' + encodeURIComponent(q); if (location.hash !== h) { history.replaceState(null, '', h); render(); si.focus(); } } }, 220); });
    si.addEventListener('keydown', e => { if (e.key === 'Enter') { const q = si.value.trim(); if (q) location.hash = '#/search?q=' + encodeURIComponent(q); } if (e.key === 'Escape') si.blur(); });
    document.addEventListener('keydown', e => { if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); si.focus(); si.select(); } });
    window.addEventListener('hashchange', render);
    render();
    if (parse().parts[0] === 'search') si.value = parse().params.get('q') || '';
  }
  // render after KaTeX (deferred) is ready, but don't block on it
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.addEventListener('load', () => { const v = $('#view'); if (v && !v.querySelector('.katex')) typeset(v); });
})();
