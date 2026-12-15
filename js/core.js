/* ==========================================================================
   RADREF — CORE (UTILITÁRIOS, NAVEGAÇÃO, BUSCA, UI, FAVORITOS & BOOT PWA)
   ========================================================================== */

    /* ==========================================================================
       ESTADO GLOBAL & UTILITÁRIOS
       ========================================================================== */
    let activeSection = 'geral';
    let elipUnit = 'cm';
    let lastElipVol = null;
    let vdtMode = 'diam';
    let vdtTimeMode = 'days';
    let toastTimer = null;

    function num(id) {
      const el = document.getElementById(id);
      if (!el) return NaN;
      const raw = el.value.trim().replace(',', '.');
      if (raw === '') return NaN;
      const v = parseFloat(raw);
      return Number.isFinite(v) ? v : NaN;
    }

    function fmt(val, dec = 2) {
      if (!Number.isFinite(val)) return '—';
      return val.toFixed(dec).replace('.', ',');
    }

    function setBoxStatus(id, status) {
      const box = document.getElementById(id);
      if (!box) return;
      box.classList.remove('status-ok', 'status-warn', 'status-danger');
      if (status) box.classList.add('status-' + status);
    }

    function setControlDisabled(id, disabled) {
      const el = document.getElementById(id);
      if (!el) return;
      el.disabled = !!disabled;
      const checkItem = el.closest('.check-item');
      if (checkItem) {
        checkItem.classList.toggle('is-disabled', !!disabled);
        return;
      }
      const field = el.closest('.field');
      if (field) field.classList.toggle('is-disabled', !!disabled);
    }

    function showToast(msg) {
      const t = document.getElementById('toast');
      t.textContent = msg;
      t.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
    }

    function copyReport(elementId) {
      const el = document.getElementById(elementId);
      if (!el) return;
      const text = el.textContent.trim();
      if (!text) return;
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        ta.setSelectionRange(0, text.length);
        const ok = document.execCommand('copy');
        document.body.removeChild(ta);
        if (ok) { showToast('Texto copiado para o laudo!'); return; }
      } catch (e) {}

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text)
          .then(() => showToast('Texto copiado para o laudo!'))
          .catch(() => showToast('Selecione o texto e pressione Ctrl+C.'));
      } else {
        showToast('Selecione o texto e pressione Ctrl+C.');
      }
    }

    /* ==========================================================================
       NAVEGAÇÃO, TEMA E BUSCA GLOBAL
       ========================================================================== */
    const REF_SUBSECS = ['geral', 'abdome', 'torax', 'neuro', 'msk', 'usg', 'obstetricia', 'pediatria'];
    let lastRefSubsec = 'geral';

    const THEME_ICO_SUN = '<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
    const THEME_ICO_MOON = '<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

    function syncMobileNav(activeKey) {
      document.querySelectorAll('.lp-mobile-nav button[data-mnav]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.mnav === activeKey);
      });
    }

    function applyThemeChrome(theme) {
      const icon = document.getElementById('themeIcon');
      const lbl = document.getElementById('themeLabel');
      if (icon) icon.innerHTML = theme === 'dark' ? THEME_ICO_SUN : THEME_ICO_MOON;
      if (lbl) lbl.textContent = theme === 'dark' ? 'Modo Claro' : 'Modo Escuro';
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', theme === 'dark' ? '#0b0e11' : '#f5f7f8');
    }

    function syncRefSubbar(sec) {
      const subbar = document.getElementById('refCalcSubbar');
      const isRef = REF_SUBSECS.includes(sec);
      const homeActive = document.getElementById('lpHome')?.classList.contains('active');
      if (subbar) subbar.classList.toggle('active', isRef && !homeActive);
      document.querySelectorAll('.ref-subtab[data-subsec]').forEach(t => {
        t.classList.toggle('active', t.dataset.subsec === sec);
      });
    }

    function selectSection(sec) {
      if (sec === 'referencias') sec = lastRefSubsec || 'geral';
      if (REF_SUBSECS.includes(sec)) lastRefSubsec = sec;

      activeSection = sec;
      clearSearch(false);
      document.getElementById('lpHome')?.classList.remove('active');
      document.querySelectorAll('.section-block').forEach(s => s.classList.remove('active'));
      const target = document.getElementById('sec-' + sec);
      if (target) target.classList.add('active');

      const navKey = REF_SUBSECS.includes(sec) ? 'referencias' : sec;
      document.querySelectorAll('.nav-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.sec === navKey);
      });
      syncMobileNav(sec === 'plantao' || sec === 'favoritos' ? sec : 'menu');
      syncRefSubbar(sec);
      if (window.RadRefVisuals) window.RadRefVisuals.renderForSection('sec-' + sec);
      toggleSidebar(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function toggleSidebar(open) {
      document.getElementById('sidebar').classList.toggle('open', open);
      document.getElementById('sidebarOverlay').classList.toggle('open', open);
    }

    function toggleTheme() {
      const html = document.documentElement;
      const isDark = html.getAttribute('data-theme') === 'dark';
      const next = isDark ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      applyThemeChrome(next);
      try { localStorage.setItem('radref_theme', next); } catch (e) {}
    }

    function normText(str) {
      return (str || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }

    function handleGlobalSearch() {
      document.getElementById('lpHome')?.classList.remove('active');
      const q = normText(document.getElementById('globalSearch').value.trim());
      const main = document.getElementById('mainContent');
      const clearBtn = document.getElementById('searchClearBtn');
      const emptyBox = document.getElementById('emptySearch');

      clearBtn.classList.toggle('visible', q.length > 0);

      if (!q) {
        main.classList.remove('search-mode');
        emptyBox.classList.remove('visible');
        document.querySelectorAll('.section-block').forEach(s => {
          s.classList.remove('hidden');
          s.classList.toggle('active', s.id === 'sec-' + activeSection);
        });
        document.querySelectorAll('.searchable-card').forEach(c => c.classList.remove('hidden'));
        document.querySelectorAll('.searchable-row').forEach(r => r.classList.remove('hidden'));
        syncRefSubbar(activeSection);
        return;
      }

      document.getElementById('refCalcSubbar')?.classList.remove('active');
      main.classList.add('search-mode');
      let totalVisibleCards = 0;

      document.querySelectorAll('.section-block').forEach(sec => {
        let secVisible = 0;
        sec.querySelectorAll('.searchable-card').forEach(card => {
          const rows = card.querySelectorAll('.searchable-row');
          const cardKeys = normText(card.dataset.keywords + ' ' + card.querySelector('h3').textContent);

          if (rows.length > 0) {
            const titleMatch = cardKeys.includes(q);
            let rowMatches = 0;
            rows.forEach(r => {
              const rMatch = titleMatch || normText(r.textContent).includes(q);
              r.classList.toggle('hidden', !rMatch);
              if (rMatch) rowMatches++;
            });
            const showCard = rowMatches > 0;
            card.classList.toggle('hidden', !showCard);
            if (showCard) { secVisible++; totalVisibleCards++; }
          } else {
            const match = cardKeys.includes(q) || normText(card.textContent).includes(q);
            card.classList.toggle('hidden', !match);
            if (match) { secVisible++; totalVisibleCards++; }
          }
        });
        sec.classList.toggle('hidden', secVisible === 0);
      });

      emptyBox.classList.toggle('visible', totalVisibleCards === 0);
    }

    function clearSearch(focus = true) {
      const inp = document.getElementById('globalSearch');
      inp.value = '';
      handleGlobalSearch();
      if (focus) inp.focus();
    }


    /* ================== RADREF HOME & PRODUCT LAYER ================== */
    const LP_FAV_KEY='lifepacs_radref_favorites', LP_RECENT_KEY='lifepacs_radref_recents';
    function lpCardTitle(card){
      const h=card?.querySelector('h2,h3,h4');
      if(!h) return 'Módulo';
      const clone=h.cloneNode(true);
      clone.querySelectorAll('.lp-type-badge').forEach(b=>b.remove());
      return clone.textContent.trim() || 'Módulo';
    }
    function lpCardId(card,index){ if(!card.id) card.id='lp-card-'+index; return card.id; }
    function lpLoad(key){ try{return JSON.parse(localStorage.getItem(key)||'[]')}catch(e){return []} }
    function lpSave(key,val){ try{localStorage.setItem(key,JSON.stringify(val))}catch(e){} }
    function lpType(card){ if(card.querySelector('.joint-subtabs')) return 'CALCULAR'; const k=((card.dataset.keywords||'')+' '+lpCardTitle(card)).toLowerCase(); if(/calculadora|volume|densidade|ckd|vdt|nascet|recist/.test(k))return 'CALCULAR'; if(/rads|classifica|fazekas|aast|graf/.test(k))return 'CLASSIFICAR'; return 'CONSULTAR'; }
    function lpDecorateCards(){ document.querySelectorAll('.searchable-card').forEach((card,i)=>{ const id=lpCardId(card,i); card.dataset.lpTitle=lpCardTitle(card); card.dataset.lpType=lpType(card); const head=card.querySelector('.card-head'); const isJointCard=!!card.querySelector('.joint-subtabs'); if(head && !head.querySelector('.favorite-btn')){ if(!isJointCard && !head.querySelector('.lp-type-badge')){ const badge=document.createElement('span'); badge.className='lp-type-badge'; badge.textContent=card.dataset.lpType; const title=head.querySelector('h2,h3,h4'); if(title) title.appendChild(badge); } const fav=document.createElement('button'); fav.className='favorite-btn'; fav.type='button'; fav.title='Favoritar'; fav.setAttribute('aria-label','Favoritar '+card.dataset.lpTitle); fav.textContent='★'; fav.onclick=(e)=>{e.stopPropagation();toggleFavorite(id)}; head.appendChild(fav); } if(card.querySelector('.result-box')) card.classList.add('lp-result-emphasis'); if(/contraste|reação|extravasamento|trauma|aast|aspect/i.test((card.dataset.keywords||'')+' '+card.dataset.lpTitle)) card.classList.add('lp-shift-visible'); }); lpSyncFavorites(); }
    function toggleFavorite(id){ let a=lpLoad(LP_FAV_KEY); a=a.includes(id)?a.filter(x=>x!==id):[id,...a].slice(0,16); lpSave(LP_FAV_KEY,a); lpSyncFavorites(); renderLifeHome(); }
    function lpSyncFavorites(){ const fav=lpLoad(LP_FAV_KEY); document.querySelectorAll('.favorite-btn').forEach(b=>b.classList.toggle('active',fav.includes(b.closest('.searchable-card')?.id))); }
    function lpOpenCard(id){ const card=document.getElementById(id); if(!card)return; if(window.RadRefFavorites && typeof window.RadRefFavorites.openCardByEl==='function'){ window.RadRefFavorites.openCardByEl(card); return; } const sec=card.closest('.section-block'); if(sec) selectSection(sec.id.replace('sec-','')); card.classList.remove('hidden','card-collapsed'); setTimeout(()=>card.scrollIntoView({behavior:'smooth',block:'start'}),80); }
    function openCardByQuery(q){ const low=q.toLowerCase(); const card=[...document.querySelectorAll('.searchable-card')].find(c=>((c.dataset.lpTitle||'')+' '+(c.dataset.keywords||'')).toLowerCase().includes(low)); if(card)lpOpenCard(card.id); else { const inp=document.getElementById('globalSearch');inp.value=q;handleGlobalSearch();focusGlobalSearch(); } }
    function renderLifeHome(){ if(typeof window.refreshHomeFavsAndRecents==='function') window.refreshHomeFavsAndRecents(); }
    function escapeLife(t){const d=document.createElement('div');d.textContent=t;return d.innerHTML}
    function showLifeHome(){ clearSearch(false); document.querySelectorAll('.section-block').forEach(x=>x.classList.remove('active')); document.getElementById('refCalcSubbar')?.classList.remove('active'); document.querySelectorAll('.nav-btn').forEach(x=>x.classList.toggle('active', x.dataset.sec==='home')); syncMobileNav('home'); const h=document.getElementById('lpHome'); if(h)h.classList.add('active'); renderLifeHome(); window.scrollTo({top:0,behavior:'smooth'}); }
    function focusGlobalSearch(){ const i=document.getElementById('globalSearch'); if(i){i.focus();i.select();} }
    document.addEventListener('keydown',e=>{
      if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();focusGlobalSearch();return;}
      if(e.key==='Escape'){
        const sb=document.getElementById('sidebar');
        if(sb && sb.classList.contains('open')){
          toggleSidebar(false);
          document.querySelector('.menu-toggle')?.focus();
          return;
        }
        if(document.activeElement===document.getElementById('globalSearch')){
          clearSearch(false);
          document.activeElement.blur();
        }
      }
    });
    window.addEventListener('online',()=>{const e=document.getElementById('lpOfflineText');if(e)e.textContent='Online · cache offline ativo'}); window.addEventListener('offline',()=>{const e=document.getElementById('lpOfflineText');if(e)e.textContent='Offline'});



    function toggleDesktopSidebar() {
      document.body.classList.toggle('sidebar-collapsed');
    }


    function enhanceMenuAndJumpPills() {
      // Atualiza contadores automaticos na sidebar e nas sub-abas de Referências & Calculadoras
      let refTotal = 0;
      document.querySelectorAll('.ref-subtab[data-subsec]').forEach(tab => {
        const subId = tab.dataset.subsec;
        const secEl = document.getElementById('sec-' + subId);
        const cntEl = tab.querySelector('.ref-sub-count');
        const n = secEl ? secEl.querySelectorAll('.searchable-card').length : 0;
        if (cntEl && n > 0) cntEl.textContent = n;
        refTotal += n;
      });
      const refNavCnt = document.getElementById('refCalcNavCount');
      if (refNavCnt && refTotal > 0) refNavCnt.textContent = refTotal;

      document.querySelectorAll('.nav-btn[data-sec]').forEach(btn => {
        const secId = btn.dataset.sec;
        const secEl = document.getElementById('sec-' + secId);
        const countEl = btn.querySelector('.nav-count');
        if (!secEl || !countEl) return;
        if (secId === 'glossario') {
          countEl.textContent = glossaryData.length;
        } else {
          const cards = secEl.querySelectorAll('.searchable-card');
          if (cards.length > 0) countEl.textContent = cards.length;
        }
      });

      // Cria barra de acesso rapido (Jump-Pills) em cada secao com multiplos cards
      document.querySelectorAll('.section-block').forEach(sec => {
        if (sec.id === 'sec-glossario' || sec.querySelector('.jump-bar')) return;
        const header = sec.querySelector('.section-header');
        const cards = sec.querySelectorAll('.searchable-card');
        if (!header || cards.length < 2) return;

        const bar = document.createElement('div');
        bar.className = 'jump-bar';
        cards.forEach((card, i) => {
          const h3 = card.querySelector('h3');
          if (!h3) return;
          if (!card.id) card.id = `${sec.id}-card-${i}`;
          const shortTitle = lpCardTitle(card).split('—')[0].split('(')[0].trim();
          const pill = document.createElement('button');
          pill.type = 'button';
          pill.className = 'jump-pill';
          pill.textContent = shortTitle;
          pill.onclick = () => {
            card.scrollIntoView({ behavior: 'smooth', block: 'start' });
          };
          bar.appendChild(pill);
        });
        header.insertAdjacentElement('afterend', bar);
      });

      // Atalho de teclado '/' ou Ctrl+K para focar a busca global
      document.addEventListener('keydown', (e) => {
        const tag = (document.activeElement && document.activeElement.tagName) || '';
        const typing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(tag);
        if ((e.key === '/' && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
          e.preventDefault();
          const gs = document.getElementById('globalSearch');
          if (gs) { gs.focus(); gs.select(); }
        }
      });
    }


    /* === RADREF UX & UI POLISH JS === */
    function openLpHome() {
      clearSearch(false);
      document.querySelectorAll('.section-block').forEach(s => s.classList.remove('active'));
      document.getElementById('refCalcSubbar')?.classList.remove('active');
      const home = document.getElementById('lpHome');
      if (home) home.classList.add('active');
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.sec === 'home'));
      toggleSidebar(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function initCollapsibleSchemes() {
      document.querySelectorAll('.usg-preview-wrap').forEach((wrap) => {
        if (wrap.dataset.collapsibleReady) return;
        wrap.dataset.collapsibleReady = '1';
        wrap.classList.add('is-collapsed');

        const toggleWrap = document.createElement('div');
        toggleWrap.className = 'scheme-toggle-wrap';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'scheme-toggle-btn';
        btn.innerHTML = '<span>👁️</span><span>Ver esquema</span>';
        btn.onclick = () => {
          const collapsed = wrap.classList.toggle('is-collapsed');
          btn.innerHTML = collapsed ? '<span>👁️</span><span>Ver esquema</span>' : '<span>🙈</span><span>Ocultar esquema</span>';
        };
        toggleWrap.appendChild(btn);
        wrap.parentNode.insertBefore(toggleWrap, wrap);
      });
    }

    function initSectionTypeFilters() {
      document.querySelectorAll('.section-block').forEach(sec => {
        if (sec.id === 'sec-glossario' || sec.id === 'sec-protocolos' || sec.id === 'sec-arquivo' || sec.id === 'sec-favoritos' || sec.id === 'sec-plantao' || sec.id === 'sec-mascaras' || sec.id === 'sec-estudo' || sec.querySelector('.sec-filter-bar')) return;
        const cards = Array.from(sec.querySelectorAll('.searchable-card'));
        const hasTable = cards.some(c => c.querySelector('table.ref-table'));
        const hasCalc = cards.some(c => !c.querySelector('table.ref-table'));
        if (!hasTable || !hasCalc) return;

        const bar = document.createElement('div');
        bar.className = 'sec-filter-bar';
        const modes = [
          { key: 'all', label: 'Todos' },
          { key: 'calc', label: 'Calculadoras & Escores' },
          { key: 'table', label: 'Tabelas de Referência' }
        ];
        modes.forEach((m, idx) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'sec-filter-btn' + (idx === 0 ? ' active' : '');
          b.textContent = m.label;
          b.onclick = () => {
            bar.querySelectorAll('.sec-filter-btn').forEach(x => x.classList.remove('active'));
            b.classList.add('active');
            cards.forEach(c => {
              const isTbl = !!c.querySelector('table.ref-table');
              const show = m.key === 'all' || (m.key === 'table' && isTbl) || (m.key === 'calc' && !isTbl);
              c.classList.toggle('hidden', !show);
            });
          };
          bar.appendChild(b);
        });

        const anchor = sec.querySelector('.jump-bar') || sec.querySelector('.section-header');
        if (anchor) anchor.insertAdjacentElement('afterend', bar);
      });
    }

    function runUnifiedExtraSearch(q) {
      const box = document.getElementById('unifiedSearchExtra');
      if (!box) return;
      if (!q) { box.classList.remove('visible'); box.innerHTML = ''; return; }

      let html = '';
      let extraCount = 0;

      // Busca no Glossario de Patologias
      if (typeof glossaryData !== 'undefined' && Array.isArray(glossaryData)) {
        const gHits = glossaryData.filter(g => {
          const blob = normText(`${g.name} ${g.sys} ${(g.findings || []).join(' ')} ${g.rx} ${g.usg} ${g.tc} ${g.rm} ${g.ddx}`);
          return blob.includes(q);
        }).slice(0, 6);

        if (gHits.length) {
          extraCount += gHits.length;
          html += `<div class="uni-group-title">Glossário de Patologias (${gHits.length})</div><div class="uni-grid">` +
            gHits.map(g => `<div class="uni-card" onclick="selectSection('glossario');document.getElementById('glossQuery').value='${g.name.replace(/'/g, '')}';filterGlossary();"><h4>${g.name}</h4><p><strong>${g.sys}:</strong> ${g.tc || g.usg || g.rm}</p></div>`).join('') +
            `</div>`;
        }
      }

      // Busca nos Protocolos TC/RM
      if (typeof protocolData !== 'undefined' && Array.isArray(protocolData)) {
        const pHits = protocolData.filter(pr => {
          const blob = normText(JSON.stringify(pr));
          return blob.includes(q);
        }).slice(0, 6);

        if (pHits.length) {
          extraCount += pHits.length;
          html += `<div class="uni-group-title">Protocolos TC &amp; RM (${pHits.length})</div><div class="uni-grid">` +
            pHits.map(pr => `<div class="uni-card" onclick="selectSection('protocolos');document.getElementById('protocolQuery').value='${(pr.title || pr.name || '').replace(/'/g, '')}';renderProtocols();"><h4>${pr.title || pr.name || 'Protocolo'}</h4><p>${pr.modality || ''} · ${pr.region || ''}</p></div>`).join('') +
            `</div>`;
        }
      }

      // Busca nos Casos do Meu Arquivo (Casoteca Pessoal)
      if (window.RadRefArchive && typeof window.RadRefArchive.getCachedCases === 'function') {
        const myCases = window.RadRefArchive.getCachedCases().filter(c => {
          const blob = normText(`${c.title} ${c.diseaseName} ${c.sys} ${c.folder || ''} ${c.modality} ${(c.findings || []).join(' ')} ${c.notes}`);
          return blob.includes(q);
        }).slice(0, 6);

        if (myCases.length) {
          extraCount += myCases.length;
          html += `<div class="uni-group-title">📁 Meu Arquivo — Seus Casos (${myCases.length})</div><div class="uni-grid">` +
            myCases.map(c => `<div class="uni-card" onclick="window.RadRefArchive.openLightbox('${String(c.id).replace(/'/g, '')}', 0)"><h4>${escapeLife(c.title)}</h4><p><strong>${escapeLife(c.modality)} · ${escapeLife(c.sys)}</strong>${c.diseaseName ? ' · ' + escapeLife(c.diseaseName) : ''}</p></div>`).join('') +
            `</div>`;
        }
      }

      // Busca nas Máscaras de Laudo
      if (window.RadRefTemplates && typeof window.RadRefTemplates.getAllTemplates === 'function') {
        const tHits = window.RadRefTemplates.getAllTemplates().filter(t => {
          const blob = normText(`${t.title} ${t.modality} ${t.sys} ${t.category} ${t.body}`);
          return blob.includes(q);
        }).slice(0, 4);

        if (tHits.length) {
          extraCount += tHits.length;
          html += `<div class="uni-group-title">📝 Máscaras de Laudo (${tHits.length})</div><div class="uni-grid">` +
            tHits.map(t => `<div class="uni-card" onclick="selectSection('mascaras');setTimeout(()=>{const i=document.getElementById('tplSearchIn');if(i){i.value='${String(t.title).replace(/'/g, '')}';window.RadRefTemplates.renderGrid();}},50);"><h4>${escapeLife(t.title)}</h4><p>${escapeLife(t.modality)} · ${escapeLife(t.sys)} · ${escapeLife(t.category)}</p></div>`).join('') +
            `</div>`;
        }
      }

      box.innerHTML = html;
      box.classList.toggle('visible', extraCount > 0);
      if (extraCount > 0) {
        document.getElementById('emptySearch')?.classList.remove('visible');
      }
    }

    // Conecta busca unificada ao handleGlobalSearch

    function syncCardAriaExpanded(card) {
      const head = card?.querySelector('.card-head, .protocol-card-head, .gloss-top');
      if (head) head.setAttribute('aria-expanded', card.classList.contains('card-collapsed') ? 'false' : 'true');
    }

    function bindAccordionHeader(card, headEl) {
      if (!card || !headEl || headEl.dataset.kbdBound) return;
      headEl.dataset.kbdBound = '1';
      headEl.setAttribute('role', 'button');
      headEl.setAttribute('tabindex', '0');
      syncCardAriaExpanded(card);
      headEl.addEventListener('keydown', (e) => {
        if (e.target.closest('button, a, input, select, textarea')) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          card.classList.toggle('card-collapsed');
          syncCardAriaExpanded(card);
        }
      });
    }

    /* === CARD ACCORDION & TABLES TOP JS === */
    function initTablesTopAndCollapsibleCards() {
      // 1. Ordenacao em todas as abas: Tabelas de referencia no topo (A-Z) + demais cards em ordem alfabetica (A-Z)
      const cmpTitle = (a, b) => {
        const ta = (a.querySelector('h3')?.textContent || '').trim();
        const tb = (b.querySelector('h3')?.textContent || '').trim();
        return ta.localeCompare(tb, 'pt-BR', { sensitivity: 'base', numeric: true });
      };
      document.querySelectorAll('.section-block .cards-grid').forEach(grid => {
        const cards = Array.from(grid.children).filter(el => el.classList.contains('card'));
        const tableCards = cards.filter(c => c.querySelector('table.ref-table')).sort(cmpTitle);
        const otherCards = cards.filter(c => !c.querySelector('table.ref-table')).sort(cmpTitle);
        [...tableCards, ...otherCards].forEach(c => grid.appendChild(c));
      });

      // 2. Deixa todos os cards recolhidos inicialmente e corrige abrir/fechar ao clicar no cabecalho/setinha + teclado
      document.querySelectorAll('.section-block .card').forEach(card => {
        if (card.closest('#sec-arquivo, #sec-favoritos, #sec-plantao, #sec-mascaras, #sec-estudo')) return;
        if (card.dataset.accordionReady) return;
        card.dataset.accordionReady = '1';
        card.classList.add('card-collapsed');

        const head = card.querySelector('.card-head');
        const headRight = card.querySelector('.head-right');
        if (headRight && !headRight.querySelector('.card-chevron')) {
          const chev = document.createElement('span');
          chev.className = 'card-chevron';
          chev.setAttribute('aria-hidden', 'true');
          chev.style.cursor = 'pointer';
          chev.textContent = '▾';
          headRight.appendChild(chev);
        }

        if (head) {
          bindAccordionHeader(card, head);
          head.addEventListener('click', (e) => {
            if (e.target.closest('button, a')) return;
            e.stopPropagation();
            card.classList.toggle('card-collapsed');
            syncCardAriaExpanded(card);
          });
        }

        card.addEventListener('click', (e) => {
          if (e.target.closest('.card-head')) return;
          if (!card.classList.contains('card-collapsed')) return;
          if (e.target.closest('button, a')) return;
          card.classList.remove('card-collapsed');
          syncCardAriaExpanded(card);
        });
      });

      // 3. Reconstroi as jump-bars na nova ordem + auto-abrir ao clicar + botao Expandir/Recolher todos
      document.querySelectorAll('.section-block').forEach(sec => {
        if (sec.id === 'sec-glossario' || sec.id === 'sec-protocolos') return;
        const header = sec.querySelector('.section-header');
        const cards = Array.from(sec.querySelectorAll('.searchable-card'));
        if (!header || cards.length === 0) return;

        sec.querySelectorAll('.jump-bar').forEach(b => b.remove());

        const bar = document.createElement('div');
        bar.className = 'jump-bar';
        cards.forEach((card, i) => {
          const h3 = card.querySelector('h3');
          if (!h3) return;
          card.id = `${sec.id}-card-${i}`;
          const shortTitle = lpCardTitle(card).split('—')[0].split('(')[0].trim();
          const pill = document.createElement('button');
          pill.type = 'button';
          pill.className = 'jump-pill';
          pill.textContent = shortTitle;
          pill.onclick = () => {
            card.classList.remove('card-collapsed');
            syncCardAriaExpanded(card);
            card.scrollIntoView({ behavior: 'smooth', block: 'start' });
          };
          bar.appendChild(pill);
        });

        const toggleAllBtn = document.createElement('button');
        toggleAllBtn.type = 'button';
        toggleAllBtn.className = 'btn-toggle-all';
        toggleAllBtn.textContent = 'Expandir todos';
        toggleAllBtn.onclick = () => {
          const anyCollapsed = cards.some(c => !c.classList.contains('hidden') && c.classList.contains('card-collapsed'));
          cards.forEach(c => {
            if (!c.classList.contains('hidden')) {
              c.classList.toggle('card-collapsed', !anyCollapsed);
              syncCardAriaExpanded(c);
            }
          });
          toggleAllBtn.textContent = anyCollapsed ? 'Recolher todos' : 'Expandir todos';
        };
        bar.appendChild(toggleAllBtn);

        header.insertAdjacentElement('afterend', bar);
      });
    }

    const _prevSearchAcc = typeof handleGlobalSearch === 'function' ? handleGlobalSearch : null;
    if (_prevSearchAcc) {
      handleGlobalSearch = function() {
        _prevSearchAcc();
        const q = (document.getElementById('globalSearch')?.value || '').trim();
        const visibleSecs = new Set();
        document.querySelectorAll('.section-block .searchable-card').forEach(c => {
          if (q) {
            if (!c.classList.contains('hidden')) {
              c.classList.remove('card-collapsed');
              const sec = c.closest('.section-block');
              if (sec) visibleSecs.add(sec.id);
            }
          } else {
            c.classList.add('card-collapsed');
          }
          syncCardAriaExpanded(c);
        });
        if (q && window.RadRefVisuals) {
          visibleSecs.forEach(secId => window.RadRefVisuals.renderForSection(secId));
        }
      };
    }


    function applyDynamicGridCollapse(gridId, cardSel, isProtocol) {
      const grid = document.getElementById(gridId);
      if (!grid) return;

      const cards = Array.from(grid.querySelectorAll(cardSel));
      cards.forEach(card => {
        if (card.dataset.dynCollapseReady) return;
        card.dataset.dynCollapseReady = '1';
        card.classList.add('card-collapsed');

        if (isProtocol) {
          const h3 = card.querySelector('h3');
          if (h3 && !card.querySelector('.protocol-card-head')) {
            const head = document.createElement('div');
            head.className = 'protocol-card-head';
            h3.parentNode.insertBefore(head, h3);
            head.appendChild(h3);
            const chev = document.createElement('span');
            chev.className = 'card-chevron';
            chev.setAttribute('aria-hidden', 'true');
            chev.textContent = '▾';
            head.appendChild(chev);
            bindAccordionHeader(card, head);
            head.addEventListener('click', (e) => {
              if (e.target.closest('button, a')) return;
              e.stopPropagation();
              card.classList.toggle('card-collapsed');
              syncCardAriaExpanded(card);
            });
          }
        } else {
          const top = card.querySelector('.gloss-top');
          // Marca a linha de DDx para esconder quando recolhido
          Array.from(card.children).forEach(ch => {
            if (ch.tagName === 'DIV' && ch.textContent.includes('DDx principais')) ch.classList.add('gloss-ddx');
          });
          if (top && !top.querySelector('.card-chevron')) {
            const rightCol = top.children[1] || top;
            const chev = document.createElement('span');
            chev.className = 'card-chevron';
            chev.setAttribute('aria-hidden', 'true');
            chev.textContent = '▾';
            rightCol.appendChild(chev);
            bindAccordionHeader(card, top);
            top.addEventListener('click', (e) => {
              if (e.target.closest('button, a')) return;
              e.stopPropagation();
              card.classList.toggle('card-collapsed');
              syncCardAriaExpanded(card);
            });
          }
        }

        card.addEventListener('click', (e) => {
          if (e.target.closest('button, a')) return;
          if (e.target.closest('.protocol-card-head') || e.target.closest('.gloss-top')) return;
          if (card.classList.contains('card-collapsed')) {
            card.classList.remove('card-collapsed');
            syncCardAriaExpanded(card);
          }
        });
      });
    }

    function addToggleAllToStatus(statusId, gridId, cardSel) {
      const box = document.getElementById(statusId);
      if (!box || box.querySelector('.btn-toggle-all')) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-toggle-all';
      btn.textContent = 'Expandir todos';
      btn.onclick = () => {
        const grid = document.getElementById(gridId);
        if (!grid) return;
        const cards = Array.from(grid.querySelectorAll(cardSel));
        const anyCol = cards.some(c => c.classList.contains('card-collapsed'));
        cards.forEach(c => {
          c.classList.toggle('card-collapsed', !anyCol);
          syncCardAriaExpanded(c);
        });
        btn.textContent = anyCol ? 'Recolher todos' : 'Expandir todos';
      };
      const metrics = box.querySelector('.result-metrics') || box;
      metrics.appendChild(btn);
    }

    function setupProtocolAndGlossaryAccordions() {
      const pGrid = document.getElementById('protocolGrid');
      const gGrid = document.getElementById('glossGrid');

      if (pGrid && !pGrid.dataset.obsAttached) {
        pGrid.dataset.obsAttached = '1';
        const moP = new MutationObserver(() => applyDynamicGridCollapse('protocolGrid', '.protocol-card', true));
        moP.observe(pGrid, { childList: true });
        applyDynamicGridCollapse('protocolGrid', '.protocol-card', true);
        addToggleAllToStatus('protocolStatus', 'protocolGrid', '.protocol-card');
      }

      if (gGrid && !gGrid.dataset.obsAttached) {
        gGrid.dataset.obsAttached = '1';
        const moG = new MutationObserver(() => applyDynamicGridCollapse('glossGrid', '.gloss-card', false));
        moG.observe(gGrid, { childList: true });
        applyDynamicGridCollapse('glossGrid', '.gloss-card', false);
        addToggleAllToStatus('glossStatus', 'glossGrid', '.gloss-card');
      }
    }

    /* === RADREF MICRO-ANIMATIONS JS === */
    function initRadRefAnimations() {
      if (window.__radAnimReady) return;
      window.__radAnimReady = true;

      // Feedback instantaneo nos botoes de copiar
      document.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn-copy');
        if (!btn) return;
        const orig = btn.dataset.origLabel || btn.textContent;
        btn.dataset.origLabel = orig;
        btn.classList.add('is-copied');
        btn.textContent = '✓ Copiado';
        clearTimeout(btn._copyTimer);
        btn._copyTimer = setTimeout(() => {
          btn.classList.remove('is-copied');
          btn.textContent = orig;
        }, 1200);
      });

      // Pulso discreto quando o resultado de uma calculadora muda
      document.querySelectorAll('.result-box').forEach(box => {
        const obs = new MutationObserver(() => {
          box.classList.remove('rad-flash');
          void box.offsetWidth;
          box.classList.add('rad-flash');
        });
        const mainVal = box.querySelector('.metric-main');
        if (mainVal) obs.observe(mainVal, { childList: true, characterData: true, subtree: true });
      });
    }


    /* ==========================================================================
       FAVORITOS & RECENTES (CORRIGIDO) + FOCO AO EXPANDIR CARD EM LARGURA TOTAL
       ========================================================================== */
    (function setupFavoritesAndFullWidthFocus() {
      if (window.__favFullWidthReady) return;
      window.__favFullWidthReady = true;

      const FAV_KEY = 'radref_favorites_v2';
      const REC_KEY = 'radref_recents_v2';
      let currentFavs = [];
      let favSyncedCloud = false;

      function esc(s) {
        return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
      }

      function loadList(key) {
        try {
          const raw = localStorage.getItem(key);
          const arr = raw ? JSON.parse(raw) : [];
          return Array.isArray(arr) ? arr : [];
        } catch (e) { return []; }
      }

      function saveList(key, arr) {
        try { localStorage.setItem(key, JSON.stringify(arr)); } catch (e) {}
      }

      function getCardTitle(card) {
        return typeof lpCardTitle === 'function' ? lpCardTitle(card) : (card.querySelector('h3')?.textContent?.trim() || '');
      }

      function getCardKey(card) {
        const title = getCardTitle(card);
        return typeof normText === 'function' ? normText(title) : title.toLowerCase();
      }

      function getCardSectionInfo(card) {
        const sec = card.closest('.section-block');
        const secId = sec ? sec.id.replace(/^sec-/, '') : 'geral';
        const secName = sec ? (sec.dataset.sectionName || secId) : 'Geral';
        return { secId, secName };
      }

      function getAllModuleCards() {
        return Array.from(document.querySelectorAll('.section-block .searchable-card'));
      }

      function findCardByKey(cardKey) {
        return getAllModuleCards().find(c => getCardKey(c) === cardKey) || null;
      }

      function openCardByEl(target) {
        if (!target) return;
        const { secId } = getCardSectionInfo(target);
        document.getElementById('lpHome')?.classList.remove('active');
        if (typeof selectSection === 'function') selectSection(secId);

        target.classList.remove('hidden');
        target.classList.remove('card-collapsed');
        syncCardAriaExpanded(target);
        registerRecent(target);

        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      }

      function openCardByKey(cardKey) {
        const target = findCardByKey(cardKey);
        if (target) openCardByEl(target);
      }

      function registerRecent(card) {
        const key = getCardKey(card);
        const title = getCardTitle(card);
        if (!key || !title) return;
        const { secId, secName } = getCardSectionInfo(card);
        let recents = loadList(REC_KEY).filter(r => r.key !== key);
        recents.unshift({ key, title, secId, secName });
        recents = recents.slice(0, 10);
        saveList(REC_KEY, recents);
        renderHomeRecents();
        if (window.RadRefStore && typeof window.RadRefStore.saveRecents === 'function') {
          window.RadRefStore.saveRecents(recents).catch(() => {});
        }
      }

      function clearRecents() {
        saveList(REC_KEY, []);
        renderHomeRecents();
        if (window.RadRefStore && typeof window.RadRefStore.saveRecents === 'function') {
          window.RadRefStore.saveRecents([]).catch(() => {});
        }
        if (typeof showToast === 'function') showToast('Histórico de recentes limpo.');
      }

      function updateFavCounters() {
        const n = String(currentFavs.length);
        const nav = document.getElementById('favNavCount');
        if (nav) nav.textContent = n;
        const home = document.getElementById('homeFavCount');
        if (home) home.textContent = n;
      }

      async function persistFavorites(nextFavs) {
        currentFavs = nextFavs;
        syncAllStarButtons();
        updateFavCounters();
        renderFavoritesTab();
        if (window.RadRefStore && typeof window.RadRefStore.saveFavorites === 'function') {
          try {
            const res = await window.RadRefStore.saveFavorites(currentFavs);
            favSyncedCloud = Boolean(res && res.synced);
            renderFavoritesTab();
          } catch (err) {
            console.warn('[RadRefFavorites] erro ao sincronizar favoritos:', err);
          }
        } else {
          saveList(FAV_KEY, currentFavs);
        }
      }

      async function syncFromAccount() {
        if (window.RadRefStore && typeof window.RadRefStore.loadFavorites === 'function') {
          try {
            const res = await window.RadRefStore.loadFavorites();
            currentFavs = Array.isArray(res.items) ? res.items : [];
            favSyncedCloud = Boolean(res.synced);
          } catch (err) {
            currentFavs = loadList(FAV_KEY);
            favSyncedCloud = false;
          }
        } else {
          currentFavs = loadList(FAV_KEY);
          favSyncedCloud = false;
        }
        if (window.RadRefStore && typeof window.RadRefStore.loadRecents === 'function') {
          try {
            const rRes = await window.RadRefStore.loadRecents();
            if (rRes && Array.isArray(rRes.items)) saveList(REC_KEY, rRes.items);
          } catch (_) {}
        }
        syncAllStarButtons();
        updateFavCounters();
        renderFavoritesTab();
        renderHomeRecents();
      }

      function toggleFavoriteForCard(card) {
        const key = getCardKey(card);
        const title = getCardTitle(card);
        if (!key || !title) return;
        const { secId, secName } = getCardSectionInfo(card);

        const exists = currentFavs.some(f => f.key === key);
        let next;
        if (exists) {
          next = currentFavs.filter(f => f.key !== key);
          if (typeof showToast === 'function') showToast('Removido dos favoritos');
        } else {
          next = [{ key, title, secId, secName, addedAt: new Date().toISOString() }, ...currentFavs];
          if (typeof showToast === 'function') showToast('Adicionado aos favoritos ★');
        }
        persistFavorites(next);
      }

      function removeFavoriteByKey(cardKey) {
        const next = currentFavs.filter(f => f.key !== cardKey);
        if (typeof showToast === 'function') showToast('Removido dos favoritos');
        persistFavorites(next);
      }

      function syncAllStarButtons() {
        const favKeys = new Set(currentFavs.map(f => f.key));
        getAllModuleCards().forEach(card => {
          const btn = card.querySelector('.favorite-btn');
          if (!btn) return;
          const active = favKeys.has(getCardKey(card));
          btn.classList.toggle('active', active);
          btn.textContent = active ? '★' : '☆';
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
          btn.title = active ? 'Remover dos favoritos' : 'Adicionar aos favoritos';
        });
      }

      function renderFavoritesTab() {
        const root = document.getElementById('favoritesAppRoot');
        if (!root) return;

        const sess = window.RadRefStore?.getSession();
        const prevQ = document.getElementById('favSearchInput')?.value || '';
        const prevSec = document.getElementById('favSecFilter')?.value || 'all';

        const sections = Array.from(new Set(currentFavs.map(f => f.secName).filter(Boolean)))
          .sort((a, b) => a.localeCompare(b, 'pt-BR'));

        const statusBar = sess
          ? `<div class="fav-sync-bar card">
               <div class="fav-sync-left">
                 <span class="arch-mode-pill ${favSyncedCloud ? 'cloud' : 'local'}">${favSyncedCloud ? 'Nuvem · Sincronizado' : 'Conta local'}</span>
                 <span><strong>${esc(sess.name)}</strong> · ${currentFavs.length} ${currentFavs.length === 1 ? 'card favoritado' : 'cards favoritados'}</span>
               </div>
               <div class="fav-sync-right">
                 <button type="button" class="arch-btn-ghost" onclick="selectSection('arquivo')">Meu Arquivo</button>
               </div>
             </div>`
          : `<div class="fav-sync-bar card">
               <div class="fav-sync-left">
                 <span class="arch-mode-pill local">Salvo neste dispositivo</span>
                 <span>${currentFavs.length} ${currentFavs.length === 1 ? 'card favoritado' : 'cards favoritados'} · Entre na sua conta para sincronizar no PC e no celular.</span>
               </div>
               <div class="fav-sync-right">
                 <button type="button" class="arch-btn-primary" onclick="window.RadRefArchive && window.RadRefArchive.openAuthModal('login')">Entrar / Criar Conta</button>
               </div>
             </div>`;

        const filterBar = currentFavs.length > 0
          ? `<div class="card fav-filter-bar">
               <div class="fav-filter-grid">
                 <div class="field">
                   <label for="favSearchInput">Filtrar favoritos</label>
                   <input id="favSearchInput" class="input" type="text" value="${esc(prevQ)}" placeholder="Ex.: LI-RADS, Bosniak, ASPECTS, Glenoid Track..." oninput="window.RadRefFavorites.renderCardsGrid()"/>
                 </div>
                 <div class="field">
                   <label for="favSecFilter">Área</label>
                   <select id="favSecFilter" class="select" onchange="window.RadRefFavorites.renderCardsGrid()">
                     <option value="all">Todas as áreas (${currentFavs.length})</option>
                     ${sections.map(s => `<option value="${esc(s)}"${prevSec === s ? ' selected' : ''}>${esc(s)}</option>`).join('')}
                   </select>
                 </div>
               </div>
             </div>`
          : '';

        root.innerHTML = `${statusBar}${filterBar}<div id="favCardsGrid" class="fav-cards-grid"></div>`;
        renderFavoritesCardsGrid();
      }

      function renderFavoritesCardsGrid() {
        const grid = document.getElementById('favCardsGrid');
        if (!grid) return;

        if (currentFavs.length === 0) {
          grid.innerHTML = `
            <div class="card fav-empty-state">
              <div class="fav-empty-star">☆</div>
              <h4>Você ainda não adicionou cards aos Favoritos</h4>
              <p>Clique na estrela <strong>☆</strong> no cabeçalho de qualquer calculadora, critério RADS ou tabela para fixá-la aqui e sincronizar com a sua conta.</p>
              <div class="fav-suggest-row">
                <span class="lp-quick-label">Explorar populares:</span>
                <button type="button" class="jump-pill" onclick="openCardByQuery('LI-RADS')">LI-RADS</button>
                <button type="button" class="jump-pill" onclick="openCardByQuery('PI-RADS')">PI-RADS</button>
                <button type="button" class="jump-pill" onclick="openCardByQuery('BI-RADS')">BI-RADS</button>
                <button type="button" class="jump-pill" onclick="openCardByQuery('ASPECTS')">ASPECTS</button>
                <button type="button" class="jump-pill" onclick="openCardByQuery('TI-RADS')">TI-RADS</button>
                <button type="button" class="jump-pill" onclick="openCardByQuery('Reações Adversas')">Contraste</button>
              </div>
            </div>
          `;
          return;
        }

        const q = typeof normText === 'function' ? normText(document.getElementById('favSearchInput')?.value || '') : '';
        const secFilter = document.getElementById('favSecFilter')?.value || 'all';

        const filtered = currentFavs.filter(item => {
          if (secFilter !== 'all' && item.secName !== secFilter) return false;
          if (q) {
            const cardEl = findCardByKey(item.key);
            const sub = cardEl?.querySelector('.card-sub')?.textContent || '';
            const kw = cardEl?.dataset?.keywords || '';
            const blob = normText(`${item.title} ${item.secName} ${sub} ${kw}`);
            if (!blob.includes(q)) return false;
          }
          return true;
        });

        if (filtered.length === 0) {
          grid.innerHTML = `<div class="card fav-empty-state"><h4>Nenhum favorito corresponde ao filtro</h4><p>Tente outro termo ou selecione "Todas as áreas".</p></div>`;
          return;
        }

        grid.innerHTML = filtered.map(item => {
          const cardEl = findCardByKey(item.key);
          const sub = cardEl?.querySelector('.card-sub')?.textContent?.trim() || 'Módulo interativo do RadRef';
          const refBadge = cardEl?.querySelector('.ref-badge')?.textContent?.trim() || '';
          const typeLbl = cardEl?.dataset?.lpType || '';
          const safeKey = esc(item.key).replace(/'/g, "\\'");
          return `
            <article class="card fav-module-card" onclick="window.RadRefFavorites.openCardByKey('${safeKey}')">
              <div class="fav-card-top">
                <div class="fav-card-badges">
                  <span class="gloss-sys">${esc(item.secName)}</span>
                  ${refBadge ? `<span class="ref-badge">${esc(refBadge)}</span>` : ''}
                  ${typeLbl ? `<span class="lp-type-badge" style="margin-left:0;">${esc(typeLbl)}</span>` : ''}
                </div>
                <button type="button" class="favorite-btn active" title="Remover dos favoritos" aria-label="Remover dos favoritos" onclick="event.stopPropagation(); window.RadRefFavorites.removeFavoriteByKey('${safeKey}')">★</button>
              </div>
              <h4 class="fav-card-title">${esc(item.title)}</h4>
              <p class="fav-card-sub">${esc(sub)}</p>
              <div class="fav-card-foot">
                <span class="fav-open-hint">Abrir calculadora / referência ↗</span>
              </div>
            </article>
          `;
        }).join('');
      }

      function renderHomeRecents() {
        const recBox = document.getElementById('lpRecents');
        const clearBtn = document.getElementById('lpClearRecentsBtn');
        if (!recBox) return;

        const recents = loadList(REC_KEY);
        if (clearBtn) clearBtn.style.display = recents.length > 0 ? 'inline-flex' : 'none';

        if (recents.length === 0) {
          recBox.innerHTML = '<div style="font-size:12.5px;color:var(--text-dim);padding:10px 2px;">Os módulos que você abrir aparecerão aqui para acesso rápido no plantão.</div>';
          return;
        }
        recBox.innerHTML = '';
        recents.forEach(item => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'lp-recent';
          btn.innerHTML = `<span style="font-weight:500;font-size:13px;">${esc(item.title)}</span><span class="nav-count">${esc(item.secName)}</span>`;
          btn.addEventListener('click', () => openCardByKey(item.key));
          recBox.appendChild(btn);
        });
      }

      function attachCleanFavoriteButtons() {
        getAllModuleCards().forEach(card => {
          card.querySelectorAll('.favorite-btn').forEach(oldBtn => oldBtn.remove());

          const headRight = card.querySelector('.head-right') || card.querySelector('.card-head');
          if (!headRight) return;

          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'favorite-btn';
          btn.textContent = '☆';
          btn.setAttribute('aria-label', 'Favoritar módulo');
          btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleFavoriteForCard(card);
          });

          const chev = headRight.querySelector('.card-chevron');
          if (chev) headRight.insertBefore(btn, chev);
          else headRight.appendChild(btn);
        });
        syncAllStarButtons();
      }

      function attachOpenObserver() {
        document.addEventListener('click', (e) => {
          const card = e.target.closest('.section-block .card, .protocol-card, .gloss-card');
          if (!card || card.closest('#sec-arquivo, #sec-favoritos, #sec-plantao, #sec-mascaras, #sec-estudo') || e.target.closest('button, a, input, select, label')) return;
          setTimeout(() => {
            if (!card.classList.contains('card-collapsed')) {
              if (card.classList.contains('searchable-card')) registerRecent(card);
              card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
          }, 30);
        });
      }

      window.RadRefFavorites = {
        syncFromAccount,
        openCardByEl,
        openCardByKey,
        removeFavoriteByKey,
        renderFavoritesTab,
        renderCardsGrid: renderFavoritesCardsGrid,
        clearRecents
      };

      window.initFavoritesAndRecents = function() {
        attachCleanFavoriteButtons();
        renderHomeRecents();
        attachOpenObserver();
        syncFromAccount();
      };
      window.refreshHomeFavsAndRecents = renderHomeRecents;
    })();

