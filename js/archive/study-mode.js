/* ==========================================================================
   RADREF — MODO ESTUDO v2 (REPETIÇÃO ESPAÇADA SRS + PRÁTICA DE RECUPERAÇÃO)
   Baseado em evidência:
   - Testing Effect / Active Recall (Roediger & Butler 2011; Karpicke & Roediger 2008)
   - Distributed Practice & Interleaving (Cepeda et al. 2006; Rohrer et al. 2015)
   Recursos:
   - Algoritmo SM-2 adaptado (1 Errei · 2 Difícil · 3 Bom · 4 Fácil) sincronizado na conta
   - Consolidação pré-prova (opcional: Data da Prova ajusta intervalos para os últimos 5 dias)
   - 3 modalidades: Evocação Livre, Evocação com Pista (Achados + DDx) e Múltipla Escolha
   - Painel de Retenção por Especialidade e atalhos de teclado (Espaço, 1-4, H)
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

  let source = 'misto';           // 'misto' | 'casoteca' | 'glossario'
  let sysFilter = 'all';
  let queueMode = 'srs';          // 'srs' | 'hard' | 'free'
  let retrievalMode = 'free';     // 'free' | 'cued' | 'mcq'
  let showStatsPanel = false;

  let srsState = {
    cards: {},
    stats: { totalReviews: 0, totalHits: 0, streakDays: 0, lastStudyDate: '', dailyReviewed: 0, examDate: '' }
  };
  let srsSynced = false;
  let saveTimer = null;

  let deck = [];
  let idx = 0;
  let revealed = false;
  let hintShown = false;
  let userGuess = '';
  let mcqChoice = null;           // index selected in MCQ mode
  let mcqOptionsCache = {};       // cardSlotKey -> array of option objects
  let sessionHits = 0;
  let sessionMisses = 0;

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

  function maskTitleInText(text, title) {
    if (!text || !title) return text || '';
    const clean = title.replace(/\(.*?\)/g, '').replace(/^DDx:\s*/i, '').trim();
    if (clean.length < 4) return text;
    try {
      const escaped = clean.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return text.replace(new RegExp(escaped, 'gi'), '[•••]');
    } catch (_) {
      return text;
    }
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
      // Errei — re-evocação imediata na sessão + revisão em 1 dia
      reps = 0;
      lapses += 1;
      intervalDays = 1;
      ease = Math.max(1.3, +(ease - 0.20).toFixed(2));
    } else if (q === 2) {
      // Difícil — intervalo curto para consolidar lacuna
      intervalDays = reps === 0 ? 1 : Math.max(1, Math.round(intervalDays * 1.2));
      reps += 1;
      ease = Math.max(1.3, +(ease - 0.15).toFixed(2));
    } else if (q === 3) {
      // Bom — padrão expansivo inicial (1d -> 4d -> 10d -> interval * ease)
      if (reps === 0) intervalDays = 1;
      else if (reps === 1) intervalDays = 4;
      else if (reps === 2) intervalDays = 10;
      else intervalDays = Math.max(2, Math.round(intervalDays * ease));
      reps += 1;
    } else {
      // Fácil — acelera espaçamento
      if (reps === 0) intervalDays = 3;
      else if (reps === 1) intervalDays = 8;
      else intervalDays = Math.max(4, Math.round(intervalDays * ease * 1.3));
      reps += 1;
      ease = Math.min(2.8, +(ease + 0.10).toFixed(2));
    }

    // Consolidação pré-prova: se há data futura da prova, garante revisão nos últimos 5 dias sem acumular tudo na véspera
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
    if (isAgain) return 'Nesta sessão · 1d';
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
    // Grava imediatamente local; debouncing evita rajadas no Firestore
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
          srsSynced = Boolean(res.synced);
        }
      } catch (_) {
        srsSynced = false;
      }
    }
    updateSidebarBadge();
    buildDeck();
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

    // 1. Preferir diagnósticos da mesma área anatômica (e mencionados no DDx quando existirem)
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

  /* ---------- Montagem da Fila (SRS / Difíceis / Treino Livre Intercalado) ---------- */
  function buildDeck() {
    const pool = getAllPoolCards();
    const nowMs = Date.now();
    mcqOptionsCache = {};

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
      const hard = pool
        .filter((c) => {
          const rec = srsState.cards[c.key];
          return rec && ((rec.lapses || 0) > 0 || (rec.ease || 2.5) < 2.25);
        })
        .sort((a, b) => {
          const ra = srsState.cards[a.key];
          const rb = srsState.cards[b.key];
          return ((rb.lapses || 0) - (ra.lapses || 0)) || ((ra.ease || 2.5) - (rb.ease || 2.5));
        });
      deck = hard;
    } else {
      deck = interleaveBySystem(pool);
    }

    idx = 0;
    revealed = false;
    hintShown = false;
    userGuess = '';
    mcqChoice = null;
    sessionHits = 0;
    sessionMisses = 0;
    updateSidebarBadge();
    render();
  }

  function setSource(src) {
    source = src;
    buildDeck();
  }

  function setSystem(sys) {
    sysFilter = sys;
    buildDeck();
  }

  function setQueueMode(mode) {
    queueMode = mode;
    buildDeck();
  }

  function setRetrievalMode(mode) {
    retrievalMode = mode;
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

    // Atualiza SRS do cartão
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

    // Atualiza estatísticas globais e sequência de dias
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

    if (q >= 2) {
      sessionHits++;
    } else {
      sessionMisses++;
      // Re-insere o cartão 3–4 posições à frente na mesma sessão para recuperação ativa imediata
      const insertAt = Math.min(deck.length, idx + 4);
      deck.splice(insertAt, 0, cur);
    }

    idx++;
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
      stats: { totalReviews: 0, totalHits: 0, streakDays: 0, lastStudyDate: '', dailyReviewed: 0, examDate: '' }
    };
    persistSrsDebounced();
    updateSidebarBadge();
    buildDeck();
    if (typeof showToast === 'function') showToast('Histórico SRS reiniciado.');
  }

  /* ---------- Cálculo de Métricas para o Painel ---------- */
  function computeSummaryMetrics() {
    const nowMs = Date.now();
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

    // Breakdown por área (sobre todo o catálogo da fonte atual)
    const allForSource = getAllPoolCards(source, 'all');
    const bySys = {};
    SYSTEMS.filter(s => s !== 'all').forEach((s) => {
      bySys[s] = { sys: s, total: 0, studied: 0, due: 0, mastered: 0, reviews: 0, hits: 0 };
    });
    allForSource.forEach((c) => {
      if (!bySys[c.sys]) bySys[c.sys] = { sys: c.sys, total: 0, studied: 0, due: 0, mastered: 0, reviews: 0, hits: 0 };
      const b = bySys[c.sys];
      b.total++;
      const rec = srsState.cards[c.key];
      if (rec && rec.totalReviews > 0) {
        b.studied++;
        b.reviews += rec.totalReviews;
        b.hits += (rec.hits || 0);
        if (isCardDue(rec, nowMs)) b.due++;
        if ((rec.intervalDays || 0) >= 14) b.mastered++;
      }
    });

    const st = srsState.stats;
    const todayStr = todayIsoDate();
    const streakActive = (st.lastStudyDate === todayStr || daysBetweenIso(st.lastStudyDate, todayStr) === 1)
      ? (st.streakDays || 0) : 0;
    const dailyDone = st.lastStudyDate === todayStr ? (st.dailyReviewed || 0) : 0;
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
      globalRetention,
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

    const examDays = srsState.stats.examDate ? daysBetweenIso(todayIsoDate(), srsState.stats.examDate) : NaN;
    const examTag = (Number.isFinite(examDays) && examDays >= 0)
      ? `<span class="ref-badge">Prova em ${examDays === 0 ? 'hoje' : examDays + 'd'}</span>`
      : '';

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
          <span class="study-kpi-label">Sequência ativa</span>
          <strong class="study-kpi-val mono">${m.streakActive}d</strong>
          <span class="study-kpi-sub">${m.dailyDone} revisados hoje</span>
        </div>
      </div>
    `;

    const statsPanelHtml = showStatsPanel ? `
      <div class="card study-dashboard-panel">
        <div class="study-dash-head">
          <div>
            <h4>Painel de Retenção por Especialidade &amp; Meta de Prova</h4>
            <p>Priorize áreas com menor retenção ou configure uma data de prova (ex.: Prova CBR) para consolidar revisões nos últimos 5 dias.</p>
          </div>
          <div class="study-exam-box">
            <label for="studyExamDate">Data da prova (opcional)</label>
            <div style="display:flex;gap:6px;align-items:center;">
              <input id="studyExamDate" class="input" type="date" value="${esc(srsState.stats.examDate || '')}" onchange="window.RadRefStudy.setExamDate(this.value)" style="width:auto;padding:5px 8px;font-size:12px;" />
              ${srsState.stats.examDate ? `<button type="button" class="btn-mini" onclick="window.RadRefStudy.setExamDate('')">Limpar</button>` : ''}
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
        <div class="study-dash-foot">
          <span class="study-science-note">Estratégias ativas: Prática de Recuperação (Roediger &amp; Butler) · Repetição Espaçada (Cepeda et al.) · Intercalação entre áreas (Rohrer et al.).</span>
          <button type="button" class="btn-mini arch-del-mini" onclick="window.RadRefStudy.resetAllProgress()">Zerar histórico SRS</button>
        </div>
      </div>
    ` : '';

    const controlsHtml = `
      ${kpiStripHtml}
      <div class="card study-top-bar">
        <div class="study-controls-row">
          <div class="seg-group" role="group" aria-label="Fila de estudo">
            <button type="button" class="seg-btn${queueMode === 'srs' ? ' active' : ''}" onclick="window.RadRefStudy.setQueueMode('srs')">Revisar Hoje (SRS${m.dueCount ? ' · ' + m.dueCount : ''})</button>
            <button type="button" class="seg-btn${queueMode === 'hard' ? ' active' : ''}" onclick="window.RadRefStudy.setQueueMode('hard')">Difíceis (${m.hardCount})</button>
            <button type="button" class="seg-btn${queueMode === 'free' ? ' active' : ''}" onclick="window.RadRefStudy.setQueueMode('free')">Treino Intercalado</button>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <span id="studySyncPill" class="arch-mode-pill ${syncClass}">${syncText}</span>
            ${examTag}
            <button type="button" class="arch-btn-ghost" onclick="window.RadRefStudy.toggleStatsPanel()">${showStatsPanel ? 'Ocultar Painel' : 'Retenção & Prova'}</button>
          </div>
        </div>

        <div class="study-controls-row study-controls-sub">
          <div class="seg-group" role="group" aria-label="Tipo de recuperação">
            <button type="button" class="seg-btn${retrievalMode === 'free' ? ' active' : ''}" onclick="window.RadRefStudy.setRetrievalMode('free')" title="Sem alternativas — reconstrução ativa da memória (maior retenção)">Evocação Livre</button>
            <button type="button" class="seg-btn${retrievalMode === 'cued' ? ' active' : ''}" onclick="window.RadRefStudy.setRetrievalMode('cued')" title="Achados-chave + diagnóstico diferencial (DDx)">Com Pista + DDx</button>
            <button type="button" class="seg-btn${retrievalMode === 'mcq' ? ' active' : ''}" onclick="window.RadRefStudy.setRetrievalMode('mcq')" title="4 opções plausíveis da mesma área — ideal para aquecimento">Múltipla Escolha</button>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <select class="select" style="width:auto;min-width:155px;padding:6px 9px;font-size:12.5px;" onchange="window.RadRefStudy.setSource(this.value)" aria-label="Fonte dos cartões">
              <option value="misto"${source === 'misto' ? ' selected' : ''}>Misto (${userCasesCount + glossCount})</option>
              <option value="casoteca"${source === 'casoteca' ? ' selected' : ''}>Minha Casoteca (${userCasesCount})</option>
              <option value="glossario"${source === 'glossario' ? ' selected' : ''}>Glossário (${glossCount})</option>
            </select>
            <select class="select" style="width:auto;min-width:170px;padding:6px 9px;font-size:12.5px;" onchange="window.RadRefStudy.setSystem(this.value)" aria-label="Filtrar área de estudo">
              ${SYSTEMS.map(s => `<option value="${esc(s)}"${sysFilter === s ? ' selected' : ''}>${s === 'all' ? 'Todas as áreas (Intercalado)' : esc(s)}</option>`).join('')}
            </select>
            <button type="button" class="arch-btn-ghost" onclick="window.RadRefStudy.buildDeck()" title="Reiniciar e embaralhar fila">Nova fila</button>
          </div>
        </div>

        <div class="study-stats-row mono">
          <span>Fila: <strong>${deck.length ? Math.min(idx + 1, deck.length) : 0} / ${deck.length}</strong></span>
          <span style="color:var(--emerald);">Lembrados: <strong>${sessionHits}</strong></span>
          <span style="color:var(--amber);">Re-enfileirados: <strong>${sessionMisses}</strong></span>
          <span class="study-kbd-legend">Atalhos: <kbd>Espaço</kbd> revelar · <kbd>1</kbd>–<kbd>4</kbd> avaliar · <kbd>H</kbd> dica</span>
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

    if (idx >= deck.length) {
      const totalAns = sessionHits + sessionMisses;
      const pct = totalAns > 0 ? Math.round((sessionHits / totalAns) * 100) : 0;
      root.innerHTML = controlsHtml + `
        <div class="card fav-empty-state">
          <h4>Sessão concluída!</h4>
          <p>Você completou <strong>${totalAns}</strong> evocações ativas com <strong>${pct}%</strong> de retenção na sessão (${sessionHits} lembrados · ${sessionMisses} re-enfileirados). Seu cronograma SRS foi atualizado.</p>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
            <button type="button" class="arch-btn-primary" onclick="window.RadRefStudy.buildDeck()">Próximo lote</button>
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

    const modeBadgeLabel = retrievalMode === 'free'
      ? 'Evocação Livre'
      : (retrievalMode === 'cued' ? 'Evocação com Pista · DDx' : 'Reconhecimento (Aquecimento)');

    let cardInner = '';
    const isCase = item.kind === 'case';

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
    } else {
      const g = item.data;
      const primaryClue = (g.tc && !/^não aplic|^sem papel/i.test(g.tc))
        ? { mod: 'TC', txt: g.tc }
        : ((g.rm && !/^não aplic|^sem papel/i.test(g.rm)) ? { mod: 'RM', txt: g.rm } : { mod: 'RX / USG', txt: g.usg || g.rx });
      const secondaryClue = (primaryClue.mod === 'TC' && g.rm && !/^não aplic|^sem papel/i.test(g.rm))
        ? { mod: 'RM', txt: g.rm }
        : ((g.usg && !/^não aplic|^sem papel/i.test(g.usg)) ? { mod: 'USG', txt: g.usg } : null);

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

    // Campo de reconstrução ativa (Evocação Livre / Com Pista) OU Alternativas (Múltipla Escolha)
    let interactiveHtml = '';
    if (retrievalMode === 'mcq') {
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
      interactiveHtml = `
        <div class="study-recall-wrap">
          <input
            type="text"
            class="input"
            aria-label="Sua hipótese diagnóstica antes de revelar"
            placeholder="${retrievalMode === 'cued' ? 'Escreva sua hipótese + 1 DDx antes de revelar (opcional)...' : 'Escreva sua hipótese diagnóstica de memória antes de revelar (opcional)...'}"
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
      const guessEcho = userGuess.trim()
        ? `<div class="study-user-guess"><strong>Sua hipótese:</strong> ${esc(userGuess.trim())}</div>`
        : '';

      if (isCase) {
        const c = item.data;
        answerHtml = `
          <div class="study-answer-box">
            <div class="study-answer-eyebrow">DIAGNÓSTICO REVELADO</div>
            ${guessEcho}
            <h3>${esc(c.title)}</h3>
            ${c.diseaseName ? `<div style="margin-bottom:8px;"><button type="button" class="arch-disease-badge" onclick="window.RadRefArchive.jumpToGlossaryDisease('${esc(c.diseaseName).replace(/'/g, "\\'")}')">${esc(c.diseaseName)} ↗</button></div>` : ''}
            ${(c.findings && c.findings.length) ? `<div class="gloss-tags" style="margin-bottom:8px;">${c.findings.map(f => `<span class="gloss-tag hit">${esc(f)}</span>`).join('')}</div>` : ''}
            ${c.notes ? `<p class="study-notes">${esc(c.notes)}</p>` : ''}
          </div>
        `;
      } else {
        const g = item.data;
        answerHtml = `
          <div class="study-answer-box">
            <div class="study-answer-eyebrow">RESPOSTA &amp; CORRELAÇÃO MULTI-MODALIDADE</div>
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
          </div>
        `;
      }
    }

    // Prévia real dos próximos intervalos SRS nos 4 botões de avaliação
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
    setSource,
    setSystem,
    setQueueMode,
    setRetrievalMode,
    toggleStatsPanel,
    setExamDate,
    updateGuess,
    pickMcq,
    reveal,
    showHint,
    grade,
    resetAllProgress,
    _computeNextSrs: computeNextSrs
  };
})();
