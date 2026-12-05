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
    function selectSection(sec) {
      activeSection = sec;
      clearSearch(false);
      document.querySelectorAll('.section-block').forEach(s => s.classList.remove('active'));
      const target = document.getElementById('sec-' + sec);
      if (target) target.classList.add('active');

      document.querySelectorAll('.nav-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.sec === sec);
      });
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
      document.getElementById('themeIcon').textContent = next === 'dark' ? '☀️' : '🌙';
      document.getElementById('themeLabel').textContent = next === 'dark' ? 'Modo Claro' : 'Modo Escuro';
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
        return;
      }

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


    /* ================== LIFE PACS PRODUCT LAYER ================== */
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
    function lpOpenCard(id){ const card=document.getElementById(id); if(!card)return; const sec=card.closest('.section-block'); if(sec) selectSection(sec.id.replace('sec-','')); let r=lpLoad(LP_RECENT_KEY).filter(x=>x!==id); r.unshift(id); lpSave(LP_RECENT_KEY,r.slice(0,8)); setTimeout(()=>card.scrollIntoView({behavior:'smooth',block:'start'}),80); renderLifeHome(); }
    function openCardByQuery(q){ const low=q.toLowerCase(); const card=[...document.querySelectorAll('.searchable-card')].find(c=>((c.dataset.lpTitle||'')+' '+(c.dataset.keywords||'')).toLowerCase().includes(low)); if(card)lpOpenCard(card.id); else { const inp=document.getElementById('globalSearch');inp.value=q;handleGlobalSearch();focusGlobalSearch(); } }
    function renderLifeHome(){ const titles=ids=>ids.map(id=>{const c=document.getElementById(id);if(!c)return '';return `<button class="lp-recent" onclick="lpOpenCard('${id}')"><span>${escapeLife(c.dataset.lpTitle||lpCardTitle(c))}</span><span style="font-size:10px;color:var(--text-muted)">${c.dataset.lpType||''}</span></button>`}).join(''); const f=lpLoad(LP_FAV_KEY),r=lpLoad(LP_RECENT_KEY); const fe=document.getElementById('lpFavorites'),re=document.getElementById('lpRecents'); if(fe)fe.innerHTML=f.length?titles(f):'<span style="color:var(--text-muted);font-size:12px">Use ★ nos módulos que mais consulta.</span>'; if(re)re.innerHTML=r.length?titles(r):'<span style="color:var(--text-muted);font-size:12px">Os módulos abertos aparecerão aqui.</span>'; }
    function escapeLife(t){const d=document.createElement('div');d.textContent=t;return d.innerHTML}
    function showLifeHome(){ clearSearch(false); document.querySelectorAll('.section-block').forEach(x=>x.classList.remove('active')); document.querySelectorAll('.nav-btn').forEach(x=>x.classList.remove('active')); const h=document.getElementById('lpHome'); if(h)h.classList.add('active'); renderLifeHome(); window.scrollTo({top:0,behavior:'smooth'}); }
    function focusGlobalSearch(){ const i=document.getElementById('globalSearch'); if(i){i.focus();i.select();} }
    document.addEventListener('keydown',e=>{ if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();focusGlobalSearch()} if(e.key==='Escape'&&document.activeElement===document.getElementById('globalSearch')){clearSearch(false);document.activeElement.blur();} });
    window.addEventListener('online',()=>{const e=document.getElementById('lpOfflineText');if(e)e.textContent='Online · cache offline ativo'}); window.addEventListener('offline',()=>{const e=document.getElementById('lpOfflineText');if(e)e.textContent='Offline'});



    function toggleDesktopSidebar() {
      document.body.classList.toggle('sidebar-collapsed');
    }


    function enhanceMenuAndJumpPills() {
      // Atualiza contadores automaticos na sidebar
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
        if (sec.id === 'sec-glossario' || sec.id === 'sec-protocolos' || sec.id === 'sec-arquivo' || sec.querySelector('.sec-filter-bar')) return;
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

      box.innerHTML = html;
      box.classList.toggle('visible', extraCount > 0);
      if (extraCount > 0) {
        document.getElementById('emptySearch')?.classList.remove('visible');
      }
    }

    // Conecta busca unificada ao handleGlobalSearch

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

      // 2. Deixa todos os cards recolhidos inicialmente e corrige abrir/fechar ao clicar no cabecalho/setinha
      document.querySelectorAll('.section-block .card').forEach(card => {
        if (card.closest('#sec-arquivo')) return;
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
          head.addEventListener('click', (e) => {
            if (e.target.closest('button')) return;
            e.stopPropagation();
            card.classList.toggle('card-collapsed');
          });
        }

        card.addEventListener('click', (e) => {
          if (e.target.closest('.card-head')) return;
          if (!card.classList.contains('card-collapsed')) return;
          if (e.target.closest('button')) return;
          card.classList.remove('card-collapsed');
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
            if (!c.classList.contains('hidden')) c.classList.toggle('card-collapsed', !anyCollapsed);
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
        document.querySelectorAll('.section-block .searchable-card').forEach(c => {
          if (q) {
            if (!c.classList.contains('hidden')) c.classList.remove('card-collapsed');
          } else {
            c.classList.add('card-collapsed');
          }
        });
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
            chev.textContent = '▾';
            head.appendChild(chev);
            head.addEventListener('click', (e) => {
              if (e.target.closest('button')) return;
              e.stopPropagation();
              card.classList.toggle('card-collapsed');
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
            chev.textContent = '▾';
            rightCol.appendChild(chev);
            top.addEventListener('click', (e) => {
              if (e.target.closest('button')) return;
              e.stopPropagation();
              card.classList.toggle('card-collapsed');
            });
          }
        }

        card.addEventListener('click', (e) => {
          if (e.target.closest('button')) return;
          if (e.target.closest('.protocol-card-head') || e.target.closest('.gloss-top')) return;
          if (card.classList.contains('card-collapsed')) {
            card.classList.remove('card-collapsed');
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
        cards.forEach(c => c.classList.toggle('card-collapsed', !anyCol));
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
        const h3 = card.querySelector('h3');
        return h3 ? h3.textContent.trim() : '';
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

      function openCardByKey(cardKey) {
        const cards = Array.from(document.querySelectorAll('.section-block .searchable-card'));
        const target = cards.find(c => getCardKey(c) === cardKey);
        if (!target) return;

        const { secId } = getCardSectionInfo(target);
        document.getElementById('lpHome')?.classList.remove('active');
        if (typeof selectSection === 'function') selectSection(secId);

        // Garante visibilidade mesmo se algum filtro da aba estiver ativo
        target.classList.remove('hidden');
        target.classList.remove('card-collapsed');
        registerRecent(target);

        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      }

      function registerRecent(card) {
        const key = getCardKey(card);
        const title = getCardTitle(card);
        if (!key || !title) return;
        const { secName } = getCardSectionInfo(card);
        let recents = loadList(REC_KEY).filter(r => r.key !== key);
        recents.unshift({ key, title, secName });
        recents = recents.slice(0, 8);
        saveList(REC_KEY, recents);
        renderHomeFavsAndRecents();
      }

      function toggleFavoriteForCard(card) {
        const key = getCardKey(card);
        const title = getCardTitle(card);
        if (!key || !title) return;
        const { secName } = getCardSectionInfo(card);

        let favs = loadList(FAV_KEY);
        const exists = favs.some(f => f.key === key);
        if (exists) {
          favs = favs.filter(f => f.key !== key);
          if (typeof showToast === 'function') showToast('Removido dos favoritos');
        } else {
          favs.unshift({ key, title, secName });
          if (typeof showToast === 'function') showToast('Adicionado aos favoritos ★');
        }
        saveList(FAV_KEY, favs);
        syncAllStarButtons();
        renderHomeFavsAndRecents();
      }

      function syncAllStarButtons() {
        const favKeys = new Set(loadList(FAV_KEY).map(f => f.key));
        document.querySelectorAll('.section-block .searchable-card').forEach(card => {
          const btn = card.querySelector('.favorite-btn');
          if (!btn) return;
          const active = favKeys.has(getCardKey(card));
          btn.classList.toggle('active', active);
          btn.textContent = active ? '★' : '☆';
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
          btn.title = active ? 'Remover dos favoritos' : 'Adicionar aos favoritos';
        });
      }

      function renderHomeFavsAndRecents() {
        const favBox = document.getElementById('lpFavorites');
        const recBox = document.getElementById('lpRecents');

        if (favBox) {
          const favs = loadList(FAV_KEY);
          if (favs.length === 0) {
            favBox.innerHTML = '<div style="font-size:12.5px;color:var(--text-dim);padding:8px 2px;">Nenhum favorito ainda. Clique na estrela ☆ em qualquer card para fixá-lo aqui.</div>';
          } else {
            favBox.innerHTML = '';
            favs.forEach(item => {
              const btn = document.createElement('button');
              btn.type = 'button';
              btn.className = 'lp-recent';
              btn.innerHTML = `<span style="font-weight:600;font-size:13px;">★ ${item.title}</span><span class="nav-count">${item.secName}</span>`;
              btn.addEventListener('click', () => openCardByKey(item.key));
              favBox.appendChild(btn);
            });
          }
        }

        if (recBox) {
          const recents = loadList(REC_KEY);
          if (recents.length === 0) {
            recBox.innerHTML = '<div style="font-size:12.5px;color:var(--text-dim);padding:8px 2px;">Os módulos que você abrir aparecerão aqui para acesso rápido.</div>';
          } else {
            recBox.innerHTML = '';
            recents.forEach(item => {
              const btn = document.createElement('button');
              btn.type = 'button';
              btn.className = 'lp-recent';
              btn.innerHTML = `<span style="font-weight:500;font-size:13px;">${item.title}</span><span class="nav-count">${item.secName}</span>`;
              btn.addEventListener('click', () => openCardByKey(item.key));
              recBox.appendChild(btn);
            });
          }
        }
      }

      function attachCleanFavoriteButtons() {
        document.querySelectorAll('.section-block .searchable-card').forEach(card => {
          // Remove botoes antigos quebrados para evitar conflito/duplicidade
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

      // Observa abertura de cards para registrar nos Recentes e manter o card visivel ao expandir para 100%
      function attachOpenObserver() {
        document.addEventListener('click', (e) => {
          const card = e.target.closest('.section-block .card, .protocol-card, .gloss-card');
          if (!card || e.target.closest('button, a, input, select, label')) return;
          setTimeout(() => {
            if (!card.classList.contains('card-collapsed')) {
              if (card.classList.contains('searchable-card')) registerRecent(card);
              card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
          }, 30);
        });
      }

      // Atualiza painel da Home sempre que voltar para Inicio
      window.initFavoritesAndRecents = function() {
        attachCleanFavoriteButtons();
        renderHomeFavsAndRecents();
        attachOpenObserver();
      };
      window.refreshHomeFavsAndRecents = renderHomeFavsAndRecents;
    })();

/* ==========================================================================
   ATUALIZAÇÃO DE HOME COM FAVORITOS V2
   ========================================================================== */
(function hookHomeRefresh() {
  const baseOpenLpHome = window.openLpHome;
  if (typeof baseOpenLpHome === 'function') {
    window.openLpHome = function() {
      baseOpenLpHome();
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
      const icon = document.getElementById('themeIcon');
      const lbl = document.getElementById('themeLabel');
      if (icon) icon.textContent = '🌙';
      if (lbl) lbl.textContent = 'Modo Escuro';
    }
  } catch (e) {}

  // 2. Decoração de cards, containers PACS e controles
  lpDecorateCards();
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

  // 5. Inicialização de todas as calculadoras (suprimindo re-renders intermediários durante o boot)
  window.__radrefBooting = true;
  const initialCalcs = [
    'calcHaller', 'calcMeyerding', 'calcPremed', 'calcAast', 'initOrtClass',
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
  window.__radrefBooting = false;

  // 6. Glossário, Protocolos, Radiopaedia e Meu Arquivo (Casoteca Pessoal)
  if (typeof initGlossaryUI === 'function') initGlossaryUI();
  if (typeof window.initRadiopaediaObserver === 'function') window.initRadiopaediaObserver();
  if (typeof window.renderProtocols === 'function') window.renderProtocols();
  if (window.RadRefArchive && typeof window.RadRefArchive.init === 'function') window.RadRefArchive.init();

  // 7. Renderização visual única completa
  if (window.RadRefVisuals) window.RadRefVisuals.renderAll();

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