/* ==========================================================================
   ATUALIZAÇÃO DE HOME COM FAVORITOS V2
   ========================================================================== */
(function hookHomeRefresh() {
  const baseOpenLpHome = window.openLpHome;
  if (typeof baseOpenLpHome === 'function') {
    window.openLpHome = function() {
      baseOpenLpHome();
      syncMobileNav('home');
      if (typeof window.refreshHomeFavsAndRecents === 'function') {
        window.refreshHomeFavsAndRecents();
      }
    };
  }
})();

/* ==========================================================================
   INICIALIZAÇÃO ÚNICA E DETERMINÍSTICA DO RADREF
   ========================================================================== */
function initRadRefApp() {
  // 1. Tema salvo
  try {
    const saved = localStorage.getItem('radref_theme');
    if (saved === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
      applyThemeChrome('light');
    } else {
      applyThemeChrome('dark');
    }
  } catch (e) {}

  // 2. Decoração de cards, referências científicas, containers PACS e controles
  lpDecorateCards();
  if (window.RadRefReferences && typeof window.RadRefReferences.injectAll === 'function') window.RadRefReferences.injectAll();
  renderLifeHome();
  if (typeof cleanupAndInjectPacsContainers === 'function') cleanupAndInjectPacsContainers();

  // 3. Busca global e listeners escopados de performance
  const searchEl = document.getElementById('globalSearch');
  if (searchEl) searchEl.addEventListener('input', handleGlobalSearch);

  const mc = document.getElementById('mainContent');
  if (mc) {
    mc.addEventListener('input', (e) => {
      if (window.RadRefVisuals) window.RadRefVisuals.scheduleRender(e.target);
    });
    mc.addEventListener('change', (e) => {
      if (window.RadRefVisuals) window.RadRefVisuals.scheduleRender(e.target);
    });
    mc.addEventListener('click', (e) => {
      if (e.target.closest('.btn-clear, .seg-btn, .btn-mini')) {
        if (window.RadRefVisuals) window.RadRefVisuals.scheduleRender(e.target);
      }
    });
  }

  // 4. Data padrão Obstetrícia
  const refEl = document.getElementById('igRefDate');
  if (refEl && !refEl.value) refEl.value = new Date().toISOString().slice(0, 10);

  // 5. Inicialização de todas as calculadoras (suprimindo re-renders visuais intermediários durante o boot)
  window.__radrefBooting = true;
  const _visualRenderNames = [
    'renderRealisticNeuroExams', 'renderRealisticAbdomeExams', 'renderRealisticMskExams',
    'renderRealisticToraxExams', 'renderRealisticUsgExams', 'renderRealisticPedExams',
    'renderRealisticObsExams', 'renderRealisticGeralContraste', 'renderRealisticPacsPreviews'
  ];
  const _savedVisualRenders = {};
  _visualRenderNames.forEach((name) => {
    if (typeof window[name] === 'function') {
      _savedVisualRenders[name] = window[name];
      window[name] = function() {};
    }
  });
  const initialCalcs = [
    'calcElipsoide', 'calcHaller', 'calcMeyerding', 'calcPremed', 'calcAast', 'initOrtClass',
    'calcPapile', 'calcUtd', 'calcPedInvag', 'calcPedScrotum', 'calcPedHipUrg',
    'calcReacao', 'calcExtrav', 'calcContrastDose', 'calcRadDose',
    'calcBosniak', 'calcCtsi', 'calcFleischner', 'calcLungrads',
    'calcTirads', 'calcLirads', 'calcPirads', 'calcOrads', 'calcOradsMri',
    'calcBirads', 'calcBiradsMassDesc', 'calcBiradsCalcDesc', 'calcBiradsDensDesc', 'calcBiradsUsgMriDesc',
    'calcAspects', 'calcPedBio', 'calcNirads', 'calcFazekas',
    'calcMta', 'calcFisher', 'initTnmOrgan', 'calcCcls', 'calcVirads',
    'calcPeRads', 'calcSalter', 'calcObsIg', 'calcObsIla', 'calcObsDoppler',
    'calcObsCervix', 'calcObsPfe', 'calcObsSru', 'calcObsTwins',
    'calcMskPatHeight', 'calcMskPatInstab', 'calcMskKl', 'calcMskHipOnly',
    'calcMskCalc', 'calcMskSpineAlign', 'calcMskFoot', 'calcMskShoulder',
    'calcMskSpine', 'calcMskKneeExtra', 'initMskJointFilter',
    'calcMskPfirrmann', 'calcMskModic', 'calcMskMason', 'calcMskElbowAlign', 'calcMskElbowMri',
    'calcMskOuterbridge', 'calcMskSchatzker', 'calcMskWristRad', 'calcMskWristCarpal',
    'calcMskWristFx', 'calcMskGoutallier', 'calcMskBigliani', 'calcMskNeer', 'calcMskHipAngles',
    'calcMskHipAvn', 'calcMskWeber'
  ];
  initialCalcs.forEach((fn) => {
    if (typeof window[fn] === 'function') {
      try { window[fn](); } catch (err) { console.warn('[RadRef init]', fn, err); }
    }
  });
  _visualRenderNames.forEach((name) => {
    if (_savedVisualRenders[name]) window[name] = _savedVisualRenders[name];
  });
  window.__radrefBooting = false;

  // 6. Glossário, Protocolos, Radiopaedia, Meu Arquivo, Máscaras & Modo Estudo
  if (typeof initGlossaryUI === 'function') initGlossaryUI();
  if (typeof window.initRadiopaediaObserver === 'function') window.initRadiopaediaObserver();
  if (typeof window.renderProtocols === 'function') window.renderProtocols();
  if (window.RadRefArchive && typeof window.RadRefArchive.init === 'function') window.RadRefArchive.init();
  if (window.RadRefTemplates && typeof window.RadRefTemplates.init === 'function') window.RadRefTemplates.init();
  if (window.RadRefStudy && typeof window.RadRefStudy.init === 'function') window.RadRefStudy.init();

  // 7. Renderização visual sob demanda por seção (evita baixar ~50 imagens de exames ocultos no boot da Home)
  const activeSec = document.querySelector('.section-block.active');
  if (activeSec && window.RadRefVisuals) window.RadRefVisuals.renderForSection(activeSec.id);

  // 8. UI Polish: recolhimento, filtros, tabelas no topo, favoritos e animações
  if (typeof initCollapsibleSchemes === 'function') initCollapsibleSchemes();
  if (typeof initSectionTypeFilters === 'function') initSectionTypeFilters();
  if (typeof enhanceMenuAndJumpPills === 'function') enhanceMenuAndJumpPills();
  if (typeof initTablesTopAndCollapsibleCards === 'function') initTablesTopAndCollapsibleCards();
  if (typeof setupProtocolAndGlossaryAccordions === 'function') setupProtocolAndGlossaryAccordions();
  if (typeof window.initFavoritesAndRecents === 'function') window.initFavoritesAndRecents();
  if (typeof initRadRefAnimations === 'function') initRadRefAnimations();
}

