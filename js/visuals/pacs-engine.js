/* ==========================================================================
   RADREF — MOTOR VISUAL UNIFICADO (PACS / SVG / IMAGEM REALISTA)
   Sem monkey-patches; suporta atualização escopada por seção/card.
   ========================================================================== */

    function renderTiradsPreview(compRaw, ecoRaw, formaRaw, margRaw, f1, f2, f3) {
      const box = document.getElementById('trPreviewSvg');
      const chips = document.getElementById('trPreviewChips');
      if (!box || !chips) return;

      const isTall = formaRaw === '3';
      const rx = isTall ? 28 : 44;
      const ry = isTall ? 40 : 27;
      const cx = 80, cy = 63;

      let fill = '#64748b';
      if (compRaw === '0') fill = '#090d16';
      else if (compRaw === '0s') fill = 'url(#spongPattern)';
      else if (ecoRaw === '0') fill = '#090d16';
      else if (ecoRaw === '1') fill = '#7b8794';
      else if (ecoRaw === '2') fill = '#334155';
      else if (ecoRaw === '3') fill = '#161e2e';

      let stroke = '#cbd5e1', strokeW = '1.6', dash = 'none';
      if (margRaw === '0' && document.getElementById('trMarg').selectedIndex === 1) {
        stroke = '#94a3b8'; strokeW = '2.4'; dash = '4 3';
      } else if (margRaw === '2') {
        stroke = '#f59e0b'; strokeW = '2.2';
      } else if (margRaw === '3') {
        stroke = '#ef4444'; strokeW = '2.5';
      }

      let noduleShape = '';
      if (margRaw === '2' || margRaw === '3') {
        const dPath = isTall
          ? 'M80,22 C96,20 112,35 109,52 C115,67 108,87 95,98 C83,107 68,103 58,92 C47,80 47,61 52,47 C54,32 66,23 80,22 Z'
          : 'M80,35 C102,32 126,43 125,58 C131,70 120,86 101,89 C84,94 64,92 48,84 C34,76 34,56 46,45 C56,36 68,36 80,35 Z';
        noduleShape = `<path d="${dPath}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeW}" />`;
      } else {
        noduleShape = `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeW}" stroke-dasharray="${dash}" />`;
      }

      let extraSvg = '';
      if (compRaw === '1') {
        extraSvg += `<ellipse cx="${cx - 12}" cy="${cy + 3}" rx="${rx * 0.42}" ry="${ry * 0.48}" fill="#070b14" opacity="0.92" />`;
        extraSvg += `<circle cx="${cx + 14}" cy="${cy - 5}" r="${Math.min(rx, ry) * 0.25}" fill="#070b14" opacity="0.9" />`;
      }
      if (compRaw === '0' || compRaw === '1') {
        extraSvg += `<polygon points="${cx - 18},${cy + ry - 2} ${cx + 18},${cy + ry - 2} ${cx + 26},124 ${cx - 26},124" fill="#ffffff" opacity="0.09" />`;
      }
      if (margRaw === '3') {
        extraSvg += `<path d="M${cx + rx - 4},${cy - 6} L${cx + rx + 14},${cy - 12} M${cx + rx - 2},${cy + 4} L${cx + rx + 15},${cy + 8}" stroke="#ef4444" stroke-width="2" stroke-linecap="round" />`;
        extraSvg += `<text x="8" y="16" fill="#fca5a5" font-size="8.5" font-family="monospace" font-weight="bold">EXT. EXTRATIREOIDIANA</text>`;
      }
      if (f1) {
        extraSvg += `<ellipse cx="${cx - 8}" cy="${cy - 2}" rx="7" ry="4.5" fill="#f8fafc" />`;
        extraSvg += `<polygon points="${cx - 15},${cy + 2} ${cx - 1},${cy + 2} ${cx + 2},124 ${cx - 18},124" fill="#02040a" opacity="0.78" />`;
      }
      if (f2) {
        extraSvg += `<path d="M${cx - rx + 4},${cy - 6} A${rx - 4},${ry - 4} 0 0,1 ${cx + rx - 4},${cy - 6}" fill="none" stroke="#f8fafc" stroke-width="3" stroke-linecap="round" />`;
      }
      if (f3) {
        const pts = [[cx-12,cy-8],[cx+6,cy-10],[cx-3,cy+4],[cx+14,cy+5],[cx-15,cy+9],[cx+4,cy+13]];
        pts.forEach(([px, py]) => {
          extraSvg += `<circle cx="${px}" cy="${py}" r="1.4" fill="#ffffff" />`;
        });
      }

      box.innerHTML = `
        <svg viewBox="0 0 160 126" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="usgBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#1e293b" />
              <stop offset="100%" stop-color="#090d16" />
            </linearGradient>
            <pattern id="spongPattern" width="8" height="8" patternUnits="userSpaceOnUse">
              <rect width="8" height="8" fill="#64748b" />
              <circle cx="2.5" cy="2.5" r="1.7" fill="#090d16" />
              <circle cx="6.5" cy="6.2" r="1.5" fill="#090d16" />
            </pattern>
          </defs>
          <rect width="160" height="126" fill="url(#usgBg)" />
          <path d="M0,18 Q80,25 160,18" fill="none" stroke="#475569" stroke-width="1.2" opacity="0.65" />
          <path d="M0,108 Q80,101 160,108" fill="none" stroke="#475569" stroke-width="1.2" opacity="0.65" />
          ${noduleShape}
          ${extraSvg}
          <text x="152" y="14" text-anchor="end" fill="#64748b" font-size="8" font-family="monospace">USG-B</text>
        </svg>
      `;

      const compLabel = document.getElementById('trComp').selectedOptions[0].text.split(' (')[0];
      const ecoLabel = document.getElementById('trEco').selectedOptions[0].text.split(' (')[0];
      const formaLabel = document.getElementById('trForma').selectedOptions[0].text.split(' (')[0];
      const margLabel = document.getElementById('trMarg').selectedOptions[0].text.split(' (')[0];
      const focosList = [];
      if (f1) focosList.push('Macrocalcif. (+1)');
      if (f2) focosList.push('Periférica (+2)');
      if (f3) focosList.push('Puntiformes (+3)');

      chips.innerHTML = `
        <span class="usg-chip">Comp: <b>${compLabel}</b></span>
        <span class="usg-chip">Eco: <b>${ecoLabel}</b></span>
        <span class="usg-chip">Forma: <b>${formaLabel}</b></span>
        <span class="usg-chip">Margem: <b>${margLabel}</b></span>
        <span class="usg-chip">Focos: <b>${focosList.length ? focosList.join(', ') : 'Nenhum (0)'}</b></span>
      `;
    }


    function renderPeRadsPreview(prox, isRv, isT, isE, ratio) {
      if (!document.getElementById('peRadsPreviewSvg')) return;

      const cCentral = prox === '4' ? '#ef4444' : (prox === 'N' ? '#64748b' : '#38bdf8');
      const cLobar   = prox === '3' ? '#ef4444' : (prox === '4' ? '#f97316' : (prox === 'N' ? '#64748b' : '#38bdf8'));
      const cSeg     = prox === '2' ? '#ef4444' : ((prox === '0L' || prox === 'N') ? '#475569' : '#38bdf8');
      const cSub     = prox === '1' ? '#ef4444' : ((prox === '0L' || prox === 'N') ? '#475569' : '#38bdf8');
      const dashDist = (prox === '0L' || prox === 'N') ? 'stroke-dasharray="2 2"' : '';

      // Clot marker on pulmonary tree
      let clotSvg = '';
      if (prox === '4') clotSvg = `<circle cx="52" cy="54" r="6.5" fill="#ef4444" stroke="#fca5a5" stroke-width="1.2"/>`;
      else if (prox === '3') clotSvg = `<circle cx="31" cy="64" r="5" fill="#ef4444" stroke="#fca5a5" stroke-width="1.1"/>`;
      else if (prox === '2') clotSvg = `<circle cx="20" cy="78" r="4" fill="#ef4444" stroke="#fca5a5" stroke-width="1"/>`;
      else if (prox === '1') clotSvg = `<circle cx="14" cy="96" r="3" fill="#ef4444" stroke="#fca5a5" stroke-width="0.9"/>`;
      else if (isE) clotSvg = `<path d="M62,48 Q68,54 74,58" stroke="#f59e0b" stroke-width="3.5" fill="none"/>`;

      // Right panel: Axial 4-chamber heart (RV vs LV)
      const rvRx = isRv ? 21 : 13;
      const lvRx = isRv ? 14 : 18;
      const septumCurve = isRv ? 'Q146,72 152,96' : 'Q140,72 145,96';
      const rvStroke = isRv ? '#ef4444' : '#38bdf8';

      const body = `
        <!-- Painel Esquerdo: Árvore Arterial Pulmonar -->
        <rect x="6" y="18" width="90" height="106" rx="6" fill="#090f1a" stroke="#1e293b" stroke-width="1"/>
        <path d="M52,96 L52,52" stroke="${cCentral}" stroke-width="7" stroke-linecap="round"/>
        <path d="M52,54 L31,64 M52,54 L73,64" stroke="${cCentral}" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M31,64 L20,78 M31,64 L36,84 M73,64 L84,78 M73,64 L68,84" stroke="${cLobar}" stroke-width="3.6" stroke-linecap="round"/>
        <path d="M20,78 L14,96 M20,78 L27,98 M84,78 L90,96 M84,78 L77,98" stroke="${cSeg}" stroke-width="2.2" stroke-linecap="round" ${dashDist}/>
        <path d="M14,96 L11,108 M14,96 L19,108 M90,96 L93,108" stroke="${cSub}" stroke-width="1.3" stroke-linecap="round" ${dashDist}/>
        ${clotSvg}
        <text x="51" y="135" text-anchor="middle" fill="#7dd3fc" font-size="6.8" font-family="monospace">ÁRVORE AP</text>

        <!-- Painel Direito: Câmaras Cardíacas (VD / VE) -->
        <rect x="102" y="18" width="84" height="106" rx="6" fill="#090f1a" stroke="#1e293b" stroke-width="1"/>
        <ellipse cx="131" cy="72" rx="${rvRx}" ry="25" fill="#1e293b" stroke="${rvStroke}" stroke-width="1.8"/>
        <ellipse cx="163" cy="72" rx="${lvRx}" ry="25" fill="#162033" stroke="#94a3b8" stroke-width="1.6"/>
        <path d="M146,48 ${septumCurve}" fill="none" stroke="${isRv ? '#f59e0b' : '#cbd5e1'}" stroke-width="2.2"/>
        ${isT ? `<circle cx="129" cy="72" r="5.5" fill="#ef4444" stroke="#fca5a5" stroke-width="1.2"/><text x="129" y="55" text-anchor="middle" fill="#fca5a5" font-size="7" font-family="monospace" font-weight="bold">T+</text>` : ''}
        <text x="128" y="88" text-anchor="middle" fill="${isRv ? '#fca5a5' : '#94a3b8'}" font-size="7" font-family="monospace">VD</text>
        <text x="164" y="88" text-anchor="middle" fill="#94a3b8" font-size="7" font-family="monospace">VE</text>
        <text x="144" y="135" text-anchor="middle" fill="${isRv ? '#fca5a5' : '#6ee7b7'}" font-size="6.8" font-family="monospace">${isRv ? 'RV+ (VD/VE≥1)' : 'VD NORMAL'}</text>
      `;

      const chips = [
        `Nível: <b>${prox === 'E_only' ? 'Não agudo (E)' : 'PE-RADS ' + prox}</b>`,
        `VD/VE: <b>${Number.isFinite(ratio) ? fmt(ratio, 2) : (isRv ? '≥ 1,0 (RV+)' : '< 1,0')}</b>`,
        `AD/VD: <b>${isT ? 'Trombo (T+)' : 'Livre'}</b>`
      ];

      if (typeof setPacsSvg === 'function') {
        setPacsSvg('peRadsPreview', 'ANGIOTC · PE-RADS', body, chips);
      } else if (typeof setPreview === 'function') {
        setPreview('peRadsPreview', body, chips);
      }
    }


    /* ==========================================================================
       VISUALIZADORES ESQUEMÁTICOS (SVG)
       ========================================================================== */
    function setPreview(prefix, svgInner, chipsArr) {
      const s = document.getElementById(prefix + 'Svg');
      const c = document.getElementById(prefix + 'Chips');
      if (!s || !c) return;
      s.innerHTML = `<svg viewBox="0 0 160 126" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Visualização esquemática dinâmica"><defs><radialGradient id="lpBg" cx="50%" cy="42%" r="74%"><stop offset="0" stop-color="#142338"/><stop offset="1" stop-color="#07101d"/></radialGradient><filter id="lpGlow"><feGaussianBlur stdDeviation="1.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><rect width="160" height="126" rx="10" fill="url(#lpBg)"/><path d="M10 18H26M10 18V34M150 18H134M150 18V34M10 108H26M10 108V92M150 108H134M150 108V92" stroke="#1e6382" stroke-width="1" opacity=".55"/>${svgInner}</svg>`;
      c.innerHTML = chipsArr.map(x => `<span class="usg-chip">${x}</span>`).join('');
    }

    function _renderBaseScorePreviews() {
      renderExtendedPreviews();
      renderContrastPreviews();
      renderTablePreviews();

      if (document.getElementById('lrTiv')) {
        const tiv = document.getElementById('lrTiv').value === 'yes';
        const aphe = document.getElementById('lrAphe').value === 'yes';
        const wash = document.getElementById('lrWash').checked;
        const cap = document.getElementById('lrCap').checked;
        const grow = document.getElementById('lrGrow').checked;
        const sz = document.getElementById('lrSize').value;
        const r = sz === 'lt10' ? 13 : (sz === '10_19' ? 21 : 30);
        const fill = aphe ? '#f59e0b' : (wash ? '#1e293b' : '#475569');
        const capSvg = cap ? `<circle cx="72" cy="60" r="${r + 3}" fill="none" stroke="#38bdf8" stroke-width="2.5"/>` : '';
        const washSvg = (aphe && wash) ? `<circle cx="72" cy="60" r="${r - 4}" fill="#1e293b" opacity="0.75"/>` : '';
        const tivSvg = tiv ? `<path d="M108,82 L152,55" stroke="#ef4444" stroke-width="9" stroke-linecap="round"/><text x="106" y="45" fill="#fca5a5" font-size="8.5" font-family="monospace" font-weight="bold">LR-TIV</text>` : `<path d="M108,82 L152,55" stroke="#1e3a5f" stroke-width="7" stroke-linecap="round"/>`;
        const growSvg = grow ? `<circle cx="72" cy="60" r="${r + 7}" fill="none" stroke="#10b981" stroke-width="1.3" stroke-dasharray="3 2"/>` : '';
        setPreview('lrPreview', `<path d="M18,95 Q25,22 105,24 Q146,28 142,74 Q112,102 18,95 Z" fill="#162033" stroke="#334155" stroke-width="1.5"/>${tivSvg}${growSvg}${capSvg}<circle cx="72" cy="60" r="${r}" fill="${fill}" stroke="#cbd5e1" stroke-width="1.2"/>${washSvg}<text x="152" y="14" text-anchor="end" fill="#64748b" font-size="8" font-family="monospace">TC/RM</text>`, [`APHE: <b>${aphe ? 'Sim' : 'Não'}</b>`, `Washout: <b>${wash ? 'Sim' : 'Não'}</b>`, `Cápsula: <b>${cap ? 'Sim' : 'Não'}</b>`, `TIV: <b>${tiv ? 'Sim' : 'Não'}</b>`]);
      }

      if (document.getElementById('piZone')) {
        const pz = document.getElementById('piZone').value === 'pz';
        const dwi = parseInt(document.getElementById('piDwi').value, 10);
        const t2 = parseInt(document.getElementById('piT2').value, 10);
        const dce = document.getElementById('piDce').value === 'pos';
        const dom = pz ? dwi : t2;
        const rad = dom >= 5 ? 13 : (dom === 4 ? 9 : 7);
        const lx = pz ? 105 : 66, ly = pz ? 78 : 56;
        const col = dom >= 4 ? '#ef4444' : (dom === 3 ? '#f59e0b' : '#38bdf8');
        setPreview('piPreview', `<path d="M32,58 C32,26 128,26 128,58 C128,94 102,106 80,104 C58,106 32,94 32,58 Z" fill="#1e293b" stroke="#475569" stroke-width="1.6"/><ellipse cx="80" cy="56" rx="28" ry="21" fill="#27354f" stroke="#64748b" stroke-width="1.2"/><circle cx="80" cy="55" r="4" fill="#090d16"/><circle cx="${lx}" cy="${ly}" r="${rad}" fill="${col}" opacity="0.9" stroke="#ffffff" stroke-width="1.2"/>${dce ? `<circle cx="${lx}" cy="${ly}" r="${rad + 3.5}" fill="none" stroke="#10b981" stroke-width="1.6" stroke-dasharray="2 2"/>` : ''}<text x="152" y="14" text-anchor="end" fill="#64748b" font-size="8" font-family="monospace">${pz ? 'ZP' : 'ZT'}</text>`, [`Zona: <b>${pz ? 'Periférica' : 'Transição'}</b>`, `T2W: <b>${t2}</b> · DWI: <b>${dwi}</b>`, `DCE: <b>${dce ? 'Positivo' : 'Negativo'}</b>`]);
      }

      if (document.getElementById('orType')) {
        const tp = document.getElementById('orType').value;
        let inner = `<circle cx="80" cy="63" r="30" fill="#050811" stroke="#38bdf8" stroke-width="2"/>`;
        if (tp === 'tipico') inner = `<circle cx="80" cy="63" r="30" fill="#1e293b" stroke="#10b981" stroke-width="2"/><circle cx="72" cy="56" r="11" fill="#e2e8f0" opacity="0.85"/>`;
        else if (tp === 'uniloc_solido_liso') inner = `<circle cx="80" cy="63" r="30" fill="#162033" stroke="#f59e0b" stroke-width="2"/>`;
        else if (tp === 'multiloc_liso') inner = `<circle cx="80" cy="63" r="30" fill="#090d16" stroke="#f59e0b" stroke-width="2"/><path d="M52,63 L108,63 M80,35 L80,91" stroke="#f59e0b" stroke-width="1.6"/>`;
        else if (tp === 'papilar_1_3') inner = `<circle cx="80" cy="63" r="30" fill="#090d16" stroke="#ef4444" stroke-width="2"/><path d="M72,91 L77,78 L83,91 M92,86 L92,75 L99,83" fill="#ef4444"/>`;
        else if (tp === 'solido_liso') inner = `<ellipse cx="80" cy="63" rx="34" ry="25" fill="#475569" stroke="#ef4444" stroke-width="2"/>`;
        else if (tp === 'alto_risco') inner = `<path d="M52,44 Q80,26 108,46 Q120,76 96,94 Q64,98 46,76 Z" fill="#334155" stroke="#ef4444" stroke-width="2.4"/><circle cx="78" cy="66" r="14" fill="#ef4444" opacity="0.8"/>`;
        setPreview('orPreview', `${inner}<text x="152" y="14" text-anchor="end" fill="#64748b" font-size="8" font-family="monospace">USG</text>`, [`Padrão: <b>${document.getElementById('orType').selectedOptions[0].text.split(' (')[0]}</b>`]);
      }

      if (document.getElementById('bosProtrusao')) {
        const prot = document.getElementById('bosProtrusao').value, par = document.getElementById('bosParede').value, sep = document.getElementById('bosSeptos').value, aten = document.getElementById('bosAten').value;
        const sw = par === 'espessa' ? 4 : (par === 'minimamente' ? 2.6 : 1.5);
        const sc = par === 'espessa' ? '#ef4444' : (par === 'minimamente' ? '#f59e0b' : '#38bdf8');
        const fill = aten === 'agua' ? '#070b14' : (aten === 'hiper_70' ? '#cbd5e1' : '#334155');
        const sepSvg = sep === '1_3' ? `<path d="M54,55 Q80,68 106,55" fill="none" stroke="${sc}" stroke-width="${sw * 0.8}"/>` : (sep === '4_plus' ? `<path d="M54,50 Q80,62 106,50 M52,65 L108,65 M72,36 L68,90 M90,37 L92,89" fill="none" stroke="${sc}" stroke-width="${sw * 0.8}"/>` : '');
        const protSvg = prot === 'obtuso_3' ? `<path d="M68,89 Q80,81 92,89 Z" fill="#f59e0b"/>` : (prot === 'agudo_4' ? `<path d="M69,89 C69,72 91,72 91,89 Z" fill="#ef4444"/>` : '');
        setPreview('bosPreview', `<circle cx="80" cy="63" r="31" fill="${fill}" stroke="${sc}" stroke-width="${sw}"/>${sepSvg}${protSvg}<text x="152" y="14" text-anchor="end" fill="#64748b" font-size="8" font-family="monospace">TC/RM</text>`, [`Parede: <b>${par}</b>`, `Septos: <b>${sep === '0' ? 'Nenhum' : (sep === '1_3' ? '1–3' : '≥ 4')}</b>`, `Protrusão: <b>${prot === 'none' ? 'Não' : 'Sim'}</b>`]);
      }

      if (document.getElementById('ctsiInf')) {
        const inf = parseInt(document.getElementById('ctsiInf').value, 10) || 0, nec = parseInt(document.getElementById('ctsiNec').value, 10) || 0, ext = document.getElementById('ctsiExtra').checked;
        const halo = inf === 2 ? `<path d="M30,66 Q80,38 130,66" fill="none" stroke="#f59e0b" stroke-width="18" stroke-linecap="round" opacity="0.28"/>` : (inf === 4 ? `<path d="M30,66 Q80,38 130,66" fill="none" stroke="#ef4444" stroke-width="22" stroke-linecap="round" opacity="0.32"/><ellipse cx="112" cy="84" rx="22" ry="11" fill="#0ea5e9" opacity="0.45" stroke="#38bdf8"/>` : '');
        const necSvg = nec === 2 ? `<circle cx="62" cy="58" r="9" fill="#090d16" stroke="#ef4444" stroke-width="1.5"/>` : (nec === 4 ? `<ellipse cx="76" cy="56" rx="24" ry="8" fill="#090d16" stroke="#ef4444" stroke-width="1.8"/>` : '');
        const extSvg = ext ? `<path d="M10,28 Q18,62 12,102" fill="none" stroke="#38bdf8" stroke-width="4" opacity="0.7"/><text x="16" y="22" fill="#7dd3fc" font-size="8" font-family="monospace">+EXTRAPANC.</text>` : '';
        setPreview('ctsiPreview', `${halo}${extSvg}<path d="M32,68 Q78,40 128,64" fill="none" stroke="#94a3b8" stroke-width="14" stroke-linecap="round"/>${necSvg}<text x="152" y="14" text-anchor="end" fill="#64748b" font-size="8" font-family="monospace">TC ABD</text>`, [`Inflam.: <b>${inf} pts</b>`, `Necrose: <b>${nec} pts</b>`, `Extrapanc.: <b>${ext ? '+2 pts' : '0 pt'}</b>`]);
      }

      if (document.getElementById('flTipo')) {
        const tp = document.getElementById('flTipo').value, dm = document.getElementById('flDiam').value;
        const r = dm === 'lt6' ? 9 : (dm === '6_8' ? 15 : 22);
        let nod = `<circle cx="80" cy="63" r="${r}" fill="#e2e8f0"/>`;
        if (tp === 'solido_mult') nod = `<circle cx="72" cy="60" r="${r}" fill="#e2e8f0"/><circle cx="105" cy="48" r="7" fill="#94a3b8"/><circle cx="54" cy="82" r="6" fill="#94a3b8"/>`;
        else if (tp === 'ggn') nod = `<circle cx="80" cy="63" r="${r + 4}" fill="#64748b" opacity="0.55" stroke="#94a3b8" stroke-dasharray="2 2"/>`;
        else if (tp === 'part_solid') nod = `<circle cx="80" cy="63" r="${r + 5}" fill="#64748b" opacity="0.55"/><circle cx="80" cy="63" r="${Math.max(5, r * 0.52)}" fill="#f8fafc"/>`;
        setPreview('flPreview', `<ellipse cx="80" cy="63" rx="64" ry="48" fill="#0d1422" stroke="#1e293b" stroke-width="1.5"/>${nod}<text x="152" y="14" text-anchor="end" fill="#64748b" font-size="8" font-family="monospace">TC TÓRAX</text>`, [`Tipo: <b>${document.getElementById('flTipo').selectedOptions[0].text}</b>`, `Tamanho: <b>${document.getElementById('flDiam').selectedOptions[0].text.split(' (')[0]}</b>`]);
      }

      if (document.getElementById('lrPulmType')) {
        const tp = document.getElementById('lrPulmType').value, st = document.getElementById('lrPulmStatus').value, sz = num('lrPulmSize');
        const r = Number.isFinite(sz) && sz > 0 ? Math.min(28, Math.max(7, sz * 1.4)) : 12;
        let nod = '<text x="80" y="66" text-anchor="middle" fill="#10b981" font-size="10" font-family="monospace">SEM NÓDULO SUSPEITO</text>';
        if (tp === 'solid') nod = `<circle cx="80" cy="63" r="${r}" fill="#f8fafc"/>`;
        else if (tp === 'ggn') nod = `<circle cx="80" cy="63" r="${r}" fill="#64748b" opacity="0.55" stroke="#94a3b8" stroke-dasharray="2 2"/>`;
        else if (tp === 'part_solid') nod = `<circle cx="80" cy="63" r="${r}" fill="#64748b" opacity="0.55"/><circle cx="80" cy="63" r="${r * 0.55}" fill="#f8fafc"/>`;
        const growRing = (tp !== 'none' && st === 'grow') ? `<circle cx="80" cy="63" r="${r + 5}" fill="none" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="3 2"/>` : '';
        setPreview('lrPulmPreview', `<ellipse cx="80" cy="63" rx="64" ry="48" fill="#0d1422" stroke="#1e293b" stroke-width="1.5"/>${nod}${growRing}<text x="152" y="14" text-anchor="end" fill="#64748b" font-size="8" font-family="monospace">LDCT</text>`, [`Nódulo: <b>${document.getElementById('lrPulmType').selectedOptions[0].text.split(' (')[0]}</b>`, `Status: <b>${document.getElementById('lrPulmStatus').selectedOptions[0].text.split(' (')[0]}</b>`]);
      }

      if (document.getElementById('aspSide')) {
        const isLeft = document.getElementById('aspSide').value === 'esquerdo';
        const checked = Array.from(document.querySelectorAll('.asp-chk:checked')).map(el => el.value.split(' ')[0]);
        const cOn = k => checked.includes(k) ? '#ef4444' : '#334155';
        const gInner = `
          <ellipse cx="40" cy="64" rx="32" ry="42" fill="#162033" stroke="#64748b" stroke-width="1.4"/>
          <line x1="40" y1="23" x2="40" y2="105" stroke="#475569" stroke-width="1"/>
          <path d="M14,41 Q23,30 36,32 L33,45 L17,49 Z" fill="${cOn('M1')}" opacity="0.9"/>
          <path d="M10,54 L20,54 L20,73 L10,73 Z" fill="${cOn('M2')}" opacity="0.9"/>
          <path d="M13,78 L23,76 L36,96 Q22,98 13,78 Z" fill="${cOn('M3')}" opacity="0.9"/>
          <rect x="22" y="55" width="4.5" height="16" rx="1.5" fill="${cOn('I')}"/>
          <ellipse cx="30" cy="61" rx="4.5" ry="7.5" fill="${cOn('L')}"/>
          <circle cx="35" cy="49" r="3.6" fill="${cOn('C')}"/>
          <path d="M35,55 L38,63 L34,70" fill="none" stroke="${cOn('IC')}" stroke-width="2.4"/>
        `;
        const sInner = `
          <ellipse cx="120" cy="64" rx="31" ry="41" fill="#162033" stroke="#64748b" stroke-width="1.4"/>
          <line x1="120" y1="24" x2="120" y2="104" stroke="#475569" stroke-width="1"/>
          <path d="M94,41 Q104,30 116,32 L114,46 L97,49 Z" fill="${cOn('M4')}" opacity="0.9"/>
          <path d="M90,54 L104,54 L104,74 L90,74 Z" fill="${cOn('M5')}" opacity="0.9"/>
          <path d="M93,79 L105,77 L116,95 Q103,97 93,79 Z" fill="${cOn('M6')}" opacity="0.9"/>
        `;
        setPreview('aspPreview', `
          <g ${isLeft ? 'transform="translate(80,0) scale(-1,1)"' : ''}>${gInner}</g>
          <g ${isLeft ? 'transform="translate(240,0) scale(-1,1)"' : ''}>${sInner}</g>
          <text x="40" y="12" text-anchor="middle" fill="#7dd3fc" font-size="6.8" font-family="monospace">GANGLIONAR</text>
          <text x="120" y="12" text-anchor="middle" fill="#6ee7b7" font-size="6.8" font-family="monospace">SUPRAGANG.</text>
          <text x="40" y="120" text-anchor="middle" fill="#94a3b8" font-size="6.2" font-family="monospace">M1-3·C/L/IC/I</text>
          <text x="120" y="120" text-anchor="middle" fill="#94a3b8" font-size="6.5" font-family="monospace">M4 · M5 · M6</text>
        `, [
          `Hemisfério: <b>${isLeft ? 'Esquerdo' : 'Direito'}</b>`,
          `Escore: <b>${10 - checked.length}/10</b>`,
          `Regiões: <b>${checked.length ? checked.join(', ') : 'Nenhuma'}</b>`
        ]);
      }

      if (document.getElementById('grafAlfa')) {
        const a = num('grafAlfa'), b = num('grafBeta');
        const alfa = Number.isFinite(a) && a > 0 ? a : 62, beta = Number.isFinite(b) && b > 0 ? b : 52;
        const col = alfa >= 60 ? '#10b981' : (alfa >= 50 ? '#f59e0b' : '#ef4444');
        const radA = ((90 - Math.min(85, Math.max(25, alfa))) * Math.PI) / 180;
        const ax = 82 - Math.cos(radA) * 44, ay = 64 + Math.sin(radA) * 44;
        const radB = ((Math.min(100, Math.max(30, beta))) * Math.PI) / 180;
        const bx = 82 + Math.sin(radB) * 38, by = 64 - Math.cos(radB) * 38;
        const headShift = alfa < 43 ? -12 : (alfa < 50 ? -6 : 0);
        setPreview('grafPreview', `<circle cx="${62 + headShift}" cy="76" r="19" fill="#1e293b" stroke="#94a3b8" stroke-dasharray="3 2"/><line x1="82" y1="14" x2="82" y2="112" stroke="#38bdf8" stroke-width="2"/><line x1="82" y1="64" x2="${ax.toFixed(1)}" y2="${ay.toFixed(1)}" stroke="${col}" stroke-width="2.4"/><line x1="82" y1="64" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="#f59e0b" stroke-width="2" stroke-dasharray="3 2"/><text x="16" y="22" fill="${col}" font-size="9" font-family="monospace" font-weight="bold">α = ${Number.isFinite(a) ? a + '°' : 'ref 62°'}</text><text x="16" y="34" fill="#fbbf24" font-size="9" font-family="monospace">β = ${Number.isFinite(b) ? b + '°' : 'ref 52°'}</text>`, [`Ângulo α: <b>${Number.isFinite(a) ? a + '°' : '—'}</b>`, `Ângulo β: <b>${Number.isFinite(b) ? b + '°' : '—'}</b>`]);
      }
    }

    function renderExtendedPreviews() {
      if (document.getElementById('biPreviewSvg')) {
        const cat = document.getElementById('biAchado').value.split('|')[0];
        let shape = `<circle cx="80" cy="63" r="24" fill="#334155" stroke="#10b981" stroke-width="2"/>`;
        if (cat === '0') shape = `<circle cx="80" cy="63" r="26" fill="none" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 3"/><text x="80" y="67" text-anchor="middle" fill="#fbbf24" font-size="14" font-weight="bold">?</text>`;
        else if (cat === '1') shape = `<circle cx="80" cy="63" r="28" fill="#131c2e" stroke="#334155" stroke-width="1.4"/><text x="80" y="66" text-anchor="middle" fill="#94a3b8" font-size="9" font-family="monospace">SEM LESÃO</text>`;
        else if (cat === '3') shape = `<ellipse cx="80" cy="63" rx="30" ry="20" fill="#334155" stroke="#fbbf24" stroke-width="1.8"/>`;
        else if (cat.startsWith('4')) shape = `<path d="M56,46 Q80,34 104,48 Q112,72 94,88 Q68,94 52,74 Z" fill="#334155" stroke="#f97316" stroke-width="2.2"/><circle cx="75" cy="58" r="1.8" fill="#fff"/><circle cx="86" cy="66" r="1.8" fill="#fff"/>`;
        else if (cat === '5' || cat === '6') shape = `<path d="M80,32 L86,47 L106,42 L95,57 L112,68 L93,74 L100,92 L82,82 L72,96 L68,78 L50,80 L62,64 L47,52 L66,49 Z" fill="#475569" stroke="#ef4444" stroke-width="2"/>`;
        setPreview('biPreview', `${shape}<text x="152" y="14" text-anchor="end" fill="#64748b" font-size="8" font-family="monospace">BI-RADS ${cat}</text>`, [
          `Modalidade: <b>${document.getElementById('biMod').value}</b>`,
          `Categoria: <b>${cat}</b>`
        ]);
      }

      if (document.getElementById('elipPreviewSvg')) {
        const l = num('elipL'), a = num('elipA'), p = num('elipP');
        setPreview('elipPreview', `
          <ellipse cx="80" cy="63" rx="44" ry="28" fill="#162033" stroke="#38bdf8" stroke-width="1.8"/>
          <line x1="36" y1="63" x2="124" y2="63" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="3 2"/>
          <line x1="80" y1="35" x2="80" y2="91" stroke="#10b981" stroke-width="1.4" stroke-dasharray="3 2"/>
          <circle cx="96" cy="49" r="3" fill="#f59e0b"/>
          <text x="152" y="14" text-anchor="end" fill="#64748b" font-size="8" font-family="monospace">L×A×P×0.523</text>
        `, [
          `L: <b>${Number.isFinite(l) ? l : '—'}</b>`,
          `A: <b>${Number.isFinite(a) ? a : '—'}</b>`,
          `P: <b>${Number.isFinite(p) ? p : '—'}</b>`
        ]);
      }

      if (document.getElementById('washPreviewSvg')) {
        setPreview('washPreview', `
          <path d="M36,54 C36,34 66,34 66,56 C66,78 40,86 36,54 Z" fill="#1e293b" stroke="#94a3b8" stroke-width="1.6"/>
          <circle cx="51" cy="56" r="9" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
          <text x="12" y="22" fill="#7dd3fc" font-size="8.5" font-family="monospace">ROI CENTRAL (SEM VASOS)</text>
          <text x="12" y="114" fill="#94a3b8" font-size="8" font-family="monospace">Pré (≤10 UH) · Venosa (60-70s) · Tardia (15m)</text>
        `, [`ROI: <b>Centro do nódulo</b>`, `Evitar: <b>Bordas / necrose</b>`]);
      }

      if (document.getElementById('toraxIdxPreviewSvg')) {
        setPreview('toraxIdxPreview', `
          <circle cx="62" cy="58" r="20" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <line x1="42" y1="58" x2="82" y2="58" stroke="#38bdf8" stroke-width="1.6"/>
          <text x="62" y="34" text-anchor="middle" fill="#7dd3fc" font-size="8" font-family="monospace">AP (bifurc.)</text>
          <circle cx="108" cy="64" r="22" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
          <line x1="86" y1="64" x2="130" y2="64" stroke="#f59e0b" stroke-width="1.6"/>
          <text x="108" y="96" text-anchor="middle" fill="#fbbf24" font-size="8" font-family="monospace">Ao Asc.</text>
        `, [`AP/Ao: <b>≤ 1,0</b>`, `ICT RX: <b>≤ 0,50 (PA)</b>`]);
      }

      if (document.getElementById('nasPreviewSvg')) {
        setPreview('nasPreview', `
          <path d="M22,46 L62,46 Q74,56 86,56 L138,56" fill="none" stroke="#38bdf8" stroke-width="12" stroke-linecap="round"/>
          <path d="M22,74 L62,74 Q74,64 86,64 L138,64" fill="none" stroke="#38bdf8" stroke-width="12" stroke-linecap="round"/>
          <line x1="76" y1="56" x2="76" y2="64" stroke="#ef4444" stroke-width="2.5"/>
          <line x1="122" y1="56" x2="122" y2="64" stroke="#10b981" stroke-width="2.5"/>
          <text x="76" y="42" text-anchor="middle" fill="#fca5a5" font-size="8" font-family="monospace">Estenose</text>
          <text x="122" y="42" text-anchor="middle" fill="#6ee7b7" font-size="8" font-family="monospace">Distal</text>
        `, [`Fórmula: <b>(1 − Est/Dist)×100</b>`]);
      }

      if (document.getElementById('evPreviewSvg')) {
        setPreview('evPreview', `
          <ellipse cx="80" cy="63" rx="52" ry="44" fill="#131c2e" stroke="#64748b" stroke-width="1.6"/>
          <line x1="28" y1="63" x2="132" y2="63" stroke="#10b981" stroke-width="1.5" stroke-dasharray="3 2"/>
          <path d="M62,48 Q74,48 76,60 M98,48 Q86,48 84,60" fill="none" stroke="#38bdf8" stroke-width="2.2"/>
          <line x1="62" y1="45" x2="98" y2="45" stroke="#38bdf8" stroke-width="1.6"/>
          <text x="80" y="26" text-anchor="middle" fill="#7dd3fc" font-size="8" font-family="monospace">Cornos Frontais / Biparietal</text>
        `, [`Normal: <b>≤ 0,30</b>`]);
      }

            if (document.getElementById('niradsPreviewSvg')) {
        const p = document.getElementById('niPrim').value;
        const n = document.getElementById('niNode').value;
        const col = v => (v === '3' || v === '4') ? '#ef4444' : ((v === '2' || v === '2a' || v === '2b' || v === '0') ? '#f59e0b' : '#10b981');
        setPreview('niradsPreview', `
          <circle cx="52" cy="63" r="22" fill="#1e293b" stroke="${col(p)}" stroke-width="2.2"/>
          <text x="52" y="66" text-anchor="middle" fill="#e2e8f0" font-size="8" font-family="monospace">PRIM ${p}</text>
          <circle cx="112" cy="46" r="12" fill="#162033" stroke="${col(n)}" stroke-width="2"/>
          <circle cx="112" cy="80" r="12" fill="#162033" stroke="${col(n)}" stroke-width="2"/>
          <text x="112" y="83" text-anchor="middle" fill="#e2e8f0" font-size="7.5" font-family="monospace">N ${n}</text>
        `, [`Primário: <b>${p}</b>`, `Linfonodo: <b>${n}</b>`]);
      }

      if (document.getElementById('fazPreviewSvg')) {
        const pv = parseInt(document.getElementById('fazPeri').value, 10);
        const dw = parseInt(document.getElementById('fazDeep').value, 10);
        const pvStroke = pv === 0 ? 0 : (pv === 1 ? 2 : (pv === 2 ? 4 : 7));
        let dwSvg = '';
        if (dw >= 1) dwSvg += `<circle cx="42" cy="44" r="2.2" fill="#f8fafc"/><circle cx="118" cy="46" r="2.2" fill="#f8fafc"/><circle cx="44" cy="82" r="2.2" fill="#f8fafc"/>`;
        if (dw >= 2) dwSvg += `<ellipse cx="42" cy="62" rx="7" ry="4" fill="#f8fafc" opacity="0.85"/><ellipse cx="118" cy="64" rx="7" ry="4" fill="#f8fafc" opacity="0.85"/>`;
        if (dw === 3) dwSvg += `<ellipse cx="43" cy="63" rx="12" ry="22" fill="#f8fafc" opacity="0.72"/><ellipse cx="117" cy="63" rx="12" ry="22" fill="#f8fafc" opacity="0.72"/>`;
        setPreview('fazPreview', `
          <ellipse cx="80" cy="63" rx="54" ry="44" fill="#131c2e" stroke="#64748b" stroke-width="1.5"/>
          ${pvStroke ? `<path d="M68,43 Q80,55 92,43 M68,83 Q80,71 92,83" fill="none" stroke="#e2e8f0" stroke-width="${pvStroke}" stroke-linecap="round" opacity="0.85"/>` : ''}
          <path d="M70,44 Q80,56 90,44 L86,63 L90,82 Q80,70 70,82 L74,63 Z" fill="#090d16" stroke="#38bdf8" stroke-width="1.2"/>
          ${dwSvg}
        `, [`PV: <b>Grau ${pv}</b>`, `Profunda: <b>Grau ${dw}</b>`]);
      }

      if (document.getElementById('mtaPreviewSvg')) {
        const g = parseInt(document.getElementById('mtaGrade').value, 10);
        const rxH = Math.max(5, 13 - g * 2);
        const ryH = Math.max(4, 9 - g * 1.3);
        const hornR = 2 + g * 1.8;
        const col = g >= 3 ? '#ef4444' : (g === 2 ? '#f59e0b' : '#10b981');
        setPreview('mtaPreview', `
          <path d="M26,48 Q80,18 134,48 L128,96 Q80,106 32,96 Z" fill="#131c2e" stroke="#64748b" stroke-width="1.5"/>
          <circle cx="48" cy="70" r="${hornR}" fill="#090d16" stroke="#38bdf8" stroke-width="1.2"/>
          <circle cx="112" cy="70" r="${hornR}" fill="#090d16" stroke="#38bdf8" stroke-width="1.2"/>
          <ellipse cx="56" cy="78" rx="${rxH}" ry="${ryH}" fill="#334155" stroke="${col}" stroke-width="1.8"/>
          <ellipse cx="104" cy="78" rx="${rxH}" ry="${ryH}" fill="#334155" stroke="${col}" stroke-width="1.8"/>
          <text x="80" y="20" text-anchor="middle" fill="${col}" font-size="8" font-family="monospace">MTA ${g} (Coronal T1)</text>
        `, [`Grau: <b>MTA ${g}</b>`]);
      }

      if (document.getElementById('fisPreviewSvg')) {
        const hsa = document.getElementById('fisHsa').value;
        const hiv = document.getElementById('fisHiv').value === 'yes';
        const hsaSw = hsa === 'thick' ? 5 : (hsa === 'thin' ? 2 : 0);
        setPreview('fisPreview', `
          <ellipse cx="80" cy="63" rx="52" ry="44" fill="#131c2e" stroke="#64748b" stroke-width="1.5"/>
          ${hsaSw ? `<path d="M52,63 L72,54 L88,54 L108,63 L88,72 L72,72 Z" fill="none" stroke="#f8fafc" stroke-width="${hsaSw}" stroke-linejoin="round"/>` : ''}
          <path d="M68,42 Q76,55 68,78 M92,42 Q84,55 92,78" fill="none" stroke="${hiv ? '#ef4444' : '#38bdf8'}" stroke-width="${hiv ? '4.5' : '2.2'}" stroke-linecap="round"/>
          <text x="80" y="18" text-anchor="middle" fill="#cbd5e1" font-size="7.5" font-family="monospace">HSA: ${hsa.toUpperCase()} · HIV: ${hiv ? 'SIM' : 'NÃO'}</text>
        `, [`HSA: <b>${hsa === 'none' ? 'Ausente' : (hsa === 'thin' ? '<1 mm' : '≥1 mm')}</b>`, `HIV bilateral: <b>${hiv ? 'Sim' : 'Não'}</b>`]);
      }
            if (document.getElementById('psadPreviewSvg')) {
        const psa = num('psadPsa'), vol = num('psadVol');
        const psad = (Number.isFinite(psa) && Number.isFinite(vol) && vol > 0) ? (psa / vol) : NaN;
        const pct = Number.isFinite(psad) ? Math.min(100, Math.round((psad / 0.30) * 100)) : 35;
        const col = Number.isFinite(psad) ? (psad >= 0.15 ? '#f59e0b' : '#10b981') : '#38bdf8';
        setPreview('psadPreview', `
          <rect x="20" y="54" width="120" height="14" rx="7" fill="#1e293b" stroke="#475569"/>
          <rect x="20" y="54" width="${Math.max(8, (pct * 1.2)).toFixed(0)}" height="14" rx="7" fill="${col}"/>
          <line x1="80" y1="44" x2="80" y2="78" stroke="#f8fafc" stroke-width="1.8" stroke-dasharray="2 2"/>
          <text x="80" y="36" text-anchor="middle" fill="#e2e8f0" font-size="8" font-family="monospace">Corte 0,15</text>
          <text x="80" y="96" text-anchor="middle" fill="${col}" font-size="9" font-family="monospace">${Number.isFinite(psad) ? 'PSAD: ' + fmt(psad, 2) : 'PSA / Volume'}</text>
        `, [`PSAD: <b>${Number.isFinite(psad) ? fmt(psad, 2) : '—'}</b>`, `Corte: <b>0,15</b>`]);
      }

      if (document.getElementById('vdtPreviewSvg')) {
        const m1 = num('vdtM1'), m2 = num('vdtM2');
        const r1 = 10, r2 = (Number.isFinite(m1) && Number.isFinite(m2) && m1 > 0 && m2 > 0) ? Math.min(26, Math.max(6, 10 * (m2 / m1))) : 15;
        setPreview('vdtPreview', `
          <circle cx="44" cy="66" r="${r1}" fill="#334155" stroke="#38bdf8" stroke-width="1.6"/>
          <path d="M62,66 L88,66" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="2 2"/>
          <circle cx="114" cy="66" r="${r2.toFixed(1)}" fill="#334155" stroke="#f59e0b" stroke-width="1.8"/>
          <text x="44" y="102" text-anchor="middle" fill="#7dd3fc" font-size="7.5" font-family="monospace">T1</text>
          <text x="114" y="102" text-anchor="middle" fill="#fbbf24" font-size="7.5" font-family="monospace">T2</text>
          <text x="80" y="22" text-anchor="middle" fill="#cbd5e1" font-size="8" font-family="monospace">Schwartz (&lt;400d susp.)</text>
        `, [`M1: <b>${Number.isFinite(m1) ? m1 : '—'}</b>`, `M2: <b>${Number.isFinite(m2) ? m2 : '—'}</b>`]);
      }

      if (document.getElementById('recPreviewSvg')) {
        const b = num('recBase'), n = num('recNadir'), c = num('recCurr');
        const maxV = Math.max(b || 1, n || 1, c || 1, 1);
        const hb = Number.isFinite(b) ? Math.max(6, (b / maxV) * 60) : 48;
        const hn = Number.isFinite(n) ? Math.max(6, (n / maxV) * 60) : 34;
        const hc = Number.isFinite(c) ? Math.max(4, (c / maxV) * 60) : 30;
        setPreview('recPreview', `
          <rect x="28" y="${96 - hb}" width="22" height="${hb}" rx="3" fill="#38bdf8"/>
          <rect x="69" y="${96 - hn}" width="22" height="${hn}" rx="3" fill="#10b981"/>
          <rect x="110" y="${96 - hc}" width="22" height="${hc}" rx="3" fill="#f59e0b"/>
          <text x="39" y="110" text-anchor="middle" fill="#7dd3fc" font-size="7" font-family="monospace">Base</text>
          <text x="80" y="110" text-anchor="middle" fill="#6ee7b7" font-size="7" font-family="monospace">Nadir</text>
          <text x="121" y="110" text-anchor="middle" fill="#fde68a" font-size="7" font-family="monospace">Atual</text>
        `, [`RP: <b>≤-30% Base</b>`, `PD: <b>≥+20% (+5mm) Nadir</b>`]);
      }

      if (document.getElementById('premedPreviewSvg')) {
        const sc = document.getElementById('pmScenario').value;
        const lbl = sc === 'eletiva' ? '13h → 7h → 1h (VO)' : (sc === 'urgencia' ? '5h → 1h (IV)' : (sc === 'met_ok' ? 'Manter (TFGe ≥30)' : 'Suspender 48h'));
        const col = (sc === 'urgencia' || sc === 'met_low') ? '#ef4444' : (sc === 'eletiva' ? '#f59e0b' : '#10b981');
        setPreview('premedPreview', `
          <line x1="20" y1="63" x2="140" y2="63" stroke="${col}" stroke-width="2.5"/>
          <circle cx="34" cy="63" r="6" fill="${col}"/><circle cx="80" cy="63" r="6" fill="${col}"/><circle cx="126" cy="63" r="6" fill="#38bdf8"/>
          <text x="80" y="34" text-anchor="middle" fill="${col}" font-size="8.5" font-family="monospace" font-weight="bold">${lbl}</text>
          <text x="126" y="88" text-anchor="middle" fill="#7dd3fc" font-size="7.5" font-family="monospace">EXAME</text>
        `, [`Protocolo: <b>${lbl}</b>`]);
      }

      if (document.getElementById('csPreviewSvg')) {
        const aip = num('csAip'), aop = num('csAop');
        const drop = (Number.isFinite(aip) && Number.isFinite(aop) && aip > 0) ? ((aip - aop) / aip) * 100 : NaN;
        const opFill = Number.isFinite(drop) ? (drop > 16.5 ? '#1e293b' : '#94a3b8') : '#334155';
        setPreview('csPreview', `
          <circle cx="48" cy="63" r="24" fill="#cbd5e1" stroke="#38bdf8" stroke-width="1.6"/>
          <circle cx="112" cy="63" r="24" fill="${opFill}" stroke="#f59e0b" stroke-width="1.6"/>
          <text x="48" y="102" text-anchor="middle" fill="#7dd3fc" font-size="7.5" font-family="monospace">IN-PHASE</text>
          <text x="112" y="102" text-anchor="middle" fill="#fbbf24" font-size="7.5" font-family="monospace">OUT-PHASE</text>
        `, [`SII: <b>${Number.isFinite(drop) ? fmt(drop, 1) + '%' : '—'}</b>`, `Corte: <b>&gt; 16,5%</b>`]);
      }

      if (document.getElementById('aastPreviewSvg')) {
        const org = document.getElementById('aastOrg').value;
        const g = parseInt(document.getElementById('aastGrade').value, 10);
        const col = g === 1 ? '#10b981' : (g === 2 ? '#f59e0b' : '#ef4444');
        const sub = g <= 3 ? `<path d="M50,38 A34,34 0 0,1 110,38" fill="none" stroke="${col}" stroke-width="${g + 2}"/>` : '';
        const lac = g >= 2 ? `<path d="M76,62 L${84 + g * 5},${66 + g * 5}" stroke="${col}" stroke-width="${g >= 4 ? 3.5 : 2.2}"/>` : '';
        const ped = g >= 4 ? `<line x1="80" y1="63" x2="128" y2="82" stroke="#ef4444" stroke-width="4" stroke-dasharray="3 2"/>` : '';
        setPreview('aastPreview', `
          <circle cx="80" cy="63" r="34" fill="#162033" stroke="#94a3b8" stroke-width="1.6"/>
          ${sub}${lac}${ped}
          <text x="80" y="20" text-anchor="middle" fill="${col}" font-size="8" font-family="monospace">${org.toUpperCase()} · GRAU ${g}</text>
        `, [`Órgão: <b>${aastData[org].label}</b>`, `Grau: <b>${g}</b>`]);
      }

      if (document.getElementById('qanPreviewSvg')) {
        const p = num('qanParcial') || 0, t = num('qanTotal') || 0;
        const pct = Math.min(100, ((p + t * 2) / 40) * 100);
        const col = pct >= 40 ? '#ef4444' : (pct > 0 ? '#f59e0b' : '#38bdf8');
        setPreview('qanPreview', `
          <path d="M80,92 L80,54 M80,54 L46,34 M80,54 L114,34" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/>
          <rect x="24" y="96" width="112" height="10" rx="5" fill="#1e293b"/>
          <rect x="24" y="96" width="${(pct * 1.12).toFixed(0)}" height="10" rx="5" fill="${col}"/>
          <text x="80" y="22" text-anchor="middle" fill="${col}" font-size="8.5" font-family="monospace">Carga: ${fmt(pct, 0)}% (≥40% grave)</text>
        `, [`Obstrução: <b>${fmt(pct, 0)}%</b>`]);
      }

      if (document.getElementById('abcPreviewSvg')) {
        const a = num('abcA'), b = num('abcB'), c = num('abcC');
        const v = (Number.isFinite(a) && Number.isFinite(b) && Number.isFinite(c)) ? (a * b * c) / 2 : NaN;
        const col = Number.isFinite(v) && v >= 30 ? '#ef4444' : '#f59e0b';
        setPreview('abcPreview', `
          <ellipse cx="80" cy="63" rx="52" ry="44" fill="#131c2e" stroke="#64748b" stroke-width="1.5"/>
          <ellipse cx="96" cy="58" rx="20" ry="14" fill="${col}" opacity="0.85" stroke="#fff" stroke-width="1.2"/>
          <line x1="76" y1="58" x2="116" y2="58" stroke="#fff" stroke-width="1.2" stroke-dasharray="2 2"/>
          <line x1="96" y1="44" x2="96" y2="72" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="2 2"/>
          <text x="80" y="18" text-anchor="middle" fill="${col}" font-size="8" font-family="monospace">${Number.isFinite(v) ? fmt(v, 1) + ' mL' : '(A×B×C)/2'}</text>
        `, [`Volume: <b>${Number.isFinite(v) ? fmt(v, 1) + ' mL' : '—'}</b>`, `Alerta: <b>≥ 30 mL</b>`]);
      }

      if (document.getElementById('mskClassPreviewSvg')) {
        const sys = document.getElementById('ortSys').value;
        const idx = parseInt(document.getElementById('ortGrade').value, 10) || 0;
        let svg = '';
        if (sys === 'neer') svg = `<circle cx="72" cy="48" r="18" fill="#1e293b" stroke="#38bdf8" stroke-width="1.8"/><rect x="64" y="66" width="16" height="40" fill="#1e293b" stroke="#94a3b8"/>${idx >= 1 ? `<path d="M56,64 L92,68" stroke="#ef4444" stroke-width="2.5"/>` : ''}`;
        else if (sys === 'schatzker') svg = `<path d="M40,48 L120,48 L112,104 L48,104 Z" fill="#1e293b" stroke="#94a3b8" stroke-width="1.6"/><path d="M56,48 L64,74" stroke="#ef4444" stroke-width="2.5"/>${idx >= 4 ? `<path d="M42,84 L116,84" stroke="#ef4444" stroke-width="2"/>` : ''}`;
        else if (sys === 'weber') { const y = idx === 0 ? 86 : (idx === 1 ? 68 : 44); svg = `<rect x="52" y="24" width="24" height="72" fill="#1e293b" stroke="#94a3b8"/><rect x="86" y="24" width="12" height="78" fill="#1e293b" stroke="#38bdf8"/><line x1="76" y1="68" x2="86" y2="68" stroke="#10b981" stroke-width="2.5"/><line x1="84" y1="${y}" x2="100" y2="${y - 8}" stroke="#ef4444" stroke-width="2.5"/>`; }
        else if (sys === 'outerbridge') { const d = idx === 0 ? 2 : (idx === 1 ? 8 : (idx === 2 ? 15 : 22)); svg = `<rect x="30" y="76" width="100" height="24" fill="#334155"/><rect x="30" y="52" width="100" height="24" fill="#38bdf8" opacity="0.55"/><path d="M68,52 L80,${52 + d} L92,52 Z" fill="#090d16"/>`; }
        else { const h = Math.max(6, 22 - idx * 3.5); const col = idx <= 1 ? '#38bdf8' : (idx <= 3 ? '#64748b' : '#1e293b'); svg = `<rect x="44" y="22" width="72" height="26" rx="4" fill="#334155"/><ellipse cx="80" cy="63" rx="34" ry="${(h / 2).toFixed(1)}" fill="${col}" stroke="#94a3b8"/><rect x="44" y="${63 + h / 2 + 4}" width="72" height="26" rx="4" fill="#334155"/>`; }
        setPreview('mskClassPreview', `${svg}<text x="80" y="16" text-anchor="middle" fill="#e2e8f0" font-size="7.5" font-family="monospace">${ortData[sys].name}</text>`, [`Sistema: <b>${ortData[sys].name.split(' (')[0]}</b>`, `Grau: <b>${ortData[sys].opts[idx][0]}</b>`]);
      }

      if (document.getElementById('pedBioPreviewSvg')) {
        const key = document.getElementById('pedAgeGroup').value, ref = pedRefData[key];
        const fg = num('pedFigado'), bc = num('pedBaco');
        const fCol = Number.isFinite(fg) && fg > ref.figMax ? '#f59e0b' : '#10b981';
        const bCol = Number.isFinite(bc) && bc > ref.bacoMax ? '#f59e0b' : '#10b981';
        setPreview('pedBioPreview', `
          <path d="M24,78 Q28,32 82,34 Q96,42 86,68 Q58,82 24,78 Z" fill="#1e293b" stroke="${fCol}" stroke-width="1.8"/>
          <ellipse cx="118" cy="62" rx="16" ry="22" fill="#162033" stroke="${bCol}" stroke-width="1.8"/>
          <text x="56" y="56" text-anchor="middle" fill="#e2e8f0" font-size="7.5" font-family="monospace">FÍG ≤${fmt(ref.figMax, 1)}</text>
          <text x="118" y="65" text-anchor="middle" fill="#e2e8f0" font-size="7" font-family="monospace">BAÇ ≤${fmt(ref.bacoMax, 1)}</text>
        `, [`Idade: <b>${ref.label.split(' (')[0]}</b>`, `Rins: <b>${fmt(ref.rimMin, 1)}–${fmt(ref.rimMax, 1)} cm</b>`]);
      }

      if (document.getElementById('pedUrgTablePreviewSvg') && document.getElementById('pedUrgType') && typeof pedUrgData !== 'undefined') {
        const t = document.getElementById('pedUrgType').value;
        let svg = '';
        if (t.startsWith('sh')) {
          const paths = { sh1: 'M52,64 L108,64', sh2: 'M52,64 L82,64 L98,38', sh3: 'M52,64 L82,64 L82,92', sh4: 'M98,36 L80,64 L80,92', sh5: 'M52,62 L108,62 M52,67 L108,67' };
          svg = `<rect x="52" y="28" width="56" height="32" fill="#1e293b" stroke="#64748b"/><rect x="52" y="68" width="56" height="26" rx="6" fill="#1e293b" stroke="#38bdf8"/><path d="${paths[t]}" fill="none" stroke="#ef4444" stroke-width="3"/>`;
        } else if (t.startsWith('invag')) {
          const col = t === 'invag_col' ? '#ef4444' : '#10b981';
          svg = `<circle cx="80" cy="63" r="26" fill="none" stroke="${col}" stroke-width="2.5"/><circle cx="80" cy="63" r="16" fill="none" stroke="#38bdf8" stroke-width="2"/><circle cx="80" cy="63" r="7" fill="#f59e0b"/>`;
        } else if (t === 'torcao') {
          svg = `<ellipse cx="52" cy="64" rx="18" ry="24" fill="#1e293b" stroke="#10b981" stroke-width="2"/><ellipse cx="108" cy="64" rx="20" ry="26" fill="#450a0a" stroke="#ef4444" stroke-width="2"/><text x="108" y="67" text-anchor="middle" fill="#fca5a5" font-size="7.5" font-family="monospace">FLUXO Ø</text>`;
        } else if (t === 'derrame') {
          svg = `<circle cx="80" cy="70" r="18" fill="#1e293b" stroke="#94a3b8"/><path d="M52,44 Q80,32 108,44" fill="none" stroke="#38bdf8" stroke-width="6" opacity="0.65"/>`;
        } else {
          svg = `<line x1="44" y1="24" x2="108" y2="96" stroke="#10b981" stroke-width="1.8" stroke-dasharray="3 2"/><circle cx="72" cy="68" r="18" fill="#1e293b" stroke="#ef4444" stroke-width="2"/>`;
        }
        setPreview('pedUrgTablePreview', `${svg}<text x="80" y="16" text-anchor="middle" fill="#e2e8f0" font-size="7.5" font-family="monospace">${pedUrgData[t][0]}</text>`, [`Condição: <b>${pedUrgData[t][0]}</b>`]);
      }
      if (document.getElementById('mskPreviewSvg')) {
        setPreview('mskPreview', `
          <rect x="64" y="20" width="32" height="32" rx="4" fill="#1e293b" stroke="#94a3b8"/>
          <ellipse cx="80" cy="66" rx="14" ry="8" fill="#334155" stroke="#38bdf8" stroke-width="1.8"/>
          <line x1="80" y1="74" x2="80" y2="108" stroke="#10b981" stroke-width="2.5"/>
          <text x="12" y="22" fill="#7dd3fc" font-size="8" font-family="monospace">LT/LP · AT/AP · TT-TG</text>
        `, [`Insall: <b>0,8–1,2</b>`, `TT-TG: <b>< 15 mm</b>`, `Böhler: <b>20°–40°</b>`]);
      }

      if (document.getElementById('mskHipPreviewSvg')) {
        setPreview('mskHipPreview', `
          <path d="M36,78 A44,44 0 0,1 124,78" fill="none" stroke="#94a3b8" stroke-width="2"/>
          <circle cx="80" cy="78" r="20" fill="#1e293b" stroke="#38bdf8" stroke-width="1.8"/>
          <line x1="80" y1="78" x2="112" y2="46" stroke="#f59e0b" stroke-width="2"/>
          <text x="12" y="22" fill="#fbbf24" font-size="8" font-family="monospace">Centro cabeça → transição</text>
        `, [`Alfa CAM: <b>< 55°</b>`, `Wiberg: <b>25°–40°</b>`, `Torg-Pavlov: <b>≥ 0,80</b>`]);
      }

      if (document.getElementById('dopplerPreviewSvg')) {
        setPreview('dopplerPreview', `
          <polyline points="14,88 32,34 46,68 62,56 78,34 92,68 108,56 126,34 142,68" fill="none" stroke="#38bdf8" stroke-width="2"/>
          <line x1="14" y1="34" x2="144" y2="34" stroke="#10b981" stroke-width="1" stroke-dasharray="2 2"/>
          <line x1="14" y1="68" x2="144" y2="68" stroke="#f59e0b" stroke-width="1" stroke-dasharray="2 2"/>
          <text x="14" y="20" fill="#7dd3fc" font-size="8" font-family="monospace">VPS (pico) · VDF (diástole final)</text>
        `, [`IR: <b>(VPS−VDF)/VPS</b>`, `RAR: <b>≥ 3,5</b>`]);
      }

      if (document.getElementById('carPreviewSvg')) {
        setPreview('carPreview', `
          <path d="M26,96 L64,66 L96,34 M64,66 L104,84" fill="none" stroke="#38bdf8" stroke-width="8" stroke-linecap="round"/>
          <circle cx="90" cy="40" r="5" fill="#f59e0b"/>
          <text x="100" y="34" fill="#fbbf24" font-size="8" font-family="monospace">ACI (1-2cm pós-bulb.)</text>
          <text x="12" y="112" fill="#94a3b8" font-size="8" font-family="monospace">Ângulo ≤ 60° paralelo ao fluxo</text>
        `, [`SRU ≥70%: <b>VPS > 230</b>`]);
      }

      if (document.getElementById('obsPreviewSvg')) {
        setPreview('obsPreview', `
          <circle cx="52" cy="64" r="18" fill="#1e293b" stroke="#10b981" stroke-width="2"/>
          <circle cx="108" cy="64" r="18" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="52" y="67" text-anchor="middle" fill="#6ee7b7" font-size="9" font-family="monospace">ACM</text>
          <text x="108" y="67" text-anchor="middle" fill="#7dd3fc" font-size="9" font-family="monospace">UMB</text>
          <text x="80" y="24" text-anchor="middle" fill="#e2e8f0" font-size="8.5" font-family="monospace">RCP = IP ACM / IP Umbilical</text>
        `, [`RCP Normal: <b>> 1,0–1,08</b>`]);
      }

      if (document.getElementById('pilPreviewSvg')) {
        setPreview('pilPreview', `
          <rect x="44" y="42" width="72" height="42" rx="8" fill="#131c2e" stroke="#94a3b8" stroke-width="1.5"/>
          <rect x="44" y="42" width="72" height="10" fill="#38bdf8" opacity="0.45"/>
          <rect x="44" y="74" width="72" height="10" fill="#38bdf8" opacity="0.45"/>
          <line x1="44" y1="94" x2="116" y2="94" stroke="#f59e0b" stroke-width="2"/>
          <text x="80" y="110" text-anchor="middle" fill="#fbbf24" font-size="8" font-family="monospace">Canal (≥15mm) · Músculo (≥3mm)</text>
        `, [`Músculo: <b>≥ 3,0 mm</b>`, `Canal: <b>≥ 15 mm</b>`]);
      }
    }

    function renderContrastPreviews() {
      if (document.getElementById('rxPreviewSvg')) {
        const tp = document.getElementById('rxType').value;
        const grp = document.getElementById('rxGroup').value;
        let svgBody = '', chips = [];

        if (tp === 'urticaria_leve' || tp === 'urticaria_mod') {
          const isMod = tp === 'urticaria_mod';
          const col = isMod ? '#f59e0b' : '#10b981';
          svgBody = `
            <circle cx="80" cy="63" r="32" fill="#131c2e" stroke="${col}" stroke-width="2"/>
            <circle cx="68" cy="54" r="5" fill="${col}" opacity="0.8"/>
            <circle cx="88" cy="50" r="4" fill="${col}" opacity="0.8"/>
            <circle cx="84" cy="72" r="6" fill="${col}" opacity="0.8"/>
            <circle cx="65" cy="70" r="3.5" fill="${col}" opacity="0.8"/>
            <text x="152" y="14" text-anchor="end" fill="#64748b" font-size="8" font-family="monospace">CUTÂNEO</text>
          `;
          chips = [`Quadro: <b>${isMod ? 'Moderado' : 'Leve'}</b>`, `Foco: <b>Pele / Prurido</b>`];
        } else if (tp === 'broncoespasmo' || tp === 'edema_laringe') {
          const isLar = tp === 'edema_laringe';
          svgBody = `
            <rect x="72" y="20" width="16" height="44" rx="4" fill="#1e293b" stroke="${isLar ? '#ef4444' : '#38bdf8'}" stroke-width="1.8"/>
            ${isLar ? `<circle cx="72" cy="44" r="6" fill="#ef4444" opacity="0.85"/><circle cx="88" cy="44" r="6" fill="#ef4444" opacity="0.85"/>` : ''}
            <path d="M72,64 L44,96 M88,64 L116,96" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/>
            <text x="152" y="14" text-anchor="end" fill="#fca5a5" font-size="8" font-family="monospace">VIA AÉREA</text>
          `;
          chips = [`Alvo: <b>${isLar ? 'Laringe / Estridor' : 'Brônquios'}</b>`, `Perfil: <b>${grp === 'ped' ? 'Pediátrico' : 'Adulto'}</b>`];
        } else if (tp === 'hipotensao_bradi') {
          svgBody = `
            <polyline points="14,72 34,72 44,44 54,88 64,72 96,72 106,44 116,88 126,72 146,72" fill="none" stroke="#f59e0b" stroke-width="2"/>
            <text x="80" y="26" text-anchor="middle" fill="#fbbf24" font-size="8.5" font-family="monospace">PA ↓ + FC ↓ (VASOVAGAL)</text>
          `;
          chips = [`Hemodinâmica: <b>Vasovagal</b>`, `Postura: <b>Elevação MMII + SF</b>`];
        } else {
          svgBody = `
            <circle cx="80" cy="63" r="28" fill="#450a0a" stroke="#ef4444" stroke-width="2.4"/>
            <line x1="80" y1="45" x2="80" y2="70" stroke="#fca5a5" stroke-width="3.5" stroke-linecap="round"/>
            <circle cx="80" cy="80" r="2.5" fill="#fca5a5"/>
            <text x="152" y="14" text-anchor="end" fill="#fca5a5" font-size="8" font-family="monospace">ADRENALINA IM</text>
          `;
          chips = [`Conduta: <b>Adrenalina IM imediata</b>`, `Local: <b>Vasto lateral coxa</b>`];
        }
        setPreview('rxPreview', svgBody, chips);
      }

      if (document.getElementById('extPreviewSvg')) {
        const bolhas = document.getElementById('extBolhas').checked;
        const neuro = document.getElementById('extNeuro').checked;
        const perf = document.getElementById('extPerf').checked;
        const dorso = document.getElementById('extDorso').checked;
        const alarm = bolhas || neuro || perf;
        const col = alarm ? '#ef4444' : (dorso ? '#f59e0b' : '#10b981');
        setPreview('extPreview', `
          <rect x="18" y="54" width="124" height="22" rx="10" fill="#1e293b" stroke="#475569" stroke-width="1.5"/>
          <path d="M32,65 L74,65" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
          <circle cx="84" cy="65" r="14" fill="${col}" opacity="0.35" stroke="${col}" stroke-width="2"/>
          ${bolhas ? `<circle cx="84" cy="60" r="4" fill="#fca5a5"/>` : ''}
          <text x="80" y="28" text-anchor="middle" fill="${col}" font-size="8.5" font-family="monospace">${alarm ? 'ALERTA CIRÚRGICO' : 'ELEVAR MEMBRO'}</text>
          <text x="80" y="102" text-anchor="middle" fill="#94a3b8" font-size="8" font-family="monospace">Interromper infusão + compressa</text>
        `, [
          `Local: <b>${dorso ? 'Dorso mão/punho/pé' : 'Membro'}</b>`,
          `Alarme: <b>${alarm ? 'Sim' : 'Não'}</b>`
        ]);
      }

      if (document.getElementById('ckdPreviewSvg')) {
        const egfrTxt = document.getElementById('ckdVal').textContent;
        const valNum = parseFloat((egfrTxt || '').replace(',', '.'));
        const hasVal = Number.isFinite(valNum);
        const zoneX = !hasVal ? 80 : (valNum >= 45 ? 124 : (valNum >= 30 ? 80 : 36));
        const zCol = !hasVal ? '#38bdf8' : (valNum >= 45 ? '#10b981' : (valNum >= 30 ? '#f59e0b' : '#ef4444'));
        setPreview('ckdPreview', `
          <rect x="16" y="54" width="40" height="16" rx="3" fill="#7f1d1d" stroke="#ef4444"/>
          <rect x="60" y="54" width="40" height="16" rx="3" fill="#78350f" stroke="#f59e0b"/>
          <rect x="104" y="54" width="40" height="16" rx="3" fill="#064e3b" stroke="#10b981"/>
          <circle cx="${zoneX}" cy="44" r="6" fill="${zCol}" stroke="#ffffff" stroke-width="1.5"/>
          <text x="36" y="84" text-anchor="middle" fill="#fca5a5" font-size="7.5" font-family="monospace">&lt;30</text>
          <text x="80" y="84" text-anchor="middle" fill="#fde68a" font-size="7.5" font-family="monospace">30-44</text>
          <text x="124" y="84" text-anchor="middle" fill="#6ee7b7" font-size="7.5" font-family="monospace">≥45</text>
        `, [`TFGe: <b>${hasVal ? egfrTxt : '—'}</b>`]);
      }
    }

    function renderTablePreviews() {
      if (document.getElementById('rxMedPreviewSvg')) {
        setPreview('rxMedPreview', `
          <rect x="20" y="34" width="52" height="58" rx="8" fill="#1e293b" stroke="#ef4444" stroke-width="1.6"/>
          <text x="46" y="54" text-anchor="middle" fill="#fca5a5" font-size="8" font-family="monospace" font-weight="bold">ADR IM</text>
          <text x="46" y="68" text-anchor="middle" fill="#e2e8f0" font-size="7.5" font-family="monospace">0,3-0,5mg</text>
          <text x="46" y="80" text-anchor="middle" fill="#94a3b8" font-size="7" font-family="monospace">Ped 0,01/kg</text>
          <rect x="84" y="34" width="56" height="26" rx="6" fill="#131c2e" stroke="#38bdf8" stroke-width="1.4"/>
          <text x="112" y="50" text-anchor="middle" fill="#7dd3fc" font-size="7.5" font-family="monospace">O2 / SALB</text>
          <rect x="84" y="66" width="56" height="26" rx="6" fill="#131c2e" stroke="#10b981" stroke-width="1.4"/>
          <text x="112" y="82" text-anchor="middle" fill="#6ee7b7" font-size="7.5" font-family="monospace">H1 / CORT / ATR</text>
        `, [`1ª linha anafilaxia: <b>Adrenalina IM</b>`, `Vasovagal: <b>MMII + SF + Atropina</b>`]);
      }

      if (document.getElementById('abdRefPreviewSvg')) {
        setPreview('abdRefPreview', `
          <path d="M22,78 Q26,28 88,30 Q106,36 96,68 Q68,84 22,78 Z" fill="#1e293b" stroke="#38bdf8" stroke-width="1.4"/>
          <ellipse cx="122" cy="64" rx="16" ry="22" fill="#162033" stroke="#10b981" stroke-width="1.4"/>
          <ellipse cx="44" cy="92" rx="13" ry="9" fill="#162033" stroke="#f59e0b" stroke-width="1.4"/>
          <ellipse cx="114" cy="92" rx="13" ry="9" fill="#162033" stroke="#f59e0b" stroke-width="1.4"/>
          <text x="56" y="54" text-anchor="middle" fill="#7dd3fc" font-size="8" font-family="monospace">FÍGADO</text>
          <text x="122" y="66" text-anchor="middle" fill="#6ee7b7" font-size="7.5" font-family="monospace">BAÇO</text>
          <text x="79" y="96" text-anchor="middle" fill="#fde68a" font-size="7.5" font-family="monospace">RINS</text>
        `, [`Fígado LHD: <b>≤15–16cm</b>`, `Baço: <b>≤12–13cm</b>`, `Colédoco: <b>≤6mm</b>`, `AAA: <b>≥3,0cm</b>`]);
      }

      if (document.getElementById('toraxRefPreviewSvg')) {
        setPreview('toraxRefPreview', `
          <rect x="34" y="34" width="92" height="58" rx="8" fill="#131c2e" stroke="#475569" stroke-width="1.4"/>
          <circle cx="68" cy="63" r="16" fill="#1e293b" stroke="#38bdf8" stroke-width="1.6"/>
          <circle cx="100" cy="63" r="13" fill="#1e293b" stroke="#f59e0b" stroke-width="1.6"/>
          <line x1="34" y1="63" x2="126" y2="63" stroke="#10b981" stroke-width="1.2" stroke-dasharray="3 2"/>
          <text x="80" y="22" text-anchor="middle" fill="#7dd3fc" font-size="7.5" font-family="monospace">Ao Asc ≤3,8cm · AP ≤29/27mm</text>
        `, [`Pericárdio: <b>≤2mm</b>`, `Haller cirúrgico: <b>>3,25</b>`]);
      }

      if (document.getElementById('neuroCritPreviewSvg')) {
        setPreview('neuroCritPreview', `
          <ellipse cx="80" cy="63" rx="48" ry="42" fill="#131c2e" stroke="#64748b" stroke-width="1.5"/>
          <path d="M80,21 Q92,63 80,105" fill="none" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="3 2"/>
          <path d="M32,48 Q24,63 32,80" fill="none" stroke="#f59e0b" stroke-width="4"/>
          <text x="80" y="16" text-anchor="middle" fill="#fca5a5" font-size="7.5" font-family="monospace">Desvio ≥5mm · HSD >10mm</text>
        `, [`Bainha óptica: <b>≤5–5,5mm</b>`, `HED: <b>>30mL ou >15mm</b>`]);
      }

      if (document.getElementById('mskRefPreviewSvg')) {
        setPreview('mskRefPreview', `
          <line x1="22" y1="36" x2="138" y2="36" stroke="#38bdf8" stroke-width="1.6"/>
          <line x1="22" y1="64" x2="138" y2="64" stroke="#10b981" stroke-width="1.6"/>
          <line x1="22" y1="92" x2="138" y2="92" stroke="#f59e0b" stroke-width="1.6"/>
          <text x="26" y="31" fill="#7dd3fc" font-size="7.5" font-family="monospace">Wiberg 25-40° · Tönnis 0-10°</text>
          <text x="26" y="59" fill="#6ee7b7" font-size="7.5" font-family="monospace">Subacromial 7-14mm · Torg ≥0,8</text>
          <text x="26" y="87" fill="#fde68a" font-size="7.5" font-family="monospace">Escafolunar &lt;3mm · Sindesmose &lt;6mm</text>
        `, [`Meyerding: <b>I–V</b>`, `Modic: <b>I–III</b>`]);
      }

      if (document.getElementById('sruTablePreviewSvg')) {
        setPreview('sruTablePreview', `
          <line x1="18" y1="78" x2="142" y2="78" stroke="#10b981" stroke-width="1.4"/>
          <line x1="18" y1="56" x2="142" y2="56" stroke="#f59e0b" stroke-width="1.4"/>
          <line x1="18" y1="34" x2="142" y2="34" stroke="#ef4444" stroke-width="1.4"/>
          <text x="22" y="30" fill="#fca5a5" font-size="7.5" font-family="monospace">≥70%: VPS &gt;230 · Razão &gt;4,0</text>
          <text x="22" y="52" fill="#fde68a" font-size="7.5" font-family="monospace">50-69%: VPS 125-230</text>
          <text x="22" y="74" fill="#6ee7b7" font-size="7.5" font-family="monospace">Normal/&lt;50%: VPS &lt;125</text>
        `, [`VDF ≥70%: <b>&gt;100 cm/s</b>`]);
      }

      if (document.getElementById('ginecoRefPreviewSvg')) {
        setPreview('ginecoRefPreview', `
          <ellipse cx="80" cy="58" rx="34" ry="22" fill="#1e293b" stroke="#38bdf8" stroke-width="1.6"/>
          <line x1="80" y1="44" x2="80" y2="72" stroke="#10b981" stroke-width="3"/>
          <circle cx="34" cy="64" r="11" fill="#162033" stroke="#f59e0b" stroke-width="1.4"/>
          <circle cx="126" cy="64" r="11" fill="#162033" stroke="#f59e0b" stroke-width="1.4"/>
          <text x="80" y="96" text-anchor="middle" fill="#94a3b8" font-size="7.5" font-family="monospace">Endométrio · Útero · Ovários</text>
        `, [`Pós-meno endo: <b>≤4–5mm</b>`, `Tireoide: <b>6–15mL</b>`]);
      }

      if (document.getElementById('pedAgeTablePreviewSvg')) {
        setPreview('pedAgeTablePreview', `
          <polyline points="20,92 52,78 84,62 116,44 140,30" fill="none" stroke="#38bdf8" stroke-width="2.2"/>
          <polyline points="20,98 52,88 84,76 116,64 140,54" fill="none" stroke="#10b981" stroke-width="1.8"/>
          <text x="20" y="22" fill="#7dd3fc" font-size="7.5" font-family="monospace">Crescimento por faixa etária</text>
        `, [`RN fígado: <b>≤6,5–7cm</b>`, `15a fígado: <b>≤14–15cm</b>`]);
      }

      if (document.getElementById('pedGenTablePreviewSvg')) {
        setPreview('pedGenTablePreview', `
          <rect x="20" y="34" width="56" height="56" rx="6" fill="#131c2e" stroke="#38bdf8" stroke-width="1.4"/>
          <text x="48" y="54" text-anchor="middle" fill="#7dd3fc" font-size="7.5" font-family="monospace">USTF / ICT</text>
          <text x="48" y="68" text-anchor="middle" fill="#94a3b8" font-size="7" font-family="monospace">COT T2-T4</text>
          <rect x="84" y="34" width="56" height="56" rx="6" fill="#131c2e" stroke="#10b981" stroke-width="1.4"/>
          <text x="112" y="54" text-anchor="middle" fill="#6ee7b7" font-size="7.5" font-family="monospace">VBP / PELVE</text>
          <text x="112" y="68" text-anchor="middle" fill="#94a3b8" font-size="7" font-family="monospace">Pelve &lt;10mm</text>
        `, [`Bexiga 2–12a: <b>(Idade+2)×30mL</b>`]);
      }
    }



    function renderVisualFallbacks(){
      document.querySelectorAll('.usg-screen').forEach((el,i)=>{
        if(el.innerHTML.trim()) return;
        const hue=[190,205,170,35][i%4];
        el.innerHTML=`<svg viewBox="0 0 160 126" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema ilustrativo"><defs><radialGradient id="fb${i}" cx="50%" cy="45%"><stop offset="0" stop-color="hsl(${hue} 45% 24%)"/><stop offset="1" stop-color="#07101d"/></radialGradient></defs><rect width="160" height="126" rx="10" fill="url(#fb${i})"/><ellipse cx="80" cy="62" rx="48" ry="35" fill="none" stroke="#38bdf8" stroke-width="1.4" opacity=".65"/><ellipse cx="80" cy="62" rx="31" ry="22" fill="none" stroke="#10b981" stroke-width="1.2" opacity=".7"/><path d="M32 62h96M80 27v70" stroke="#64748b" stroke-width=".8" stroke-dasharray="3 3"/><circle cx="80" cy="62" r="5" fill="#22d3ee" opacity=".9"/></svg>`;
      });
    }


    function cleanupAndInjectPacsContainers() {
      // Remove esquemas de baixa utilidade via DOM (nunca quebra HTML)
      const lowUtility = [
        'rxMedPreview', 'qanPreview',
        'abdRefPreview', 'toraxRefPreview', 'neuroCritPreview', 'niradsPreview',
        'neuroScalesPreview', 'huntSeiosPreview', 'mskRefPreview', 'mskClassPreview',
        'sruTablePreview', 'ginecoRefPreview', 'pedAgeTablePreview',
        'pedGenTablePreview', 'pedUrgTablePreview'
      ];
      lowUtility.forEach(id => {
        const svgEl = document.getElementById(id + 'Svg');
        if (!svgEl) return;
        const wrap = svgEl.closest('.usg-preview-wrap');
        if (wrap) {
          const prev = wrap.previousElementSibling;
          if (prev && prev.classList.contains('scheme-toggle-wrap')) prev.remove();
          wrap.remove();
        }
      });

      // Injeta novos esquemas uteis via DOM
      const addList = [
        ['cclsRes', 'cclsPreview', 'RM Renal Axial (T2 / Corticomedular / OP)'],
        ['ormRes', 'ormPreview', 'RM Pélvica — Lesão Anexial & Curva DCE'],
        ['ftRes', 'ftPreview', 'RX Pé com Carga (HVA · IMA · Meary)'],
        ['shRes', 'shPreview', 'Glenoide En Face — Glenoid Track'],
        ['spRes', 'spPreview', 'RM Lombar Axial T2 — Saco Dural (Schizas)']
      ];
      addList.forEach(([anchorId, id, title]) => {
        if (document.getElementById(id + 'Svg')) return;
        const anchor = document.getElementById(anchorId);
        if (!anchor) return;
        const target = anchorId === 'ftRes' ? anchor.closest('.form-grid-2') : anchor;
        if (!target) return;
        const html = `<div class="usg-preview-wrap"><div class="usg-screen" id="${id}Svg"></div><div class="usg-legend"><div class="usg-legend-title">${title}</div><div class="usg-chips" id="${id}Chips"></div></div></div>`;
        target.insertAdjacentHTML('beforebegin', html);
      });
    }

    function setPacsSvg(prefix, modTag, bodySvg, chipsArr) {
      const s = document.getElementById(prefix + 'Svg');
      const c = document.getElementById(prefix + 'Chips');
      if (!s || !c) return;
      const fid = 'n_' + prefix;
      const ruler = `<g stroke="#475569" stroke-width="0.7" opacity="0.65">
        <line x1="188" y1="22" x2="192" y2="22"/><line x1="189" y1="42" x2="192" y2="42"/>
        <line x1="188" y1="62" x2="192" y2="62"/><line x1="189" y1="82" x2="192" y2="82"/>
        <line x1="188" y1="102" x2="192" y2="102"/><line x1="188" y1="122" x2="192" y2="122"/>
      </g>`;
      s.innerHTML = `<svg viewBox="0 0 196 142" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="${fid}" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
            <feColorMatrix type="saturate" values="0"/>
            <feComponentTransfer><feFuncA type="linear" slope="0.09"/></feComponentTransfer>
            <feBlend in="SourceGraphic" mode="screen"/>
          </filter>
          <radialGradient id="ctSoft_${prefix}" cx="50%" cy="48%" r="55%">
            <stop offset="0%" stop-color="#3a4556"/><stop offset="100%" stop-color="#171e29"/>
          </radialGradient>
          <linearGradient id="boneGrad_${prefix}" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#cbd5e1"/><stop offset="22%" stop-color="#64748b"/>
            <stop offset="78%" stop-color="#64748b"/><stop offset="100%" stop-color="#cbd5e1"/>
          </linearGradient>
          <radialGradient id="usgCone_${prefix}" cx="50%" cy="0%" r="95%">
            <stop offset="0%" stop-color="#283548"/><stop offset="65%" stop-color="#111827"/><stop offset="100%" stop-color="#04070d"/>
          </radialGradient>
        </defs>
        <rect width="196" height="142" fill="#03060c"/>
        <g filter="url(#${fid})">${bodySvg}</g>
        ${ruler}
        <text x="8" y="13" fill="#64748b" font-size="7.5" font-family="monospace" font-weight="600">${modTag}</text>
      </svg>`;
      c.innerHTML = chipsArr.map(x => `<span class="usg-chip">${x}</span>`).join('');
    }

    function renderRealisticPacsPreviews() {
      if (document.getElementById('salterPreviewSvg')) {
        const t = document.getElementById('shType')?.value || 'II';
        let fx = '';
        if (t === 'I')   fx = `<path d="M62,92 L134,92" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/>`;
        if (t === 'II')  fx = `<path d="M62,92 L106,92 L132,56" stroke="#ef4444" stroke-width="3" stroke-linecap="round" fill="none"/>`;
        if (t === 'III') fx = `<path d="M62,92 L100,92 L100,124" stroke="#ef4444" stroke-width="3" stroke-linecap="round" fill="none"/>`;
        if (t === 'IV')  fx = `<path d="M126,52 L98,92 L98,124" stroke="#ef4444" stroke-width="3" stroke-linecap="round" fill="none"/>`;
        if (t === 'V')   fx = `<rect x="64" y="88" width="68" height="8" fill="#ef4444" opacity="0.65"/><path d="M98,28 L98,74 M92,66 L98,75 L104,66" stroke="#f59e0b" stroke-width="2" fill="none"/>`;
        setPacsSvg('salterPreview', 'RX · FISE', `
          <path d="M74,16 L122,16 L126,74 C128,82 134,85 134,88 L62,88 C62,85 68,82 70,74 Z" fill="url(#boneGrad_salterPreview)" stroke="#e2e8f0" stroke-width="1.6"/>
          <rect x="64" y="89" width="68" height="6" rx="2" fill="#090d16" stroke="#38bdf8" stroke-width="0.9" stroke-dasharray="2 2"/>
          <path d="M64,97 L132,97 C134,112 120,124 98,124 C76,124 62,112 64,97 Z" fill="url(#boneGrad_salterPreview)" stroke="#e2e8f0" stroke-width="1.6"/>
          ${fx}
          <text x="140" y="64" fill="#94a3b8" font-size="7" font-family="monospace">Metáfise</text>
          <text x="140" y="94" fill="#38bdf8" font-size="7" font-family="monospace">Fise</text>
          <text x="140" y="114" fill="#94a3b8" font-size="7" font-family="monospace">Epífise</text>
        `, [`Tipo: <b>Salter-Harris ${t}</b>`]);
      }

      if (document.getElementById('lrPreviewSvg')) {
        const tiv = document.getElementById('lrTiv').value === 'yes';
        const aphe = document.getElementById('lrAphe').value === 'yes';
        const wash = document.getElementById('lrWash').checked;
        const cap = document.getElementById('lrCap').checked;
        const sz = document.getElementById('lrSize').value;
        const r = sz === 'lt10' ? 11 : (sz === '10_19' ? 18 : 26);
        const nodFill = aphe ? '#e2e8f0' : (wash ? '#1a2230' : '#4b5563');
        setPacsSvg('lrPreview', 'TC/RM · AXIAL', `
          <ellipse cx="98" cy="74" rx="82" ry="56" fill="#0f1520" stroke="#2d3748" stroke-width="1.5"/>
          <path d="M24,84 C26,34 86,22 128,36 C140,44 134,70 112,86 C86,104 34,114 24,84 Z" fill="url(#ctSoft_lrPreview)" stroke="#64748b" stroke-width="1.2"/>
          <circle cx="96" cy="108" r="9" fill="#94a3b8" opacity="0.65"/>
          <circle cx="96" cy="88" r="6" fill="#cbd5e1" opacity="0.75"/>
          <path d="M92,76 Q108,68 122,62" stroke="${tiv ? '#ef4444' : '#94a3b8'}" stroke-width="${tiv ? 6 : 4}" stroke-linecap="round" fill="none"/>
          <circle cx="68" cy="64" r="${r}" fill="${nodFill}" stroke="${cap ? '#38bdf8' : '#94a3b8'}" stroke-width="${cap ? 2.4 : 0.9}"/>
          ${(aphe && wash) ? `<circle cx="68" cy="64" r="${Math.max(4, r - 5)}" fill="#1e293b" opacity="0.72"/>` : ''}
          ${tiv ? `<text x="114" y="54" fill="#fca5a5" font-size="7.5" font-family="monospace" font-weight="bold">TIV</text>` : ''}
        `, [`APHE: <b>${aphe ? 'Sim' : 'Não'}</b>`, `Washout: <b>${wash ? 'Sim' : 'Não'}</b>`, `Cápsula: <b>${cap ? 'Sim' : 'Não'}</b>`]);
      }

      if (document.getElementById('piPreviewSvg')) {
        const pz = document.getElementById('piZone').value === 'pz';
        const dwi = parseInt(document.getElementById('piDwi').value, 10);
        const t2 = parseInt(document.getElementById('piT2').value, 10);
        const dce = document.getElementById('piDce').value === 'pos';
        const dom = pz ? dwi : t2;
        const rad = dom >= 5 ? 12 : (dom === 4 ? 8.5 : 6.5);
        const lx = pz ? 122 : 84, ly = pz ? 82 : 60;
        setPacsSvg('piPreview', 'RM · T2/DWI', `
          <ellipse cx="98" cy="116" rx="22" ry="12" fill="#0b101b" stroke="#475569" stroke-width="1.2"/>
          <path d="M44,64 C44,28 152,28 152,64 C152,96 124,104 98,100 C72,104 44,96 44,64 Z" fill="#64748b" opacity="0.5" stroke="#cbd5e1" stroke-width="1.4"/>
          <ellipse cx="98" cy="58" rx="34" ry="23" fill="#334155" stroke="#94a3b8" stroke-width="1.2"/>
          <circle cx="98" cy="58" r="3.5" fill="#090d16"/>
          <circle cx="${lx}" cy="${ly}" r="${rad}" fill="#0f172a" stroke="${dom >= 4 ? '#ef4444' : '#f59e0b'}" stroke-width="1.8"/>
          ${dce ? `<circle cx="${lx}" cy="${ly}" r="${rad + 3}" fill="none" stroke="#10b981" stroke-width="1.4" stroke-dasharray="2 2"/>` : ''}
          <text x="98" y="120" text-anchor="middle" fill="#64748b" font-size="6.5" font-family="monospace">RETO</text>
        `, [`Zona: <b>${pz ? 'Periférica' : 'Transição'}</b>`, `T2:${t2} · DWI:${dwi}`]);
      }

      if (document.getElementById('cclsPreviewSvg')) {
        const t2 = document.getElementById('cclsT2').value;
        const enh = document.getElementById('cclsEnh').value;
        const micro = document.getElementById('cclsMicro').value === 'sim';
        const fill = t2 === 'hiper' ? '#cbd5e1' : (t2 === 'iso' ? '#64748b' : '#1e293b');
        const ring = enh === 'intenso' ? '#ef4444' : (enh === 'moderado' ? '#f59e0b' : '#38bdf8');
        setPacsSvg('cclsPreview', 'RM · RENAL', `
          <path d="M58,42 C36,44 34,100 62,104 C84,106 86,86 78,74 C86,62 82,40 58,42 Z" fill="url(#ctSoft_cclsPreview)" stroke="#94a3b8" stroke-width="1.4"/>
          <circle cx="106" cy="74" r="22" fill="${fill}" stroke="${ring}" stroke-width="2.4"/>
          ${micro ? `<circle cx="106" cy="74" r="14" fill="none" stroke="#10b981" stroke-width="1.4" stroke-dasharray="3 2"/>` : ''}
          <text x="106" y="114" text-anchor="middle" fill="#94a3b8" font-size="7" font-family="monospace">T2 ${t2.toUpperCase()} · REALCE ${enh.toUpperCase()}</text>
        `, [`T2: <b>${t2}</b>`, `Realce: <b>${enh}</b>`, `Gordura micro: <b>${micro ? 'Sim' : 'Não'}</b>`]);
      }

      if (document.getElementById('bosPreviewSvg')) {
        const prot = document.getElementById('bosProtrusao').value, par = document.getElementById('bosParede').value, sep = document.getElementById('bosSeptos').value, aten = document.getElementById('bosAten').value;
        const sw = par === 'espessa' ? 3.8 : (par === 'minimamente' ? 2.4 : 1.3);
        const sc = par === 'espessa' ? '#ef4444' : (par === 'minimamente' ? '#f59e0b' : '#94a3b8');
        const fill = aten === 'agua' ? '#090d16' : (aten === 'hiper_70' ? '#cbd5e1' : '#334155');
        const sepSvg = sep === '1_3' ? `<path d="M84,64 Q108,76 132,64" fill="none" stroke="${sc}" stroke-width="${sw * 0.75}"/>` : (sep === '4_plus' ? `<path d="M84,58 Q108,70 132,58 M82,74 L134,74 M100,46 L96,98 M118,47 L120,97" fill="none" stroke="${sc}" stroke-width="${sw * 0.75}"/>` : '');
        const protSvg = prot === 'obtuso_3' ? `<path d="M96,98 Q108,88 120,98 Z" fill="#f59e0b"/>` : (prot === 'agudo_4' ? `<path d="M97,98 C97,78 119,78 119,98 Z" fill="#ef4444"/>` : '');
        setPacsSvg('bosPreview', 'TC/RM · BOSNIAK', `
          <path d="M62,40 C38,44 38,104 66,106 C84,106 86,86 78,74 C86,62 84,38 62,40 Z" fill="url(#ctSoft_bosPreview)" stroke="#64748b" stroke-width="1.3"/>
          <circle cx="108" cy="72" r="28" fill="${fill}" stroke="${sc}" stroke-width="${sw}"/>
          ${sepSvg}${protSvg}
        `, [`Parede: <b>${par}</b>`, `Septos: <b>${sep === '0' ? '0' : (sep === '1_3' ? '1–3' : '≥4')}</b>`]);
      }

      if (document.getElementById('ormPreviewSvg')) {
        const tp = document.getElementById('ormType').value;
        const curve = document.getElementById('ormCurve').value;
        let shape = `<circle cx="96" cy="72" r="30" fill="#0b101d" stroke="#38bdf8" stroke-width="1.8"/>`;
        if (tp === 'dark_t2_dwi') shape = `<ellipse cx="96" cy="72" rx="30" ry="22" fill="#111827" stroke="#10b981" stroke-width="2"/>`;
        else if (tp === 'multiloc_sem_solido') shape = `<circle cx="96" cy="72" r="30" fill="#162033" stroke="#f59e0b" stroke-width="1.8"/><path d="M68,72 L124,72 M96,44 L96,100" stroke="#f59e0b" stroke-width="1.4"/>`;
        else if (tp === 'solido' || tp === 'peritoneal') shape = `<circle cx="96" cy="72" r="30" fill="#162033" stroke="#ef4444" stroke-width="2"/><path d="M80,96 C82,76 112,76 114,96 Z" fill="#cbd5e1" stroke="#ef4444" stroke-width="1.5"/>`;
        setPacsSvg('ormPreview', 'RM · O-RADS', shape, [`Padrão: <b>${tp}</b>`, `Curva: <b>${curve.toUpperCase()}</b>`]);
      }

      if (document.getElementById('orPreviewSvg')) {
        const tp = document.getElementById('orType').value;
        let inner = `<circle cx="98" cy="72" r="30" fill="#04070d" stroke="#cbd5e1" stroke-width="1.6"/>`;
        if (tp === 'tipico') inner = `<circle cx="98" cy="72" r="30" fill="#1f2937" stroke="#cbd5e1" stroke-width="1.6"/><circle cx="88" cy="64" r="10" fill="#f1f5f9"/>`;
        else if (tp === 'multiloc_liso') inner = `<circle cx="98" cy="72" r="30" fill="#060a12" stroke="#cbd5e1" stroke-width="1.6"/><path d="M70,72 L126,72 M98,44 L98,100" stroke="#94a3b8" stroke-width="1.4"/>`;
        else if (tp === 'papilar_1_3') inner = `<circle cx="98" cy="72" r="30" fill="#060a12" stroke="#f59e0b" stroke-width="1.8"/><path d="M88,100 L94,84 L100,100 M108,96 L111,83 L117,93" fill="#cbd5e1"/>`;
        else if (tp === 'solido_liso' || tp === 'alto_risco') inner = `<path d="M66,52 Q98,32 130,54 Q142,84 116,102 Q80,106 60,84 Z" fill="#475569" stroke="#ef4444" stroke-width="2"/>`;
        setPacsSvg('orPreview', 'USG-B · ANEXO', `<path d="M24,14 L172,14 L190,136 L6,136 Z" fill="url(#usgCone_orPreview)"/>${inner}`, [`Padrão: <b>${document.getElementById('orType').selectedOptions[0].text.split(' (')[0]}</b>`]);
      }

      if (document.getElementById('biPreviewSvg')) {
        const cat = document.getElementById('biAchado').value.split('|')[0];
        let shape = `<ellipse cx="98" cy="72" rx="28" ry="20" fill="#94a3b8" opacity="0.7" stroke="#e2e8f0" stroke-width="1.5"/>`;
        if (cat === '5' || cat === '6') shape = `<path d="M98,38 L104,54 L124,49 L112,66 L130,77 L110,83 L118,102 L99,90 L88,105 L84,86 L65,88 L78,72 L62,59 L82,56 Z" fill="#cbd5e1" opacity="0.85" stroke="#ef4444" stroke-width="1.5"/><circle cx="94" cy="68" r="1.4" fill="#fff"/><circle cx="103" cy="74" r="1.4" fill="#fff"/>`;
        else if (cat.startsWith('4')) shape = `<path d="M72,54 Q98,42 122,56 Q130,82 112,96 Q84,102 68,82 Z" fill="#94a3b8" opacity="0.75" stroke="#f59e0b" stroke-width="1.8"/>`;
        setPacsSvg('biPreview', `MAMA · BI-RADS ${cat}`, shape, [`Categoria: <b>${cat}</b>`, `Modalidade: <b>${document.getElementById('biMod').value}</b>`]);
      }

      if (document.getElementById('flPreviewSvg')) {
        const tp = document.getElementById('flTipo').value, dm = document.getElementById('flDiam').value;
        const r = dm === 'lt6' ? 8 : (dm === '6_8' ? 14 : 20);
        let nod = `<circle cx="98" cy="72" r="${r}" fill="#f1f5f9"/>`;
        if (tp === 'solido_mult') nod = `<circle cx="88" cy="68" r="${r}" fill="#f1f5f9"/><circle cx="122" cy="54" r="6" fill="#cbd5e1"/><circle cx="68" cy="92" r="5" fill="#cbd5e1"/>`;
        else if (tp === 'ggn') nod = `<circle cx="98" cy="72" r="${r + 4}" fill="#94a3b8" opacity="0.45" stroke="#cbd5e1" stroke-dasharray="2 2"/>`;
        else if (tp === 'part_solid') nod = `<circle cx="98" cy="72" r="${r + 5}" fill="#94a3b8" opacity="0.45"/><circle cx="98" cy="72" r="${Math.max(4, r * 0.52)}" fill="#f8fafc"/>`;
        setPacsSvg('flPreview', 'TC · PULMÃO', `<ellipse cx="98" cy="72" rx="74" ry="54" fill="#080c14" stroke="#334155" stroke-width="1.4"/>${nod}`, [`Tipo: <b>${tp}</b>`, `Diâm: <b>${dm}</b>`]);
      }

      if (document.getElementById('lrPulmPreviewSvg')) {
        const tp = document.getElementById('lrPulmType').value, sz = num('lrPulmSize');
        const r = Number.isFinite(sz) && sz > 0 ? Math.min(26, Math.max(7, sz * 1.3)) : 12;
        let nod = `<text x="98" y="75" text-anchor="middle" fill="#10b981" font-size="9" font-family="monospace">NEGATIVO</text>`;
        if (tp === 'solid') nod = `<circle cx="98" cy="72" r="${r}" fill="#f8fafc"/>`;
        else if (tp === 'ggn') nod = `<circle cx="98" cy="72" r="${r}" fill="#94a3b8" opacity="0.45" stroke="#cbd5e1" stroke-dasharray="2 2"/>`;
        else if (tp === 'part_solid') nod = `<circle cx="98" cy="72" r="${r}" fill="#94a3b8" opacity="0.45"/><circle cx="98" cy="72" r="${r * 0.55}" fill="#f8fafc"/>`;
        setPacsSvg('lrPulmPreview', 'LDCT · PULMÃO', `<ellipse cx="98" cy="72" rx="74" ry="54" fill="#080c14" stroke="#334155" stroke-width="1.4"/>${nod}`, [`Tipo: <b>${tp}</b>`]);
      }

      if (document.getElementById('aspPreviewSvg')) {
        const isLeft = document.getElementById('aspSide').value === 'esquerdo';
        const checked = Array.from(document.querySelectorAll('.asp-chk:checked')).map(el => el.value.split(' ')[0]);
        const cOn = k => checked.includes(k) ? '#ef4444' : '#334155';
        const gSlice = `
          <ellipse cx="48" cy="72" rx="38" ry="48" fill="#1f2937" stroke="#e2e8f0" stroke-width="2.2"/>
          <line x1="48" y1="25" x2="48" y2="119" stroke="#64748b" stroke-width="1"/>
          <path d="M18,46 Q29,34 43,36 L40,51 L22,55 Z" fill="${cOn('M1')}" opacity="0.9"/>
          <path d="M13,60 L24,60 L24,82 L13,82 Z" fill="${cOn('M2')}" opacity="0.9"/>
          <path d="M16,88 L28,85 L43,108 Q26,110 16,88 Z" fill="${cOn('M3')}" opacity="0.9"/>
          <rect x="26" y="62" width="5" height="19" rx="2" fill="${cOn('I')}"/>
          <ellipse cx="36" cy="69" rx="5" ry="9" fill="${cOn('L')}"/>
          <circle cx="42" cy="55" r="4" fill="${cOn('C')}"/>
          <path d="M41,62 L45,71 L41,80" fill="none" stroke="${cOn('IC')}" stroke-width="2.6"/>
        `;
        const sSlice = `
          <ellipse cx="144" cy="72" rx="36" ry="46" fill="#1f2937" stroke="#e2e8f0" stroke-width="2.2"/>
          <line x1="144" y1="27" x2="144" y2="117" stroke="#64748b" stroke-width="1"/>
          <path d="M114,47 Q125,35 139,37 L137,53 L118,56 Z" fill="${cOn('M4')}" opacity="0.9"/>
          <path d="M110,61 L125,61 L125,83 L110,83 Z" fill="${cOn('M5')}" opacity="0.9"/>
          <path d="M113,89 L126,86 L139,107 Q124,109 113,89 Z" fill="${cOn('M6')}" opacity="0.9"/>
        `;
        setPacsSvg('aspPreview', 'TC · ASPECTS', `
          <g ${isLeft ? 'transform="translate(96,0) scale(-1,1)"' : ''}>${gSlice}</g>
          <g ${isLeft ? 'transform="translate(288,0) scale(-1,1)"' : ''}>${sSlice}</g>
          <text x="48" y="134" text-anchor="middle" fill="#7dd3fc" font-size="6.8" font-family="monospace">GANGLIONAR</text>
          <text x="144" y="134" text-anchor="middle" fill="#6ee7b7" font-size="6.8" font-family="monospace">M4 · M5 · M6</text>
        `, [`Escore: <b>${10 - checked.length}/10</b>`, `Marcadas: <b>${checked.length ? checked.join(', ') : 'Nenhuma'}</b>`]);
      }

      if (document.getElementById('grafPreviewSvg')) {
        const a = num('grafAlfa'), b = num('grafBeta');
        const alfa = Number.isFinite(a) && a > 0 ? a : 62, beta = Number.isFinite(b) && b > 0 ? b : 52;
        const col = alfa >= 60 ? '#10b981' : (alfa >= 50 ? '#f59e0b' : '#ef4444');
        const radA = ((90 - Math.min(85, Math.max(25, alfa))) * Math.PI) / 180;
        const ax = 104 - Math.cos(radA) * 50, ay = 72 + Math.sin(radA) * 50;
        const radB = ((Math.min(100, Math.max(30, beta))) * Math.PI) / 180;
        const bx = 104 + Math.sin(radB) * 42, by = 72 - Math.cos(radB) * 42;
        const shift = alfa < 43 ? -14 : (alfa < 50 ? -7 : 0);
        setPacsSvg('grafPreview', 'USG · GRAF', `
          <rect width="196" height="142" fill="url(#usgCone_grafPreview)"/>
          <circle cx="${78 + shift}" cy="86" r="22" fill="#111827" stroke="#94a3b8" stroke-dasharray="3 2"/>
          <line x1="104" y1="18" x2="104" y2="128" stroke="#f8fafc" stroke-width="2.4"/>
          <line x1="104" y1="72" x2="${ax.toFixed(1)}" y2="${ay.toFixed(1)}" stroke="${col}" stroke-width="2.4"/>
          <line x1="104" y1="72" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="3 2"/>
          <text x="14" y="30" fill="${col}" font-size="8.5" font-family="monospace" font-weight="bold">α = ${Number.isFinite(a) ? a + '°' : 'ref 62°'}</text>
          <text x="14" y="42" fill="#fbbf24" font-size="8.5" font-family="monospace">β = ${Number.isFinite(b) ? b + '°' : 'ref 52°'}</text>
        `, [`α: <b>${Number.isFinite(a) ? a + '°' : '—'}</b>`, `β: <b>${Number.isFinite(b) ? b + '°' : '—'}</b>`]);
      }

      if (document.getElementById('pilPreviewSvg')) {
        const m = num('pilMusc'), c = num('pilComp');
        setPacsSvg('pilPreview', 'USG · PILORO', `
          <rect width="196" height="142" fill="url(#usgCone_pilPreview)"/>
          <rect x="44" y="46" width="108" height="50" rx="14" fill="#0b101d" stroke="#cbd5e1" stroke-width="1.4"/>
          <rect x="46" y="48" width="104" height="13" rx="5" fill="#1e293b"/>
          <rect x="46" y="81" width="104" height="13" rx="5" fill="#1e293b"/>
          <line x1="50" y1="71" x2="146" y2="71" stroke="#e2e8f0" stroke-width="2" stroke-dasharray="4 2"/>
          <line x1="98" y1="46" x2="98" y2="61" stroke="#38bdf8" stroke-width="1.8"/>
          <line x1="44" y1="106" x2="152" y2="106" stroke="#f59e0b" stroke-width="1.8"/>
          <text x="98" y="122" text-anchor="middle" fill="#fbbf24" font-size="7.5" font-family="monospace">Canal ≥15mm · Músculo ≥3mm</text>
        `, [`Músculo: <b>${Number.isFinite(m) ? fmt(m,1)+'mm' : '—'}</b>`, `Canal: <b>${Number.isFinite(c) ? fmt(c,1)+'mm' : '—'}</b>`]);
      }

      if (document.getElementById('ftPreviewSvg')) {
        setPacsSvg('ftPreview', 'RX · PÉ CARGA', `
          <line x1="68" y1="120" x2="68" y2="48" stroke="#cbd5e1" stroke-width="9" stroke-linecap="round"/>
          <line x1="68" y1="48" x2="90" y2="18" stroke="#e2e8f0" stroke-width="8" stroke-linecap="round"/>
          <line x1="96" y1="120" x2="96" y2="46" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/>
          <line x1="68" y1="122" x2="68" y2="20" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="3 2"/>
          <line x1="68" y1="48" x2="92" y2="16" stroke="#f59e0b" stroke-width="1.6"/>
          <text x="118" y="42" fill="#fbbf24" font-size="7.5" font-family="monospace">HVA &lt;15°</text>
          <text x="118" y="62" fill="#7dd3fc" font-size="7.5" font-family="monospace">IMA &lt;9°</text>
          <text x="118" y="82" fill="#6ee7b7" font-size="7.5" font-family="monospace">Meary 0±4°</text>
        `, [`HVA: <b>&lt;15°</b>`, `IMA: <b>&lt;9°</b>`, `Pitch: <b>20–30°</b>`]);
      }

      if (document.getElementById('shPreviewSvg')) {
        const D = num('shD'), d = num('shLoss') || 0;
        setPacsSvg('shPreview', 'TC/RM · GLENOIDE', `
          <circle cx="94" cy="76" r="36" fill="url(#ctSoft_shPreview)" stroke="#e2e8f0" stroke-width="1.8"/>
          <path d="M118,48 L118,104 L132,104 L132,48 Z" fill="#03060c"/>
          <line x1="118" y1="48" x2="118" y2="104" stroke="#ef4444" stroke-width="2.2"/>
          <line x1="58" y1="76" x2="118" y2="76" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="3 2"/>
          <text x="88" y="70" text-anchor="middle" fill="#7dd3fc" font-size="7.5" font-family="monospace">GT = 0,83D − d</text>
        `, [`D: <b>${Number.isFinite(D) ? fmt(D,1)+'mm' : '—'}</b>`, `Perda d: <b>${fmt(d,1)}mm</b>`]);
      }

      if (document.getElementById('spPreviewSvg')) {
        const g = document.getElementById('spSchizas').value.split('|')[0];
        const csf = (g === 'A' || g === 'B') ? '#cbd5e1' : '#334155';
        const rad = g === 'A' ? 24 : (g === 'B' ? 19 : (g === 'C' ? 13 : 9));
        setPacsSvg('spPreview', 'RM · T2 AXIAL', `
          <ellipse cx="98" cy="72" rx="46" ry="34" fill="#1e293b" stroke="#64748b" stroke-width="1.5"/>
          <circle cx="98" cy="72" r="${rad}" fill="${csf}" stroke="#38bdf8" stroke-width="1.6"/>
          <circle cx="94" cy="74" r="2.2" fill="#0f172a"/><circle cx="102" cy="74" r="2.2" fill="#0f172a"/><circle cx="98" cy="68" r="2.2" fill="#0f172a"/>
          <text x="98" y="122" text-anchor="middle" fill="#7dd3fc" font-size="7.5" font-family="monospace">SACO DURAL · SCHIZAS ${g}</text>
        `, [`Schizas: <b>Grau ${g}</b>`]);
      }
    }

    /* ==========================================================================
       MSK REORGANIZADO — CALCULADORAS & ESQUEMAS "ONDE E COMO MEDIR" (PACS)
       ========================================================================== */
    const mskSchemeState = {
      patHeight: 'is',
      patInstab: 'tttg',
      hip: 'alfa',
      foot: 'ap',
      calc: 'bohler',
      shoulder: 'gt',
      spineAlign: 'tp',
      spineSten: 'schizas'
    };

    function setMskSchemeTab(group, tab, evt) {
      if (evt) evt.stopPropagation();
      mskSchemeState[group] = tab;
      document.querySelectorAll(`.msk-stab[data-group="${group}"]`).forEach(b => {
        b.classList.toggle('active', b.dataset.tab === tab);
      });
      renderAllMskGuides();
    }

    function paintMskViewport(baseId, modLabel, bodySvg, chips, howtoSteps) {
      const svgBox = document.getElementById(baseId + 'Svg');
      const chipsBox = document.getElementById(baseId + 'Chips');
      const howtoBox = document.getElementById(baseId + 'Howto');
      if (!svgBox) return;
      svgBox.innerHTML = `<svg viewBox="0 0 244 168" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="bg_${baseId}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0b1322"/><stop offset="100%" stop-color="#03060c"/>
          </linearGradient>
          <linearGradient id="bn_${baseId}" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#cbd5e1"/><stop offset="25%" stop-color="#475569"/>
            <stop offset="75%" stop-color="#475569"/><stop offset="100%" stop-color="#cbd5e1"/>
          </linearGradient>
        </defs>
        <rect width="244" height="168" fill="url(#bg_${baseId})"/>
        ${bodySvg}
        <g stroke="#475569" stroke-width="0.7" opacity="0.55">
          <line x1="236" y1="24" x2="240" y2="24"/><line x1="237" y1="52" x2="240" y2="52"/>
          <line x1="236" y1="80" x2="240" y2="80"/><line x1="237" y1="108" x2="240" y2="108"/>
          <line x1="236" y1="136" x2="240" y2="136"/>
        </g>
        <text x="8" y="14" fill="#64748b" font-size="8" font-family="monospace" font-weight="700">${modLabel}</text>
      </svg>`;
      if (chipsBox) chipsBox.innerHTML = (chips || []).map(c => `<span class="usg-chip">${c}</span>`).join('');
      if (howtoBox) howtoBox.innerHTML = (howtoSteps || []).map(s => `<li>${s}</li>`).join('');
    }

    // --- 1. JOELHO: ALTURA PATELAR ---

    function _renderMskBaseGuides() {
      // 1. Altura Patelar (Sagital)
      if (document.getElementById('mskPatHeightSvg')) {
        const tab = mskSchemeState.patHeight;
        const baseBones = `
          <path d="M126,16 L168,16 L168,78 C168,94 146,102 126,96 C110,90 110,68 126,56 Z" fill="url(#bn_mskPatHeight)" stroke="#94a3b8" stroke-width="1.4"/>
          <path d="M114,106 L176,106 L172,158 L118,158 L116,132 L104,126 L112,114 Z" fill="url(#bn_mskPatHeight)" stroke="#94a3b8" stroke-width="1.4"/>
          <path d="M74,40 C86,36 96,52 94,74 C92,88 80,92 72,82 C66,70 66,46 74,40 Z" fill="url(#bn_mskPatHeight)" stroke="#e2e8f0" stroke-width="1.6"/>
        `;
        if (tab === 'is') {
          paintMskViewport('mskPatHeight', 'RM/RX · INSALL-SALVATI', baseBones + `
            <line x1="80" y1="42" x2="77" y2="86" stroke="#38bdf8" stroke-width="2.2"/>
            <circle cx="80" cy="42" r="2.8" fill="#38bdf8"/><circle cx="77" cy="86" r="2.8" fill="#38bdf8"/>
            <line x1="77" y1="86" x2="106" y2="126" stroke="#f59e0b" stroke-width="2.4" stroke-dasharray="3 2"/>
            <circle cx="106" cy="126" r="2.8" fill="#f59e0b"/>
            <text x="20" y="64" fill="#38bdf8" font-size="9" font-family="monospace" font-weight="bold">LP (Patela)</text>
            <text x="16" y="114" fill="#fbbf24" font-size="9" font-family="monospace" font-weight="bold">LT (Tendão)</text>
            <text x="112" y="132" fill="#fbbf24" font-size="7.5" font-family="monospace">TAT</text>
          `, ['Fórmula: <b>LT ÷ LP</b>', 'Normal: <b>0,8 – 1,2</b>'], [
            '<strong>LP (azul):</strong> maior eixo diagonal da patela (polo superior ao polo inferior).',
            '<strong>LT (âmbar):</strong> polo inferior da patela (superfície profunda) até a tuberosidade anterior da tíbia (TAT).'
          ]);
        } else {
          paintMskViewport('mskPatHeight', 'RM/RX · CATON-DESCHAMPS', baseBones + `
            <line x1="92" y1="48" x2="88" y2="80" stroke="#38bdf8" stroke-width="2.4"/>
            <circle cx="92" cy="48" r="2.8" fill="#38bdf8"/><circle cx="88" cy="80" r="2.8" fill="#38bdf8"/>
            <line x1="88" y1="80" x2="114" y2="106" stroke="#10b981" stroke-width="2.4" stroke-dasharray="3 2"/>
            <circle cx="114" cy="106" r="2.8" fill="#10b981"/>
            <text x="14" y="66" fill="#38bdf8" font-size="9" font-family="monospace" font-weight="bold">AP (Artic.)</text>
            <text x="14" y="102" fill="#34d399" font-size="9" font-family="monospace" font-weight="bold">AT (Platô)</text>
          `, ['Fórmula: <b>AT ÷ AP</b>', 'Normal: <b>0,6 – 1,2</b>'], [
            '<strong>AP (azul):</strong> comprimento da superfície articular cartilaginosa da patela.',
            '<strong>AT (verde):</strong> borda inferior da superfície articular da patela até o ângulo anterossuperior do platô tibial.'
          ]);
        }
      }

      // 2. Instabilidade Patelofemoral (Axial)
      if (document.getElementById('mskPatInstabSvg')) {
        const tab = mskSchemeState.patInstab;
        const trochlea = `<path d="M58,86 C54,54 88,52 104,64 C114,72 128,72 140,62 C156,50 190,54 186,86 C184,118 164,128 148,122 C134,116 112,116 96,122 C80,128 60,118 58,86 Z" fill="url(#bn_mskPatInstab)" stroke="#94a3b8" stroke-width="1.4"/>`;
        if (tab === 'tttg') {
          paintMskViewport('mskPatInstab', 'TC/RM · TT-TG (2 CORTES)', trochlea + `
            <line x1="42" y1="124" x2="202" y2="124" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 2"/>
            <line x1="120" y1="70" x2="120" y2="124" stroke="#38bdf8" stroke-width="2"/>
            <circle cx="120" cy="70" r="3" fill="#38bdf8"/>
            <line x1="150" y1="30" x2="150" y2="124" stroke="#ef4444" stroke-width="2"/>
            <circle cx="150" cy="30" r="3.5" fill="#ef4444"/>
            <line x1="120" y1="46" x2="150" y2="46" stroke="#f59e0b" stroke-width="2.4"/>
            <text x="135" y="40" text-anchor="middle" fill="#fbbf24" font-size="9" font-family="monospace" font-weight="bold">TT-TG</text>
            <text x="162" y="33" fill="#fca5a5" font-size="8" font-family="monospace">TAT</text>
            <text x="122" y="138" text-anchor="middle" fill="#cbd5e1" font-size="7.5" font-family="monospace">Linha Bicondilar Posterior</text>
          `, ['Normal: <b>&lt; 15 mm</b>', 'Patológico: <b>&gt; 20 mm</b>'], [
            '<strong>1)</strong> Traçar a linha bicondilar posterior (tracejada).',
            '<strong>2)</strong> Perpendicular do ponto mais profundo da tróclea (azul) e perpendicular do centro da TAT (vermelha, sobreposta). Medir a distância entre elas.'
          ]);
        } else if (tab === 'sulco') {
          paintMskViewport('mskPatInstab', 'TC/RM · SULCO TROCLEAR', trochlea + `
            <line x1="88" y1="54" x2="122" y2="71" stroke="#38bdf8" stroke-width="2.2"/>
            <line x1="158" y1="53" x2="122" y2="71" stroke="#38bdf8" stroke-width="2.2"/>
            <path d="M106,63 Q122,52 138,63" fill="none" stroke="#f59e0b" stroke-width="2"/>
            <text x="122" y="42" text-anchor="middle" fill="#fbbf24" font-size="9.5" font-family="monospace" font-weight="bold">Ângulo &lt; 145°</text>
          `, ['Normal: <b>&lt; 145°</b>', 'Displasia: <b>≥ 145°</b>'], [
            'Medido no corte axial onde os côndilos femorais são mais proeminentes (~3 cm acima da linha articular).',
            'Ângulo entre as facetas trocleares medial e lateral convergindo no fundo do sulco.'
          ]);
        } else {
          paintMskViewport('mskPatInstab', 'TC/RM · PATELLAR TILT', trochlea + `
            <path d="M88,38 C108,24 144,20 156,34 C144,48 112,50 88,38 Z" fill="#64748b" stroke="#e2e8f0" stroke-width="1.5"/>
            <line x1="72" y1="44" x2="176" y2="28" stroke="#f59e0b" stroke-width="2"/>
            <line x1="46" y1="124" x2="198" y2="124" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="4 2"/>
            <line x1="72" y1="44" x2="176" y2="44" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="3 2"/>
            <text x="182" y="38" fill="#fbbf24" font-size="9" font-family="monospace" font-weight="bold">&lt; 20°</text>
          `, ['Normal: <b>&lt; 20°</b>', 'Alterado: <b>≥ 20°</b>'], [
            'Ângulo formado entre o maior eixo transverso da patela (âmbar) e a linha bicondilar posterior (azul).',
            'Valores ≥ 20° indicam inclinação lateral excessiva da patela.'
          ]);
        }
      }

      // 3. Kellgren-Lawrence (Joelho AP)
      if (document.getElementById('mskKlSvg')) {
        const g = parseInt((document.getElementById('knKl')?.value || '2').split('|')[0], 10);
        const gap = g <= 1 ? 16 : (g === 2 ? 12 : (g === 3 ? 6 : 2));
        const ost = g >= 2 ? `<path d="M62,74 L48,78 L62,82 M182,74 L196,78 L182,82" fill="#f59e0b"/>` : '';
        const scl = g >= 3 ? `<rect x="64" y="${78 + gap}" width="116" height="5" fill="#f8fafc" opacity="0.85"/>` : '';
        paintMskViewport('mskKl', `RX CARGA · KL GRAU ${g}`, `
          <path d="M74,18 L170,18 L182,76 C176,82 146,82 132,74 L112,74 C98,82 68,82 62,76 Z" fill="url(#bn_mskKl)" stroke="#cbd5e1" stroke-width="1.5"/>
          <path d="M62,${78 + gap} L182,${78 + gap} L172,150 L72,150 Z" fill="url(#bn_mskKl)" stroke="#cbd5e1" stroke-width="1.5"/>
          ${ost}${scl}
          <line x1="122" y1="74" x2="122" y2="${78 + gap}" stroke="#38bdf8" stroke-width="2"/>
        `, [`Grau: <b>KL ${g}</b>`, `Espaço: <b>${g <= 1 ? 'Preservado' : (g === 2 ? 'Discreto' : (g === 3 ? 'Reduzido' : 'Obliteração'))}</b>`], [
          'Avaliar em RX AP com carga bilateral (ou incidência de Rosenberg a 45° de flexão).',
          'Observar progressão: osteófitos marginais (âmbar), redução do espaço articular (azul) e esclerose subcondral.'
        ]);
      }

      // 4. Quadril (Alfa & Wiberg)
      if (document.getElementById('mskHipNewSvg')) {
        const tab = mskSchemeState.hip;
        if (tab === 'alfa') {
          paintMskViewport('mskHipNew', 'RM/TC · ÂNGULO ALFA (CAM)', `
            <path d="M36,126 L92,88 C86,58 112,34 142,40 C172,46 184,78 168,104 C156,122 134,126 116,118 L70,152 Z" fill="url(#bn_mskHipNew)" stroke="#cbd5e1" stroke-width="1.5"/>
            <circle cx="134" cy="78" r="36" fill="none" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="3 2"/>
            <line x1="56" y1="130" x2="134" y2="78" stroke="#38bdf8" stroke-width="2"/>
            <line x1="134" y1="78" x2="104" y2="57" stroke="#ef4444" stroke-width="2.2"/>
            <circle cx="134" cy="78" r="3" fill="#38bdf8"/><circle cx="104" cy="57" r="3.2" fill="#ef4444"/>
            <text x="150" y="138" fill="#fca5a5" font-size="8.5" font-family="monospace" font-weight="bold">α &lt; 55° normal</text>
          `, ['Plano: <b>Axial oblíquo do colo</b>', 'Corte: <b>≥ 55° = CAM</b>'], [
            '<strong>1)</strong> Ajustar um círculo perfeito (azul) à cabeça femoral e traçar o eixo central do colo até o centro.',
            '<strong>2)</strong> Traçar a segunda linha (vermelha) do centro até o ponto onde a cortical anterior do colo sai do círculo.'
          ]);
        } else {
          paintMskViewport('mskHipNew', 'RX AP · WIBERG (LCE)', `
            <path d="M62,24 C104,24 144,36 168,62 L152,66 C134,48 102,46 86,62 L70,118 L52,118 Z" fill="url(#bn_mskHipNew)" stroke="#94a3b8" stroke-width="1.4"/>
            <circle cx="118" cy="84" r="30" fill="url(#bn_mskHipNew)" stroke="#e2e8f0" stroke-width="1.5"/>
            <line x1="118" y1="22" x2="118" y2="146" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="3 2"/>
            <line x1="118" y1="84" x2="154" y2="62" stroke="#10b981" stroke-width="2.2"/>
            <circle cx="118" cy="84" r="3" fill="#38bdf8"/><circle cx="154" cy="62" r="3" fill="#10b981"/>
            <text x="134" y="42" fill="#34d399" font-size="8.5" font-family="monospace" font-weight="bold">25°–40°</text>
          `, ['Normal: <b>25° – 40°</b>', 'Displasia: <b>&lt; 20°</b>'], [
            '<strong>1)</strong> Traçar linha vertical (azul) passando pelo centro da cabeça femoral, perpendicular à linha das lágrimas/isquiática.',
            '<strong>2)</strong> Traçar linha (verde) do centro da cabeça até a borda lateral do teto acetabular (sourcil).'
          ]);
        }
      }

      // 5. Pé (AP Carga & Perfil Carga)
      if (document.getElementById('mskFootSvg')) {
        const tab = mskSchemeState.foot;
        if (tab === 'ap') {
          paintMskViewport('mskFoot', 'RX PÉ AP · COM CARGA', `
            <line x1="90" y1="146" x2="90" y2="68" stroke="#94a3b8" stroke-width="11" stroke-linecap="round"/>
            <line x1="90" y1="64" x2="116" y2="24" stroke="#cbd5e1" stroke-width="9" stroke-linecap="round"/>
            <line x1="126" y1="146" x2="118" y2="62" stroke="#64748b" stroke-width="7" stroke-linecap="round"/>
            <line x1="90" y1="150" x2="90" y2="22" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="3 2"/>
            <line x1="90" y1="66" x2="120" y2="20" stroke="#f59e0b" stroke-width="2"/>
            <line x1="126" y1="150" x2="116" y2="54" stroke="#10b981" stroke-width="1.8"/>
            <text x="148" y="44" fill="#fbbf24" font-size="9" font-family="monospace" font-weight="bold">HVA &lt; 15°</text>
            <text x="148" y="106" fill="#34d399" font-size="9" font-family="monospace" font-weight="bold">IMA &lt; 9°</text>
          `, ['HVA: <b>1º MTT × Falange</b>', 'IMA: <b>1º MTT × 2º MTT</b>'], [
            '<strong>HVA (âmbar/azul):</strong> ângulo entre o eixo diafisário do 1º metatarso e o eixo da falange proximal do hálux.',
            '<strong>IMA (azul/verde):</strong> ângulo entre os eixos diafisários do 1º e do 2º metatarsos (sempre em RX com carga).'
          ]);
        } else {
          paintMskViewport('mskFoot', 'RX PÉ PERFIL · COM CARGA', `
            <path d="M36,112 L94,104 L96,136 L38,142 Z" fill="url(#bn_mskFoot)" stroke="#cbd5e1" stroke-width="1.4"/>
            <path d="M58,82 L106,82 L102,102 L58,104 Z" fill="#64748b" stroke="#cbd5e1" stroke-width="1.3"/>
            <line x1="112" y1="98" x2="196" y2="128" stroke="#94a3b8" stroke-width="10" stroke-linecap="round"/>
            <line x1="22" y1="146" x2="222" y2="146" stroke="#64748b" stroke-width="1.4"/>
            <line x1="38" y1="142" x2="124" y2="128" stroke="#10b981" stroke-width="2"/>
            <line x1="56" y1="90" x2="132" y2="104" stroke="#38bdf8" stroke-width="2"/>
            <line x1="110" y1="98" x2="202" y2="130" stroke="#f59e0b" stroke-width="2" stroke-dasharray="3 2"/>
            <text x="150" y="76" fill="#fbbf24" font-size="8.5" font-family="monospace" font-weight="bold">Meary (0±4°)</text>
            <text x="134" y="140" fill="#34d399" font-size="8.5" font-family="monospace" font-weight="bold">Pitch (20–30°)</text>
          `, ['Meary: <b>Tálus × 1º MTT</b>', 'Pitch: <b>Calcâneo × Solo</b>'], [
            '<strong>Meary (azul/âmbar):</strong> eixo longitudinal do tálus vs. eixo do 1º metatarso (alinhados = 0° ± 4°).',
            '<strong>Calcaneal Pitch (verde/solo):</strong> tangente plantar do calcâneo em relação à linha horizontal do solo.'
          ]);
        }
      }

      // 6. Calcâneo (Böhler & Gissane)
      if (document.getElementById('mskCalcSvg')) {
        const tab = mskSchemeState.calc;
        const calcBone = `<path d="M40,86 L92,76 L124,62 L152,82 L192,74 L196,118 L142,130 L44,126 Z" fill="url(#bn_mskCalc)" stroke="#e2e8f0" stroke-width="1.6"/>`;
        if (tab === 'bohler') {
          paintMskViewport('mskCalc', 'RX CALCÂNEO · BÖHLER', calcBone + `
            <line x1="192" y1="74" x2="96" y2="56" stroke="#38bdf8" stroke-width="2"/>
            <line x1="124" y1="62" x2="40" y2="86" stroke="#f59e0b" stroke-width="2"/>
            <line x1="124" y1="62" x2="54" y2="48" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="3 2"/>
            <circle cx="192" cy="74" r="3" fill="#38bdf8"/><circle cx="124" cy="62" r="3.2" fill="#f59e0b"/><circle cx="40" cy="86" r="3" fill="#f59e0b"/>
            <text x="64" y="42" fill="#fbbf24" font-size="9" font-family="monospace" font-weight="bold">Böhler 20°–40°</text>
          `, ['Normal: <b>20° – 40°</b>', 'Fratura: <b>&lt; 20°</b>'], [
            '<strong>Linha 1 (azul):</strong> ponto mais alto do processo anterior até o ponto mais alto da faceta posterior.',
            '<strong>Linha 2 (âmbar):</strong> ponto mais alto da faceta posterior até o topo da tuberosidade posterior (medir ângulo complementar).'
          ]);
        } else {
          paintMskViewport('mskCalc', 'RX CALCÂNEO · GISSANE', calcBone + `
            <line x1="124" y1="62" x2="152" y2="82" stroke="#10b981" stroke-width="2.4"/>
            <line x1="152" y1="82" x2="192" y2="74" stroke="#10b981" stroke-width="2.4"/>
            <circle cx="152" cy="82" r="3.4" fill="#ef4444"/>
            <path d="M138,72 Q154,64 170,78" fill="none" stroke="#f59e0b" stroke-width="2"/>
            <text x="154" y="50" text-anchor="middle" fill="#fbbf24" font-size="9" font-family="monospace" font-weight="bold">Gissane 120°–145°</text>
          `, ['Normal: <b>120° – 145°</b>', 'Colapso: <b>&gt; 145°</b>'], [
            'Traçar as duas linhas (verdes) acompanhando as vertentes descendente e ascendente da superfície superior do calcâneo no seio do tarso.',
            'O vértice (vermelho) fica no ângulo crucial sob o processo lateral do tálus.'
          ]);
        }
      }

      // 7. Ombro (Glenoid Track & Patte)
      if (document.getElementById('mskShoulderSvg')) {
        const tab = mskSchemeState.shoulder;
        if (tab === 'gt') {
          paintMskViewport('mskShoulder', 'TC/RM · GLENOID TRACK', `
            <circle cx="116" cy="90" r="44" fill="#1e293b" stroke="#94a3b8" stroke-width="1.6"/>
            <rect x="142" y="44" width="22" height="92" fill="#060a12"/>
            <circle cx="116" cy="90" r="44" fill="none" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="3 2"/>
            <line x1="142" y1="54" x2="142" y2="126" stroke="#ef4444" stroke-width="2.4"/>
            <line x1="72" y1="90" x2="160" y2="90" stroke="#38bdf8" stroke-width="1.8"/>
            <line x1="142" y1="106" x2="160" y2="106" stroke="#ef4444" stroke-width="2.4"/>
            <text x="104" y="84" text-anchor="middle" fill="#7dd3fc" font-size="8.5" font-family="monospace" font-weight="bold">D (círculo)</text>
            <text x="172" y="109" fill="#fca5a5" font-size="8.5" font-family="monospace" font-weight="bold">d</text>
          `, ['Fórmula: <b>GT = 0,83D − d</b>', 'Off-track: <b>HSI &gt; GT</b>'], [
            '<strong>D (azul):</strong> diâmetro do círculo perfeito ajustado aos 2/3 inferiores da glenoide (visão en face).',
            '<strong>d (vermelho):</strong> largura da perda óssea anterior; comparar GT com o intervalo de Hill-Sachs (HSI).'
          ]);
        } else {
          paintMskViewport('mskShoulder', 'RM CORONAL · PATTE', `
            <circle cx="152" cy="96" r="34" fill="url(#bn_mskShoulder)" stroke="#cbd5e1" stroke-width="1.5"/>
            <path d="M52,58 L98,74 L98,122 L52,134 Z" fill="#334155" stroke="#94a3b8" stroke-width="1.4"/>
            <path d="M56,56 Q104,48 168,66" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/>
            <line x1="168" y1="42" x2="168" y2="82" stroke="#10b981" stroke-width="1.4" stroke-dasharray="2 2"/>
            <line x1="138" y1="42" x2="138" y2="82" stroke="#f59e0b" stroke-width="1.4" stroke-dasharray="2 2"/>
            <line x1="102" y1="42" x2="102" y2="82" stroke="#ef4444" stroke-width="1.4" stroke-dasharray="2 2"/>
            <text x="168" y="36" text-anchor="middle" fill="#34d399" font-size="8" font-family="monospace">P1</text>
            <text x="138" y="36" text-anchor="middle" fill="#fbbf24" font-size="8" font-family="monospace">P2</text>
            <text x="102" y="36" text-anchor="middle" fill="#fca5a5" font-size="8" font-family="monospace">P3</text>
          `, ['P1: <b>Tubérculo</b>', 'P2: <b>Cabeça</b>', 'P3: <b>Glenoide</b>'], [
            'Avaliado no plano coronal oblíquo (RM): posição do coto retraído do supraespinal.',
            '<strong>Patte 1:</strong> próximo à inserção; <strong>Patte 2:</strong> nível da cabeça umeral; <strong>Patte 3:</strong> nível da glenoide.'
          ]);
        }
      }

      // 8. Coluna: Torg-Pavlov & Meyerding
      if (document.getElementById('mskSpineAlignSvg')) {
        const tab = mskSchemeState.spineAlign;
        if (tab === 'tp') {
          paintMskViewport('mskSpineAlign', 'RX CERVICAL · TORG-PAVLOV', `
            <rect x="64" y="48" width="54" height="62" rx="4" fill="url(#bn_mskSpineAlign)" stroke="#e2e8f0" stroke-width="1.5"/>
            <path d="M164,54 L188,68 L188,92 L164,104 Z" fill="#475569" stroke="#cbd5e1" stroke-width="1.5"/>
            <line x1="64" y1="79" x2="118" y2="79" stroke="#38bdf8" stroke-width="2.4"/>
            <line x1="118" y1="79" x2="164" y2="79" stroke="#f59e0b" stroke-width="2.4"/>
            <text x="91" y="70" text-anchor="middle" fill="#7dd3fc" font-size="8.5" font-family="monospace" font-weight="bold">Corpo</text>
            <text x="141" y="70" text-anchor="middle" fill="#fbbf24" font-size="8.5" font-family="monospace" font-weight="bold">Canal</text>
          `, ['Fórmula: <b>Canal ÷ Corpo</b>', 'Normal: <b>≥ 0,80</b>'], [
            '<strong>Canal (âmbar):</strong> ponto médio da parede posterior do corpo até o ponto mais próximo da linha espinolaminar.',
            '<strong>Corpo (azul):</strong> diâmetro AP do mesmo corpo vertebral no seu terço médio.'
          ]);
        } else {
          paintMskViewport('mskSpineAlign', 'RX/RM · MEYERDING (I–V)', `
            <rect x="76" y="34" width="76" height="40" rx="4" fill="url(#bn_mskSpineAlign)" stroke="#e2e8f0" stroke-width="1.5"/>
            <rect x="98" y="88" width="76" height="40" rx="4" fill="url(#bn_mskSpineAlign)" stroke="#cbd5e1" stroke-width="1.5"/>
            <line x1="117" y1="88" x2="117" y2="128" stroke="#64748b" stroke-dasharray="2 2"/>
            <line x1="136" y1="88" x2="136" y2="128" stroke="#64748b" stroke-dasharray="2 2"/>
            <line x1="155" y1="88" x2="155" y2="128" stroke="#64748b" stroke-dasharray="2 2"/>
            <line x1="152" y1="74" x2="152" y2="88" stroke="#ef4444" stroke-width="2"/>
            <line x1="174" y1="74" x2="174" y2="88" stroke="#38bdf8" stroke-width="2"/>
            <line x1="152" y1="81" x2="174" y2="81" stroke="#f59e0b" stroke-width="2.4"/>
            <text x="136" y="144" text-anchor="middle" fill="#94a3b8" font-size="7.5" font-family="monospace">25% · 50% · 75% · 100%</text>
          `, ['I: <b>&lt;25%</b>', 'II: <b>25–50%</b>', 'III: <b>50–75%</b>', 'IV: <b>75–100%</b>'], [
            'Dividir o platô superior da vértebra inferior em 4 quartos iguais (25% cada).',
            'Medir o deslocamento anterior da borda posterior da vértebra superior em relação à inferior (âmbar).'
          ]);
        }
      }

      // 9. Coluna Lombar: Schizas & Lee
      if (document.getElementById('mskSpineStenSvg')) {
        const tab = mskSchemeState.spineSten;
        if (tab === 'schizas') {
          const g = (document.getElementById('spSchizas')?.value || 'A').split('|')[0];
          const csf = (g === 'A' || g === 'B') ? '#cbd5e1' : '#334155';
          const rad = g === 'A' ? 28 : (g === 'B' ? 22 : (g === 'C' ? 15 : 10));
          paintMskViewport('mskSpineSten', `RM AXIAL T2 · SCHIZAS ${g}`, `
            <ellipse cx="122" cy="84" rx="56" ry="42" fill="#1e293b" stroke="#64748b" stroke-width="1.5"/>
            <circle cx="122" cy="84" r="${rad}" fill="${csf}" stroke="#38bdf8" stroke-width="1.8"/>
            <circle cx="116" cy="86" r="2.5" fill="#0f172a"/><circle cx="128" cy="86" r="2.5" fill="#0f172a"/><circle cx="122" cy="79" r="2.5" fill="#0f172a"/>
            ${g !== 'D' ? `<polygon points="112,118 132,118 122,126" fill="#f59e0b"/>` : ''}
          `, [`Grau: <b>Schizas ${g}</b>`], [
            'Avaliado no corte axial T2 no nível do disco intervertebral.',
            '<strong>A/B:</strong> raízes distinguíveis; <strong>C:</strong> sem líquor/raízes, com gordura epidural posterior (âmbar); <strong>D:</strong> sem gordura posterior.'
          ]);
        } else {
          const g = (document.getElementById('spLee')?.value || '0').split('|')[0];
          const fatCol = g === '0' ? '#fde68a' : (g === '1' ? '#f59e0b' : '#475569');
          paintMskViewport('mskSpineSten', `RM SAGITAL T1 · LEE ${g}`, `
            <path d="M88,36 C126,28 158,52 146,96 C138,124 106,136 92,118 C82,102 80,58 88,36 Z" fill="${fatCol}" opacity="0.75" stroke="#cbd5e1" stroke-width="1.6"/>
            <ellipse cx="118" cy="68" rx="${g === '3' ? 14 : 11}" ry="${g === '3' ? 6 : 10}" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          `, [`Grau: <b>Lee ${g}</b>`], [
            'Avaliado no plano sagital T1 (gordura perineural brilhante ao redor da raiz escura).',
            '<strong>0:</strong> gordura livre; <strong>1:</strong> obliteração em 2 direções; <strong>2:</strong> em 4 direções; <strong>3:</strong> deformidade da raiz.'
          ]);
        }
      }

      renderMskOrtSvg();
    }

    function renderMskOrtSvg() {
      const sysEl = document.getElementById('ortSys');
      if (!sysEl || !document.getElementById('mskOrtNewSvg')) return;
      const sys = sysEl.value;
      if (sys === 'neer') {
        paintMskViewport('mskOrtNew', 'RX/TC · NEER (4 PARTES)', `
          <circle cx="118" cy="54" r="24" fill="url(#bn_mskOrtNew)" stroke="#cbd5e1" stroke-width="1.5"/>
          <rect x="104" y="80" width="28" height="68" rx="4" fill="url(#bn_mskOrtNew)" stroke="#cbd5e1" stroke-width="1.5"/>
          <line x1="94" y1="74" x2="144" y2="78" stroke="#ef4444" stroke-width="2"/>
          <line x1="130" y1="36" x2="136" y2="76" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="3 2"/>
        `, ['4 segmentos: <b>Cabeça · TM · Tm · Diáfise</b>'], [
          'Um segmento só conta como "parte" deslocada se houver <strong>desvio &gt; 1 cm</strong> ou <strong>angulação &gt; 45°</strong>.'
        ]);
      } else if (sys === 'weber') {
        paintMskViewport('mskOrtNew', 'RX · DANIS-WEBER', `
          <rect x="84" y="24" width="46" height="98" rx="4" fill="url(#bn_mskOrtNew)" stroke="#cbd5e1" stroke-width="1.5"/>
          <rect x="138" y="24" width="16" height="114" rx="4" fill="url(#bn_mskOrtNew)" stroke="#cbd5e1" stroke-width="1.5"/>
          <line x1="74" y1="112" x2="178" y2="112" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="4 2"/>
          <text x="164" y="132" fill="#34d399" font-size="8" font-family="monospace">A (infra)</text>
          <text x="164" y="108" fill="#fbbf24" font-size="8" font-family="monospace">B (trans)</text>
          <text x="164" y="72" fill="#fca5a5" font-size="8" font-family="monospace">C (supra)</text>
        `, ['Referência: <b>Sindesmose (linha azul)</b>'], [
          'Relação do traço de fratura fibular com o nível da sindesmose tibiofibular distal (A abaixo, B no nível, C acima).'
        ]);
      } else if (sys === 'schatzker') {
        paintMskViewport('mskOrtNew', 'RX/TC · SCHATZKER', `
          <path d="M64,54 L180,54 L164,142 L80,142 Z" fill="url(#bn_mskOrtNew)" stroke="#cbd5e1" stroke-width="1.5"/>
          <line x1="154" y1="54" x2="168" y2="96" stroke="#f59e0b" stroke-width="2.2"/>
          <line x1="90" y1="54" x2="76" y2="98" stroke="#ef4444" stroke-width="2.2" stroke-dasharray="3 2"/>
        `, ['I–III: <b>Lateral</b>', 'IV: <b>Medial</b>', 'V–VI: <b>Bicondilar</b>'], [
          'I: cisalhamento lateral; II: cisalhamento + afundamento; III: afundamento puro; IV: medial; V: bicondilar; VI: dissociação metafisária.'
        ]);
      } else if (sys === 'outerbridge') {
        paintMskViewport('mskOrtNew', 'RM · OUTERBRIDGE', `
          <rect x="44" y="96" width="156" height="34" rx="4" fill="#475569" stroke="#cbd5e1" stroke-width="1.4"/>
          <rect x="44" y="68" width="156" height="28" rx="3" fill="#38bdf8" opacity="0.45" stroke="#38bdf8" stroke-width="1.4"/>
          <path d="M118,68 L122,92 L126,68" fill="#03060c" stroke="#ef4444" stroke-width="1.6"/>
        `, ['Grau I–IV: <b>Espessura cartilaginosa</b>'], [
          'I: alteração de sinal; II: fissura &lt; 50%; III: fissura &gt; 50% sem expor osso; IV: defeito total com exposição subcondral.'
        ]);
      } else {
        paintMskViewport('mskOrtNew', 'RM SAGITAL T2 · PFIRRMANN', `
          <rect x="74" y="28" width="96" height="36" rx="4" fill="#334155" stroke="#94a3b8"/>
          <rect x="74" y="102" width="96" height="36" rx="4" fill="#334155" stroke="#94a3b8"/>
          <rect x="78" y="68" width="88" height="28" rx="8" fill="#38bdf8" opacity="0.55" stroke="#7dd3fc" stroke-width="1.4"/>
        `, ['Graus I a V: <b>Sinal T2 &amp; Altura</b>'], [
          'I–II: disco brilhante/altura normal; III: cinza/altura normal ou leve ↓; IV: escuro/altura ↓; V: colapsado.'
        ]);
      }
    }


    /* ==========================================================================
       REVISÃO DE ESQUEMAS "ONDE E COMO MEDIR" (OMBRO + NEURO + TÓRAX + GERAL/ABD)
       ========================================================================== */
    let toraxGuideTab = 'apao';

    function setToraxGuideTab(tab, evt) {
      if (evt) evt.stopPropagation();
      toraxGuideTab = tab;
      document.querySelectorAll('.msk-stab[data-group="toraxIdx"]').forEach(b => {
        b.classList.toggle('active', b.dataset.tab === tab);
      });
      renderCrossSectionGuides();
    }

    function paintSectionGuide(prefix, modLabel, bodySvg, chips, steps, tabsHtml) {
      const svgBox = document.getElementById(prefix + 'Svg');
      const chipsBox = document.getElementById(prefix + 'Chips');
      if (!svgBox) return;

      const wrap = svgBox.closest('.usg-preview-wrap');
      if (wrap) wrap.classList.add('has-guide');

      const legend = svgBox.parentElement?.querySelector('.usg-legend');
      if (legend) {
        if (tabsHtml && !legend.querySelector('.msk-scheme-tabs')) {
          const title = legend.querySelector('.usg-legend-title');
          if (title) title.insertAdjacentHTML('afterend', tabsHtml);
        }
        let ul = legend.querySelector('.msk-howto');
        if (!ul) {
          ul = document.createElement('ul');
          ul.className = 'msk-howto';
          legend.appendChild(ul);
        }
        ul.innerHTML = (steps || []).map(s => `<li>${s}</li>`).join('');
      }

      svgBox.innerHTML = `<svg viewBox="0 0 244 168" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="gbg_${prefix}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0b1322"/><stop offset="100%" stop-color="#03060c"/>
          </linearGradient>
          <linearGradient id="gbn_${prefix}" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#cbd5e1"/><stop offset="25%" stop-color="#475569"/>
            <stop offset="75%" stop-color="#475569"/><stop offset="100%" stop-color="#cbd5e1"/>
          </linearGradient>
        </defs>
        <rect width="244" height="168" fill="url(#gbg_${prefix})"/>
        ${bodySvg}
        <g stroke="#475569" stroke-width="0.7" opacity="0.55">
          <line x1="236" y1="24" x2="240" y2="24"/><line x1="237" y1="52" x2="240" y2="52"/>
          <line x1="236" y1="80" x2="240" y2="80"/><line x1="237" y1="108" x2="240" y2="108"/>
          <line x1="236" y1="136" x2="240" y2="136"/>
        </g>
        <text x="8" y="14" fill="#64748b" font-size="8" font-family="monospace" font-weight="700">${modLabel}</text>
      </svg>`;

      if (chipsBox) chipsBox.innerHTML = (chips || []).map(c => `<span class="usg-chip">${c}</span>`).join('');
    }

    function renderImprovedShoulderGuide() {
      if (!document.getElementById('mskShoulderSvg')) return;
      const tab = (typeof mskSchemeState !== 'undefined' && mskSchemeState.shoulder) ? mskSchemeState.shoulder : 'gt';

      if (tab === 'gt') {
        const D = num('shD'), d = num('shLoss') || 0;
        const gt = (Number.isFinite(D) && D > 0) ? (0.83 * D - d) : NaN;
        paintMskViewport('mskShoulder', 'TC/RM · GLENOIDE EN FACE', `
          <!-- Orientacao -->
          <text x="22" y="94" fill="#64748b" font-size="7.5" font-family="monospace">POST</text>
          <text x="196" y="94" fill="#64748b" font-size="7.5" font-family="monospace">ANT</text>
          <!-- Glenoide em forma de pera (com perda ossea anterior) -->
          <path d="M114,28 C128,28 136,42 140,58 L140,126 C130,136 116,140 102,136 C80,130 72,110 74,90 C76,72 86,58 94,48 C100,36 106,28 114,28 Z" fill="#334155" stroke="#cbd5e1" stroke-width="1.6"/>
          <!-- Area de perda ossea anterior (d) em vermelho -->
          <path d="M140,62 A42,42 0 0,1 140,126 Z" fill="#ef4444" fill-opacity="0.32" stroke="#ef4444" stroke-width="1.6" stroke-dasharray="3 2"/>
          <!-- Circulo perfeito nos 2/3 inferiores -->
          <circle cx="116" cy="94" r="42" fill="none" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="4 2"/>
          <!-- Linha D (diametro total) -->
          <line x1="74" y1="94" x2="158" y2="94" stroke="#38bdf8" stroke-width="2"/>
          <circle cx="74" cy="94" r="2.6" fill="#38bdf8"/><circle cx="158" cy="94" r="2.6" fill="#38bdf8"/>
          <text x="108" y="88" text-anchor="middle" fill="#7dd3fc" font-size="8.5" font-family="monospace" font-weight="bold">D</text>
          <!-- Linha d (perda anterior) -->
          <line x1="140" y1="108" x2="158" y2="108" stroke="#ef4444" stroke-width="2.4"/>
          <text x="149" y="120" text-anchor="middle" fill="#fca5a5" font-size="8.5" font-family="monospace" font-weight="bold">d</text>
          <!-- Barra GT resultante -->
          <line x1="88" y1="148" x2="140" y2="148" stroke="#10b981" stroke-width="2.6"/>
          <text x="114" y="160" text-anchor="middle" fill="#34d399" font-size="8" font-family="monospace" font-weight="bold">GT = 0,83D − d</text>
        `, [
          `D: <b>${Number.isFinite(D) ? fmt(D,1)+' mm' : 'círculo'}</b>`,
          `Perda d: <b>${fmt(d,1)} mm</b>`,
          `GT: <b>${Number.isFinite(gt) ? fmt(gt,1)+' mm' : '0,83D − d'}</b>`
        ], [
          '<strong>D (azul):</strong> diâmetro do círculo perfeito ajustado aos 2/3 inferiores da glenoide (corte sagital oblíquo <em>en face</em>).',
          '<strong>d (vermelho):</strong> largura da perda óssea na borda anterior. Se o intervalo de Hill-Sachs (HSI) for <strong>&gt; GT</strong> → lesão <strong>Off-track</strong>.'
        ]);
      } else {
        paintMskViewport('mskShoulder', 'RM CORONAL · PATTE (1–3)', `
          <!-- Acromio -->
          <path d="M98,26 L166,22 L170,34 L104,38 Z" fill="url(#bn_mskShoulder)" stroke="#94a3b8" stroke-width="1.2"/>
          <text x="136" y="19" text-anchor="middle" fill="#94a3b8" font-size="7" font-family="monospace">ACRÔMIO</text>
          <!-- Glenoide / Escapula -->
          <path d="M40,68 L94,76 L94,122 L40,136 Z" fill="#334155" stroke="#cbd5e1" stroke-width="1.4"/>
          <text x="64" y="108" text-anchor="middle" fill="#cbd5e1" font-size="7" font-family="monospace">GLEN.</text>
          <!-- Cabeca Umeral + Tuberculo Maior -->
          <path d="M114,96 C114,68 158,64 176,78 L186,92 L182,150 L124,150 Z" fill="url(#bn_mskShoulder)" stroke="#e2e8f0" stroke-width="1.5"/>
          <text x="150" y="114" text-anchor="middle" fill="#e2e8f0" font-size="7" font-family="monospace">ÚMERO</text>
          <!-- Ventre e Tendao do Supraespinal -->
          <path d="M36,56 Q72,44 102,52 L174,74" fill="none" stroke="#38bdf8" stroke-width="6" stroke-linecap="round" opacity="0.85"/>
          <!-- Linhas verticais das 3 zonas de Patte -->
          <line x1="174" y1="42" x2="174" y2="88" stroke="#10b981" stroke-width="1.6" stroke-dasharray="3 2"/>
          <line x1="142" y1="42" x2="142" y2="88" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="3 2"/>
          <line x1="98" y1="42" x2="98" y2="88" stroke="#ef4444" stroke-width="1.6" stroke-dasharray="3 2"/>
          <text x="174" y="50" text-anchor="middle" fill="#34d399" font-size="8.5" font-family="monospace" font-weight="bold">P1</text>
          <text x="142" y="50" text-anchor="middle" fill="#fbbf24" font-size="8.5" font-family="monospace" font-weight="bold">P2</text>
          <text x="98" y="50" text-anchor="middle" fill="#fca5a5" font-size="8.5" font-family="monospace" font-weight="bold">P3</text>
        `, ['P1: <b>Tubérculo</b>', 'P2: <b>Cabeça</b>', 'P3: <b>Glenoide</b>'], [
          'Avaliar no plano <strong>coronal oblíquo</strong> (RM) a posição do coto proximal do tendão do supraespinal.',
          '<strong>P1 (verde):</strong> próximo ao tubérculo maior; <strong>P2 (âmbar):</strong> sobre a cabeça umeral; <strong>P3 (vermelho):</strong> retraído ao nível da glenoide.'
        ]);
      }
    }

    function renderCrossSectionGuides() {
      // 1. NASCET (Neuro)
      if (document.getElementById('nasPreviewSvg')) {
        const est = num('nasEst'), dist = num('nasDist');
        paintSectionGuide('nasPreview', 'ANGIOTC/RM · NASCET', `
          <!-- ACC -->
          <path d="M98,154 L98,108 L128,108 L128,154" fill="#1e293b" stroke="#94a3b8" stroke-width="1.6"/>
          <!-- ACE (esquerda) -->
          <path d="M98,108 L70,22 L90,22 L110,98" fill="#1e293b" stroke="#64748b" stroke-width="1.4"/>
          <!-- ACI (direita) com bulbo e paredes paralelas distais -->
          <path d="M116,98 C122,90 144,86 144,74 C144,62 138,54 138,22 L158,22 C158,54 166,64 166,76 C166,92 142,102 128,108" fill="#1e293b" stroke="#e2e8f0" stroke-width="1.6"/>
          <!-- Placa aterosclerotica causando estenose -->
          <path d="M142,84 C156,82 162,72 156,64 C148,66 142,74 142,84 Z" fill="#475569" stroke="#f59e0b" stroke-width="1.2"/>
          <!-- Caliper D_est (vermelho) -->
          <line x1="138" y1="74" x2="146" y2="74" stroke="#ef4444" stroke-width="2.6"/>
          <text x="174" y="77" fill="#fca5a5" font-size="8.5" font-family="monospace" font-weight="bold">D_est</text>
          <!-- Caliper D_dist (azul) -->
          <line x1="138" y1="34" x2="158" y2="34" stroke="#38bdf8" stroke-width="2.4"/>
          <text x="174" y="37" fill="#7dd3fc" font-size="8.5" font-family="monospace" font-weight="bold">D_dist</text>
          <text x="66" y="42" fill="#64748b" font-size="7.5" font-family="monospace">ACE</text>
          <text x="113" y="142" text-anchor="middle" fill="#94a3b8" font-size="7.5" font-family="monospace">ACC</text>
        `, [
          `D_est: <b>${Number.isFinite(est) ? fmt(est,1)+' mm' : 'menor luz'}</b>`,
          `D_dist: <b>${Number.isFinite(dist) ? fmt(dist,1)+' mm' : 'ACI distal'}</b>`
        ], [
          '<strong>D_est (vermelho):</strong> menor diâmetro luminal residual no ponto de maior estenose.',
          '<strong>D_dist (azul):</strong> diâmetro normal da ACI distal acima do bulbo, onde as paredes voltam a ficar paralelas.'
        ]);
      }

      // 2. Índice de Evans (Neuro)
      if (document.getElementById('evPreviewSvg')) {
        const f = num('evFront'), b = num('evBip');
        paintSectionGuide('evPreview', 'TC/RM AXIAL · EVANS', `
          <!-- Crânio (tábua interna) -->
          <ellipse cx="122" cy="86" rx="72" ry="62" fill="#1e293b" stroke="#e2e8f0" stroke-width="3"/>
          <!-- Linha media -->
          <line x1="122" y1="26" x2="122" y2="146" stroke="#475569" stroke-width="1"/>
          <!-- Cornos frontais dos ventriculos laterais -->
          <path d="M120,76 C112,72 102,56 96,48 C92,54 96,74 114,82 Z" fill="#03060c" stroke="#94a3b8" stroke-width="1.2"/>
          <path d="M124,76 C132,72 142,56 148,48 C152,54 148,74 130,82 Z" fill="#03060c" stroke="#94a3b8" stroke-width="1.2"/>
          <!-- Caliper A (cornos frontais) -->
          <line x1="95" y1="52" x2="149" y2="52" stroke="#f59e0b" stroke-width="2.4"/>
          <circle cx="95" cy="52" r="2.6" fill="#f59e0b"/><circle cx="149" cy="52" r="2.6" fill="#f59e0b"/>
          <text x="122" y="44" text-anchor="middle" fill="#fbbf24" font-size="8.5" font-family="monospace" font-weight="bold">A (Cornos)</text>
          <!-- Caliper B (biparietal interno) -->
          <line x1="52" y1="94" x2="192" y2="94" stroke="#38bdf8" stroke-width="2.2" stroke-dasharray="4 2"/>
          <circle cx="52" cy="94" r="2.6" fill="#38bdf8"/><circle cx="192" cy="94" r="2.6" fill="#38bdf8"/>
          <text x="122" y="108" text-anchor="middle" fill="#7dd3fc" font-size="8.5" font-family="monospace" font-weight="bold">B (Biparietal Interno)</text>
        `, [
          `A: <b>${Number.isFinite(f) ? fmt(f,1)+' mm' : 'Cornos'}</b>`,
          `B: <b>${Number.isFinite(b) ? fmt(b,1)+' mm' : 'Biparietal'}</b>`,
          'Normal: <b>≤ 0,30</b>'
        ], [
          '<strong>A (âmbar):</strong> maior largura entre as bordas externas dos cornos frontais (corte axial no nível do forame de Monro).',
          '<strong>B (azul):</strong> maior diâmetro biparietal medido entre as tábuas ósseas <strong>internas</strong> no mesmo corte.'
        ]);
      }

      // 3. Hematoma ABC/2 (Neuro)
      if (document.getElementById('abcPreviewSvg')) {
        paintSectionGuide('abcPreview', 'TC CRÂNIO · ABC/2', `
          <ellipse cx="122" cy="86" rx="70" ry="60" fill="#1e293b" stroke="#e2e8f0" stroke-width="2.6"/>
          <line x1="122" y1="28" x2="122" y2="144" stroke="#475569" stroke-width="1"/>
          <!-- Hematoma hiperdenso -->
          <ellipse cx="150" cy="84" rx="22" ry="30" transform="rotate(-18 150 84)" fill="#f8fafc" stroke="#ef4444" stroke-width="1.5"/>
          <!-- Eixo A -->
          <line x1="141" y1="55" x2="159" y2="113" stroke="#ef4444" stroke-width="2.2"/>
          <text x="172" y="60" fill="#fca5a5" font-size="8.5" font-family="monospace" font-weight="bold">A</text>
          <!-- Eixo B (90 graus) -->
          <line x1="129" y1="90" x2="171" y2="78" stroke="#38bdf8" stroke-width="2.2"/>
          <text x="176" y="88" fill="#7dd3fc" font-size="8.5" font-family="monospace" font-weight="bold">B (90°)</text>
          <text x="86" y="88" text-anchor="middle" fill="#fbbf24" font-size="8" font-family="monospace">C = cortes × esp.</text>
        `, ['Fórmula: <b>(A × B × C) ÷ 2</b>', 'Alto risco: <b>≥ 30 mL</b>'], [
          '<strong>A (vermelho) e B (azul):</strong> maior diâmetro do hematoma e maior perpendicular (90°) no corte de maior área.',
          '<strong>C (altura):</strong> soma dos cortes (área &gt; 75% = 1; 25–75% = 0,5; &lt; 25% = 0) × espessura do corte em cm.'
        ]);
      }

      // 4. Tórax: AP/Ao & ICT (com abas internas)
      if (document.getElementById('toraxIdxPreviewSvg')) {
        const tabsHtml = `<div class="msk-scheme-tabs">
          <button type="button" class="msk-stab ${toraxGuideTab === 'apao' ? 'active' : ''}" data-group="toraxIdx" data-tab="apao" onclick="setToraxGuideTab('apao',event)">AP / Aorta (TC)</button>
          <button type="button" class="msk-stab ${toraxGuideTab === 'ict' ? 'active' : ''}" data-group="toraxIdx" data-tab="ict" onclick="setToraxGuideTab('ict',event)">ICT (RX PA)</button>
        </div>`;

        if (toraxGuideTab === 'apao') {
          paintSectionGuide('toraxIdxPreview', 'TC AXIAL · TRONCO AP / AO', `
            <ellipse cx="122" cy="86" rx="82" ry="56" fill="#0a0f1a" stroke="#334155" stroke-width="1.4"/>
            <!-- Aorta Ascendente -->
            <circle cx="114" cy="78" r="20" fill="#475569" stroke="#38bdf8" stroke-width="1.8"/>
            <line x1="94" y1="78" x2="134" y2="78" stroke="#38bdf8" stroke-width="2"/>
            <text x="114" y="68" text-anchor="middle" fill="#7dd3fc" font-size="8" font-family="monospace" font-weight="bold">Ao</text>
            <!-- Tronco da Arteria Pulmonar + Bifurcacao -->
            <path d="M138,76 L176,58 M138,76 L168,100" stroke="#64748b" stroke-width="10" stroke-linecap="round"/>
            <circle cx="144" cy="82" r="18" fill="#64748b" stroke="#f59e0b" stroke-width="1.8"/>
            <line x1="130" y1="92" x2="158" y2="72" stroke="#f59e0b" stroke-width="2.2"/>
            <text x="148" y="114" text-anchor="middle" fill="#fbbf24" font-size="8" font-family="monospace" font-weight="bold">Tronco AP</text>
          `, ['Normal: <b>AP/Ao ≤ 1,0</b>', 'AP: <b>≤ 29 mm (H) / ≤ 27 mm (M)</b>'], [
            'Medir no corte axial no nível da <strong>bifurcação da artéria pulmonar</strong>.',
            '<strong>AP (âmbar):</strong> perpendicular ao eixo do tronco da AP; <strong>Ao (azul):</strong> maior diâmetro da aorta ascendente no mesmo corte.'
          ], tabsHtml);
        } else {
          paintSectionGuide('toraxIdxPreview', 'RX PA · ICT', `
            <path d="M46,34 C76,20 168,20 198,34 L208,136 C172,126 144,126 122,134 C100,126 72,126 36,136 Z" fill="#0f172a" stroke="#94a3b8" stroke-width="1.6"/>
            <line x1="122" y1="22" x2="122" y2="148" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 2"/>
            <!-- Silhueta cardiaca -->
            <path d="M104,70 C90,78 90,114 106,124 C126,130 154,128 162,114 C166,96 150,74 134,68 Z" fill="#475569" stroke="#cbd5e1" stroke-width="1.4"/>
            <!-- A e B -->
            <line x1="94" y1="94" x2="122" y2="94" stroke="#f59e0b" stroke-width="2.2"/>
            <line x1="122" y1="106" x2="162" y2="106" stroke="#f59e0b" stroke-width="2.2"/>
            <text x="108" y="88" text-anchor="middle" fill="#fbbf24" font-size="8" font-family="monospace" font-weight="bold">A</text>
            <text x="142" y="100" text-anchor="middle" fill="#fbbf24" font-size="8" font-family="monospace" font-weight="bold">B</text>
            <!-- C (diametro toracico interno) -->
            <line x1="40" y1="126" x2="204" y2="126" stroke="#38bdf8" stroke-width="2.2" stroke-dasharray="4 2"/>
            <text x="122" y="144" text-anchor="middle" fill="#7dd3fc" font-size="8" font-family="monospace" font-weight="bold">C (Diâm. Torácico Interno)</text>
          `, ['Fórmula: <b>(A + B) ÷ C</b>', 'Normal: <b>≤ 0,50 (PA)</b>'], [
            '<strong>A + B (âmbar):</strong> maior distância da linha média até as bordas cardíacas direita e esquerda.',
            '<strong>C (azul):</strong> maior diâmetro transverso interno da caixa torácica (apenas em incidência PA ortostática).'
          ], tabsHtml);
        }
      }

      // 5. Tórax: Índice de Haller
      if (document.getElementById('hallerPreviewSvg')) {
        paintSectionGuide('hallerPreview', 'TC AXIAL · HALLER', `
          <!-- Caixa toracica com depressao esternal -->
          <path d="M40,86 C40,42 86,36 122,66 C158,36 204,42 204,86 C204,132 162,142 122,134 C82,142 40,132 40,86 Z" fill="#0f172a" stroke="#cbd5e1" stroke-width="2"/>
          <!-- Corpo vertebral -->
          <rect x="110" y="110" width="24" height="22" rx="4" fill="#64748b" stroke="#e2e8f0" stroke-width="1.3"/>
          <!-- Transverso T -->
          <line x1="44" y1="88" x2="200" y2="88" stroke="#38bdf8" stroke-width="2.2" stroke-dasharray="4 2"/>
          <text x="74" y="82" fill="#7dd3fc" font-size="8.5" font-family="monospace" font-weight="bold">Transverso (T)</text>
          <!-- Menor AP -->
          <line x1="122" y1="66" x2="122" y2="110" stroke="#ef4444" stroke-width="2.6"/>
          <text x="132" y="92" fill="#fca5a5" font-size="8.5" font-family="monospace" font-weight="bold">AP</text>
        `, ['Fórmula: <b>T ÷ AP</b>', 'Cirúrgico: <b>&gt; 3,25</b>'], [
          'Escolher o corte axial no nível de <strong>maior depressão do esterno</strong>.',
          '<strong>T (azul):</strong> maior diâmetro transverso interno das costelas; <strong>AP (vermelho):</strong> menor distância da face posterior do esterno à anterior da vértebra.'
        ]);
      }

      // 6. Geral: Volume Elipsoide (2 planos ortogonais)
      if (document.getElementById('elipPreviewSvg')) {
        paintSectionGuide('elipPreview', 'SAGITAL (L×A) · AXIAL (P)', `
          <!-- Plano Sagital -->
          <rect x="8" y="22" width="108" height="122" rx="6" fill="#090f1a" stroke="#1e293b"/>
          <ellipse cx="62" cy="82" rx="38" ry="24" fill="#334155" stroke="#cbd5e1" stroke-width="1.5"/>
          <line x1="24" y1="82" x2="100" y2="82" stroke="#38bdf8" stroke-width="2"/>
          <line x1="62" y1="58" x2="62" y2="106" stroke="#f59e0b" stroke-width="2"/>
          <text x="62" y="48" text-anchor="middle" fill="#7dd3fc" font-size="8" font-family="monospace" font-weight="bold">L (Long.)</text>
          <text x="76" y="74" fill="#fbbf24" font-size="8" font-family="monospace" font-weight="bold">A</text>
          <text x="62" y="136" text-anchor="middle" fill="#64748b" font-size="7" font-family="monospace">PLANO SAGITAL</text>

          <!-- Plano Axial -->
          <rect x="124" y="22" width="108" height="122" rx="6" fill="#090f1a" stroke="#1e293b"/>
          <ellipse cx="178" cy="82" rx="34" ry="26" fill="#334155" stroke="#cbd5e1" stroke-width="1.5"/>
          <line x1="144" y1="82" x2="212" y2="82" stroke="#10b981" stroke-width="2.2"/>
          <text x="178" y="48" text-anchor="middle" fill="#34d399" font-size="8" font-family="monospace" font-weight="bold">P (Transv.)</text>
          <text x="178" y="136" text-anchor="middle" fill="#64748b" font-size="7" font-family="monospace">PLANO AXIAL</text>
        `, ['Eixos ortogonais: <b>L × A × P</b>'], [
          '<strong>Sagital:</strong> medir o maior eixo longitudinal (<strong>L</strong>) e o anteroposterior perpendicular (<strong>A</strong>).',
          '<strong>Axial/Transverso:</strong> medir a maior largura látero-lateral (<strong>P</strong>).'
        ]);
      }

      // 7. Abdome: Washout Adrenal (ROI correto)
      if (document.getElementById('washPreviewSvg')) {
        paintSectionGuide('washPreview', 'TC · ROI ADRENAL (3 FASES)', `
          <!-- Rim / Adrenal -->
          <path d="M56,110 C42,84 52,48 76,46 C94,46 96,74 88,92 C82,108 66,120 56,110 Z" fill="#1e293b" stroke="#64748b" stroke-width="1.3"/>
          <circle cx="118" cy="76" r="28" fill="#475569" stroke="#cbd5e1" stroke-width="1.6"/>
          <!-- ROI circular central (1/2 a 2/3) -->
          <circle cx="118" cy="76" r="18" fill="rgba(56, 189, 248, 0.16)" stroke="#38bdf8" stroke-width="2" stroke-dasharray="3 2"/>
          <text x="118" y="79" text-anchor="middle" fill="#7dd3fc" font-size="8" font-family="monospace" font-weight="bold">ROI 2/3</text>
          <!-- Fases -->
          <text x="174" y="56" fill="#94a3b8" font-size="7.5" font-family="monospace">1. Pré (≤10 UH)</text>
          <text x="174" y="78" fill="#fbbf24" font-size="7.5" font-family="monospace">2. Portal 60–70s</text>
          <text x="174" y="100" fill="#34d399" font-size="7.5" font-family="monospace">3. Tardia 15 min</text>
        `, ['ROI: <b>1/2 a 2/3 da lesão</b>', 'Evitar: <b>bordas / necrose</b>'], [
          'Posicionar ROI circular cobrindo <strong>1/2 a 2/3 da área</strong> do nódulo no mesmo nível nas 3 fases (evitando volume parcial nas bordas).',
          'Se atenuação <strong>Pré ≤ 10 UH</strong>, o diagnóstico de adenoma rico em lipídios já está fechado.'
        ]);
      }
    }

    // Conecta os novos guias aos motores de renderizacao existentes

    /* ==========================================================================
       ESQUEMAS PACS DETALHADOS: GRAF (DDQ), PILORO (EHP), MTA & FAZEKAS
       ========================================================================== */
    let pilGuideTab = 'long';

    function setPilGuideTab(tab, evt) {
      if (evt) evt.stopPropagation();
      pilGuideTab = tab;
      document.querySelectorAll('.msk-stab[data-group="pilGuide"]').forEach(b => {
        b.classList.toggle('active', b.dataset.tab === tab);
      });
      renderPedNeuroGuides();
    }

    function renderPedNeuroGuides() {
      if (typeof paintSectionGuide !== 'function') return;

      // 1. DDQ — MÉTODO DE GRAF (USG CORONAL PADRÃO)
      if (document.getElementById('grafPreviewSvg') && typeof window.renderRealisticPedExams !== 'function') {
        const a = num('grafAlfa'), b = num('grafBeta');
        const alfa = Number.isFinite(a) && a > 0 ? a : 62;
        const beta = Number.isFinite(b) && b > 0 ? b : 52;
        const colA = alfa >= 60 ? '#10b981' : (alfa >= 50 ? '#f59e0b' : '#ef4444');
        const radA = ((90 - Math.min(85, Math.max(25, alfa))) * Math.PI) / 180;
        const ax = 132 - Math.cos(radA) * 58, ay = 82 + Math.sin(radA) * 58;
        const radB = ((Math.min(100, Math.max(30, beta))) * Math.PI) / 180;
        const bx = 132 + Math.sin(radB) * 48, by = 82 - Math.cos(radB) * 48;
        const shift = alfa < 43 ? -18 : (alfa < 50 ? -9 : 0);

        paintSectionGuide('grafPreview', 'USG CORONAL · GRAF', `
          <!-- Cone USG -->
          <path d="M18,16 L226,16 L236,158 L8,158 Z" fill="#0d1626" opacity="0.7"/>
          <!-- Cabeca femoral cartilaginosa + nucleo ossificacao -->
          <circle cx="${96 + shift}" cy="100" r="28" fill="#172033" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="3 2"/>
          <circle cx="${96 + shift}" cy="100" r="6" fill="#cbd5e1" opacity="0.65"/>
          <text x="${96 + shift}" y="140" text-anchor="middle" fill="#94a3b8" font-size="7" font-family="monospace">CABEÇA FEMORAL</text>
          <!-- Asa do ilio (reta vertical hiperecogenica) -->
          <line x1="132" y1="22" x2="132" y2="82" stroke="#f8fafc" stroke-width="4" stroke-linecap="round"/>
          <!-- Linha de Base (azul tracejada) -->
          <line x1="132" y1="20" x2="132" y2="150" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="4 2"/>
          <!-- Linha do Teto Osseo (Alfa) -->
          <line x1="132" y1="82" x2="${ax.toFixed(1)}" y2="${ay.toFixed(1)}" stroke="${colA}" stroke-width="2.6"/>
          <circle cx="132" cy="82" r="3" fill="#f8fafc"/>
          <!-- Labrum + Linha do Teto Cartilaginoso (Beta) -->
          <polygon points="${(bx-4).toFixed(1)},${(by-3).toFixed(1)} ${(bx+5).toFixed(1)},${(by+2).toFixed(1)} ${(bx-2).toFixed(1)},${(by+6).toFixed(1)}" fill="#fbbf24"/>
          <line x1="132" y1="82" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="#f59e0b" stroke-width="2" stroke-dasharray="3 2"/>
          <!-- Rotulos -->
          <text x="142" y="34" fill="#7dd3fc" font-size="7.5" font-family="monospace" font-weight="bold">Ílio (Base)</text>
          <text x="16" y="36" fill="${colA}" font-size="9" font-family="monospace" font-weight="bold">α = ${Number.isFinite(a) ? a + '°' : 'ref 62°'}</text>
          <text x="16" y="49" fill="#fbbf24" font-size="9" font-family="monospace">β = ${Number.isFinite(b) ? b + '°' : 'ref 52°'}</text>
          <text x="${(bx+7).toFixed(1)}" y="${(by+4).toFixed(1)}" fill="#fbbf24" font-size="7" font-family="monospace">Labrum</text>
        `, [
          `α: <b>${Number.isFinite(a) ? a + '°' : '≥ 60° (normal)'}</b>`,
          `β: <b>${Number.isFinite(b) ? b + '°' : '≤ 55° (Ia)'}</b>`
        ], [
          '<strong>Plano padrão:</strong> asa do ílio reta/paralela ao transdutor + borda inferior do ílio + labrum acetabular visíveis.',
          '<strong>α (teto ósseo):</strong> entre a linha de base (azul) e a tangente do teto ósseo (verde/vermelha). <strong>β (cartilagem):</strong> entre a base e a linha até o centro do labrum (âmbar).'
        ]);
      }

      // 2. ESTENOSE HIPERTRÓFICA DO PILORO — EHP (LONGITUDINAL & TRANSVERSO)
      if (document.getElementById('pilPreviewSvg') && typeof window.renderRealisticPedExams !== 'function') {
        const m = num('pilMusc'), c = num('pilComp'), d = num('pilDiam');
        const tabsHtml = `<div class="msk-scheme-tabs">
          <button type="button" class="msk-stab ${pilGuideTab === 'long' ? 'active' : ''}" data-group="pilGuide" data-tab="long" onclick="setPilGuideTab('long',event)">Longitudinal (Canal/Músculo)</button>
          <button type="button" class="msk-stab ${pilGuideTab === 'trans' ? 'active' : ''}" data-group="pilGuide" data-tab="trans" onclick="setPilGuideTab('trans',event)">Transverso (Sinal do Alvo)</button>
        </div>`;

        if (pilGuideTab === 'long') {
          paintSectionGuide('pilPreview', 'USG · PILORO LONGITUDINAL', `
            <!-- Antro gastrico (esquerda) e Duodeno (direita) -->
            <ellipse cx="38" cy="84" rx="26" ry="34" fill="#090d16" stroke="#475569" stroke-width="1.2"/>
            <text x="38" y="87" text-anchor="middle" fill="#64748b" font-size="7" font-family="monospace">ANTRO</text>
            <ellipse cx="206" cy="84" rx="20" ry="24" fill="#090d16" stroke="#475569" stroke-width="1.2"/>
            <text x="206" y="87" text-anchor="middle" fill="#64748b" font-size="7" font-family="monospace">DUOD.</text>
            <!-- Canal pilorico alongado: camadas musculares hipoecoicas + mucosa ecogenica -->
            <rect x="58" y="54" width="128" height="60" rx="16" fill="#0b101d" stroke="#cbd5e1" stroke-width="1.4"/>
            <rect x="62" y="57" width="120" height="16" rx="6" fill="#1e293b" stroke="#475569" stroke-width="0.9"/>
            <rect x="62" y="95" width="120" height="16" rx="6" fill="#1e293b" stroke="#475569" stroke-width="0.9"/>
            <rect x="62" y="75" width="120" height="18" rx="4" fill="#64748b" opacity="0.55"/>
            <line x1="64" y1="84" x2="180" y2="84" stroke="#f8fafc" stroke-width="1.8" stroke-dasharray="4 2"/>
            <!-- Caliper Espessura Muscular Unica (azul) -->
            <line x1="122" y1="56" x2="122" y2="73" stroke="#38bdf8" stroke-width="2.4"/>
            <circle cx="122" cy="56" r="2.4" fill="#38bdf8"/><circle cx="122" cy="73" r="2.4" fill="#38bdf8"/>
            <text x="122" y="44" text-anchor="middle" fill="#7dd3fc" font-size="8" font-family="monospace" font-weight="bold">Músculo ≥ 3 mm</text>
            <!-- Caliper Comprimento do Canal (ambar) -->
            <line x1="60" y1="128" x2="184" y2="128" stroke="#f59e0b" stroke-width="2.4"/>
            <circle cx="60" cy="128" r="2.4" fill="#f59e0b"/><circle cx="184" cy="128" r="2.4" fill="#f59e0b"/>
            <text x="122" y="144" text-anchor="middle" fill="#fbbf24" font-size="8" font-family="monospace" font-weight="bold">Canal ≥ 15–17 mm</text>
          `, [
            `Músculo: <b>${Number.isFinite(m) ? fmt(m,1)+' mm' : '≥ 3,0 mm'}</b>`,
            `Canal: <b>${Number.isFinite(c) ? fmt(c,1)+' mm' : '≥ 15 mm'}</b>`
          ], [
            '<strong>Espessura muscular (azul):</strong> medir apenas <strong>uma única parede</strong> hipoecoica (serosa à submucosa) no corte longitudinal.',
            '<strong>Comprimento (âmbar):</strong> da base do bulbo duodenal até o antro gástrico; confirmar ausência de abertura à passagem gástrica.'
          ], tabsHtml);
        } else {
          paintSectionGuide('pilPreview', 'USG · PILORO TRANSVERSO (ALVO)', `
            <!-- Sinal do Alvo / Donut -->
            <circle cx="122" cy="84" r="44" fill="#1e293b" stroke="#cbd5e1" stroke-width="1.6"/>
            <circle cx="122" cy="84" r="22" fill="#94a3b8" opacity="0.65" stroke="#e2e8f0" stroke-width="1.2"/>
            <circle cx="122" cy="84" r="6" fill="#03060c"/>
            <!-- Caliper musculo unico -->
            <line x1="122" y1="40" x2="122" y2="62" stroke="#38bdf8" stroke-width="2.4"/>
            <text x="166" y="48" fill="#7dd3fc" font-size="8" font-family="monospace" font-weight="bold">Músculo</text>
            <!-- Caliper diametro transverso -->
            <line x1="78" y1="142" x2="166" y2="142" stroke="#f59e0b" stroke-width="2.2"/>
            <circle cx="78" cy="142" r="2.4" fill="#f59e0b"/><circle cx="166" cy="142" r="2.4" fill="#f59e0b"/>
            <text x="122" y="156" text-anchor="middle" fill="#fbbf24" font-size="8" font-family="monospace" font-weight="bold">Diâm. Transv. ≥ 14–15 mm</text>
          `, [
            `Transverso: <b>${Number.isFinite(d) ? fmt(d,1)+' mm' : '≥ 14 mm'}</b>`,
            `Músculo: <b>${Number.isFinite(m) ? fmt(m,1)+' mm' : '≥ 3,0 mm'}</b>`
          ], [
            '<strong>Sinal do alvo (donut):</strong> anel muscular hipoecoico espessado circundando mucosa central ecogênica.',
            'O diâmetro transverso total (serosa a serosa) geralmente excede <strong>14–15 mm</strong> na EHP.'
          ], tabsHtml);
        }
      }

      // 3. ESCALA MTA (SCHELTENS — CORONAL T1 HIPOCAMPO)
      if (document.getElementById('mtaPreviewSvg')) {
        const g = parseInt(document.getElementById('mtaGrade')?.value || '1', 10);
        const chorH = [3, 8, 12, 16, 21][g];
        const hornW = [4, 5, 11, 17, 24][g];
        const hipRx = [26, 25, 22, 17, 12][g];
        const hipRy = [17, 16, 13, 10, 7][g];
        const colSt = g <= 1 ? '#10b981' : (g === 2 ? '#f59e0b' : '#ef4444');

        paintSectionGuide('mtaPreview', `RM CORONAL T1 · MTA ${g}/4`, `
          <!-- Lobo temporal medial (parenquima T1) -->
          <path d="M26,34 C72,22 178,24 214,44 L214,142 C164,154 78,154 26,138 Z" fill="#334155" stroke="#64748b" stroke-width="1.3"/>
          <!-- Cisterna ambiente (medial, esquerda) -->
          <path d="M26,36 L68,48 L68,124 L26,136 Z" fill="#090d16"/>
          <!-- Fissura Coroideia (escura em T1, acima do hipocampo) -->
          <ellipse cx="114" cy="${68 - chorH/2}" rx="28" ry="${chorH}" fill="#050811" stroke="#38bdf8" stroke-width="1.3"/>
          <!-- Corno Temporal do Ventriculo Lateral (lateral ao hipocampo) -->
          <ellipse cx="${152 + hornW/3}" cy="92" rx="${hornW}" ry="${12 + g*3}" fill="#050811" stroke="#f59e0b" stroke-width="1.4"/>
          <!-- Hipocampo (massa cinzenta diminuindo com o grau) -->
          <ellipse cx="112" cy="96" rx="${hipRx}" ry="${hipRy}" fill="#64748b" stroke="${colSt}" stroke-width="2.2"/>
          <!-- Rotulos anatomicos -->
          <text x="114" y="38" text-anchor="middle" fill="#7dd3fc" font-size="7.5" font-family="monospace" font-weight="bold">Fissura Coroideia</text>
          <text x="184" y="132" text-anchor="middle" fill="#fbbf24" font-size="7.5" font-family="monospace" font-weight="bold">Corno Temp.</text>
          <text x="112" y="138" text-anchor="middle" fill="${colSt}" font-size="8" font-family="monospace" font-weight="bold">Hipocampo (MTA ${g})</text>
        `, [
          `MTA: <b>Grau ${g}/4</b>`,
          `Fissura: <b>${g === 0 ? 'Normal' : 'Alargada'}</b>`,
          `Corno Temp.: <b>${g <= 1 ? 'Normal' : 'Alargado'}</b>`
        ], [
          'Avaliar no plano <strong>coronal T1</strong> perpendicular ao tronco cerebral, no nível da ponte anterior.',
          '<strong>MTA 1:</strong> só fissura coroideia (azul); <strong>MTA 2:</strong> + corno temporal (âmbar); <strong>MTA 3–4:</strong> perda moderada a acentuada da altura do hipocampo.'
        ]);
      }

      // 4. ESCALA DE FAZEKAS (RM AXIAL FLAIR)
      if (document.getElementById('fazPreviewSvg')) {
        const pv = parseInt(document.getElementById('fazPeri')?.value || '1', 10);
        const dwm = parseInt(document.getElementById('fazDeep')?.value || '1', 10);

        // PV hiperintensidades (FLAIR brilhante ao redor dos ventriculos escuros)
        let pvSvg = '';
        if (pv === 1) {
          pvSvg = `<path d="M104,48 Q110,41 116,48 M128,48 Q134,41 140,48 M100,122 Q108,129 116,122 M128,122 Q136,129 144,122" fill="none" stroke="#f8fafc" stroke-width="3.2" stroke-linecap="round"/>`;
        } else if (pv === 2) {
          pvSvg = `<ellipse cx="109" cy="84" rx="14" ry="42" fill="none" stroke="#f8fafc" stroke-width="5.5" opacity="0.88"/>
                   <ellipse cx="135" cy="84" rx="14" ry="42" fill="none" stroke="#f8fafc" stroke-width="5.5" opacity="0.88"/>`;
        } else if (pv === 3) {
          pvSvg = `<path d="M84,48 C96,34 118,38 118,84 C118,128 96,136 82,120 C76,102 78,66 84,48 Z" fill="#f8fafc" opacity="0.72"/>
                   <path d="M160,48 C148,34 126,38 126,84 C126,128 148,136 162,120 C168,102 166,66 160,48 Z" fill="#f8fafc" opacity="0.72"/>`;
        }

        // DWM hiperintensidades (substancia branca profunda lateral)
        let dwmSvg = '';
        if (dwm === 1) {
          dwmSvg = `<circle cx="72" cy="64" r="3" fill="#f8fafc"/><circle cx="64" cy="96" r="2.6" fill="#f8fafc"/>
                    <circle cx="172" cy="70" r="3" fill="#f8fafc"/><circle cx="178" cy="102" r="2.6" fill="#f8fafc"/>`;
        } else if (dwm === 2) {
          dwmSvg = `<ellipse cx="70" cy="68" rx="9" ry="6" fill="#f8fafc" opacity="0.9"/><ellipse cx="66" cy="100" rx="8" ry="6" fill="#f8fafc" opacity="0.9"/>
                    <ellipse cx="174" cy="72" rx="9" ry="6" fill="#f8fafc" opacity="0.9"/><ellipse cx="176" cy="102" rx="8" ry="6" fill="#f8fafc" opacity="0.9"/>`;
        } else if (dwm === 3) {
          dwmSvg = `<path d="M58,54 C76,46 84,78 80,112 C74,126 56,118 54,94 C52,74 52,62 58,54 Z" fill="#f8fafc" opacity="0.88"/>
                    <path d="M186,54 C168,46 160,78 164,112 C170,126 188,118 190,94 C192,74 192,62 186,54 Z" fill="#f8fafc" opacity="0.88"/>`;
        }

        paintSectionGuide('fazPreview', `RM AXIAL FLAIR · FAZEKAS`, `
          <!-- Encefalo axial FLAIR -->
          <ellipse cx="122" cy="84" rx="82" ry="64" fill="#334155" stroke="#64748b" stroke-width="1.6"/>
          <ellipse cx="122" cy="84" rx="74" ry="56" fill="#1e293b"/>
          <line x1="122" y1="22" x2="122" y2="146" stroke="#475569" stroke-width="1"/>
          <!-- Alteracoes de sinal em FLAIR -->
          ${pvSvg}
          ${dwmSvg}
          <!-- Ventriculos laterais (liquor ESCURO em FLAIR) -->
          <path d="M118,52 C108,52 102,68 102,84 C102,102 106,116 116,118 C119,106 119,64 118,52 Z" fill="#050811" stroke="#475569" stroke-width="1"/>
          <path d="M126,52 C136,52 142,68 142,84 C142,102 138,116 128,118 C125,106 125,64 126,52 Z" fill="#050811" stroke="#475569" stroke-width="1"/>
          <text x="122" y="159" text-anchor="middle" fill="#7dd3fc" font-size="7.5" font-family="monospace">PV: ${pv} · DWM (Profunda): ${dwm}</text>
        `, [
          `Periventricular (PV): <b>Grau ${pv}</b>`,
          `Profunda (DWM): <b>Grau ${dwm}</b>`
        ], [
          'Avaliar na sequência <strong>FLAIR axial</strong> (líquor ventricular escuro destaca os halos hiperintensos).',
          '<strong>DWM (clínica):</strong> 1 = focos puntiformes isolados; 2 = início de confluência; 3 = extensas áreas confluentes.'
        ]);
      }
    }

    // Conecta ao renderAllScorePreviews existente

    /* ==========================================================================
       ESQUEMA MTA v2 — CORONAL T1 BILATERAL NO NÍVEL DA PONTE (INTUITIVO)
       ========================================================================== */
    function renderIntuitiveMtaGuide() {
      if (typeof paintSectionGuide !== 'function' || !document.getElementById('mtaPreviewSvg')) return;

      const g = parseInt(document.getElementById('mtaGrade')?.value || '1', 10);
      const side = document.getElementById('mtaSide')?.value || 'bilateral simétrica';

      const gRight = side.includes('esquerda') ? Math.max(0, g - 1) : g;
      const gLeft  = side.includes('direita')  ? Math.max(0, g - 1) : g;

      const colFor = (lvl) => lvl <= 1 ? '#10b981' : (lvl === 2 ? '#f59e0b' : '#ef4444');

      // Desenha cada lobo temporal medial (sideSign: -1 = Direito do pct / esquerda da tela; +1 = Esquerdo do pct)
      function drawTemporalSide(lvl, isRightPatient) {
        const cx = isRightPatient ? 66 : 178;
        const dir = isRightPatient ? -1 : 1; // direcao lateral a partir da ponte

        // Parametros morfologicos por grau MTA (0 a 4)
        const hipRx = [13.5, 13.0, 11.2, 8.8, 6.4][lvl];
        const hipRy = [10.0, 9.5, 7.6, 5.6, 3.8][lvl];
        const chorRy = [2.2, 5.2, 7.2, 9.4, 11.5][lvl];
        const hornRx = [2.4, 3.0, 6.6, 10.2, 13.4][lvl];
        const hornRy = [6.0, 7.0, 10.5, 13.8, 16.8][lvl];
        const hipCol = colFor(lvl);

        // Coordenadas relativas ao centro do hipocampo
        const hx = isRightPatient ? 82 : 162;
        const hy = 96;
        const hornX = hx + dir * (hipRx + hornRx * 0.55 + 1.5);
        const hornY = hy - 3;
        const chorY = hy - hipRy - chorRy * 0.55 - 1;

        // Contorno do lobo temporal (substancia branca + cortex T1)
        const lobePath = isRightPatient
          ? 'M94,54 C74,46 42,46 24,62 C12,76 14,116 32,132 C50,144 82,144 96,130 C98,118 94,108 86,108 L64,108 C56,108 54,84 68,76 C80,70 92,70 96,64 Z'
          : 'M150,54 C170,46 202,46 220,62 C232,76 230,116 212,132 C194,144 162,144 148,130 C146,118 150,108 158,108 L180,108 C188,108 190,84 176,76 C164,70 152,70 148,64 Z';

        // Giro para-hipocampal (abaixo do hipocampo)
        const phg = `<ellipse cx="${hx - dir * 3}" cy="122" rx="18" ry="11" fill="#475569" stroke="#64748b" stroke-width="0.9"/>`;

        // Fissura coroideia (liquor escuro T1 acima do hipocampo)
        const chor = `<ellipse cx="${hx}" cy="${chorY.toFixed(1)}" rx="${(hipRx + 4).toFixed(1)}" ry="${chorRy.toFixed(1)}" fill="#04070e" stroke="#38bdf8" stroke-width="${lvl >= 1 ? 1.4 : 0.9}"/>`;

        // Corno temporal (liquor escuro T1 lateral ao hipocampo)
        const horn = `<ellipse cx="${hornX.toFixed(1)}" cy="${hornY.toFixed(1)}" rx="${hornRx.toFixed(1)}" ry="${hornRy.toFixed(1)}" fill="#04070e" stroke="#f59e0b" stroke-width="${lvl >= 2 ? 1.5 : 0.9}"/>`;

        // Hipocampo + caliper vertical de altura
        const hip = `<ellipse cx="${hx}" cy="${hy}" rx="${hipRx.toFixed(1)}" ry="${hipRy.toFixed(1)}" fill="#64748b" stroke="${hipCol}" stroke-width="2"/>`;
        const caliper = `<line x1="${hx}" y1="${(hy - hipRy + 1).toFixed(1)}" x2="${hx}" y2="${(hy + hipRy - 1).toFixed(1)}" stroke="${hipCol}" stroke-width="1.4" stroke-dasharray="2 1"/>`;

        return `
          <path d="${lobePath}" fill="#334155" stroke="#64748b" stroke-width="1.3"/>
          ${phg}
          ${chor}
          ${horn}
          ${hip}
          ${caliper}
        `;
      }

      const body = `
        <!-- Hemisferios superiores (contexto coronal T1) -->
        <path d="M22,52 C30,22 76,16 122,18 C168,16 214,22 222,52 L198,54 C172,44 150,46 144,54 L100,54 C94,46 72,44 46,54 Z" fill="#2b374b" stroke="#475569" stroke-width="1.1"/>
        <!-- Cisternas perimesencefalicas (liquor escuro T1) -->
        <rect x="86" y="48" width="72" height="96" fill="#04070e"/>
        <!-- Tronco Cerebral / Ponte no centro (ancora anatomica) -->
        <path d="M104,46 L140,46 L146,72 C148,104 146,126 138,144 L106,144 C98,126 96,104 98,72 Z" fill="#526075" stroke="#94a3b8" stroke-width="1.3"/>
        <text x="122" y="102" text-anchor="middle" fill="#cbd5e1" font-size="7.5" font-family="monospace" font-weight="bold">PONTE</text>
        <!-- Lobos Temporais Mediais (D e E) -->
        ${drawTemporalSide(gRight, true)}
        ${drawTemporalSide(gLeft, false)}
        <!-- Convencao Radiologica D / E -->
        <text x="14" y="34" fill="#94a3b8" font-size="8.5" font-family="monospace" font-weight="bold">D</text>
        <text x="224" y="34" fill="#94a3b8" font-size="8.5" font-family="monospace" font-weight="bold">E</text>
        <!-- Legenda de cores no rodape do viewport -->
        <text x="122" y="159" text-anchor="middle" fill="#94a3b8" font-size="7" font-family="monospace">
          <tspan fill="#38bdf8">■ Fiss. Coroideia</tspan>  <tspan fill="#fbbf24">■ Corno Temp.</tspan>  <tspan fill="${colFor(g)}">■ Hipocampo</tspan>
        </text>
      `;

      const ch = [
        `MTA: <b>Grau ${g}/4</b>`,
        `Fissura: <b>${g === 0 ? 'Normal' : (g === 1 ? 'Alarg. leve' : 'Alargada')}</b>`,
        `Corno Temp.: <b>${g <= 1 ? 'Normal' : (g === 2 ? 'Leve' : 'Alargado')}</b>`,
        `Hipocampo: <b>${g <= 1 ? 'Preservado' : (g === 2 ? '↓ Discreta' : (g === 3 ? '↓ Moderada' : '↓ Acentuada'))}</b>`
      ];

      const steps = [
        '<strong>Plano:</strong> RM Coronal T1 perpendicular ao eixo do tronco cerebral, passando pela <strong>ponte anterior</strong>.',
        '<strong>Progressão:</strong> <b>1</b> = só fissura coroideia (azul); <b>2</b> = abre corno temporal (âmbar) + leve ↓ hipocampo; <b>3–4</b> = atrofia hipocampal moderada a acentuada.'
      ];

      paintSectionGuide('mtaPreview', `RM CORONAL T1 · MTA ${g}/4`, body, ch, steps);
    }


