/* ==========================================================================
   RADREF — MODO ESTUDO & FLASHCARDS (CASOTECA PESSOAL + 287 ITENS GLOSSÁRIO)
   - Treino ativo com suas próprias imagens (oculta diagnóstico até revelar)
   - Quiz baseado em achados do Glossário (patologias, variantes e gamuts)
   - Filtro por área, dica opcional, fila de revisão e placar da sessão
   ========================================================================== */
(function initRadRefStudy() {
  const SYSTEMS = ['all', 'Abdome & Pelve', 'Tórax', 'Neuro & C/P', 'MSK', 'Mama & Gineco', 'Pediatria', 'Variações Anatômicas', 'Gamuts & DDx'];

  let source = 'misto'; // 'misto' | 'casoteca' | 'glossario'
  let sysFilter = 'all';
  let deck = [];
  let idx = 0;
  let revealed = false;
  let hintShown = false;
  let hits = 0;
  let misses = 0;

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function maskTitleInText(text, title) {
    if (!text || !title) return text || '';
    const clean = title.replace(/\(.*?\)/g, '').replace(/^DDx:\s*/i, '').trim();
    if (clean.length < 4) return text;
    try {
      const escaped = clean.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return text.replace(new RegExp(escaped, 'gi'), '[•••]');
    } catch (_) { return text; }
  }

  function buildDeck() {
    const cards = [];
    const userCases = (window.RadRefArchive && typeof window.RadRefArchive.getCachedCases === 'function')
      ? window.RadRefArchive.getCachedCases() : [];
    const gloss = (typeof glossaryData !== 'undefined' && Array.isArray(glossaryData)) ? glossaryData : [];

    if (source === 'casoteca' || source === 'misto') {
      userCases.forEach(c => {
        if (sysFilter !== 'all' && c.sys !== sysFilter) return;
        if (!c.images || !c.images.length) return;
        cards.push({ kind: 'case', sys: c.sys || 'Geral', data: c });
      });
    }

    if (source === 'glossario' || source === 'misto') {
      gloss.forEach(g => {
        if (sysFilter !== 'all' && g.sys !== sysFilter) return;
        cards.push({ kind: 'gloss', sys: g.sys || 'Geral', data: g });
      });
    }

    deck = shuffle(cards);
    idx = 0;
    revealed = false;
    hintShown = false;
    hits = 0;
    misses = 0;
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

  function reveal() {
    revealed = true;
    render();
  }

  function showHint() {
    hintShown = true;
    render();
  }

  function grade(ok) {
    if (!deck.length) return;
    if (ok) {
      hits++;
    } else {
      misses++;
      // Reinsere o cartão 3 posições à frente para revisão ativa na mesma sessão
      const cur = deck[idx];
      const insertAt = Math.min(deck.length, idx + 4);
      deck.splice(insertAt, 0, cur);
    }
    idx++;
    revealed = false;
    hintShown = false;
    render();
  }

  function render() {
    const root = document.getElementById('studyAppRoot');
    if (!root) return;

    const userCasesCount = (window.RadRefArchive && typeof window.RadRefArchive.getCachedCases === 'function')
      ? window.RadRefArchive.getCachedCases().length : 0;
    const totalAnswered = hits + misses;
    const pct = totalAnswered > 0 ? Math.round((hits / totalAnswered) * 100) : 0;

    const controlsHtml = `
      <div class="card study-top-bar">
        <div class="study-controls-row">
          <div class="seg-group">
            <button type="button" class="seg-btn${source === 'misto' ? ' active' : ''}" onclick="window.RadRefStudy.setSource('misto')">🔀 Misto</button>
            <button type="button" class="seg-btn${source === 'casoteca' ? ' active' : ''}" onclick="window.RadRefStudy.setSource('casoteca')">📁 Minha Casoteca (${userCasesCount})</button>
            <button type="button" class="seg-btn${source === 'glossario' ? ' active' : ''}" onclick="window.RadRefStudy.setSource('glossario')">📚 Glossário (${typeof glossaryData !== 'undefined' ? glossaryData.length : 0})</button>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <select class="select" style="width:auto;min-width:190px;" onchange="window.RadRefStudy.setSystem(this.value)" aria-label="Filtrar área de estudo">
              ${SYSTEMS.map(s => `<option value="${esc(s)}"${sysFilter === s ? ' selected' : ''}>${s === 'all' ? 'Todas as áreas' : esc(s)}</option>`).join('')}
            </select>
            <button type="button" class="arch-btn-ghost" onclick="window.RadRefStudy.buildDeck()">↻ Embaralhar</button>
          </div>
        </div>
        <div class="study-stats-row">
          <span>Cartão: <strong>${deck.length ? Math.min(idx + 1, deck.length) : 0} / ${deck.length}</strong></span>
          <span style="color:var(--emerald);">✅ Acertos: <strong>${hits}</strong></span>
          <span style="color:var(--amber);">🔁 Revisar: <strong>${misses}</strong></span>
          <span>Aproveitamento: <strong>${totalAnswered ? pct + '%' : '—'}</strong></span>
        </div>
      </div>
    `;

    if (deck.length === 0) {
      root.innerHTML = controlsHtml + `
        <div class="card fav-empty-state">
          <div class="arch-empty-icon">🧠</div>
          <h4>${source === 'casoteca' ? 'Nenhum caso com imagem na sua Casoteca para este filtro' : 'Nenhum cartão disponível para este filtro'}</h4>
          <p>${source === 'casoteca'
            ? 'Entre na aba <strong>Meu Arquivo</strong> e adicione casos com imagens para treinar com suas próprias fotos — ou selecione <strong>Glossário</strong> acima!'
            : 'Selecione outra área ou clique em "Todas as áreas".'}</p>
          ${source === 'casoteca' ? `<button type="button" class="arch-btn-primary" onclick="selectSection('arquivo')">Ir para Meu Arquivo</button>` : ''}
        </div>
      `;
      return;
    }

    if (idx >= deck.length) {
      root.innerHTML = controlsHtml + `
        <div class="card fav-empty-state">
          <div class="arch-empty-icon">🏆</div>
          <h4>Sessão concluída!</h4>
          <p>Você revisou <strong>${totalAnswered}</strong> cartões com <strong>${pct}%</strong> de aproveitamento (${hits} acertos · ${misses} revisões).</p>
          <button type="button" class="arch-btn-primary" onclick="window.RadRefStudy.buildDeck()">Iniciar Nova Sessão</button>
        </div>
      `;
      return;
    }

    const item = deck[idx];
    let cardInner = '';

    if (item.kind === 'case') {
      const c = item.data;
      const im = c.images[0];
      cardInner = `
        <div class="study-card-badges">
          <span class="arch-mode-pill cloud">📁 Caso da Sua Casoteca</span>
          <span class="arch-media-mod" style="position:static;">${esc(c.modality)}</span>
          <span class="gloss-sys">${esc(c.sys)}</span>
          ${c.images.length > 1 ? `<span class="ref-badge">${c.images.length} imagens</span>` : ''}
        </div>
        <div class="study-prompt">Observe a imagem abaixo. Qual é o diagnóstico ou achado principal?</div>
        <div class="study-img-stage" onclick="window.RadRefArchive && window.RadRefArchive.openLightbox('${esc(c.id)}', 0)" title="Clique para ampliar no Lightbox PACS">
          <img src="${im.dataUrl}" alt="Caso em estudo"/>
          <span class="arch-media-zoom">🔍 Ampliar PACS</span>
        </div>
        ${hintShown && !revealed ? `
          <div class="study-hint-box">
            <strong>💡 Dica (achados vinculados):</strong>
            ${(c.findings && c.findings.length) ? c.findings.map(f => `<span class="gloss-tag">${esc(f)}</span>`).join(' ') : 'Sem achados cadastrados — observe a modalidade e a área.'}
          </div>
        ` : ''}
        ${revealed ? `
          <div class="study-answer-box">
            <div class="study-answer-eyebrow">DIAGNÓSTICO / CASO REVELADO</div>
            <h3>${esc(c.title)}</h3>
            ${c.diseaseName ? `<div style="margin-bottom:8px;"><button type="button" class="arch-disease-badge" onclick="window.RadRefArchive.jumpToGlossaryDisease('${esc(c.diseaseName).replace(/'/g, "\\'")}')">📚 ${esc(c.diseaseName)} ↗</button></div>` : ''}
            ${(c.findings && c.findings.length) ? `<div class="gloss-tags" style="margin-bottom:8px;">${c.findings.map(f => `<span class="gloss-tag hit">${esc(f)}</span>`).join('')}</div>` : ''}
            ${c.notes ? `<p class="study-notes">${esc(c.notes)}</p>` : ''}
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

      cardInner = `
        <div class="study-card-badges">
          <span class="ref-badge">📚 Glossário RadRef</span>
          <span class="gloss-sys">${esc(g.sys)}</span>
        </div>
        <div class="study-prompt">Qual patologia, variação anatômica ou diagnóstico diferencial corresponde a estes achados?</div>
        <div class="study-clue-box">
          <div class="mod-row"><span class="mod-tag">${primaryClue.mod}</span> ${esc(maskTitleInText(primaryClue.txt, g.name))}</div>
          ${secondaryClue ? `<div class="mod-row" style="margin-top:8px;"><span class="mod-tag">${secondaryClue.mod}</span> ${esc(maskTitleInText(secondaryClue.txt, g.name))}</div>` : ''}
        </div>
        ${hintShown && !revealed ? `
          <div class="study-hint-box">
            <strong>💡 Dica (achados-chave):</strong>
            ${(g.findings || []).map(f => `<span class="gloss-tag">${esc(f)}</span>`).join(' ')}
          </div>
        ` : ''}
        ${revealed ? `
          <div class="study-answer-box">
            <div class="study-answer-eyebrow">RESPOSTA CORRETA</div>
            <h3>${esc(g.name)}</h3>
            <div class="gloss-tags" style="margin-bottom:10px;">${(g.findings || []).map(f => `<span class="gloss-tag hit">${esc(f)}</span>`).join('')}</div>
            <div class="mod-list">
              <div class="mod-row"><span class="mod-tag">RX</span> ${esc(g.rx)}</div>
              <div class="mod-row"><span class="mod-tag">USG</span> ${esc(g.usg)}</div>
              <div class="mod-row"><span class="mod-tag">TC</span> ${esc(g.tc)}</div>
              <div class="mod-row"><span class="mod-tag">RM</span> ${esc(g.rm)}</div>
            </div>
            <div class="ddx-line" style="margin-top:8px;"><strong>DDx:</strong> ${esc(g.ddx)}</div>
          </div>
        ` : ''}
      `;
    }

    const actionsHtml = !revealed
      ? `<div class="study-actions">
           <button type="button" class="arch-btn-ghost" onclick="window.RadRefStudy.showHint()"${hintShown ? ' disabled' : ''}>💡 Dica</button>
           <button type="button" class="arch-btn-primary study-reveal-btn" onclick="window.RadRefStudy.reveal()">Revelar Diagnóstico (Espaço)</button>
         </div>`
      : `<div class="study-actions">
           <button type="button" class="arch-btn-danger" onclick="window.RadRefStudy.grade(false)">🔁 Errei — Revisar depois</button>
           <button type="button" class="study-ok-btn" onclick="window.RadRefStudy.grade(true)">✅ Acertei — Próximo →</button>
         </div>`;

    root.innerHTML = `${controlsHtml}<article class="card study-flashcard">${cardInner}${actionsHtml}</article>`;
  }

  function refresh() {
    if (deck.length === 0) buildDeck();
    else render();
  }

  function init() {
    document.addEventListener('keydown', (e) => {
      const sec = document.getElementById('sec-estudo');
      if (!sec || !sec.classList.contains('active')) return;
      if (e.target.closest('input, textarea, select')) return;
      if (e.code === 'Space' && !revealed && deck.length > 0 && idx < deck.length) {
        e.preventDefault();
        reveal();
      }
    });
    buildDeck();
  }

  window.RadRefStudy = {
    init,
    refresh,
    buildDeck,
    setSource,
    setSystem,
    reveal,
    showHint,
    grade
  };
})();