window.addEventListener('DOMContentLoaded', initRadRefApp);

/* ==========================================================================
   PWA — SERVICE WORKER COM AVISO DE NOVA VERSÃO
   ========================================================================== */
function showPwaUpdateBanner(reg) {
  if (document.getElementById('pwaUpdateBanner')) return;
  const banner = document.createElement('div');
  banner.id = 'pwaUpdateBanner';
  banner.className = 'pwa-update-banner';
  banner.innerHTML = `
    <span>Nova versão do <strong>RadRef</strong> disponível.</span>
    <button type="button" id="pwaReloadBtn">Atualizar</button>
    <button type="button" class="pwa-dismiss" id="pwaDismissBtn" aria-label="Fechar">✕</button>
  `;
  document.body.appendChild(banner);
  document.getElementById('pwaReloadBtn').addEventListener('click', () => {
    if (reg.waiting) reg.waiting.postMessage({ type: 'SKIP_WAITING' });
    else window.location.reload();
  });
  document.getElementById('pwaDismissBtn').addEventListener('click', () => banner.remove());
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    let refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    });

    navigator.serviceWorker.register('./sw.js').then((reg) => {
      if (reg.waiting) showPwaUpdateBanner(reg);
      reg.addEventListener('updatefound', () => {
        const newWorker = reg.installing;
        if (!newWorker) return;
        newWorker.addEventListener('statechange', () => {
          if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
            showPwaUpdateBanner(reg);
          }
        });
      });
    }).catch(() => {});
  });
}
