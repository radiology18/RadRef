/* ==========================================================================
   RADREF — MEU ARQUIVO (CASOTECA PESSOAL) + AUTH MODAL + CORRELAÇÃO GLOSSÁRIO
   - Upload múltiplo (drag & drop / arquivo) com otimização automática
   - Correlação bidirecional com Patologias (glossaryData) e Achados (commonFindingsList)
   - Lightbox PACS com zoom, contraste, inversão e navegação entre imagens
   - Backup/Restauração .JSON + Configurador Supabase (Híbrido)
   ========================================================================== */
(function initRadRefArchive() {
  const MODALITIES = ['TC', 'RM', 'RX', 'USG', 'Doppler', 'Mamografia', 'PET-TC', 'Angio'];
  const SYSTEMS = ['Abdome & Pelve', 'Tórax', 'Neuro & C/P', 'MSK', 'Mama & Gineco', 'Pediatria', 'Variações Anatômicas', 'Gamuts & DDx', 'Geral'];
  const DEFAULT_FOLDERS = ['Geral', 'Plantão', 'Aulas', 'Casos Raros', 'Prova CBR', 'Residência'];

  let cachedCases = [];
  let draftImages = [];
  let draftFindings = new Set();
  let editingCaseId = null;
  let formOpen = false;
  let pendingPrefill = null; // { diseaseName, sys, findings }
  let activeFindingFilter = '';
  let lbState = { caseObj: null, idx: 0, zoom: 1, filter: 'normal' };

  function escHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function toast(msg) {
    if (typeof showToast === 'function') showToast(msg);
  }

  function getInitials(name) {
    const parts = String(name || 'RR').trim().split(/\s+/).filter(Boolean);
    const clean = parts.filter(p => !/^(dr\.?|dra\.?|prof\.?|profa\.?)$/i.test(p));
    const use = clean.length ? clean : parts;
    if (use.length === 1) return use[0].slice(0, 2).toUpperCase();
    return (use[0][0] + use[use.length - 1][0]).toUpperCase();
  }

  function getShortDisplayName(name, email) {
    const parts = String(name || email || '').trim().split(/\s+/).filter(Boolean);
    if (parts.length >= 2 && /^(dr\.?|dra\.?|prof\.?|profa\.?)$/i.test(parts[0])) {
      return `${parts[0]} ${parts[1]}`;
    }
    return parts[0] || String(email || 'Conta');
  }

  function getGlossaryList() {
    return (typeof glossaryData !== 'undefined' && Array.isArray(glossaryData)) ? glossaryData : [];
  }

  function getFindingsList() {
    const base = (typeof commonFindingsList !== 'undefined' && Array.isArray(commonFindingsList))
      ? [...commonFindingsList] : [];
    return base.sort((a, b) => a.localeCompare(b, 'pt-BR', { sensitivity: 'base' }));
  }

  function formatDateBr(iso) {
    if (!iso) return '';
    try {
      const d = new Date(iso);
      return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
    } catch (_) { return ''; }
  }

  /* ========================================================================
     SINCRONIZAÇÃO DE ESTADO, CONTADORES E TOPBAR
     ======================================================================== */
  async function refreshAll() {
    const store = window.RadRefStore;
    if (!store) return;
    const sess = store.getSession();
    if (sess) {
      try {
        cachedCases = await store.listCases();
      } catch (err) {
        console.warn('[RadRefArchive] erro ao carregar casos:', err);
        cachedCases = [];
      }
    } else {
      cachedCases = [];
    }
    updateAccountTopbar();
    updateNavBadge();
    renderArchiveSection();
    injectGlossaryAttachments();
    if (window.RadRefFavorites && typeof window.RadRefFavorites.syncFromAccount === 'function') {
      window.RadRefFavorites.syncFromAccount();
    }
    if (window.RadRefTemplates && typeof window.RadRefTemplates.syncFromAccount === 'function') {
      window.RadRefTemplates.syncFromAccount();
    }
    if (window.RadRefStudy && typeof window.RadRefStudy.syncFromAccount === 'function') {
      window.RadRefStudy.syncFromAccount();
    } else if (window.RadRefStudy && typeof window.RadRefStudy.refresh === 'function') {
      window.RadRefStudy.refresh();
    }
  }

  function updateNavBadge() {
    const sess = window.RadRefStore?.getSession();
    const txt = sess ? String(cachedCases.length) : 'Login';
    const badge = document.getElementById('archiveNavCount');
    if (badge) badge.textContent = txt;
    const homeArch = document.getElementById('homeArchiveCount');
    if (homeArch) homeArch.textContent = sess ? `${cachedCases.length}` : 'Entrar';
  }

  function updateAccountTopbar() {
    const btn = document.getElementById('accountTopBtn');
    if (!btn) return;
    const store = window.RadRefStore;
    const sess = store?.getSession();
    const cfg = store?.getCloudConfig();
    if (sess) {
      const firstName = getShortDisplayName(sess.name, sess.email);
      const isCloud = sess.mode === 'cloud' && cfg?.enabled;
      const modeIcon = isCloud
        ? '<svg class="ui-ico" style="width:13px;height:13px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>'
        : '<svg class="ui-ico" style="width:13px;height:13px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="7" y1="8" x2="7.01" y2="8"/><line x1="7" y1="16" x2="17" y2="16"/></svg>';
      btn.classList.add('logged-in');
      btn.innerHTML = `
        <span class="acct-avatar">${escHtml(getInitials(sess.name))}</span>
        <span class="acct-name">${escHtml(firstName)}</span>
        <span class="acct-mode" style="display:inline-flex;align-items:center;" title="${isCloud ? 'Sincronizado na nuvem' : 'Armazenamento local'}">${modeIcon}</span>
      `;
      btn.title = `${sess.name} (${sess.email}) — Abrir Meu Arquivo`;
    } else {
      btn.classList.remove('logged-in');
      btn.innerHTML = `
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        <span class="acct-name">Entrar</span>
      `;
      btn.title = 'Entrar ou criar conta para acessar Meu Arquivo';
    }
  }

  function handleTopAccountClick() {
    const sess = window.RadRefStore?.getSession();
    if (sess) {
      if (typeof selectSection === 'function') selectSection('arquivo');
    } else {
      openAuthModal('login');
    }
  }

  /* ========================================================================
     MODAIS: AUTENTICAÇÃO (LOGIN / CADASTRO) & NUVEM (SUPABASE)
     ======================================================================== */
  function ensureModals() {
    if (!document.getElementById('radrefAuthModal')) {
      const m = document.createElement('div');
      m.id = 'radrefAuthModal';
      m.className = 'arch-modal-backdrop';
      m.innerHTML = `
        <div class="arch-modal" role="dialog" aria-modal="true" aria-labelledby="authModalTitle">
          <div class="arch-modal-head">
            <div>
              <h3 id="authModalTitle">Conta RadRef · Meu Arquivo</h3>
              <div class="arch-modal-sub" id="authModeSubtitle"></div>
            </div>
            <button type="button" class="arch-modal-close" onclick="window.RadRefArchive.closeAuthModal()" aria-label="Fechar">✕</button>
          </div>
          <div class="arch-tabs">
            <button type="button" class="arch-tab active" id="authTabLogin" onclick="window.RadRefArchive.switchAuthTab('login')">Entrar</button>
            <button type="button" class="arch-tab" id="authTabReg" onclick="window.RadRefArchive.switchAuthTab('register')">Criar Conta</button>
          </div>
          <form id="authModalForm" class="arch-modal-body" onsubmit="window.RadRefArchive.submitAuthModal(event)">
            <div id="authRegFields" style="display:none;">
              <div class="field" style="margin-bottom:10px;">
                <label for="authName">Nome completo *</label>
                <input id="authName" class="input" type="text" placeholder="Ex.: Dr. Matheus Silva" autocomplete="name"/>
              </div>
              <div class="field" style="margin-bottom:10px;">
                <label for="authCrm">CRM / RQE (opcional)</label>
                <input id="authCrm" class="input" type="text" placeholder="Ex.: CRM-SP 123456 · RQE 98765"/>
              </div>
            </div>
            <div class="field" style="margin-bottom:10px;">
              <label for="authEmail">E-mail *</label>
              <input id="authEmail" class="input" type="email" required placeholder="voce@exemplo.com" autocomplete="email"/>
            </div>
            <div class="field" style="margin-bottom:12px;">
              <label for="authPass">Senha * (mín. 6 caracteres)</label>
              <input id="authPass" class="input" type="password" required minlength="6" placeholder="••••••••" autocomplete="current-password"/>
            </div>
            <div id="authModalMsg" class="arch-form-msg" style="display:none;"></div>
            <button type="submit" id="authSubmitBtn" class="arch-btn-primary" style="width:100%;">Entrar no Meu Arquivo</button>
          </form>
        </div>
      `;
      m.addEventListener('click', (e) => { if (e.target === m) closeAuthModal(); });
      document.body.appendChild(m);
    }

    if (!document.getElementById('archiveLightboxModal')) {
      const lb = document.createElement('div');
      lb.id = 'archiveLightboxModal';
      lb.className = 'arch-lb-backdrop';
      lb.innerHTML = `
        <div class="arch-lb-shell" role="dialog" aria-modal="true">
          <div class="arch-lb-top">
            <div class="arch-lb-title-wrap">
              <span class="arch-lb-mod" id="archLbMod">TC</span>
              <strong id="archLbTitle">Caso</strong>
              <span class="arch-lb-counter" id="archLbCounter">1 / 1</span>
            </div>
            <div class="arch-lb-tools">
              <button type="button" class="pacs-ctrl-btn" onclick="window.RadRefArchive.lbStep(-1)">◀ Ant</button>
              <button type="button" class="pacs-ctrl-btn" onclick="window.RadRefArchive.lbStep(1)">Próx ▶</button>
              <button type="button" class="pacs-ctrl-btn" id="archLbZoomBtn" onclick="window.RadRefArchive.lbToggleZoom()">🔍 Zoom 1×</button>
              <button type="button" class="pacs-ctrl-btn" id="archLbFilterBtn" onclick="window.RadRefArchive.lbCycleFilter()">◐ Janela</button>
              <button type="button" class="pacs-ctrl-btn" onclick="window.RadRefArchive.exportCurrentLbPdf()">🖨️ PDF</button>
              <button type="button" class="pacs-ctrl-btn pacs-lb-close" onclick="window.RadRefArchive.closeLightbox()">✕ Fechar</button>
            </div>
          </div>
          <div class="arch-lb-stage" id="archLbStage">
            <img id="archLbImg" src="" alt="Imagem diagnóstica do arquivo pessoal"/>
          </div>
          <div class="arch-lb-meta" id="archLbMeta"></div>
        </div>
      `;
      lb.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });
      document.body.appendChild(lb);
    }
  }

  let currentAuthMode = 'login';

  function openAuthModal(mode = 'login') {
    ensureModals();
    switchAuthTab(mode);
    const cfg = window.RadRefStore.getCloudConfig();
    const sub = document.getElementById('authModeSubtitle');
    if (sub) {
      sub.innerHTML = cfg.enabled
        ? '☁️ Conta sincronizada na nuvem · acesso privado por usuário'
        : '💾 Armazenamento local privado neste dispositivo';
    }
    const msg = document.getElementById('authModalMsg');
    if (msg) { msg.style.display = 'none'; msg.textContent = ''; }
    document.getElementById('radrefAuthModal').classList.add('open');
    setTimeout(() => document.getElementById(mode === 'register' ? 'authName' : 'authEmail')?.focus(), 60);
  }

  function closeAuthModal() {
    document.getElementById('radrefAuthModal')?.classList.remove('open');
  }

  function switchAuthTab(mode) {
    currentAuthMode = mode;
    document.getElementById('authTabLogin')?.classList.toggle('active', mode === 'login');
    document.getElementById('authTabReg')?.classList.toggle('active', mode === 'register');
    const regFields = document.getElementById('authRegFields');
    if (regFields) regFields.style.display = mode === 'register' ? 'block' : 'none';
    const nameIn = document.getElementById('authName');
    if (nameIn) nameIn.required = mode === 'register';
    const btn = document.getElementById('authSubmitBtn');
    if (btn) btn.textContent = mode === 'register' ? 'Criar Conta e Acessar Arquivo' : 'Entrar no Meu Arquivo';
    const msg = document.getElementById('authModalMsg');
    if (msg) { msg.style.display = 'none'; msg.textContent = ''; }
  }

  async function submitAuthModal(ev) {
    ev.preventDefault();
    const msgEl = document.getElementById('authModalMsg');
    const btn = document.getElementById('authSubmitBtn');
    const email = document.getElementById('authEmail').value;
    const password = document.getElementById('authPass').value;
    const name = document.getElementById('authName')?.value || '';
    const crm = document.getElementById('authCrm')?.value || '';

    btn.disabled = true;
    try {
      if (currentAuthMode === 'register') {
        const res = await window.RadRefStore.register({ name, email, crm, password });
        if (res.needsEmailConfirm) {
          msgEl.className = 'arch-form-msg ok';
          msgEl.textContent = res.message;
          msgEl.style.display = 'block';
          return;
        }
        toast('Conta criada! Bem-vindo ao Meu Arquivo.');
      } else {
        await window.RadRefStore.login({ email, password });
        toast('Login realizado com sucesso!');
      }
      document.getElementById('authPass').value = '';
      closeAuthModal();
      await refreshAll();
      if (pendingPrefill) {
        const pf = pendingPrefill;
        pendingPrefill = null;
        startNewCaseForDisease(pf.diseaseName, pf.sys, pf.findings);
      } else if (typeof selectSection === 'function') {
        selectSection('arquivo');
      }
    } catch (err) {
      msgEl.className = 'arch-form-msg err';
      msgEl.textContent = err.message || 'Erro de autenticação.';
      msgEl.style.display = 'block';
    } finally {
      btn.disabled = false;
    }
  }

  async function doLogout() {
    await window.RadRefStore.logout();
    formOpen = false;
    editingCaseId = null;
    gateMode = 'login';
    currentAuthMode = 'login';
    draftImages = [];
    draftFindings.clear();
    toast('Sessão encerrada.');
    await refreshAll();
  }

  /* ========================================================================
     RENDERIZAÇÃO PRINCIPAL DA ABA #sec-arquivo
     ======================================================================== */
  function renderArchiveSection() {
    const root = document.getElementById('archiveAppRoot');
    if (!root) return;
    const store = window.RadRefStore;
    const sess = store?.getSession();
    const cfg = store?.getCloudConfig();

    if (!sess) {
      root.innerHTML = renderAuthGateHtml(cfg);
      return;
    }

    const totalImgs = cachedCases.reduce((acc, c) => acc + (c.images ? c.images.length : 0), 0);
    const linkedDiseases = new Set(cachedCases.map(c => c.diseaseKey).filter(Boolean)).size;
    const modeLabel = (sess.mode === 'cloud' && cfg?.enabled)
      ? '<span class="arch-mode-pill cloud">☁️ Sincronizado na nuvem</span>'
      : '<span class="arch-mode-pill local">💾 Armazenamento local</span>';

    root.innerHTML = `
      <div class="arch-profile-bar card">
        <div class="arch-profile-left">
          <div class="arch-profile-avatar">${escHtml(getInitials(sess.name))}</div>
          <div>
            <div class="arch-profile-name">
              <strong>${escHtml(sess.name)}</strong>
              ${sess.crm ? `<span class="arch-crm-tag">${escHtml(sess.crm)}</span>` : ''}
              ${modeLabel}
            </div>
            <div class="arch-profile-sub">${escHtml(sess.email)} · <strong>${cachedCases.length}</strong> caso(s) · <strong>${totalImgs}</strong> imagem(ns) · <strong>${linkedDiseases}</strong> patologia(s) correlacionada(s)</div>
          </div>
        </div>
        <div class="arch-profile-actions">
          <button type="button" class="arch-btn-primary" onclick="window.RadRefArchive.toggleCaseForm(true)">+ Novo Caso</button>
          <button type="button" class="arch-btn-ghost" onclick="window.RadRefArchive.exportBackup()" title="Exportar backup portátil .JSON">⬇ Backup</button>
          <label class="arch-btn-ghost arch-import-lbl" title="Importar backup .JSON">
            ⬆ Importar
            <input type="file" accept=".json,application/json" aria-label="Importar backup JSON da casoteca" style="display:none;" onchange="window.RadRefArchive.importBackup(this)"/>
          </label>
          <button type="button" class="arch-btn-danger" onclick="window.RadRefArchive.logout()">Sair</button>
        </div>
      </div>

      ${formOpen ? renderCaseFormHtml() : ''}

      <div class="card arch-filter-card">
        <div class="arch-filter-grid">
          <div class="field">
            <label for="archSearchInput">Buscar no meu arquivo</label>
            <input id="archSearchInput" class="input" type="text" placeholder="Ex.: hemangioma, Hill-Sachs, washout, notas..." oninput="window.RadRefArchive.renderCaseGrid()"/>
          </div>
          <div class="field">
            <label for="archSysFilter">Sistema</label>
            <select id="archSysFilter" class="select" onchange="window.RadRefArchive.renderCaseGrid()">
              <option value="all">Todos os sistemas</option>
              ${SYSTEMS.map(s => `<option value="${escHtml(s)}">${escHtml(s)}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label for="archModFilter">Modalidade</label>
            <select id="archModFilter" class="select" onchange="window.RadRefArchive.renderCaseGrid()">
              <option value="all">Todas</option>
              ${MODALITIES.map(m => `<option value="${escHtml(m)}">${escHtml(m)}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label for="archFolderFilter">Pasta / Coleção</label>
            <select id="archFolderFilter" class="select" onchange="window.RadRefArchive.renderCaseGrid()">
              <option value="all">Todas as pastas</option>
              ${Array.from(new Set([...DEFAULT_FOLDERS, ...cachedCases.map(c => c.folder || 'Geral')])).map(fl => `<option value="${escHtml(fl)}">${escHtml(fl)}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label for="archLinkFilter">Correlação</label>
            <select id="archLinkFilter" class="select" onchange="window.RadRefArchive.renderCaseGrid()">
              <option value="all">Todos os casos</option>
              <option value="linked">Vinculados ao Glossário</option>
              <option value="unlinked">Casos avulsos</option>
            </select>
          </div>
        </div>
        ${renderActiveArchiveFindingChips()}
      </div>

      <div id="archCasesGrid" class="arch-cases-grid"></div>
    `;

    if (formOpen) bindFormEvents();
    renderCaseGrid();
  }

  function renderAuthGateHtml(cfg) {
    gateMode = 'login';
    const modeText = cfg?.enabled
      ? '☁️ <strong>Sincronização em nuvem ativa</strong> — seus casos ficam protegidos na sua conta e acessíveis no computador e no celular.'
      : '💾 <strong>Armazenamento local ativo</strong> — seus casos ficam salvos de forma privada neste dispositivo.';

    return `
      <div class="arch-gate-grid">
        <article class="card arch-gate-info">
          <span class="ref-badge">Casoteca Pessoal · LIFE PACS</span>
          <h3 style="margin:10px 0 8px;">Seu Arquivo Pessoal de Imagens &amp; Casos</h3>
          <p class="arch-gate-lead">Salve imagens radiológicas de plantão e estudo (RX, TC, RM, USG, Doppler) e vincule cada caso diretamente às <strong>${getGlossaryList().length} patologias</strong> e aos <strong>achados de busca reversa</strong> do Glossário.</p>
          <ul class="arch-feature-list">
            <li><strong>Correlação bidirecional:</strong> suas fotos aparecem automaticamente dentro dos cards das doenças no Glossário.</li>
            <li><strong>Múltiplas imagens por caso:</strong> agrupe RX + TC + RM da mesma patologia com notas clínicas e Lightbox PACS com zoom e ajuste de janela.</li>
            <li><strong>Privacidade por conta:</strong> cada login mantém sua própria casoteca isolada, com backup portátil <code>.json</code> e sincronização automática em nuvem.</li>
          </ul>
          <div class="arch-gate-mode-box">
            <div>${modeText}</div>
          </div>
        </article>

        <article class="card arch-gate-form-card">
          <div class="arch-tabs" style="margin:-20px -20px 16px;">
            <button type="button" class="arch-tab active" id="gateTabLogin" onclick="window.RadRefArchive.switchGateTab('login')">Entrar</button>
            <button type="button" class="arch-tab" id="gateTabReg" onclick="window.RadRefArchive.switchGateTab('register')">Criar Conta</button>
          </div>
          <form id="gateAuthForm" onsubmit="window.RadRefArchive.submitGateAuth(event)">
            <div id="gateRegFields" style="display:none;">
              <div class="field" style="margin-bottom:10px;">
                <label for="gateName">Nome completo *</label>
                <input id="gateName" class="input" type="text" placeholder="Ex.: Dr. Matheus Silva"/>
              </div>
              <div class="field" style="margin-bottom:10px;">
                <label for="gateCrm">CRM / RQE (opcional)</label>
                <input id="gateCrm" class="input" type="text" placeholder="Ex.: CRM-SP 123456"/>
              </div>
            </div>
            <div class="field" style="margin-bottom:10px;">
              <label for="gateEmail">E-mail *</label>
              <input id="gateEmail" class="input" type="email" required placeholder="seu@email.com"/>
            </div>
            <div class="field" style="margin-bottom:12px;">
              <label for="gatePass">Senha * (mín. 6 caracteres)</label>
              <input id="gatePass" class="input" type="password" required minlength="6" placeholder="••••••••"/>
            </div>
            <div id="gateAuthMsg" class="arch-form-msg" style="display:none;"></div>
            <button type="submit" id="gateSubmitBtn" class="arch-btn-primary" style="width:100%;">Entrar no Meu Arquivo</button>
          </form>
        </article>
      </div>
    `;
  }

  let gateMode = 'login';
  function switchGateTab(mode) {
    gateMode = mode;
    document.getElementById('gateTabLogin')?.classList.toggle('active', mode === 'login');
    document.getElementById('gateTabReg')?.classList.toggle('active', mode === 'register');
    const rf = document.getElementById('gateRegFields');
    if (rf) rf.style.display = mode === 'register' ? 'block' : 'none';
    const gn = document.getElementById('gateName');
    if (gn) gn.required = mode === 'register';
    const btn = document.getElementById('gateSubmitBtn');
    if (btn) btn.textContent = mode === 'register' ? 'Criar Conta e Abrir Casoteca' : 'Entrar no Meu Arquivo';
    const m = document.getElementById('gateAuthMsg');
    if (m) { m.style.display = 'none'; m.textContent = ''; }
  }

  async function submitGateAuth(ev) {
    ev.preventDefault();
    const msgEl = document.getElementById('gateAuthMsg');
    const btn = document.getElementById('gateSubmitBtn');
    const email = document.getElementById('gateEmail').value;
    const password = document.getElementById('gatePass').value;
    const name = document.getElementById('gateName')?.value || '';
    const crm = document.getElementById('gateCrm')?.value || '';
    btn.disabled = true;
    try {
      if (gateMode === 'register') {
        const res = await window.RadRefStore.register({ name, email, crm, password });
        if (res.needsEmailConfirm) {
          msgEl.className = 'arch-form-msg ok';
          msgEl.textContent = res.message;
          msgEl.style.display = 'block';
          return;
        }
        toast('Conta criada! Bem-vindo ao Meu Arquivo.');
      } else {
        await window.RadRefStore.login({ email, password });
        toast('Bem-vindo de volta!');
      }
      await refreshAll();
      if (pendingPrefill) {
        const pf = pendingPrefill;
        pendingPrefill = null;
        startNewCaseForDisease(pf.diseaseName, pf.sys, pf.findings);
      }
    } catch (err) {
      msgEl.className = 'arch-form-msg err';
      msgEl.textContent = err.message || 'Erro de autenticação.';
      msgEl.style.display = 'block';
    } finally {
      btn.disabled = false;
    }
  }

  /* ========================================================================
     FORMULÁRIO DE NOVO / EDITAR CASO (UPLOAD + CORRELAÇÃO GLOSSÁRIO)
     ======================================================================== */
  let draftMeta = { title: '', modality: 'TC', sys: 'Abdome & Pelve', folder: 'Geral', diseaseName: '', notes: '' };

  function toggleCaseForm(open, reset = true) {
    formOpen = open;
    if (open && reset) {
      editingCaseId = null;
      draftImages = [];
      draftFindings = new Set();
      draftMeta = { title: '', modality: 'TC', sys: 'Abdome & Pelve', folder: 'Geral', diseaseName: '', notes: '' };
    }
    renderArchiveSection();
    if (open) {
      setTimeout(() => document.getElementById('caseFormCard')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    }
  }

  function startNewCaseForDisease(diseaseName, sys, typicalFindings) {
    const sess = window.RadRefStore?.getSession();
    if (!sess) {
      pendingPrefill = { diseaseName, sys, findings: typicalFindings || [] };
      openAuthModal('login');
      toast('Entre ou crie sua conta para vincular imagens a esta patologia.');
      return;
    }
    editingCaseId = null;
    draftImages = [];
    draftFindings = new Set(Array.isArray(typicalFindings) ? typicalFindings : []);
    draftMeta = {
      title: diseaseName ? `${diseaseName} — Caso Clínico` : '',
      modality: 'TC',
      sys: SYSTEMS.includes(sys) ? sys : 'Geral',
      folder: 'Geral',
      diseaseName: diseaseName || '',
      notes: ''
    };
    formOpen = true;
    if (typeof selectSection === 'function') selectSection('arquivo');
    renderArchiveSection();
    setTimeout(() => document.getElementById('caseFormCard')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 90);
  }

  function editCase(caseId) {
    const c = cachedCases.find(x => x.id === caseId);
    if (!c) return;
    editingCaseId = c.id;
    draftImages = (c.images || []).map(im => Object.assign({}, im));
    draftFindings = new Set(c.findings || []);
    draftMeta = {
      title: c.title || '',
      modality: c.modality || 'TC',
      sys: c.sys || 'Geral',
      folder: c.folder || 'Geral',
      diseaseName: c.diseaseName || '',
      notes: c.notes || ''
    };
    formOpen = true;
    renderArchiveSection();
    setTimeout(() => document.getElementById('caseFormCard')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  }

  function renderCaseFormHtml() {
    const allFindings = Array.from(new Set([...getFindingsList(), ...Array.from(draftFindings)]));
    return `
      <article id="caseFormCard" class="card arch-form-card">
        <div class="card-head">
          <div class="card-title-group">
            <h3>${editingCaseId ? '✏️ Editar Caso do Arquivo' : '➕ Adicionar Novo Caso ao Arquivo'}</h3>
            <div class="card-sub">Envie 1 ou mais imagens anonimizadas e correlacione com patologias e achados do Glossário</div>
          </div>
          <button type="button" class="btn-clear" onclick="window.RadRefArchive.toggleCaseForm(false)">Fechar</button>
        </div>

        <form id="archCaseForm" onsubmit="window.RadRefArchive.submitCaseForm(event)">
          <!-- Zona de Upload Drag & Drop -->
          <div id="archDropzone" class="arch-dropzone">
            <input id="archFileInput" type="file" accept="image/*" multiple aria-label="Selecionar imagens de exames para o caso" style="display:none;"/>
            <div class="arch-dropzone-icon">🖼️</div>
            <div><strong>Arraste e solte imagens aqui</strong> ou <button type="button" class="arch-link-btn" onclick="document.getElementById('archFileInput').click()">clique para escolher arquivos</button></div>
            <div class="arch-dropzone-hint">JPG, PNG ou WebP · Múltiplas imagens por caso · Otimização automática HD · Remova dados identificáveis do paciente</div>
          </div>

          <div id="archDraftThumbs" class="arch-draft-thumbs">${renderDraftThumbsHtml()}</div>

          <div class="form-grid-3" style="margin-top:14px;">
            <div class="field" style="grid-column:span 2;">
              <label for="caseTitleInput">Título do caso *</label>
              <input id="caseTitleInput" class="input" type="text" required value="${escHtml(draftMeta.title)}" placeholder="Ex.: Hemangioma hepático típico — fase arterial e portal"/>
            </div>
            <div class="field">
              <label for="caseModInput">Modalidade *</label>
              <select id="caseModInput" class="select">
                ${MODALITIES.map(m => `<option value="${escHtml(m)}"${draftMeta.modality === m ? ' selected' : ''}>${escHtml(m)}</option>`).join('')}
              </select>
            </div>
          </div>

          <div class="form-grid-3" style="margin-top:10px;">
            <div class="field arch-disease-picker-wrap">
              <label for="caseDiseaseSearch">Correlacionar com Patologia do Glossário (${getGlossaryList().length})</label>
              <div class="arch-disease-input-row">
                <input id="caseDiseaseSearch" class="input" type="text" autocomplete="off" value="${escHtml(draftMeta.diseaseName)}" placeholder="Buscar doença/variante do Glossário..."/>
                <button type="button" class="btn-mini" onclick="window.RadRefArchive.clearSelectedDisease()" title="Limpar patologia vinculada">✕</button>
              </div>
              <div id="caseDiseaseDropdown" class="arch-disease-dropdown"></div>
            </div>
            <div class="field">
              <label for="caseSysInput">Sistema / Subespecialidade</label>
              <select id="caseSysInput" class="select">
                ${SYSTEMS.map(s => `<option value="${escHtml(s)}"${draftMeta.sys === s ? ' selected' : ''}>${escHtml(s)}</option>`).join('')}
              </select>
            </div>
            <div class="field">
              <label for="caseFolderInput">Pasta / Coleção</label>
              <input id="caseFolderInput" class="input" list="archFolderDatalist" value="${escHtml(draftMeta.folder || 'Geral')}" placeholder="Ex.: Plantão, Aulas, Prova CBR"/>
              <datalist id="archFolderDatalist">
                ${Array.from(new Set([...DEFAULT_FOLDERS, ...cachedCases.map(c => c.folder || 'Geral')])).map(fl => `<option value="${escHtml(fl)}"></option>`).join('')}
              </datalist>
            </div>
          </div>

          <div class="field" style="margin-top:12px;">
            <label>Correlacionar com Achados de Busca Reversa do Glossário (${draftFindings.size} selecionado(s))</label>
            <div id="caseFindingsWrap" class="finding-chips-wrap arch-form-chips">
              ${allFindings.map(f => `
                <button type="button" class="finding-chip${draftFindings.has(f) ? ' selected' : ''}" data-finding="${escHtml(f)}" onclick="window.RadRefArchive.toggleDraftFinding(this)">${escHtml(f)}</button>
              `).join('')}
            </div>
            <div class="arch-custom-finding-row">
              <input id="customFindingInput" class="input" type="text" aria-label="Adicionar achado de imagem personalizado" placeholder="Adicionar achado personalizado (ex.: Sinal do alvo, Bankart ósseo)..."/>
              <button type="button" class="arch-btn-ghost" onclick="window.RadRefArchive.addCustomFinding()">+ Achado</button>
            </div>
          </div>

          <div class="field" style="margin-top:12px;">
            <label for="caseNotesInput">Notas Clínicas / Achados-Chave / Pérola de Laudo</label>
            <textarea id="caseNotesInput" class="input arch-textarea" rows="3" placeholder="Ex.: Paciente 42F, achado incidental. Realce nodular periférico descontínuo com preenchimento centrípeto...">${escHtml(draftMeta.notes)}</textarea>
          </div>

          <div id="caseFormMsg" class="arch-form-msg" style="display:none;"></div>

          <div class="arch-form-footer">
            <button type="button" class="arch-btn-ghost" onclick="window.RadRefArchive.toggleCaseForm(false)">Cancelar</button>
            <button type="submit" id="caseSaveBtn" class="arch-btn-primary">${editingCaseId ? 'Salvar Alterações' : 'Salvar Caso no Meu Arquivo'}</button>
          </div>
        </form>
      </article>
    `;
  }

  function renderDraftThumbsHtml() {
    if (draftImages.length === 0) return '';
    return draftImages.map((im, idx) => `
      <div class="arch-draft-item">
        <div class="arch-draft-img-box">
          <img src="${im.dataUrl}" alt="${escHtml(im.name)}"/>
          <button type="button" class="arch-draft-rm" onclick="window.RadRefArchive.removeDraftImage(${idx})" title="Remover imagem">✕</button>
          <span class="arch-draft-dim">${im.width}×${im.height}</span>
        </div>
        <button type="button" class="btn-mini arch-anon-btn" onclick="window.RadRefArchive.editDraftImage(${idx})" title="Aplicar tarja preta (LGPD), recortar ou marcar seta">⬛ Anonimizar / Marcar</button>
        <input type="text" class="input arch-draft-cap" aria-label="Legenda da imagem ${idx + 1}" value="${escHtml(im.caption || '')}" placeholder="Legenda (ex.: TC portal, RM T2...)" oninput="window.RadRefArchive.updateDraftCaption(${idx}, this.value)"/>
      </div>
    `).join('');
  }

  function editDraftImage(idx) {
    const im = draftImages[idx];
    if (!im || !window.RadRefImgEditor) return;
    window.RadRefImgEditor.open(im, (res) => {
      draftImages[idx].dataUrl = res.dataUrl;
      draftImages[idx].width = res.width;
      draftImages[idx].height = res.height;
      const thumbs = document.getElementById('archDraftThumbs');
      if (thumbs) thumbs.innerHTML = renderDraftThumbsHtml();
      toast('Imagem atualizada com anonimização/marcações!');
    });
  }

  function bindFormEvents() {
    const dz = document.getElementById('archDropzone');
    const fi = document.getElementById('archFileInput');
    if (fi) {
      fi.onchange = async () => {
        await handleFilesSelected(fi.files);
        fi.value = '';
      };
    }
    if (dz) {
      dz.ondragover = (e) => { e.preventDefault(); dz.classList.add('dragover'); };
      dz.ondragleave = () => dz.classList.remove('dragover');
      dz.ondrop = async (e) => {
        e.preventDefault();
        dz.classList.remove('dragover');
        if (e.dataTransfer && e.dataTransfer.files) {
          await handleFilesSelected(e.dataTransfer.files);
        }
      };
    }

    const ds = document.getElementById('caseDiseaseSearch');
    const dd = document.getElementById('caseDiseaseDropdown');
    if (ds && dd) {
      const renderDropdown = () => {
        const q = window.RadRefStore.normKey(ds.value);
        const list = getGlossaryList().filter(g => {
          if (!q) return true;
          return window.RadRefStore.normKey(`${g.name} ${g.sys} ${(g.findings || []).join(' ')}`).includes(q);
        }).slice(0, 14);

        if (list.length === 0) {
          dd.innerHTML = `<div class="arch-dd-empty">Nenhuma patologia do Glossário corresponde a "${escHtml(ds.value)}". Você pode salvar como caso livre.</div>`;
        } else {
          dd.innerHTML = list.map(g => `
            <button type="button" class="arch-dd-item" data-name="${escHtml(g.name)}">
              <span><strong>${escHtml(g.name)}</strong></span>
              <span class="arch-dd-sys">${escHtml(g.sys)}</span>
            </button>
          `).join('');
          dd.querySelectorAll('.arch-dd-item').forEach(btn => {
            btn.addEventListener('mousedown', (ev) => {
              ev.preventDefault();
              selectGlossaryDisease(btn.dataset.name);
              dd.classList.remove('open');
            });
          });
        }
        dd.classList.add('open');
      };
      ds.addEventListener('focus', renderDropdown);
      ds.addEventListener('input', renderDropdown);
      ds.addEventListener('blur', () => setTimeout(() => dd.classList.remove('open'), 160));
    }
  }

  function selectGlossaryDisease(name) {
    const item = getGlossaryList().find(g => g.name === name);
    const ds = document.getElementById('caseDiseaseSearch');
    const sysSel = document.getElementById('caseSysInput');
    const titleEl = document.getElementById('caseTitleInput');
    if (ds) ds.value = name;
    draftMeta.diseaseName = name;
    if (item) {
      if (sysSel && SYSTEMS.includes(item.sys)) {
        sysSel.value = item.sys;
        draftMeta.sys = item.sys;
      }
      if (titleEl && !titleEl.value.trim()) {
        titleEl.value = `${item.name} — Caso Clínico`;
      }
      // Sugere e marca os achados típicos da patologia
      (item.findings || []).forEach(f => draftFindings.add(f));
      refreshFormFindingsChips();
      toast(`Patologia vinculada: ${item.name} (${(item.findings || []).length} achados sugeridos)`);
    }
  }

  function clearSelectedDisease() {
    const ds = document.getElementById('caseDiseaseSearch');
    if (ds) ds.value = '';
    draftMeta.diseaseName = '';
  }

  function refreshFormFindingsChips() {
    const wrap = document.getElementById('caseFindingsWrap');
    if (!wrap) return;
    const allFindings = Array.from(new Set([...getFindingsList(), ...Array.from(draftFindings)]));
    wrap.innerHTML = allFindings.map(f => `
      <button type="button" class="finding-chip${draftFindings.has(f) ? ' selected' : ''}" data-finding="${escHtml(f)}" onclick="window.RadRefArchive.toggleDraftFinding(this)">${escHtml(f)}</button>
    `).join('');
  }

  function toggleDraftFinding(btn) {
    const f = btn.dataset.finding;
    if (draftFindings.has(f)) {
      draftFindings.delete(f);
      btn.classList.remove('selected');
    } else {
      draftFindings.add(f);
      btn.classList.add('selected');
    }
  }

  function addCustomFinding() {
    const inp = document.getElementById('customFindingInput');
    if (!inp) return;
    const val = inp.value.trim();
    if (!val) return;
    draftFindings.add(val);
    inp.value = '';
    refreshFormFindingsChips();
  }

  async function handleFilesSelected(fileList) {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    const msgEl = document.getElementById('caseFormMsg');
    for (const file of files) {
      try {
        const opt = await window.RadRefStore.optimizeImageFile(file);
        draftImages.push(opt);
      } catch (err) {
        if (msgEl) {
          msgEl.className = 'arch-form-msg err';
          msgEl.textContent = err.message;
          msgEl.style.display = 'block';
        }
      }
    }
    const thumbs = document.getElementById('archDraftThumbs');
    if (thumbs) thumbs.innerHTML = renderDraftThumbsHtml();
    toast(`${files.length} imagem(ns) adicionada(s) ao rascunho.`);
  }

  function removeDraftImage(idx) {
    draftImages.splice(idx, 1);
    const thumbs = document.getElementById('archDraftThumbs');
    if (thumbs) thumbs.innerHTML = renderDraftThumbsHtml();
  }

  function updateDraftCaption(idx, val) {
    if (draftImages[idx]) draftImages[idx].caption = val;
  }

  async function submitCaseForm(ev) {
    ev.preventDefault();
    const msgEl = document.getElementById('caseFormMsg');
    const btn = document.getElementById('caseSaveBtn');
    const title = document.getElementById('caseTitleInput').value.trim();
    const modality = document.getElementById('caseModInput').value;
    const sys = document.getElementById('caseSysInput').value;
    const folder = (document.getElementById('caseFolderInput')?.value || 'Geral').trim() || 'Geral';
    const diseaseName = document.getElementById('caseDiseaseSearch').value.trim();
    const notes = document.getElementById('caseNotesInput').value.trim();

    if (draftImages.length === 0) {
      msgEl.className = 'arch-form-msg err';
      msgEl.textContent = 'Adicione pelo menos 1 imagem antes de salvar o caso.';
      msgEl.style.display = 'block';
      return;
    }

    btn.disabled = true;
    try {
      const existing = editingCaseId ? cachedCases.find(c => c.id === editingCaseId) : null;
      await window.RadRefStore.saveCase({
        id: editingCaseId || undefined,
        title,
        modality,
        sys,
        folder,
        diseaseName,
        findings: Array.from(draftFindings),
        notes,
        images: draftImages,
        createdAt: existing ? existing.createdAt : undefined
      });
      formOpen = false;
      editingCaseId = null;
      draftImages = [];
      draftFindings.clear();
      toast('Caso salvo no Meu Arquivo e correlacionado ao Glossário!');
      await refreshAll();
    } catch (err) {
      msgEl.className = 'arch-form-msg err';
      msgEl.textContent = err.message || 'Erro ao salvar caso.';
      msgEl.style.display = 'block';
    } finally {
      btn.disabled = false;
    }
  }

  async function confirmDeleteCase(caseId) {
    const c = cachedCases.find(x => x.id === caseId);
    if (!c) return;
    if (!window.confirm(`Excluir o caso "${c.title}" do seu arquivo pessoal?`)) return;
    try {
      await window.RadRefStore.deleteCase(caseId);
      toast('Caso removido do arquivo.');
      await refreshAll();
    } catch (err) {
      toast(err.message || 'Erro ao excluir caso.');
    }
  }

  /* ========================================================================
     FILTROS E GRID DE CASOS SALVOS
     ======================================================================== */
  function renderActiveArchiveFindingChips() {
    const freq = new Map();
    cachedCases.forEach(c => (c.findings || []).forEach(f => freq.set(f, (freq.get(f) || 0) + 1)));
    if (freq.size === 0) return '';
    const sorted = Array.from(freq.entries()).sort((a, b) => b[1] - a[1]).slice(0, 14);
    return `
      <div class="arch-filter-chips">
        <span class="arch-filter-chips-lbl">Achados no seu arquivo:</span>
        <button type="button" class="finding-chip${!activeFindingFilter ? ' selected' : ''}" onclick="window.RadRefArchive.setFindingFilter('')">Todos</button>
        ${sorted.map(([f, count]) => `
          <button type="button" class="finding-chip${activeFindingFilter === f ? ' selected' : ''}" onclick="window.RadRefArchive.setFindingFilter('${escHtml(f).replace(/'/g, "\\'")}')">${escHtml(f)} (${count})</button>
        `).join('')}
      </div>
    `;
  }

  function setFindingFilter(f) {
    activeFindingFilter = (activeFindingFilter === f) ? '' : f;
    renderArchiveSection();
  }

  function renderCaseGrid() {
    const grid = document.getElementById('archCasesGrid');
    if (!grid) return;

    const q = window.RadRefStore.normKey(document.getElementById('archSearchInput')?.value || '');
    const sys = document.getElementById('archSysFilter')?.value || 'all';
    const mod = document.getElementById('archModFilter')?.value || 'all';
    const folder = document.getElementById('archFolderFilter')?.value || 'all';
    const link = document.getElementById('archLinkFilter')?.value || 'all';

    const filtered = cachedCases.filter(c => {
      if (sys !== 'all' && c.sys !== sys) return false;
      if (mod !== 'all' && c.modality !== mod) return false;
      if (folder !== 'all' && (c.folder || 'Geral') !== folder) return false;
      if (link === 'linked' && !c.diseaseName) return false;
      if (link === 'unlinked' && c.diseaseName) return false;
      if (activeFindingFilter && !(c.findings || []).includes(activeFindingFilter)) return false;
      if (q) {
        const blob = window.RadRefStore.normKey(`${c.title} ${c.diseaseName} ${c.sys} ${c.folder || ''} ${c.modality} ${(c.findings || []).join(' ')} ${c.notes}`);
        if (!blob.includes(q)) return false;
      }
      return true;
    });

    if (cachedCases.length === 0) {
      grid.innerHTML = `
        <div class="arch-empty-state card">
          <div class="arch-empty-icon">📁</div>
          <h4>Seu Arquivo Pessoal está vazio</h4>
          <p>Clique em <strong>+ Novo Caso</strong> para salvar sua primeira imagem radiológica e vinculá-la a uma doença ou achado do Glossário.</p>
          <button type="button" class="arch-btn-primary" onclick="window.RadRefArchive.toggleCaseForm(true)">+ Adicionar Primeiro Caso</button>
        </div>
      `;
      return;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="arch-empty-state card">
          <h4>Nenhum caso corresponde aos filtros atuais</h4>
          <p>Tente limpar a busca ou selecionar outro sistema/modalidade.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(c => {
      const cover = c.images && c.images[0] ? c.images[0] : null;
      const imgCount = (c.images || []).length;
      return `
        <article class="card arch-case-card">
          <div class="arch-case-media" onclick="window.RadRefArchive.openLightbox('${escHtml(c.id)}', 0)" title="Abrir no Visualizador PACS">
            ${cover ? `<img src="${cover.dataUrl}" alt="${escHtml(c.title)}" loading="lazy"/>` : '<div class="arch-no-img">Sem imagem</div>'}
            <span class="arch-media-mod">${escHtml(c.modality)}</span>
            ${imgCount > 1 ? `<span class="arch-media-count">+${imgCount} imagens</span>` : ''}
            <span class="arch-media-zoom">🔍 Ampliar</span>
          </div>
          <div class="arch-case-body">
            <div class="arch-case-head">
              <h4>${escHtml(c.title)}</h4>
              <div style="display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end;">
                <span class="arch-folder-tag">🗂️ ${escHtml(c.folder || 'Geral')}</span>
                <span class="gloss-sys">${escHtml(c.sys)}</span>
              </div>
            </div>
            ${c.diseaseName ? `
              <button type="button" class="arch-disease-badge" onclick="window.RadRefArchive.jumpToGlossaryDisease('${escHtml(c.diseaseName).replace(/'/g, "\\'")}')" title="Abrir esta patologia no Glossário">
                📚 ${escHtml(c.diseaseName)} ↗
              </button>
            ` : '<span class="arch-unlinked-tag">Caso sem patologia vinculada</span>'}
            ${(c.findings && c.findings.length) ? `
              <div class="gloss-tags" style="margin-top:8px;">
                ${c.findings.map(f => `<span class="gloss-tag">${escHtml(f)}</span>`).join('')}
              </div>
            ` : ''}
            ${c.notes ? `<p class="arch-case-notes">${escHtml(c.notes)}</p>` : ''}
            <div class="arch-case-foot">
              <span class="arch-case-date">${formatDateBr(c.updatedAt || c.createdAt)}</span>
              <div class="arch-case-btns">
                <button type="button" class="btn-mini" onclick="window.RadRefArchive.exportCasePdf('${escHtml(c.id)}')" title="Gerar lâmina limpa para PDF / Impressão">🖨️ PDF</button>
                <button type="button" class="btn-mini" onclick="window.RadRefArchive.editCase('${escHtml(c.id)}')">Editar</button>
                <button type="button" class="btn-mini arch-del-mini" onclick="window.RadRefArchive.deleteCase('${escHtml(c.id)}')">Excluir</button>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  /* ========================================================================
     NAVEGAÇÃO BIDIRECIONAL: ARQUIVO <-> GLOSSÁRIO
     ======================================================================== */
  function jumpToGlossaryDisease(diseaseName) {
    if (typeof selectSection === 'function') selectSection('glossario');
    const qInput = document.getElementById('glossQuery');
    const sysSel = document.getElementById('glossSysFilter');
    if (sysSel) sysSel.value = 'all';
    if (qInput) qInput.value = diseaseName;
    if (typeof filterGlossary === 'function') filterGlossary();
    setTimeout(() => {
      document.getElementById('glossGrid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  }

  function injectGlossaryAttachments() {
    const grid = document.getElementById('glossGrid');
    if (!grid || !window.RadRefStore) return;
    const norm = window.RadRefStore.normKey;
    const sess = window.RadRefStore.getSession();

    // Indexa casos do usuário por diseaseKey
    const byDisease = new Map();
    if (sess && cachedCases.length > 0) {
      cachedCases.forEach(c => {
        if (!c.diseaseKey) return;
        if (!byDisease.has(c.diseaseKey)) byDisease.set(c.diseaseKey, []);
        byDisease.get(c.diseaseKey).push(c);
      });
    }

    grid.querySelectorAll('.gloss-card').forEach(card => {
      const h4 = card.querySelector('.gloss-top h3, .gloss-top h4');
      if (!h4) return;
      const dName = h4.textContent.trim();
      const dKey = norm(dName);
      const sysEl = card.querySelector('.gloss-sys');
      const dSys = sysEl ? sysEl.textContent.trim() : 'Geral';
      const itemObj = getGlossaryList().find(g => norm(g.name) === dKey);

      // 1. Botão rápido "+ Foto" no topo de cada card do Glossário
      if (!card.querySelector('.btn-gloss-archive')) {
        const top = card.querySelector('.gloss-top');
        const rightCol = top ? (top.children[1] || top) : null;
        if (rightCol) {
          const addBtn = document.createElement('button');
          addBtn.type = 'button';
          addBtn.className = 'btn-mini btn-gloss-archive';
          addBtn.title = 'Adicionar imagem do seu arquivo vinculada a esta patologia';
          addBtn.textContent = '+ Meu Arquivo';
          addBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            startNewCaseForDisease(dName, dSys, itemObj ? itemObj.findings : []);
          });
          const row = rightCol.querySelector('.gloss-actions-row');
          if (row) row.appendChild(addBtn);
          else rightCol.appendChild(addBtn);
        }
      }

      // 2. Faixa de imagens vinculadas do usuário dentro do card do Glossário
      const prevStrip = card.querySelector('.gloss-user-cases');
      if (prevStrip) prevStrip.remove();

      const linked = byDisease.get(dKey) || [];
      if (linked.length > 0) {
        const strip = document.createElement('div');
        strip.className = 'gloss-user-cases';
        strip.innerHTML = `
          <div class="gloss-user-cases-head">
            <span>📁 <strong>Meu Arquivo</strong> · ${linked.length} caso(s) vinculado(s)</span>
            <button type="button" class="arch-link-btn" onclick="event.stopPropagation(); window.RadRefArchive.openFilteredByDisease('${escHtml(dName).replace(/'/g, "\\'")}')">Ver no Arquivo ↗</button>
          </div>
          <div class="gloss-user-thumbs">
            ${linked.map(c => {
              const img = c.images && c.images[0];
              if (!img) return '';
              return `
                <button type="button" class="gloss-user-thumb" onclick="event.stopPropagation(); window.RadRefArchive.openLightbox('${escHtml(c.id)}', 0)" title="${escHtml(c.title)} (${escHtml(c.modality)})">
                  <img src="${img.dataUrl}" alt="${escHtml(c.title)}"/>
                  <span>${escHtml(c.modality)}</span>
                </button>
              `;
            }).join('')}
          </div>
        `;
        card.appendChild(strip);
      }
    });
  }

  function openFilteredByDisease(diseaseName) {
    if (typeof selectSection === 'function') selectSection('arquivo');
    setTimeout(() => {
      const inp = document.getElementById('archSearchInput');
      if (inp) {
        inp.value = diseaseName;
        renderCaseGrid();
      }
    }, 60);
  }

  /* ========================================================================
     PACS LIGHTBOX PARA IMAGENS DO ARQUIVO
     ======================================================================== */
  function openLightbox(caseId, imgIdx = 0) {
    const c = cachedCases.find(x => x.id === caseId);
    if (!c || !c.images || !c.images.length) return;
    ensureModals();
    lbState = { caseObj: c, idx: Math.max(0, Math.min(imgIdx, c.images.length - 1)), zoom: 1, filter: 'normal' };
    renderLightboxState();
    document.getElementById('archiveLightboxModal').classList.add('open');
  }

  function closeLightbox() {
    document.getElementById('archiveLightboxModal')?.classList.remove('open');
  }

  function lbStep(delta) {
    if (!lbState.caseObj) return;
    const len = lbState.caseObj.images.length;
    if (len <= 1) return;
    lbState.idx = (lbState.idx + delta + len) % len;
    lbState.zoom = 1;
    renderLightboxState();
  }

  function lbToggleZoom() {
    lbState.zoom = lbState.zoom === 1 ? 1.6 : (lbState.zoom === 1.6 ? 2.2 : 1);
    renderLightboxState();
  }

  function lbCycleFilter() {
    const order = ['normal', 'contrast', 'invert'];
    lbState.filter = order[(order.indexOf(lbState.filter) + 1) % order.length];
    renderLightboxState();
  }

  function renderLightboxState() {
    const c = lbState.caseObj;
    if (!c) return;
    const im = c.images[lbState.idx];
    document.getElementById('archLbMod').textContent = c.modality;
    document.getElementById('archLbTitle').textContent = c.title;
    document.getElementById('archLbCounter').textContent = `${lbState.idx + 1} / ${c.images.length}`;
    const imgEl = document.getElementById('archLbImg');
    imgEl.src = im.dataUrl;
    imgEl.style.transform = `scale(${lbState.zoom})`;
    imgEl.style.filter = lbState.filter === 'contrast'
      ? 'contrast(1.35) brightness(1.06)'
      : (lbState.filter === 'invert' ? 'invert(1)' : 'none');

    document.getElementById('archLbZoomBtn').textContent = `🔍 Zoom ${String(lbState.zoom).replace('.', ',')}×`;
    document.getElementById('archLbFilterBtn').textContent = lbState.filter === 'contrast'
      ? '◐ Alto Contraste' : (lbState.filter === 'invert' ? '◐ Invertido' : '◐ Janela');

    const meta = document.getElementById('archLbMeta');
    meta.innerHTML = `
      <div class="arch-lb-meta-row">
        ${im.caption ? `<span class="arch-lb-cap"><strong>Legenda:</strong> ${escHtml(im.caption)}</span>` : ''}
        ${c.diseaseName ? `<span class="arch-lb-dis">📚 ${escHtml(c.diseaseName)}</span>` : ''}
        <span class="arch-lb-dim">${im.width || '?'}×${im.height || '?'} px</span>
      </div>
      ${c.notes ? `<div class="arch-lb-notes">${escHtml(c.notes)}</div>` : ''}
      ${(c.findings && c.findings.length) ? `<div class="gloss-tags" style="margin-top:6px;">${c.findings.map(f => `<span class="gloss-tag">${escHtml(f)}</span>`).join('')}</div>` : ''}
    `;
  }

  /* ========================================================================
     BACKUP & IMPORTAÇÃO .JSON
     ======================================================================== */
  async function exportBackup() {
    try {
      const json = await window.RadRefStore.exportBackupJson();
      const sess = window.RadRefStore.getSession();
      const slug = (sess?.name || 'usuario').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      const dateStr = new Date().toISOString().slice(0, 10);
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `radref-casoteca-${slug}-${dateStr}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast('Backup .JSON exportado com sucesso!');
    } catch (err) {
      toast(err.message || 'Erro ao exportar backup.');
    }
  }

  async function importBackup(inputEl) {
    const file = inputEl?.files?.[0];
    if (!file) return;
    try {
      const txt = await file.text();
      const count = await window.RadRefStore.importBackupJson(txt);
      toast(`${count} caso(s) importado(s) para o seu arquivo!`);
      await refreshAll();
    } catch (err) {
      toast(err.message || 'Erro ao importar backup.');
    } finally {
      inputEl.value = '';
    }
  }

  /* ========================================================================
     BOOT & OBSERVER DO GLOSSÁRIO
     ======================================================================== */
  function init() {
    ensureModals();
    // Observa re-renderizações do Glossário (busca/filtros) para manter a correlação bidirecional sempre ativa
    const glossGrid = document.getElementById('glossGrid');
    if (glossGrid && !glossGrid.dataset.archiveObs) {
      glossGrid.dataset.archiveObs = '1';
      let t = null;
      const mo = new MutationObserver(() => {
        clearTimeout(t);
        t = setTimeout(() => injectGlossaryAttachments(), 20);
      });
      mo.observe(glossGrid, { childList: true });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeLightbox();
        closeAuthModal();
      } else if (document.getElementById('archiveLightboxModal')?.classList.contains('open')) {
        if (e.key === 'ArrowRight') lbStep(1);
        else if (e.key === 'ArrowLeft') lbStep(-1);
      }
    });
    refreshAll();
  }

  function exportCurrentLbPdf() {
    if (lbState.caseObj) exportCasePdf(lbState.caseObj.id);
  }

  function exportCasePdf(caseId) {
    const c = cachedCases.find(x => x.id === caseId);
    if (!c) return;
    const sess = window.RadRefStore?.getSession();
    const gloss = c.diseaseKey
      ? getGlossaryList().find(g => window.RadRefStore.normKey(g.name) === c.diseaseKey)
      : null;

    const imgsHtml = (c.images || []).map((im, i) => `
      <figure class="img-card">
        <img src="${im.dataUrl}" alt="${escHtml(im.caption || c.title)}"/>
        <figcaption><strong>Imagem ${i + 1}:</strong> ${escHtml(im.caption || c.modality)}</figcaption>
      </figure>
    `).join('');

    const glossHtml = gloss ? `
      <section class="box">
        <h3>Resumo do Glossário RadRef — ${escHtml(gloss.name)}</h3>
        <div class="mod-grid">
          <div><strong>RX:</strong> ${escHtml(gloss.rx)}</div>
          <div><strong>USG:</strong> ${escHtml(gloss.usg)}</div>
          <div><strong>TC:</strong> ${escHtml(gloss.tc)}</div>
          <div><strong>RM:</strong> ${escHtml(gloss.rm)}</div>
          <div style="grid-column:1/-1;"><strong>DDx:</strong> ${escHtml(gloss.ddx)}</div>
        </div>
      </section>
    ` : '';

    const html = `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><title>${escHtml(c.title)} — RadRef Casoteca</title>
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #0f172a; margin: 24px; line-height: 1.45; }
        header { border-bottom: 2px solid #0284c7; padding-bottom: 10px; margin-bottom: 16px; display: flex; justify-content: space-between; align-items: flex-end; gap: 12px; }
        .brand { font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: #0284c7; font-weight: 800; }
        h1 { margin: 4px 0 0; font-size: 20px; }
        .meta { font-size: 12px; color: #475569; text-align: right; }
        .pills { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 14px; }
        .pill { font-size: 11px; font-weight: 600; padding: 3px 9px; border-radius: 999px; background: #e0f2fe; color: #0369a1; }
        .pill-gray { background: #f1f5f9; color: #334155; }
        .imgs { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 12px; margin-bottom: 16px; }
        .img-card { margin: 0; border: 1px solid #cbd5e1; border-radius: 8px; overflow: hidden; background: #030710; page-break-inside: avoid; }
        .img-card img { width: 100%; max-height: 360px; object-fit: contain; display: block; background: #000; }
        .img-card figcaption { background: #f8fafc; color: #1e293b; padding: 6px 10px; font-size: 12px; border-top: 1px solid #e2e8f0; }
        .box { border: 1px solid #cbd5e1; border-radius: 8px; padding: 12px 14px; margin-bottom: 14px; background: #f8fafc; page-break-inside: avoid; }
        .box h3 { margin: 0 0 8px; font-size: 14px; color: #0369a1; }
        .mod-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 14px; font-size: 12px; }
        footer { margin-top: 18px; font-size: 11px; color: #64748b; border-top: 1px solid #e2e8f0; padding-top: 8px; display: flex; justify-content: space-between; }
        @media print { body { margin: 10mm; } }
      </style></head><body>
      <header>
        <div>
          <div class="brand">LIFE PACS · RADREF · LÂMINA DE CASO CLÍNICO</div>
          <h1>${escHtml(c.title)}</h1>
        </div>
        <div class="meta">
          <div><strong>${escHtml(c.modality)}</strong> · ${escHtml(c.sys)} · Pasta: ${escHtml(c.folder || 'Geral')}</div>
          <div>${sess ? escHtml(sess.name + (sess.crm ? ' (' + sess.crm + ')' : '')) : ''} · ${formatDateBr(c.updatedAt || c.createdAt)}</div>
        </div>
      </header>
      <div class="pills">
        ${c.diseaseName ? `<span class="pill">📚 ${escHtml(c.diseaseName)}</span>` : ''}
        ${(c.findings || []).map(f => `<span class="pill pill-gray">${escHtml(f)}</span>`).join('')}
      </div>
      <div class="imgs">${imgsHtml}</div>
      ${c.notes ? `<section class="box"><h3>Notas Clínicas &amp; Pérolas de Laudo</h3><div style="font-size:13px;white-space:pre-wrap;">${escHtml(c.notes)}</div></section>` : ''}
      ${glossHtml}
      <footer>
        <span>Gerado por RadRef — Casoteca Pessoal</span>
        <span>Material educacional anonimizado</span>
      </footer>
      <script>window.onload = () => setTimeout(() => window.print(), 250);</script>
    </body></html>`;

    const w = window.open('', '_blank', 'width=960,height=780');
    if (!w) {
      toast('Permita pop-ups para gerar o PDF do caso.');
      return;
    }
    w.document.open();
    w.document.write(html);
    w.document.close();
  }

  function getCachedCases() {
    return cachedCases.slice();
  }

  window.RadRefArchive = {
    init,
    refreshAll,
    getCachedCases,
    handleTopAccountClick,
    openAuthModal,
    closeAuthModal,
    switchAuthTab,
    submitAuthModal,
    switchGateTab,
    submitGateAuth,
    logout: doLogout,
    toggleCaseForm,
    startNewCaseForDisease,
    editCase,
    deleteCase: confirmDeleteCase,
    submitCaseForm,
    removeDraftImage,
    editDraftImage,
    updateDraftCaption,
    toggleDraftFinding,
    addCustomFinding,
    clearSelectedDisease,
    setFindingFilter,
    renderCaseGrid,
    jumpToGlossaryDisease,
    openFilteredByDisease,
    openLightbox,
    closeLightbox,
    lbStep,
    lbToggleZoom,
    lbCycleFilter,
    exportCasePdf,
    exportCurrentLbPdf,
    exportBackup,
    importBackup,
    injectGlossaryAttachments
  };
})();