/* ==========================================================================
   ORQUESTRADOR UNIFICADO DE VISUALIZAÇÕES (COM ESCOPO POR SEÇÃO)
   ========================================================================== */
window.RadRefVisuals = (function() {
  const examImages = {};
  let rafToken = null;
  let pendingScope = null;

  function renderAllMskUnified() {
    if (typeof _renderMskBaseGuides === 'function') _renderMskBaseGuides();
    if (typeof renderMskOrtSvg === 'function') renderMskOrtSvg();
    if (typeof renderImprovedShoulderGuide === 'function') renderImprovedShoulderGuide();
    if (typeof window.renderExtraMskJointGuides === 'function') window.renderExtraMskJointGuides();
    if (typeof window.renderRealisticMskExams === 'function') window.renderRealisticMskExams();
  }

  function renderFullPipeline() {
    _renderBaseScorePreviews();
    renderRealisticPacsPreviews();
    renderAllMskUnified();
    renderCrossSectionGuides();
    renderPedNeuroGuides();
    renderIntuitiveMtaGuide();
    if (typeof window.renderRealisticNeuroExams === 'function') window.renderRealisticNeuroExams();
    if (typeof window.renderRealisticAbdomeExams === 'function') window.renderRealisticAbdomeExams();
    if (typeof window.renderRealisticMskExams === 'function') window.renderRealisticMskExams();
    if (typeof window.renderRealisticToraxExams === 'function') window.renderRealisticToraxExams();
    if (typeof window.renderRealisticUsgExams === 'function') window.renderRealisticUsgExams();
    if (typeof window.renderRealisticPedExams === 'function') window.renderRealisticPedExams();
    if (typeof window.renderRealisticObsExams === 'function') window.renderRealisticObsExams();
    if (typeof window.renderRealisticGeralContraste === 'function') window.renderRealisticGeralContraste();
    renderVisualFallbacks();
  }

  function renderForSection(secId) {
    if (!secId) {
      renderFullPipeline();
      return;
    }
    switch (secId) {
      case 'sec-msk':
        renderRealisticPacsPreviews();
        renderAllMskUnified();
        break;
      case 'sec-neuro':
        _renderBaseScorePreviews();
        renderRealisticPacsPreviews();
        renderCrossSectionGuides();
        renderPedNeuroGuides();
        renderIntuitiveMtaGuide();
        if (typeof window.renderRealisticNeuroExams === 'function') window.renderRealisticNeuroExams();
        break;
      case 'sec-pediatria':
        _renderBaseScorePreviews();
        renderRealisticPacsPreviews();
        renderPedNeuroGuides();
        if (typeof window.renderRealisticPedExams === 'function') window.renderRealisticPedExams();
        break;
      case 'sec-abdome':
        _renderBaseScorePreviews();
        renderRealisticPacsPreviews();
        renderCrossSectionGuides();
        if (typeof window.renderRealisticAbdomeExams === 'function') window.renderRealisticAbdomeExams();
        break;
      case 'sec-torax':
        _renderBaseScorePreviews();
        renderRealisticPacsPreviews();
        renderCrossSectionGuides();
        if (typeof window.renderRealisticToraxExams === 'function') window.renderRealisticToraxExams();
        break;
      case 'sec-geral':
        _renderBaseScorePreviews();
        renderRealisticPacsPreviews();
        renderCrossSectionGuides();
        if (typeof window.renderRealisticGeralContraste === 'function') window.renderRealisticGeralContraste();
        break;
      case 'sec-contraste':
        renderContrastPreviews();
        renderTablePreviews();
        if (typeof window.renderRealisticGeralContraste === 'function') window.renderRealisticGeralContraste();
        break;
      case 'sec-usg':
        _renderBaseScorePreviews();
        renderRealisticPacsPreviews();
        if (typeof window.renderRealisticUsgExams === 'function') window.renderRealisticUsgExams();
        break;
      case 'sec-obstetricia':
        _renderBaseScorePreviews();
        renderRealisticPacsPreviews();
        if (typeof window.renderRealisticObsExams === 'function') window.renderRealisticObsExams();
        break;
      default:
        renderFullPipeline();
        break;
    }
    renderVisualFallbacks();
  }

  function scheduleRender(scopeEl) {
    const sec = scopeEl && scopeEl.closest ? scopeEl.closest('.section-block') : null;
    const secId = sec ? sec.id : null;
    if (pendingScope === 'ALL' || !secId) {
      pendingScope = 'ALL';
    } else if (pendingScope && pendingScope !== secId) {
      pendingScope = 'ALL';
    } else {
      pendingScope = secId;
    }
    if (rafToken) return;
    rafToken = requestAnimationFrame(() => {
      const scope = pendingScope;
      rafToken = null;
      pendingScope = null;
      if (!scope || scope === 'ALL') renderFullPipeline();
      else renderForSection(scope);
    });
  }

  return {
    registerExamImage(id, config) { examImages[id] = config; },
    getExamImage(id) { return examImages[id] || null; },
    renderAll: renderFullPipeline,
    renderAllMsk: renderAllMskUnified,
    renderForSection,
    scheduleRender
  };
})();

window.renderAllMskGuides = function() {
  window.RadRefVisuals.renderAllMsk();
};

window.renderAllScorePreviews = function(scopeEl) {
  if (window.__radrefBooting) return;
  const target = scopeEl || document.querySelector('.section-block.active');
  if (target) {
    window.RadRefVisuals.scheduleRender(target);
  } else {
    window.RadRefVisuals.renderAll();
  }
};
