/* ==========================================================================
   RADREF — MODO ESTUDO v3 (REPETIÇÃO ESPAÇADA SRS + PROVA ORAL + SIMULADO)
   Baseado em evidência:
   - Testing Effect / Active Recall (Roediger & Butler 2011; Karpicke & Roediger 2008)
   - Distributed Practice & Interleaving (Cepeda et al. 2006; Rohrer et al. 2015)
   Recursos:
   - Algoritmo SM-2 adaptado (1 Errei · 2 Difícil · 3 Bom · 4 Fácil) sincronizado na conta
   - Consolidação pré-prova + Meta diária configurável + Previsão de revisões (7 dias) + Pontos Fracos
   - 3 modalidades: Evocação Livre, Com Pista + DDx e Múltipla Escolha (atalhos A–D)
   - Direção reversível: Achados → Diagnóstico OU Diagnóstico → Achados & DDx (Prova Oral)
   - Simulado Rápido (10 ou 20 questões) com cronômetro e relatório por especialidade
   - Sessão focada vinda diretamente dos filtros do Glossário
   ========================================================================== */
(function initRadRefStudy() {
  const SYSTEMS = [
    'all',
    'Abdome & Pelve',
    'Tórax',
    'Neuro & C/P',
    'MSK',
    'Mama & Gineco',
    'Pediatria',
    'Variações Anatômicas',
    'Gamuts & DDx'
  ];
  const DAILY_NEW_CAP = 15;
  const DAY_MS = 86400000;

  let source = 'misto';               // 'misto' | 'casoteca' | 'glossario'
  let sysFilter = 'all';
  let queueMode = 'srs';              // 'srs' | 'hard' | 'free' | 'sim10' | 'sim20'
  let retrievalMode = 'free';         // 'free' | 'cued' | 'mcq'
  let cardDirection = 'clue_to_dx';   // 'clue_to_dx' | 'dx_to_clue'
  let showStatsPanel = false;

  let customDeckItems = null;         // array of glossary objects when launched from Glossary
  let customDeckLabel = '';

  let srsState = {
    cards: {},
    stats: { totalReviews: 0, totalHits: 0, streakDays: 0, lastStudyDate: '', dailyReviewed: 0, examDate: '', dailyGoal: 20 }
  };
  let srsSynced = false;
  let saveTimer = null;

  let deck = [];
  let idx = 0;
  let revealed = false;
  let hintShown = false;
  let userGuess = '';
  let mcqChoice = null;
  let mcqOptionsCache = {};
  let sessionHits = 0;
  let sessionMisses = 0;
  let sessionLog = [];                // [{ item, hit, quality }]
  let sessionStartMs = 0;
  let sessionElapsedSec = 0;
  let timerHandle = null;

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function normKey(s) {
    if (window.RadRefStore && typeof window.RadRefStore.normKey === 'function') {
      return window.RadRefStore.normKey(s);
    }
    return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  }

  function todayIsoDate(nowDate = new Date()) {
    const y = nowDate.getFullYear();
    const m = String(nowDate.getMonth() + 1).padStart(2, '0');
    const d = String(nowDate.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function daysBetweenIso(d1, d2) {
    if (!d1 || !d2) return NaN;
    const t1 = Date.parse(d1 + 'T00:00:00');
    const t2 = Date.parse(d2 + 'T00:00:00');
    if (!Number.isFinite(t1) || !Number.isFinite(t2)) return NaN;
    return Math.round((t2 - t1) / DAY_MS);
  }

  function formatSec(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const mm = String(Math.floor(s / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Intercalação entre áreas (Rohrer et al., 2015) para melhorar discriminação entre diagnósticos
  function interleaveBySystem(items) {
    const buckets = new Map();
    shuffle(items).forEach((item) => {
      const k = item.sys || 'Geral';
      if (!buckets.has(k)) buckets.set(k, []);
      buckets.get(k).push(item);
    });
    const keys = shuffle(Array.from(buckets.keys()));
    const out = [];
    let remaining = true;
    while (remaining) {
      remaining = false;
      for (const k of keys) {
        const list = buckets.get(k);
        if (list && list.length) {
          out.push(list.shift());
          if (list.length) remaining = true;
        }
      }
    }
    return out;
  }

  // Mascara título principal e siglas ≥ 3 letras entre parênteses para não entregar a resposta na pista
  function maskTitleInText(text, title) {
    if (!text || !title) return text || '';
    let out = String(text);
    const clean = title.replace(/\(.*?\)/g, '').replace(/^DDx:\s*/i, '').trim();
    const candidates = [];
    if (clean.length >= 4) candidates.push(clean);

    // Extrai siglas em parênteses (ex.: CHC, EHP, PVNS, CPPD, PLCH, VCSEP)
    const parenMatches = title.match(/\(([^)]+)\)/g) || [];
    parenMatches.forEach((pm) => {
      const inner = pm.slice(1, -1);
      const acronyms = inner.match(/\b[A-Z]{3,6}\b/g) || [];
      acronyms.forEach((ac) => candidates.push(ac));
    });

    candidates.forEach((term) => {
      try {
        const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const re = term.length <= 6 && /^[A-Z]+$/.test(term)
          ? new RegExp(`\\b${escaped}\\b`, 'g')
          : new RegExp(escaped, 'gi');
        out = out.replace(re, '[•••]');
      } catch (_) {}
    });
    return out;
  }

  // Autoavaliação assistida na Evocação Livre/Com Pista (nunca substitui a escolha SM-2)
  function evaluateUserGuess(guess, officialTitle) {
    const g = normKey(guess);
    const t = normKey(officialTitle);
    if (!g || g.length < 2) return null;
    const tNoParen = normKey(String(officialTitle || '').replace(/\(.*?\)/g, ''));
    if (g === t || g === tNoParen || (g.length >= 4 && (t.includes(g) || tNoParen.includes(g)))) {
      return { cls: 'hit', label: 'Correspondência detectada ✓' };
    }
    // Siglas entre parênteses
    const paren = (String(officialTitle || '').match(/\(([^)]+)\)/g) || []).join(' ');
    const acrTokens = normKey(paren).split(' ').filter(w => w.length >= 2);
    if (acrTokens.includes(g)) {
      return { cls: 'hit', label: 'Sigla correspondente ✓' };
    }
    // Sobreposição de palavras-chave significativas
    const stop = new Set(['de', 'da', 'do', 'das', 'dos', 'em', 'na', 'no', 'com', 'sem', 'por', 'para', 'tipo', 'sindrome', 'doenca', 'lesao', 'lesoes', 'aguda', 'agudo', 'cronica', 'cronico', 'ddx']);
    const tWords = t.split(' ').filter(w => w.length >= 4 && !stop.has(w));
    const gWords = g.split(' ').filter(w => w.length >= 4 && !stop.has(w));
    if (tWords.length && gWords.length) {
      const matched = gWords.filter(gw => tWords.some(tw => tw.includes(gw) || gw.includes(tw)));
      if (matched.length / tWords.length >= 0.5 || matched.length >= 2) {
        return { cls: 'partial', label: 'Parcial — confira detalhes' };
      }
    }
    return { cls: 'check', label: 'Compare com o gabarito' };
  }

  /* ---------- Algoritmo SRS (SM-2 Adaptado + Consolidação Pré-Prova) ---------- */
  function computeNextSrs(prevCard, quality, examDateStr, nowDate = new Date()) {
    const prev = prevCard || {
      reps: 0,
      intervalDays: 0,
      ease: 2.5,
      lapses: 0,
      totalReviews: 0,
      hits: 0
    };
    const q = Number(quality);
    let reps = prev.reps || 0;
    let intervalDays = prev.intervalDays || 0;
    let ease = Number.isFinite(prev.ease) ? prev.ease : 2.5;
    let lapses = prev.lapses || 0;

    if (q <= 1) {
      reps = 0;
      lapses += 1;
      intervalDays = 1;
      ease = Math.max(1.3, +(ease - 0.20).toFixed(2));
    } else if (q === 2) {
      intervalDays = reps === 0 ? 1 : Math.max(1, Math.round(intervalDays * 1.2));
      reps += 1;
      ease = Math.max(1.3, +(ease - 0.15).toFixed(2));
    } else if (q === 3) {
      if (reps === 0) intervalDays = 1;
      else if (reps === 1) intervalDays = 4;
      else if (reps === 2) intervalDays = 10;
      else intervalDays = Math.max(2, Math.round(intervalDays * ease));
      reps += 1;
    } else {
      if (reps === 0) intervalDays = 3;
      else if (reps === 1) intervalDays = 8;
      else intervalDays = Math.max(4, Math.round(intervalDays * ease * 1.3));
      reps += 1;
      ease = Math.min(2.8, +(ease + 0.10).toFixed(2));
    }

    let cappedByExam = false;
    if (examDateStr) {
      const todayStr = todayIsoDate(nowDate);
      const daysToExam = daysBetweenIso(todayStr, examDateStr);
      if (Number.isFinite(daysToExam) && daysToExam >= 2) {
        const consolidationCap = Math.max(1, daysToExam - 3);
        if (intervalDays > consolidationCap) {
          intervalDays = consolidationCap;
          cappedByExam = true;
        }
      }
    }

    const dueMs = nowDate.getTime() + intervalDays * DAY_MS;
    return {
      reps,
      intervalDays,
      ease,
      lapses,
      totalReviews: (prev.totalReviews || 0) + 1,
      hits: (prev.hits || 0) + (q >= 2 ? 1 : 0),
      lastReviewAt: nowDate.toISOString(),
      dueAt: new Date(dueMs).toISOString(),
      cappedByExam
    };
  }

  function formatIntervalShort(days, isAgain, cappedByExam) {
    if (isAgain) return 'Rever · 1d';
    let txt;
    if (days <= 1) txt = '1 dia';
    else if (days < 30) txt = `${days} dias`;
    else if (days < 365) {
      const m = Math.round(days / 30);
      txt = m === 1 ? '1 mês' : `${m} meses`;
    } else {
      txt = `${(days / 365).toFixed(1).replace('.', ',')} ano`;
    }
    return cappedByExam ? `${txt} (prova)` : txt;
  }

  function isCardDue(srsRec, nowMs) {
    if (!srsRec || !srsRec.dueAt) return false;
    const t = Date.parse(srsRec.dueAt);
    return Number.isFinite(t) && t <= nowMs;
  }

  function getCardBadge(glossName) {
    const rec = srsState.cards['gloss:' + normKey(glossName)];
    if (!rec || !rec.totalReviews) return null;
    if (isCardDue(rec, Date.now())) return { cls: 'due', label: 'Revisar hoje' };
    if ((rec.intervalDays || 0) >= 14) return { cls: 'mastered', label: 'Dominado' };
    return { cls: 'learning', label: `SRS ${rec.intervalDays || 1}d` };
  }

  /* ---------- Pool de Cartões & Persistência ---------- */
  function getAllPoolCards(overrideSource, overrideSys) {
    const src = overrideSource || source;
    const sys = overrideSys || sysFilter;
    const cards = [];
    const userCases = (window.RadRefArchive && typeof window.RadRefArchive.getCachedCases === 'function')
      ? window.RadRefArchive.getCachedCases() : [];
    const gloss = (typeof glossaryData !== 'undefined' && Array.isArray(glossaryData)) ? glossaryData : [];

    if (src === 'casoteca' || src === 'misto') {
      userCases.forEach((c) => {
        if (sys !== 'all' && c.sys !== sys) return;
        if (!c.images || !c.images.length) return;
        cards.push({ key: 'case:' + c.id, kind: 'case', sys: c.sys || 'Geral', title: c.title || 'Caso', data: c });
      });
    }
    if (src === 'glossario' || src === 'misto') {
      gloss.forEach((g) => {
        if (sys !== 'all' && g.sys !== sys) return;
        cards.push({ key: 'gloss:' + normKey(g.name), kind: 'gloss', sys: g.sys || 'Geral', title: g.name, data: g });
      });
    }
    return cards;
  }

  function persistSrsDebounced() {
    if (!window.RadRefStore || typeof window.RadRefStore.saveStudySrs !== 'function') return;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(async () => {
      try {
        const res = await window.RadRefStore.saveStudySrs(srsState);
        srsSynced = Boolean(res && res.synced);
        updateSyncPillDom();
      } catch (_) {}
    }, 450);
  }

  function updateSyncPillDom() {
    const pill = document.getElementById('studySyncPill');
    if (!pill) return;
    const sess = window.RadRefStore?.getSession();
    if (sess && srsSynced) {
      pill.className = 'arch-mode-pill cloud';
      pill.textContent = 'Nuvem · SRS sincronizado';
    } else if (sess) {
      pill.className = 'arch-mode-pill local';
      pill.textContent = 'Conta local · SRS salvo';
    } else {
      pill.className = 'arch-mode-pill local';
      pill.textContent = 'SRS neste dispositivo';
    }
  }

  function updateSidebarBadge() {
    const badge = document.getElementById('studyNavCount');
    if (!badge) return;
    const nowMs = Date.now();
    const allCards = getAllPoolCards('misto', 'all');
    let dueCount = 0;
    allCards.forEach((c) => {
      if (isCardDue(srsState.cards[c.key], nowMs)) dueCount++;
    });
    badge.textContent = dueCount > 0 ? `${dueCount} hoje` : 'SRS';
  }

  async function syncFromAccount() {
    if (window.RadRefStore && typeof window.RadRefStore.loadStudySrs === 'function') {
      try {
        const res = await window.RadRefStore.loadStudySrs();
        if (res && res.state) {
          srsState = res.state;
          if (!srsState.stats) srsState.stats = {};
          if (!srsState.stats.dailyGoal) srsState.stats.dailyGoal = 20;
          srsSynced = Boolean(res.synced);
        }
      } catch (_) {
        srsSynced = false;
      }
    }
    updateSidebarBadge();
    buildDeck();
    if (typeof window.filterGlossary === 'function') {
      try { window.filterGlossary(); } catch (_) {}
    }
  }

  /* ---------- Cronômetro leve para Simulado ---------- */
  function stopTimer() {
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
  }

  function startTimerIfNeeded() {
    stopTimer();
    const isSim = queueMode === 'sim10' || queueMode === 'sim20';
    sessionStartMs = Date.now();
    sessionElapsedSec = 0;
    if (!isSim) return;
    timerHandle = setInterval(() => {
      if (idx >= deck.length) {
        stopTimer();
        return;
      }
      const sec = document.getElementById('sec-estudo');
      if (!sec || !sec.classList.contains('active')) return;
      sessionElapsedSec++;
      const el = document.getElementById('studySimTimer');
      if (el) el.textContent = formatSec(sessionElapsedSec);
    }, 1000);
  }

  /* ---------- Geração de Distratores Plausíveis para Múltipla Escolha ---------- */
  function getMcqOptions(item, slotIndex) {
    const cacheKey = `${slotIndex}|${item.key}`;
    if (mcqOptionsCache[cacheKey]) return mcqOptionsCache[cacheKey];

    const gloss = (typeof glossaryData !== 'undefined' && Array.isArray(glossaryData)) ? glossaryData : [];
    const correctLabel = item.kind === 'case'
      ? (item.data.diseaseName || item.data.title)
      : item.data.name;
    const correctNorm = normKey(correctLabel);

    const ddxBlob = normKey(item.kind === 'gloss' ? (item.data.ddx || '') : (item.data.notes || ''));
    const sameSys = gloss.filter((g) => g.sys === item.sys && normKey(g.name) !== correctNorm);
    const ddxMatches = sameSys.filter((g) => {
      const shortName = normKey(g.name.replace(/\(.*?\)/g, ''));
      return shortName.length >= 4 && ddxBlob.includes(shortName);
    });
    const otherSameSys = shuffle(sameSys.filter((g) => !ddxMatches.includes(g)));
    const fallbackAll = shuffle(gloss.filter((g) => g.sys !== item.sys && normKey(g.name) !== correctNorm));

    const distractors = [];
    const seen = new Set([correctNorm]);
    for (const cand of [...shuffle(ddxMatches), ...otherSameSys, ...fallbackAll]) {
      const n = normKey(cand.name);
      if (seen.has(n)) continue;
      seen.add(n);
      distractors.push({ label: cand.name, sys: cand.sys, isCorrect: false });
      if (distractors.length === 3) break;
    }

    const opts = shuffle([
      { label: correctLabel, sys: item.sys, isCorrect: true },
      ...distractors
    ]);
    mcqOptionsCache[cacheKey] = opts;
    return opts;
  }

  /* ---------- Montagem da Fila (SRS / Difíceis / Intercalado / Simulado / Custom) ---------- */
  function buildDeck() {
    const nowMs = Date.now();
    mcqOptionsCache = {};

    if (customDeckItems && customDeckItems.length) {
      deck = customDeckItems.map((g) => ({
        key: 'gloss:' + normKey(g.name),
        kind: 'gloss',
        sys: g.sys || 'Geral',
        title: g.name,
        data: g
      }));
    } else {
      const pool = getAllPoolCards();
      if (queueMode === 'srs') {
        const due = [];
        const fresh = [];
        pool.forEach((c) => {
          const rec = srsState.cards[c.key];
          if (rec && rec.totalReviews > 0) {
            if (isCardDue(rec, nowMs)) {
              due.push({ item: c, overdueMs: nowMs - Date.parse(rec.dueAt), lapses: rec.lapses || 0 });
            }
          } else {
            fresh.push(c);
          }
        });
        due.sort((a, b) => (b.lapses - a.lapses) || (b.overdueMs - a.overdueMs));
        const dueItems = due.map(d => d.item);
        const newItems = interleaveBySystem(fresh).slice(0, DAILY_NEW_CAP);
        deck = [...dueItems, ...newItems];
      } else if (queueMode === 'hard') {
        deck = pool
          .filter((c) => {
            const rec = srsState.cards[c.key];
            return rec && ((rec.lapses || 0) > 0 || (rec.ease || 2.5) < 2.25);
          })
          .sort((a, b) => {
            const ra = srsState.cards[a.key];
            const rb = srsState.cards[b.key];
            return ((rb.lapses || 0) - (ra.lapses || 0)) || ((ra.ease || 2.5) - (rb.ease || 2.5));
          });
      } else if (queueMode === 'sim10' || queueMode === 'sim20') {
        const limit = queueMode === 'sim10' ? 10 : 20;
        deck = interleaveBySystem(pool).slice(0, limit);
      } else {
        deck = interleaveBySystem(pool);
      }
    }

    idx = 0;
    revealed = false;
    hintShown = false;
    userGuess = '';
    mcqChoice = null;
    sessionHits = 0;
    sessionMisses = 0;
    sessionLog = [];
    startTimerIfNeeded();
    updateSidebarBadge();
    render();
  }

  function startCustomDeck(items, label) {
    if (!Array.isArray(items) || !items.length) return;
    customDeckItems = items.slice();
    customDeckLabel = label || `Recorte do Glossário (${items.length})`;
    buildDeck();
  }

  function clearCustomDeck() {
    customDeckItems = null;
    customDeckLabel = '';
    buildDeck();
  }

  function retrySessionMisses() {
    const missed = [];
    const seen = new Set();
    sessionLog.forEach((entry) => {
      if (!entry.hit && !seen.has(entry.item.key) && entry.item.kind === 'gloss') {
        seen.add(entry.item.key);
        missed.push(entry.item.data);
      }
    });
    if (!missed.length) {
      buildDeck();
      return;
    }
    startCustomDeck(missed, `Revisão dos erros da sessão (${missed.length})`);
  }

  function jumpToGlossary(name) {
    if (!name) return;
    if (window.RadRefArchive && typeof window.RadRefArchive.jumpToGlossaryDisease === 'function') {
      window.RadRefArchive.jumpToGlossaryDisease(name);
      return;
    }
    if (typeof selectSection === 'function') selectSection('glossario');
    const qEl = document.getElementById('glossQuery');
    if (qEl) qEl.value = name;
    if (typeof window.filterGlossary === 'function') window.filterGlossary();
  }

  function copyCardReport(text) {
    if (!text) return;
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      if (typeof showToast === 'function') showToast('Frase de laudo copiada!');
    } catch (_) {}
  }

  function setSource(src) {
    customDeckItems = null;
    customDeckLabel = '';
    source = src;
    buildDeck();
  }

  function setSystem(sys) {
    customDeckItems = null;
    customDeckLabel = '';
    sysFilter = sys;
    buildDeck();
  }

  function setQueueMode(mode) {
    customDeckItems = null;
    customDeckLabel = '';
    queueMode = mode;
    buildDeck();
  }

  function setRetrievalMode(mode) {
    retrievalMode = mode;
    if (mode === 'mcq' && cardDirection === 'dx_to_clue') {
      cardDirection = 'clue_to_dx';
    }
    revealed = false;
    hintShown = false;
    userGuess = '';
    mcqChoice = null;
    render();
  }

  function setCardDirection(dir) {
    cardDirection = dir === 'dx_to_clue' ? 'dx_to_clue' : 'clue_to_dx';
    if (cardDirection === 'dx_to_clue' && retrievalMode === 'mcq') {
      retrievalMode = 'free';
    }
    revealed = false;
    hintShown = false;
    userGuess = '';
    mcqChoice = null;
    render();
  }

  function toggleStatsPanel() {
    showStatsPanel = !showStatsPanel;
    render();
  }

  function setExamDate(val) {
    srsState.stats.examDate = String(val || '').trim();
    persistSrsDebounced();
    render();
  }

  function setDailyGoal(val) {
    const n = parseInt(val, 10);
    srsState.stats.dailyGoal = [10, 20, 30, 50].includes(n) ? n : 20;
    persistSrsDebounced();
    render();
  }

  function updateGuess(val) {
    userGuess = String(val || '');
  }

  function pickMcq(optIdx) {
    if (revealed) return;
    mcqChoice = Number(optIdx);
    revealed = true;
    render();
  }

  function reveal() {
    if (!deck.length || idx >= deck.length) return;
    revealed = true;
    render();
  }

  function showHint() {
    hintShown = true;
    render();
  }

  function grade(quality) {
    if (!deck.length || idx >= deck.length) return;
    const q = Number(quality);
    const cur = deck[idx];
    const now = new Date();
    const todayStr = todayIsoDate(now);
    const isSim = queueMode === 'sim10' || queueMode === 'sim20';

    const prev = srsState.cards[cur.key];
    const next = computeNextSrs(prev, q, srsState.stats.examDate, now);
    srsState.cards[cur.key] = {
      reps: next.reps,
      intervalDays: next.intervalDays,
      ease: next.ease,
      lapses: next.lapses,
      totalReviews: next.totalReviews,
      hits: next.hits,
      lastReviewAt: next.lastReviewAt,
      dueAt: next.dueAt
    };

    const st = srsState.stats;
    st.totalReviews = (st.totalReviews || 0) + 1;
    if (q >= 2) st.totalHits = (st.totalHits || 0) + 1;

    if (st.lastStudyDate === todayStr) {
      st.dailyReviewed = (st.dailyReviewed || 0) + 1;
    } else {
      const gap = daysBetweenIso(st.lastStudyDate, todayStr);
      st.streakDays = gap === 1 ? (st.streakDays || 0) + 1 : 1;
      st.lastStudyDate = todayStr;
      st.dailyReviewed = 1;
    }

    sessionLog.push({ item: cur, hit: q >= 2, quality: q });

    if (q >= 2) {
      sessionHits++;
    } else {
      sessionMisses++;
      // No modo Simulado fechado não re-insere para manter contagem exata de 10/20 questões
      if (!isSim) {
        const insertAt = Math.min(deck.length, idx + 4);
        deck.splice(insertAt, 0, cur);
      }
    }

    idx++;
    if (idx >= deck.length) stopTimer();
    revealed = false;
    hintShown = false;
    userGuess = '';
    mcqChoice = null;

    persistSrsDebounced();
    updateSidebarBadge();
    render();
  }

  function resetAllProgress() {
    if (!window.confirm('Zerar todo o histórico de Repetição Espaçada (SRS) e estatísticas de retenção?')) return;
    srsState = {
      cards: {},
      stats: { totalReviews: 0, totalHits: 0, streakDays: 0, lastStudyDate: '', dailyReviewed: 0, examDate: '', dailyGoal: 20 }
    };
    persistSrsDebounced();
    updateSidebarBadge();
    buildDeck();
    if (typeof showToast === 'function') showToast('Histórico SRS reiniciado.');
  }

  /* ---------- Cálculo de Métricas, Previsão 7 dias & Pontos Fracos ---------- */
  function computeSummaryMetrics() {
    const nowMs = Date.now();
    const todayStr = todayIsoDate();
    const pool = getAllPoolCards();
    let dueCount = 0;
    let newCount = 0;
    let masteredCount = 0;
    let hardCount = 0;
    let nextDueMs = Infinity;

    pool.forEach((c) => {
      const rec = srsState.cards[c.key];
      if (!rec || !rec.totalReviews) {
        newCount++;
      } else {
        if (isCardDue(rec, nowMs)) dueCount++;
        else {
          const dMs = Date.parse(rec.dueAt);
          if (Number.isFinite(dMs) && dMs < nextDueMs) nextDueMs = dMs;
        }
        if ((rec.intervalDays || 0) >= 14) masteredCount++;
        if ((rec.lapses || 0) > 0 || (rec.ease || 2.5) < 2.25) hardCount++;
      }
    });

    const allForSource = getAllPoolCards(source, 'all');
    const bySys = {};
    SYSTEMS.filter(s => s !== 'all').forEach((s) => {
      bySys[s] = { sys: s, total: 0, studied: 0, due: 0, mastered: 0, reviews: 0, hits: 0 };
    });

    // Previsão de revisões nos próximos 7 dias (0 = Hoje/vencidos, 1..6 = próximos dias)
    const forecast = [0, 0, 0, 0, 0, 0, 0];
    const weakList = [];

    allForSource.forEach((c) => {
      if (!bySys[c.sys]) bySys[c.sys] = { sys: c.sys, total: 0, studied: 0, due: 0, mastered: 0, reviews: 0, hits: 0 };
      const b = bySys[c.sys];
      b.total++;
      const rec = srsState.cards[c.key];
      if (rec && rec.totalReviews > 0) {
        b.studied++;
        b.reviews += rec.totalReviews;
        b.hits += (rec.hits || 0);
        if (isCardDue(rec, nowMs)) {
          b.due++;
          forecast[0]++;
        } else if (rec.dueAt) {
          const diff = daysBetweenIso(todayStr, rec.dueAt.slice(0, 10));
          if (Number.isFinite(diff) && diff >= 0 && diff <= 6) forecast[diff]++;
        }
        if ((rec.intervalDays || 0) >= 14) b.mastered++;
        if ((rec.lapses || 0) > 0 || (rec.ease || 2.5) < 2.2) {
          weakList.push({
            card: c,
            lapses: rec.lapses || 0,
            ease: rec.ease || 2.5,
            acc: Math.round(((rec.hits || 0) / rec.totalReviews) * 100)
          });
        }
      }
    });

    weakList.sort((a, b) => (b.lapses - a.lapses) || (a.ease - b.ease));

    const st = srsState.stats;
    const streakActive = (st.lastStudyDate === todayStr || daysBetweenIso(st.lastStudyDate, todayStr) === 1)
      ? (st.streakDays || 0) : 0;
    const dailyDone = st.lastStudyDate === todayStr ? (st.dailyReviewed || 0) : 0;
    const dailyGoal = [10, 20, 30, 50].includes(Number(st.dailyGoal)) ? Number(st.dailyGoal) : 20;
    const globalRetention = st.totalReviews > 0 ? Math.round((st.totalHits / st.totalReviews) * 100) : null;

    return {
      totalPool: pool.length,
      dueCount,
      newCount,
      masteredCount,
      hardCount,
      nextDueMs,
      streakActive,
      dailyDone,
      dailyGoal,
      globalRetention,
      forecast,
      weakTop: weakList.slice(0, 5),
      bySys: Object.values(bySys).filter(b => b.total > 0)
    };
  }

  /* ---------- Renderização ---------- */
  function render() {
    const root = document.getElementById('studyAppRoot');
    if (!root) return;

    const m = computeSummaryMetrics();
    const userCasesCount = (window.RadRefArchive && typeof window.RadRefArchive.getCachedCases === 'function')
      ? window.RadRefArchive.getCachedCases().length : 0;
    const glossCount = typeof glossaryData !== 'undefined' ? glossaryData.length : 0;
    const sess = window.RadRefStore?.getSession();
    const syncClass = (sess && srsSynced) ? 'cloud' : 'local';
    const syncText = (sess && srsSynced) ? 'Nuvem · SRS sincronizado' : (sess ? 'Conta local · SRS salvo' : 'SRS neste dispositivo');
    const isSim = queueMode === 'sim10' || queueMode === 'sim20';

    const examDays = srsState.stats.examDate ? daysBetweenIso(todayIsoDate(), srsState.stats.examDate) : NaN;
    const examTag = (Number.isFinite(examDays) && examDays >= 0)
      ? `<span class="ref-badge">Prova em ${examDays === 0 ? 'hoje' : examDays + 'd'}</span>`
      : '';

    const dailyPct = Math.min(100, Math.round((m.dailyDone / m.dailyGoal) * 100));

    const kpiStripHtml = `
      <div class="study-kpi-grid">
        <div class="study-kpi-card${m.dueCount > 0 ? ' is-due' : ''}">
          <span class="study-kpi-label">Revisar hoje</span>
          <strong class="study-kpi-val mono">${m.dueCount}</strong>
          <span class="study-kpi-sub">${m.newCount} novos disponíveis</span>
        </div>
        <div class="study-kpi-card">
          <span class="study-kpi-label">Dominados (≥ 14d)</span>
          <strong class="study-kpi-val mono" style="color:var(--emerald);">${m.masteredCount}</strong>
          <span class="study-kpi-sub">de ${m.totalPool} cartões</span>
        </div>
        <div class="study-kpi-card">
          <span class="study-kpi-label">Retenção global</span>
          <strong class="study-kpi-val mono" style="color:var(--accent);">${m.globalRetention !== null ? m.globalRetention + '%' : '—'}</strong>
          <span class="study-kpi-sub">${srsState.stats.totalReviews} revisões totais</span>
        </div>
        <div class="study-kpi-card">
          <span class="study-kpi-label">Meta de hoje · ${m.streakActive}d</span>
          <strong class="study-kpi-val mono">${m.dailyDone} / ${m.dailyGoal}</strong>
          <div class="study-kpi-prog"><span style="width:${dailyPct}%"></span></div>
        </div>
      </div>
    `;

    const maxFc = Math.max(1, ...m.forecast);
    const fcLabels = ['Hoje', '+1d', '+2d', '+3d', '+4d', '+5d', '+6d'];
    const forecastHtml = `
      <div class="study-subcard">
        <h5>Previsão de Revisões (7 dias)</h5>
        <div class="study-forecast-bars">
          ${m.forecast.map((cnt, i) => {
            const hPct = cnt > 0 ? Math.max(14, Math.round((cnt / maxFc) * 100)) : 6;
            return `
              <div class="study-fc-col${i === 0 ? ' is-today' : ''}">
                <span class="study-fc-num mono">${cnt}</span>
                <div class="study-fc-bar" style="height:${hPct}%;"></div>
                <span class="study-fc-lbl mono">${fcLabels[i]}</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    const weakHtml = `
      <div class="study-subcard">
        <h5>Pontos Fracos (Mais Lapsos)</h5>
        ${m.weakTop.length ? `
          <div class="study-weak-list">
            ${m.weakTop.map((w) => `
              <div class="study-weak-item">
                <div style="min-width:0;">
                  <strong>${esc(w.card.title)}</strong>
                  <div style="font-size:10.5px;color:var(--text-dim);">${esc(w.card.sys)} · ${w.acc}% acerto</div>
                </div>
                <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                  <span class="study-weak-meta mono">${w.lapses}× erro</span>
                  ${w.card.kind === 'gloss' ? `<button type="button" class="btn-mini" onclick="window.RadRefStudy.jumpToGlossary('${esc(w.card.title).replace(/'/g, "\\'")}')">Ver ↗</button>` : ''}
                </div>
              </div>
            `).join('')}
          </div>
        ` : `<p style="margin:6px 0 0;font-size:12px;color:var(--text-dim);">Nenhum cartão com lapsos ainda — seus pontos fracos aparecerão automaticamente conforme você estudar.</p>`}
      </div>
    `;

    const statsPanelHtml = showStatsPanel ? `
      <div class="card study-dashboard-panel">
        <div class="study-dash-head">
          <div>
            <h4>Painel de Retenção por Especialidade, Meta &amp; Prova</h4>
            <p>Priorize áreas com menor retenção, ajuste sua meta diária ou configure a data da prova (ex.: Prova CBR) para consolidar revisões nos últimos 5 dias.</p>
          </div>
          <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:flex-end;">
            <div class="study-exam-box">
              <label for="studyDailyGoal">Meta diária</label>
              <select id="studyDailyGoal" class="select" onchange="window.RadRefStudy.setDailyGoal(this.value)" style="width:auto;padding:5px 8px;font-size:12px;">
                ${[10, 20, 30, 50].map(g => `<option value="${g}"${m.dailyGoal === g ? ' selected' : ''}>${g} cartões/dia</option>`).join('')}
              </select>
            </div>
            <div class="study-exam-box">
              <label for="studyExamDate">Data da prova (opcional)</label>
              <div style="display:flex;gap:6px;align-items:center;">
                <input id="studyExamDate" class="input" type="date" value="${esc(srsState.stats.examDate || '')}" onchange="window.RadRefStudy.setExamDate(this.value)" style="width:auto;padding:5px 8px;font-size:12px;" />
                ${srsState.stats.examDate ? `<button type="button" class="btn-mini" onclick="window.RadRefStudy.setExamDate('')">Limpar</button>` : ''}
              </div>
            </div>
          </div>
        </div>
        <div class="study-sys-grid">
          ${m.bySys.map((b) => {
            const ret = b.reviews > 0 ? Math.round((b.hits / b.reviews) * 100) : null;
            const prog = b.total > 0 ? Math.round((b.studied / b.total) * 100) : 0;
            const retClass = ret === null ? '' : (ret >= 80 ? 'ok' : (ret >= 60 ? 'warn' : 'danger'));
            return `
              <button type="button" class="study-sys-tile${sysFilter === b.sys ? ' active' : ''}" onclick="window.RadRefStudy.setSystem('${esc(b.sys).replace(/'/g, "\\'")}')">
                <div class="study-sys-top">
                  <strong>${esc(b.sys)}</strong>
                  <span class="study-ret-pill ${retClass}">${ret !== null ? ret + '%' : 'Novo'}</span>
                </div>
                <div class="study-sys-bar"><span style="width:${prog}%"></span></div>
                <div class="study-sys-meta mono">
                  <span>${b.studied}/${b.total} vistos</span>
                  <span>${b.due > 0 ? b.due + ' vencidos' : b.mastered + ' dominados'}</span>
                </div>
              </button>
            `;
          }).join('')}
        </div>
        <div class="study-dash-split">
          ${forecastHtml}
          ${weakHtml}
        </div>
        <div class="study-dash-foot">
          <span class="study-science-note">Estratégias ativas: Prática de Recuperação (Roediger &amp; Butler) · Repetição Espaçada (Cepeda et al.) · Intercalação entre áreas (Rohrer et al.).</span>
          <button type="button" class="btn-mini arch-del-mini" onclick="window.RadRefStudy.resetAllProgress()">Zerar histórico SRS</button>
        </div>
      </div>
    ` : '';

    const customBannerHtml = customDeckItems ? `
      <div class="study-custom-banner">
        <span><strong>Sessão focada:</strong> ${esc(customDeckLabel)} (${deck.length} ${deck.length === 1 ? 'cartão' : 'cartões'})</span>
        <button type="button" class="btn-mini" onclick="window.RadRefStudy.clearCustomDeck()">Voltar à fila geral</button>
      </div>
    ` : '';

    const controlsHtml = `
      ${kpiStripHtml}
      ${customBannerHtml}
      <div class="card study-top-bar">
        <div class="study-controls-row">
          <div class="seg-group" role="group" aria-label="Fila de estudo">
            <button type="button" class="seg-btn${!customDeckItems && queueMode === 'srs' ? ' active' : ''}" onclick="window.RadRefStudy.setQueueMode('srs')">Revisar Hoje (SRS${m.dueCount ? ' · ' + m.dueCount : ''})</button>
            <button type="button" class="seg-btn${!customDeckItems && queueMode === 'hard' ? ' active' : ''}" onclick="window.RadRefStudy.setQueueMode('hard')">Difíceis (${m.hardCount})</button>
            <button type="button" class="seg-btn${!customDeckItems && queueMode === 'free' ? ' active' : ''}" onclick="window.RadRefStudy.setQueueMode('free')">Intercalado</button>
            <button type="button" class="seg-btn${!customDeckItems && queueMode === 'sim10' ? ' active' : ''}" onclick="window.RadRefStudy.setQueueMode('sim10')" title="Bateria fechada de 10 questões com cronômetro e relatório por área">Simulado 10</button>
            <button type="button" class="seg-btn${!customDeckItems && queueMode === 'sim20' ? ' active' : ''}" onclick="window.RadRefStudy.setQueueMode('sim20')" title="Bateria fechada de 20 questões com cronômetro e relatório por área">Simulado 20</button>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            ${isSim ? `<span id="studySimTimer" class="study-timer-pill" title="Tempo do simulado">${formatSec(sessionElapsedSec)}</span>` : ''}
            <span id="studySyncPill" class="arch-mode-pill ${syncClass}">${syncText}</span>
            ${examTag}
            <button type="button" class="arch-btn-ghost" onclick="window.RadRefStudy.toggleStatsPanel()">${showStatsPanel ? 'Ocultar Painel' : 'Retenção & Prova'}</button>
          </div>
        </div>

        <div class="study-controls-row study-controls-sub">
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <div class="seg-group" role="group" aria-label="Tipo de recuperação">
              <button type="button" class="seg-btn${retrievalMode === 'free' ? ' active' : ''}" onclick="window.RadRefStudy.setRetrievalMode('free')" title="Sem alternativas — reconstrução ativa da memória (maior retenção)">Evocação Livre</button>
              <button type="button" class="seg-btn${retrievalMode === 'cued' ? ' active' : ''}" onclick="window.RadRefStudy.setRetrievalMode('cued')" title="Achados-chave + diagnóstico diferencial (DDx)">Com Pista + DDx</button>
              <button type="button" class="seg-btn${retrievalMode === 'mcq' ? ' active' : ''}" onclick="window.RadRefStudy.setRetrievalMode('mcq')" title="4 opções plausíveis da mesma área — atalhos A–D">Múltipla Escolha</button>
            </div>
            <div class="seg-group" role="group" aria-label="Direção do cartão">
              <button type="button" class="seg-btn${cardDirection === 'clue_to_dx' ? ' active' : ''}" onclick="window.RadRefStudy.setCardDirection('clue_to_dx')" title="Ver achados de imagem e lembrar o diagnóstico">Achados → Dx</button>
              <button type="button" class="seg-btn${cardDirection === 'dx_to_clue' ? ' active' : ''}" onclick="window.RadRefStudy.setCardDirection('dx_to_clue')" title="Modo Prova Oral: ver o nome da doença e reconstruir os achados por modalidade e DDx">Dx → Achados (Oral)</button>
            </div>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <select class="select" style="width:auto;min-width:148px;padding:6px 9px;font-size:12.5px;" onchange="window.RadRefStudy.setSource(this.value)" aria-label="Fonte dos cartões">
              <option value="misto"${source === 'misto' ? ' selected' : ''}>Misto (${userCasesCount + glossCount})</option>
              <option value="casoteca"${source === 'casoteca' ? ' selected' : ''}>Minha Casoteca (${userCasesCount})</option>
              <option value="glossario"${source === 'glossario' ? ' selected' : ''}>Glossário (${glossCount})</option>
            </select>
            <select class="select" style="width:auto;min-width:165px;padding:6px 9px;font-size:12.5px;" onchange="window.RadRefStudy.setSystem(this.value)" aria-label="Filtrar área de estudo">
              ${SYSTEMS.map(s => `<option value="${esc(s)}"${sysFilter === s ? ' selected' : ''}>${s === 'all' ? 'Todas as áreas (Intercalado)' : esc(s)}</option>`).join('')}
            </select>
            <button type="button" class="arch-btn-ghost" onclick="window.RadRefStudy.buildDeck()" title="Reiniciar e embaralhar fila">Nova fila</button>
          </div>
        </div>

        <div class="study-stats-row mono">
          <span>Fila: <strong>${deck.length ? Math.min(idx + 1, deck.length) : 0} / ${deck.length}</strong></span>
          <span style="color:var(--emerald);">Lembrados: <strong>${sessionHits}</strong></span>
          <span style="color:var(--amber);">${isSim ? 'Erros' : 'Re-enfileirados'}: <strong>${sessionMisses}</strong></span>
          <span class="study-kbd-legend">Atalhos: <kbd>Espaço</kbd> revelar · <kbd>1</kbd>–<kbd>4</kbd> avaliar${retrievalMode === 'mcq' ? ' · <kbd>A</kbd>–<kbd>D</kbd> escolher' : ' · <kbd>H</kbd> dica'}</span>
        </div>
      </div>
      ${statsPanelHtml}
    `;

    // Estados vazios educativos
    if (deck.length === 0) {
      let emptyTitle = 'Nenhum cartão disponível para este filtro';
      let emptyDesc = 'Selecione outra área ou altere o modo da fila acima.';
      let emptyCta = `<button type="button" class="arch-btn-primary" onclick="window.RadRefStudy.setQueueMode('free')">Iniciar Treino Intercalado</button>`;

      if (source === 'casoteca' && userCasesCount === 0) {
        emptyTitle = 'Sua Casoteca ainda não tem casos com imagens';
        emptyDesc = 'Adicione casos com imagens em <strong>Meu Arquivo</strong> para treinar diagnóstico ativo com suas próprias imagens — ou altere a fonte para <strong>Misto / Glossário</strong>.';
        emptyCta = `<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;"><button type="button" class="arch-btn-primary" onclick="selectSection('arquivo')">Ir para Meu Arquivo</button><button type="button" class="arch-btn-ghost" onclick="window.RadRefStudy.setSource('glossario')">Treinar com Glossário</button></div>`;
      } else if (queueMode === 'hard') {
        emptyTitle = 'Nenhum cartão marcado como difícil ou com lapsos';
        emptyDesc = 'Ótimo sinal! À medida que você marcar cartões como <strong>Errei</strong> ou <strong>Difícil</strong>, eles aparecerão aqui para revisão direcionada.';
      } else if (queueMode === 'srs' && m.totalPool > 0) {
        const nextDateStr = Number.isFinite(m.nextDueMs)
          ? new Date(m.nextDueMs).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })
          : '';
        emptyTitle = 'Revisões de hoje concluídas!';
        emptyDesc = nextDateStr
          ? `Todos os cartões deste filtro estão em dia. Próxima revisão agendada para <strong>${nextDateStr}</strong>.`
          : 'Todos os cartões deste filtro já foram revisados hoje.';
      }

      root.innerHTML = controlsHtml + `
        <div class="card fav-empty-state">
          <h4>${emptyTitle}</h4>
          <p>${emptyDesc}</p>
          ${emptyCta}
        </div>
      `;
      return;
    }

    // Relatório final da sessão / simulado
    if (idx >= deck.length) {
      const totalAns = sessionHits + sessionMisses;
      const pct = totalAns > 0 ? Math.round((sessionHits / totalAns) * 100) : 0;
      const avgSec = totalAns > 0 && sessionElapsedSec > 0 ? Math.round(sessionElapsedSec / totalAns) : 0;

      const sysBreakdown = {};
      const missedUnique = [];
      const missedSeen = new Set();
      sessionLog.forEach((entry) => {
        const s = entry.item.sys || 'Geral';
        if (!sysBreakdown[s]) sysBreakdown[s] = { hits: 0, total: 0 };
        sysBreakdown[s].total++;
        if (entry.hit) sysBreakdown[s].hits++;
        else if (!missedSeen.has(entry.item.key)) {
          missedSeen.add(entry.item.key);
          missedUnique.push(entry.item);
        }
      });

      const sysRowsHtml = Object.entries(sysBreakdown).map(([s, d]) => {
        const p = Math.round((d.hits / d.total) * 100);
        const cls = p >= 80 ? 'ok' : (p >= 60 ? 'warn' : 'danger');
        return `<div class="study-sim-sys"><span>${esc(s)}</span><span class="study-ret-pill ${cls}">${d.hits}/${d.total} (${p}%)</span></div>`;
      }).join('');

      const missedListHtml = missedUnique.length ? `
        <div style="width:100%;max-width:620px;text-align:left;margin:6px auto 12px;">
          <div style="font-size:12px;font-weight:700;color:var(--text-muted);margin-bottom:6px;">ITENS PARA REVISAR (${missedUnique.length})</div>
          <div class="study-weak-list">
            ${missedUnique.map(it => `
              <div class="study-weak-item">
                <span><strong>${esc(it.title)}</strong> <span style="font-size:11px;color:var(--text-dim);">· ${esc(it.sys)}</span></span>
                ${it.kind === 'gloss' ? `<button type="button" class="btn-mini" onclick="window.RadRefStudy.jumpToGlossary('${esc(it.title).replace(/'/g, "\\'")}')">Abrir no Glossário ↗</button>` : ''}
              </div>
            `).join('')}
          </div>
        </div>
      ` : '';

      root.innerHTML = controlsHtml + `
        <div class="card fav-empty-state">
          <h4>${isSim ? 'Simulado concluído!' : 'Sessão concluída!'}</h4>
          <p>Você completou <strong>${totalAns}</strong> evocações ativas com <strong>${pct}%</strong> de aproveitamento (${sessionHits} lembrados · ${sessionMisses} erros)${isSim && sessionElapsedSec > 0 ? ` em <strong>${formatSec(sessionElapsedSec)}</strong> (~${avgSec}s/questão)` : ''}. Seu cronograma SRS foi atualizado.</p>
          ${sysRowsHtml ? `<div class="study-sim-grid">${sysRowsHtml}</div>` : ''}
          ${missedListHtml}
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
            ${missedUnique.some(it => it.kind === 'gloss') ? `<button type="button" class="arch-btn-primary" onclick="window.RadRefStudy.retrySessionMisses()">Revisar ${missedUnique.length} erro(s) agora</button>` : ''}
            <button type="button" class="arch-btn-primary" onclick="window.RadRefStudy.buildDeck()">${isSim ? 'Novo Simulado' : 'Próximo lote'}</button>
            <button type="button" class="arch-btn-ghost" onclick="window.RadRefStudy.toggleStatsPanel()">Ver Painel de Retenção</button>
          </div>
        </div>
      `;
      return;
    }

    const item = deck[idx];
    const rec = srsState.cards[item.key];
    const cardStatusBadge = (!rec || !rec.totalReviews)
      ? '<span class="ref-badge">Novo</span>'
      : (isCardDue(rec, Date.now())
          ? `<span class="arch-mode-pill" style="background:var(--amber-soft);color:var(--amber);border:1px solid var(--amber-border);">Revisão #${rec.totalReviews + 1} · ${rec.intervalDays}d</span>`
          : `<span class="arch-mode-pill local">Revisto ${rec.totalReviews}× · ${rec.intervalDays}d</span>`);

    const isCase = item.kind === 'case';
    const isReverseOral = !isCase && cardDirection === 'dx_to_clue';

    const modeBadgeLabel = isReverseOral
      ? 'Prova Oral · Dx → Achados'
      : (retrievalMode === 'free'
          ? 'Evocação Livre'
          : (retrievalMode === 'cued' ? 'Com Pista + DDx' : 'Múltipla Escolha'));

    let cardInner = '';

    if (isCase) {
      const c = item.data;
      const im = c.images[0];
      const promptTxt = retrievalMode === 'cued'
        ? 'Com base na imagem e nos achados listados, reconstrua o diagnóstico principal e 1 diagnóstico diferencial:'
        : (retrievalMode === 'mcq'
            ? 'Observe a imagem e selecione o diagnóstico mais compatível (aquecimento por reconhecimento):'
            : 'Observe a imagem sem consultar notas. Qual é o diagnóstico ou achado principal?');

      cardInner = `
        <div class="study-card-badges">
          <span class="arch-mode-pill cloud">Casoteca Pessoal</span>
          <span class="arch-media-mod" style="position:static;">${esc(c.modality)}</span>
          <span class="gloss-sys">${esc(c.sys)}</span>
          <span class="study-mode-tag">${modeBadgeLabel}</span>
          ${cardStatusBadge}
        </div>
        <div class="study-prompt">${promptTxt}</div>
        <div class="study-img-stage" onclick="window.RadRefArchive && window.RadRefArchive.openLightbox('${esc(c.id)}', 0)" title="Clique para ampliar no Lightbox PACS">
          <img src="${im.dataUrl}" alt="Caso radiológico em estudo"/>
          <span class="arch-media-zoom">Ampliar PACS</span>
        </div>
        ${retrievalMode === 'cued' && !revealed ? `
          <div class="study-hint-box">
            <strong>Pistas do caso:</strong>
            ${(c.findings && c.findings.length) ? c.findings.map(f => `<span class="gloss-tag">${esc(f)}</span>`).join(' ') : 'Modalidade ' + esc(c.modality) + ' · Área ' + esc(c.sys)}
          </div>
        ` : ''}
        ${hintShown && !revealed && retrievalMode !== 'cued' ? `
          <div class="study-hint-box">
            <strong>Dica (achados vinculados):</strong>
            ${(c.findings && c.findings.length) ? c.findings.map(f => `<span class="gloss-tag">${esc(f)}</span>`).join(' ') : 'Sem achados cadastrados — observe a modalidade e a área anatômica.'}
          </div>
        ` : ''}
      `;
    } else if (isReverseOral) {
      const g = item.data;
      cardInner = `
        <div class="study-card-badges">
          <span class="ref-badge">Glossário RadRef</span>
          <span class="gloss-sys">${esc(g.sys)}</span>
          <span class="study-mode-tag">${modeBadgeLabel}</span>
          ${cardStatusBadge}
        </div>
        <div class="study-prompt">Modo Prova Oral: descreva mentalmente (ou anote) os achados clássicos em TC/RM/USG/RX e os principais diagnósticos diferenciais de:</div>
        <div class="study-reverse-hero">
          <h3>${esc(g.name)}</h3>
          <p>Qual é o método de escolha, o sinal clássico de imagem e 2 diagnósticos diferenciais?</p>
        </div>
        ${(retrievalMode === 'cued' || hintShown) && !revealed ? `
          <div class="study-hint-box">
            <strong>Pista (palavras-chave):</strong>
            ${(g.findings || []).map(f => `<span class="gloss-tag">${esc(f)}</span>`).join(' ')}
          </div>
        ` : ''}
      `;
    } else {
      const g = item.data;
      const primaryClue = (g.tc && !/^não aplic|^sem papel|^não indic|^insensível/i.test(g.tc))
        ? { mod: 'TC', txt: g.tc }
        : ((g.rm && !/^não aplic|^sem papel|^não indic/i.test(g.rm)) ? { mod: 'RM', txt: g.rm } : { mod: 'RX / USG', txt: g.usg || g.rx });
      const secondaryClue = (primaryClue.mod === 'TC' && g.rm && !/^não aplic|^sem papel|^não indic/i.test(g.rm))
        ? { mod: 'RM', txt: g.rm }
        : ((g.usg && !/^não aplic|^sem papel|^não indic/i.test(g.usg) && primaryClue.mod !== 'RX / USG') ? { mod: 'USG', txt: g.usg } : null);

      const promptTxt = retrievalMode === 'cued'
        ? 'A partir dos achados-chave e do comportamento de imagem, reconstrua o diagnóstico principal e seus principais diferenciais (DDx):'
        : (retrievalMode === 'mcq'
            ? 'Qual entidade corresponde aos achados abaixo? (aquecimento por reconhecimento)'
            : 'Sem consultar notas, qual patologia, variação anatômica ou gamut corresponde a estes achados?');

      cardInner = `
        <div class="study-card-badges">
          <span class="ref-badge">Glossário RadRef</span>
          <span class="gloss-sys">${esc(g.sys)}</span>
          <span class="study-mode-tag">${modeBadgeLabel}</span>
          ${cardStatusBadge}
        </div>
        <div class="study-prompt">${promptTxt}</div>
        <div class="study-clue-box">
          <div class="mod-row"><span class="mod-tag">${primaryClue.mod}</span> ${esc(maskTitleInText(primaryClue.txt, g.name))}</div>
          ${secondaryClue ? `<div class="mod-row" style="margin-top:8px;"><span class="mod-tag">${secondaryClue.mod}</span> ${esc(maskTitleInText(secondaryClue.txt, g.name))}</div>` : ''}
        </div>
        ${retrievalMode === 'cued' && !revealed ? `
          <div class="study-hint-box">
            <strong>Achados-chave (pista):</strong>
            ${(g.findings || []).map(f => `<span class="gloss-tag">${esc(f)}</span>`).join(' ')}
          </div>
        ` : ''}
        ${hintShown && !revealed && retrievalMode !== 'cued' ? `
          <div class="study-hint-box">
            <strong>Dica (achados-chave):</strong>
            ${(g.findings || []).map(f => `<span class="gloss-tag">${esc(f)}</span>`).join(' ')}
          </div>
        ` : ''}
      `;
    }

    // Campo de reconstrução ativa (Evocação Livre / Com Pista / Prova Oral) OU Alternativas (MCQ)
    let interactiveHtml = '';
    if (retrievalMode === 'mcq' && !isReverseOral) {
      const opts = getMcqOptions(item, idx);
      interactiveHtml = `
        <div class="study-mcq-grid" role="group" aria-label="Opções de resposta">
          ${opts.map((opt, i) => {
            const letter = ['A', 'B', 'C', 'D'][i] || String(i + 1);
            let cls = 'study-mcq-opt';
            if (revealed) {
              if (opt.isCorrect) cls += ' is-correct';
              else if (mcqChoice === i) cls += ' is-wrong';
            }
            return `
              <button type="button" class="${cls}" onclick="window.RadRefStudy.pickMcq(${i})"${revealed ? ' disabled' : ''}>
                <span class="study-mcq-letter mono">${letter}</span>
                <span class="study-mcq-text">${esc(opt.label)}</span>
              </button>
            `;
          }).join('')}
        </div>
      `;
    } else if (!revealed) {
      const placeholder = isReverseOral
        ? 'Anote os achados clássicos e DDx de memória antes de revelar (opcional)...'
        : (retrievalMode === 'cued'
            ? 'Escreva sua hipótese + 1 DDx antes de revelar (opcional)...'
            : 'Escreva sua hipótese diagnóstica de memória antes de revelar (opcional)...');
      interactiveHtml = `
        <div class="study-recall-wrap">
          <input
            type="text"
            class="input"
            aria-label="Sua resposta de memória antes de revelar"
            placeholder="${placeholder}"
            value="${esc(userGuess)}"
            oninput="window.RadRefStudy.updateGuess(this.value)"
            onkeydown="if(event.key==='Enter'){event.preventDefault();window.RadRefStudy.reveal();}"
          />
        </div>
      `;
    }

    // Bloco da resposta revelada
    let answerHtml = '';
    if (revealed) {
      const officialTarget = isCase ? (item.data.diseaseName || item.data.title) : item.data.name;
      const evalRes = (!isReverseOral && userGuess.trim()) ? evaluateUserGuess(userGuess, officialTarget) : null;
      const evalPill = evalRes ? `<span class="study-match-pill ${evalRes.cls}">${evalRes.label}</span>` : '';
      const guessEcho = userGuess.trim()
        ? `<div class="study-user-guess"><strong>${isReverseOral ? 'Suas anotações:' : 'Sua hipótese:'}</strong> ${esc(userGuess.trim())}${evalPill}</div>`
        : '';

      if (isCase) {
        const c = item.data;
        answerHtml = `
          <div class="study-answer-box">
            <div class="study-answer-eyebrow">DIAGNÓSTICO REVELADO</div>
            ${guessEcho}
            <h3>${esc(c.title)}</h3>
            ${c.diseaseName ? `<div style="margin-bottom:8px;"><button type="button" class="arch-disease-badge" onclick="window.RadRefStudy.jumpToGlossary('${esc(c.diseaseName).replace(/'/g, "\\'")}')">${esc(c.diseaseName)} ↗</button></div>` : ''}
            ${(c.findings && c.findings.length) ? `<div class="gloss-tags" style="margin-bottom:8px;">${c.findings.map(f => `<span class="gloss-tag hit">${esc(f)}</span>`).join('')}</div>` : ''}
            ${c.notes ? `<p class="study-notes">${esc(c.notes)}</p>` : ''}
          </div>
        `;
      } else {
        const g = item.data;
        const repTxt = g.report || `Achado: ${g.tc || g.rm || g.usg || g.rx}\nImpressão: Aspecto compatível com ${g.name}.`;
        answerHtml = `
          <div class="study-answer-box">
            <div class="study-answer-eyebrow">${isReverseOral ? 'GABARITO · ACHADOS &amp; DDx' : 'RESPOSTA &amp; CORRELAÇÃO MULTI-MODALIDADE'}</div>
            ${guessEcho}
            <h3>${esc(g.name)}</h3>
            <div class="gloss-tags" style="margin-bottom:10px;">${(g.findings || []).map(f => `<span class="gloss-tag hit">${esc(f)}</span>`).join('')}</div>
            <div class="mod-list">
              <div class="mod-row"><span class="mod-tag">RX</span> ${esc(g.rx)}</div>
              <div class="mod-row"><span class="mod-tag">USG</span> ${esc(g.usg)}</div>
              <div class="mod-row"><span class="mod-tag">TC</span> ${esc(g.tc)}</div>
              <div class="mod-row"><span class="mod-tag">RM</span> ${esc(g.rm)}</div>
            </div>
            <div class="ddx-line" style="margin-top:8px;"><strong>DDx principais:</strong> ${esc(g.ddx)}</div>
            <div class="study-answer-tools">
              <button type="button" class="btn-mini" onclick="window.RadRefStudy.copyCurrentReport()">Copiar Frase de Laudo</button>
              <button type="button" class="btn-mini" onclick="window.RadRefStudy.jumpToGlossary('${esc(g.name).replace(/'/g, "\\'")}')">Abrir no Glossário ↗</button>
            </div>
          </div>
        `;
        // Armazena frase atual para cópia segura sem escapar multiline em atributo onclick
        window.__studyCurrentReportText = repTxt;
      }
    }

    const examDate = srsState.stats.examDate;
    const p1 = computeNextSrs(rec, 1, examDate);
    const p2 = computeNextSrs(rec, 2, examDate);
    const p3 = computeNextSrs(rec, 3, examDate);
    const p4 = computeNextSrs(rec, 4, examDate);

    const actionsHtml = !revealed
      ? `<div class="study-actions">
           ${retrievalMode !== 'cued' ? `<button type="button" class="arch-btn-ghost" onclick="window.RadRefStudy.showHint()"${hintShown ? ' disabled' : ''}>Dica <kbd>H</kbd></button>` : ''}
           <button type="button" class="arch-btn-primary study-reveal-btn" onclick="window.RadRefStudy.reveal()">Revelar Resposta <kbd>Espaço</kbd></button>
         </div>`
      : `<div class="study-srs-grade-wrap">
           <div class="study-srs-prompt">Como foi a evocação da memória?</div>
           <div class="study-srs-grid">
             <button type="button" class="study-grade-btn grade-again" onclick="window.RadRefStudy.grade(1)">
               <span class="grade-title"><kbd>1</kbd> Errei</span>
               <span class="grade-int mono">${formatIntervalShort(p1.intervalDays, true, p1.cappedByExam)}</span>
             </button>
             <button type="button" class="study-grade-btn grade-hard" onclick="window.RadRefStudy.grade(2)">
               <span class="grade-title"><kbd>2</kbd> Difícil</span>
               <span class="grade-int mono">${formatIntervalShort(p2.intervalDays, false, p2.cappedByExam)}</span>
             </button>
             <button type="button" class="study-grade-btn grade-good" onclick="window.RadRefStudy.grade(3)">
               <span class="grade-title"><kbd>3</kbd> Bom</span>
               <span class="grade-int mono">${formatIntervalShort(p3.intervalDays, false, p3.cappedByExam)}</span>
             </button>
             <button type="button" class="study-grade-btn grade-easy" onclick="window.RadRefStudy.grade(4)">
               <span class="grade-title"><kbd>4</kbd> Fácil</span>
               <span class="grade-int mono">${formatIntervalShort(p4.intervalDays, false, p4.cappedByExam)}</span>
             </button>
           </div>
         </div>`;

    root.innerHTML = `${controlsHtml}<article class="card study-flashcard">${cardInner}${interactiveHtml}${answerHtml}${actionsHtml}</article>`;
  }

  function copyCurrentReport() {
    copyCardReport(window.__studyCurrentReportText || '');
  }

  function refresh() {
    updateSidebarBadge();
    if (deck.length === 0) buildDeck();
    else render();
  }

  function init() {
    document.addEventListener('keydown', (e) => {
      const sec = document.getElementById('sec-estudo');
      if (!sec || !sec.classList.contains('active')) return;
      if (e.target.closest('input, textarea, select')) return;
      if (!deck.length || idx >= deck.length) return;

      if (e.code === 'Space' && !revealed) {
        e.preventDefault();
        reveal();
      } else if ((e.key === 'h' || e.key === 'H') && !revealed && !hintShown && retrievalMode !== 'cued') {
        e.preventDefault();
        showHint();
      } else if (!revealed && retrievalMode === 'mcq' && cardDirection === 'clue_to_dx' && ['a', 'b', 'c', 'd'].includes(e.key.toLowerCase())) {
        e.preventDefault();
        const optIdx = { a: 0, b: 1, c: 2, d: 3 }[e.key.toLowerCase()];
        pickMcq(optIdx);
      } else if (revealed && ['1', '2', '3', '4'].includes(e.key)) {
        e.preventDefault();
        grade(Number(e.key));
      }
    });
    syncFromAccount();
  }

  window.RadRefStudy = {
    init,
    refresh,
    syncFromAccount,
    buildDeck,
    startCustomDeck,
    clearCustomDeck,
    retrySessionMisses,
    jumpToGlossary,
    copyCurrentReport,
    getCardBadge,
    setSource,
    setSystem,
    setQueueMode,
    setRetrievalMode,
    setCardDirection,
    toggleStatsPanel,
    setExamDate,
    setDailyGoal,
    updateGuess,
    pickMcq,
    reveal,
    showHint,
    grade,
    resetAllProgress,
    _computeNextSrs: computeNextSrs,
    _evaluateUserGuess: evaluateUserGuess,
    _maskTitleInText: maskTitleInText
  };
})();
