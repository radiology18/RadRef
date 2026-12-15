/* ==========================================================================
   RADREF — PLACAS RADIOLÓGICAS REALISTAS (ABDOME & PELVE: TC / RM)
   Imagens reais anonimizadas (Wikimedia Commons CC0 & NIH Open-i/MedPix CC-BY)
   + camada interativa PACS, toggle de marcações e Lightbox com zoom.
   ========================================================================== */
(function initRealisticAbdomeModule() {
  const V = '?v=15';
  const ABD_IMG = {
    liver:    'assets/exams/abdome/liver_ct.jpg' + V,
    adrenal:  'assets/exams/abdome/adrenal_ct.jpg' + V,
    adrIp:    'assets/exams/abdome/adrenal_ip_mri.jpg' + V,
    adrOp:    'assets/exams/abdome/adrenal_op_mri.jpg' + V,
    pancreas: 'assets/exams/abdome/pancreas_ct.jpg' + V,
    kidney:   'assets/exams/abdome/kidney_ct.jpg' + V,
    prostate: 'assets/exams/abdome/prostate_t2_mri.jpg' + V,
    bladder:  'assets/exams/abdome/bladder_t2_mri.jpg' + V,
    pelvisF:  'assets/exams/abdome/pelvis_f_t2_mri.jpg' + V
  };

  function buildSingleSvg(prefix, imgMarkup, modLabel, overlaySvg, defsExtra = '') {
    const ruler = `<g stroke="#64748b" stroke-width="0.7" opacity="0.6">
      <line x1="236" y1="26" x2="241" y2="26"/><line x1="238" y1="46" x2="241" y2="46"/>
      <line x1="236" y1="66" x2="241" y2="66"/><line x1="238" y1="86" x2="241" y2="86"/>
      <line x1="236" y1="106" x2="241" y2="106"/><line x1="238" y1="126" x2="241" y2="126"/>
      <line x1="236" y1="146" x2="241" y2="146"/>
    </g>`;
    return `<svg viewBox="0 0 244 168" xmlns="http://www.w3.org/2000/svg" class="pacs-realistic-svg" data-prefix="${prefix}">
      <defs>
        <filter id="abSoft_${prefix}" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="2.0"/>
        </filter>
        <filter id="abGlow_${prefix}" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="1.4" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        ${defsExtra}
      </defs>
      <rect width="244" height="168" fill="#000000"/>
      ${imgMarkup}
      <g class="pacs-overlay-layer">${overlaySvg}</g>
      ${ruler}
      <rect x="4" y="4" width="${Math.min(198, modLabel.length * 4.7 + 12)}" height="14" rx="3" fill="rgba(2,6,14,0.82)"/>
      <text x="9" y="13.5" fill="#94a3b8" font-size="7.1" font-family="monospace" font-weight="700">${modLabel}</text>
    </svg>`;
  }

  function attachControls(svgBox, chips, steps, isDual = false) {
    svgBox.classList.add('pacs-zoomable');
    if (isDual) svgBox.classList.add('pacs-dual-plate');
    svgBox.title = 'Clique para ampliar em tela cheia';

    const prefix = svgBox.id.replace(/Svg$/, '');
    const chipsBox = document.getElementById(prefix + 'Chips');
    if (chipsBox && Array.isArray(chips)) {
      chipsBox.innerHTML = chips.map(c => `<span class="usg-chip">${c}</span>`).join('');
    }
    const wrap = svgBox.closest('.usg-preview-wrap');
    if (wrap) {
      if (isDual) wrap.classList.add('pacs-dual-wrap');
      const legend = wrap.querySelector('.usg-legend');
      if (legend && Array.isArray(steps) && steps.length) {
        let howto = legend.querySelector('.msk-howto');
        if (!howto) { howto = document.createElement('div'); howto.className = 'msk-howto'; legend.appendChild(howto); }
        howto.innerHTML = steps.map(s => `<div>• ${s}</div>`).join('');
      }
      if (legend && !wrap.querySelector('.pacs-mini-controls')) {
        const ctrl = document.createElement('div');
        ctrl.className = 'pacs-mini-controls';
        ctrl.innerHTML = `
          <button type="button" class="pacs-mini-btn" data-action="toggle-overlay">🎯 Ocultar marcações</button>
          <button type="button" class="pacs-mini-btn" data-action="zoom-exam">🔍 Ampliar</button>
        `;
        legend.appendChild(ctrl);
      }
    }
  }

  function paintSingle(prefix, imgMarkup, modLabel, overlaySvg, chips, steps, defsExtra = '') {
    const svgBox = document.getElementById(prefix + 'Svg');
    if (!svgBox) return;
    svgBox.innerHTML = buildSingleSvg(prefix, imgMarkup, modLabel, overlaySvg, defsExtra);
    attachControls(svgBox, chips, steps, false);
  }

  function renderRealisticAbdomeExams() {
    // =======================================================================
    // 1. ACR LI-RADS v2018 — Dual-Phase Real CT (Arterial vs. Portal/Tardia)
    // =======================================================================
    if (document.getElementById('lrPreviewSvg')) {
      const tiv = document.getElementById('lrTiv')?.value === 'yes';
      const aphe = document.getElementById('lrAphe')?.value === 'yes';
      const wash = !!document.getElementById('lrWash')?.checked;
      const cap = !!document.getElementById('lrCap')?.checked;
      const grow = !!document.getElementById('lrGrow')?.checked;
      const sz = document.getElementById('lrSize')?.value || '10_19';
      const r = sz === 'lt10' ? 6.5 : (sz === '10_19' ? 10.5 : 15);
      const szLbl = sz === 'lt10' ? '< 10 mm' : (sz === '10_19' ? '10–19 mm' : '≥ 20 mm');

      // Nodulo no lobo hepatico direito (placa 1: x=76, y=82; placa 2: x=304, y=82)
      const artFill = aphe ? '#f1f5f9' : '#64748b';
      const artOp = aphe ? 0.88 : 0.45;
      const portFill = wash ? '#26303d' : (aphe ? '#94a3b8' : '#64748b');
      const portOp = wash ? 0.86 : 0.48;

      const dualSvg = `<svg viewBox="0 0 460 186" xmlns="http://www.w3.org/2000/svg" class="pacs-realistic-svg pacs-dual-svg" data-prefix="lrPreview">
        <defs>
          <filter id="lrBlur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.4"/></filter>
        </defs>
        <rect width="460" height="186" fill="#000000"/>
        <!-- Fase Arterial (esquerda) -->
        <image href="${ABD_IMG.liver}" x="4" y="6" width="224" height="168" preserveAspectRatio="xMidYMid meet"/>
        <circle cx="76" cy="82" r="${r}" fill="${artFill}" opacity="${artOp}" filter="url(#lrBlur)"/>
        ${tiv ? `<path d="M98,74 Q112,72 122,78" stroke="#f8fafc" stroke-width="5.5" stroke-linecap="round" fill="none" opacity="0.88" filter="url(#lrBlur)"/>` : ''}

        <line x1="230" y1="6" x2="230" y2="180" stroke="#1e293b" stroke-width="1.5"/>

        <!-- Fase Portal / Tardia (direita) -->
        <image href="${ABD_IMG.liver}" x="232" y="6" width="224" height="168" preserveAspectRatio="xMidYMid meet"/>
        <circle cx="304" cy="82" r="${r}" fill="${portFill}" opacity="${portOp}" filter="url(#lrBlur)"/>
        ${cap ? `<circle cx="304" cy="82" r="${(r + 0.8).toFixed(1)}" fill="none" stroke="#f1f5f9" stroke-width="1.8" opacity="0.9" filter="url(#lrBlur)"/>` : ''}

        <g class="pacs-overlay-layer">
          <!-- Ponteiros discretos Fase Arterial -->
          <path d="M40,42 L70,74" stroke="${aphe ? '#f59e0b' : '#94a3b8'}" stroke-width="0.9" fill="none"/>
          <circle cx="71" cy="75" r="1.4" fill="${aphe ? '#f59e0b' : '#94a3b8'}"/>
          <rect x="8" y="31" width="60" height="10" rx="2" fill="rgba(2,6,14,0.85)"/>
          <text x="38" y="38" text-anchor="middle" fill="${aphe ? '#fde68a' : '#cbd5e1'}" font-size="5.8" font-family="monospace" font-weight="700">${aphe ? 'APHE (+)' : 'Sem APHE'}</text>
          ${tiv ? `<path d="M148,46 L114,74" stroke="#ef4444" stroke-width="1" fill="none"/><rect x="132" y="34" width="60" height="11" rx="2" fill="rgba(2,6,14,0.88)"/><text x="162" y="41.5" text-anchor="middle" fill="#fca5a5" font-size="6" font-family="monospace" font-weight="700">LR-TIV (+)</text>` : ''}

          <!-- Ponteiros discretos Fase Portal -->
          <path d="M268,42 L298,74" stroke="${wash ? '#ef4444' : '#38bdf8'}" stroke-width="0.9" fill="none"/>
          <circle cx="299" cy="75" r="1.4" fill="${wash ? '#ef4444' : '#38bdf8'}"/>
          <rect x="238" y="31" width="76" height="10" rx="2" fill="rgba(2,6,14,0.85)"/>
          <text x="276" y="38" text-anchor="middle" fill="${wash ? '#fca5a5' : '#7dd3fc'}" font-size="5.8" font-family="monospace" font-weight="700">${wash ? 'Washout (+)' : 'Sem washout'}${cap ? ' · Cáps.' : ''}</text>

          <text x="12" y="160" fill="#cbd5e1" font-size="7.5" font-family="monospace" font-weight="700">D</text>
          <text x="218" y="160" fill="#cbd5e1" font-size="7.5" font-family="monospace" font-weight="700">E</text>
          <text x="240" y="160" fill="#cbd5e1" font-size="7.5" font-family="monospace" font-weight="700">D</text>
          <text x="446" y="160" fill="#cbd5e1" font-size="7.5" font-family="monospace" font-weight="700">E</text>
        </g>

        <rect x="6" y="5" width="128" height="14" rx="3" fill="rgba(2,6,14,0.85)"/>
        <text x="11" y="14.5" fill="#94a3b8" font-size="7.1" font-family="monospace" font-weight="700">TC/RM · FASE ARTERIAL</text>
        <rect x="236" y="5" width="152" height="14" rx="3" fill="rgba(2,6,14,0.85)"/>
        <text x="241" y="14.5" fill="#94a3b8" font-size="7.1" font-family="monospace" font-weight="700">TC/RM · FASE PORTAL / TARDIA</text>

        <rect x="108" y="169" width="244" height="14" rx="3" fill="rgba(2,6,14,0.88)"/>
        <text x="230" y="178.5" text-anchor="middle" fill="${tiv ? '#ef4444' : '#38bdf8'}" font-size="7.2" font-family="monospace" font-weight="700">
          LI-RADS · ${szLbl} · APHE:${aphe ? '+' : '−'} · WO:${wash ? '+' : '−'} · CÁPS:${cap ? '+' : '−'}${grow ? ' · CRESC:+' : ''}
        </text>
      </svg>`;

      const svgBox = document.getElementById('lrPreviewSvg');
      svgBox.innerHTML = dualSvg;
      attachControls(svgBox,
        [`Tamanho: <b>${szLbl}</b>`, `APHE: <b>${aphe ? 'Sim' : 'Não'}</b>`, `Washout: <b>${wash ? 'Sim' : 'Não'}</b>`, `Cápsula: <b>${cap ? 'Sim' : 'Não'}</b>`],
        ['<strong>Fase Arterial (esq.):</strong> avaliar hiperrealce arterial não periférico (APHE) e invasão vascular (LR-TIV).',
         '<strong>Fase Portal/Tardia (dir.):</strong> avaliar clareamento (washout) não periférico e cápsula com realce.'],
        true
      );
    }

    // =======================================================================
    // 2. ACR PI-RADS v2.1 — Real 3T Axial T2 Prostate MRI
    // =======================================================================
    if (document.getElementById('piPreviewSvg')) {
      const pz = document.getElementById('piZone')?.value === 'pz';
      const dwi = parseInt(document.getElementById('piDwi')?.value || '3', 10);
      const t2 = parseInt(document.getElementById('piT2')?.value || '3', 10);
      const dce = document.getElementById('piDce')?.value === 'pos';
      const dom = pz ? dwi : t2;
      const col = dom >= 4 ? '#ef4444' : (dom === 3 ? '#f59e0b' : '#10b981');
      const r = dom >= 5 ? 15 : (dom === 4 ? 10 : 7.5);
      // Zona Periferica (clara, posterolateral) vs Zona de Transicao (central/anterior)
      const lx = pz ? 166 : 102;
      const ly = pz ? 116 : 66;

      // Foco hipointenso T2 organico sobre a RM 3T real da prostata
      const imgMarkup = `
        <image href="${ABD_IMG.prostate}" x="10" y="0" width="224" height="168" preserveAspectRatio="xMidYMid meet"/>
        ${dom >= 3 ? `<ellipse cx="${lx}" cy="${ly}" rx="${r}" ry="${(r * 0.72).toFixed(1)}" transform="rotate(${pz ? -22 : 12} ${lx} ${ly})" fill="#090d14" opacity="${dom >= 4 ? 0.78 : 0.52}" filter="url(#abSoft_piPreview)"/>` : ''}
      `;
      const ov = `
        <path d="M${pz ? 210 : 34},${pz ? 136 : 44} L${lx},${ly}" stroke="${col}" stroke-width="1" fill="none"/>
        <circle cx="${lx}" cy="${ly}" r="1.6" fill="${col}"/>
        <rect x="${pz ? 168 : 8}" y="${pz ? 132 : 34}" width="66" height="11" rx="2" fill="rgba(2,6,14,0.86)"/>
        <text x="${pz ? 201 : 41}" y="${pz ? 140 : 41.5}" text-anchor="middle" fill="${col}" font-size="6.2" font-family="monospace" font-weight="700">${pz ? 'ZP (DWI dom.)' : 'ZT (T2 dom.)'}</text>
        <rect x="44" y="151" width="156" height="13" rx="3" fill="rgba(2,6,14,0.86)"/>
        <text x="122" y="160" text-anchor="middle" fill="${col}" font-size="6.9" font-family="monospace" font-weight="700">
          ${pz ? 'ZONA PERIFÉRICA' : 'ZONA TRANSIÇÃO'} · T2:${t2} · DWI:${dwi}${dce ? ' · DCE+' : ''}
        </text>
      `;
      paintSingle('piPreview', imgMarkup, 'RM 3T AXIAL T2 · PRÓSTATA', ov,
        [`Zona: <b>${pz ? 'Periférica (ZP)' : 'Transição (ZT)'}</b>`, `T2: <b>${t2}</b> · DWI: <b>${dwi}</b>`, `DCE: <b>${dce ? 'Positivo' : 'Negativo'}</b>`],
        ['<strong>Zona Periférica (ZP):</strong> sequência dominante é <b>DWI/ADC</b> (DCE+ eleva PI-RADS 3 → 4).',
         '<strong>Zona de Transição (ZT):</strong> sequência dominante é <b>T2</b> (lesão lenticular/não circunscrita "carvão borrado"; ≥ 15 mm = escore 5).']
      );
    }

    // =======================================================================
    // 3. VI-RADS — Real Sagittal T2 Urinary Bladder MRI
    // =======================================================================
    if (document.getElementById('viPreviewSvg')) {
      const sc = parseInt(document.getElementById('viSc')?.value || '2', 10);
      const dwi = parseInt(document.getElementById('viDwi')?.value || '2', 10);
      const dce = parseInt(document.getElementById('viDce')?.value || '2', 10);
      let viFinal = 2;
      if (dwi === 5 || dce === 5) viFinal = 5;
      else if (dwi === 4 || dce === 4) viFinal = 4;
      else if (sc === 1 && dwi === 1 && dce === 1) viFinal = 1;
      else if (sc <= 3 && dwi <= 2 && dce <= 3) viFinal = 2;
      else viFinal = 3;
      const col = viFinal <= 2 ? '#10b981' : (viFinal === 3 ? '#f59e0b' : '#ef4444');
      // Na placa real bladder_t2_mri.jpg, a lesao intraluminal vesical esta em cx=102, cy=114, parede muscular inferior em y=124..128
      const imgMarkup = `
        <image href="${ABD_IMG.bladder}" x="10" y="0" width="224" height="168" preserveAspectRatio="xMidYMid meet"/>
        ${viFinal >= 4 ? `<ellipse cx="105" cy="${viFinal >= 5 ? 128 : 124}" rx="${viFinal >= 5 ? 14 : 10}" ry="${viFinal >= 5 ? 7 : 4.5}" fill="#64748b" opacity="0.72" filter="url(#abSoft_viPreview)"/>` : ''}
      `;
      const ov = `
        <path d="M182,116 L112,116" stroke="#38bdf8" stroke-width="0.9" fill="none"/>
        <circle cx="111" cy="116" r="1.4" fill="#38bdf8"/>
        <rect x="174" y="109" width="60" height="11" rx="2" fill="rgba(2,6,14,0.86)"/>
        <text x="204" y="116.5" text-anchor="middle" fill="#7dd3fc" font-size="6" font-family="monospace" font-weight="700">Lesão vesical</text>

        <path d="M182,134 L108,125" stroke="${col}" stroke-width="0.95" fill="none"/>
        <circle cx="106" cy="125" r="1.5" fill="${col}"/>
        <rect x="164" y="130" width="72" height="11" rx="2" fill="rgba(2,6,14,0.86)"/>
        <text x="200" y="137.5" text-anchor="middle" fill="${col}" font-size="5.8" font-family="monospace" font-weight="700">${viFinal <= 2 ? 'Muscular íntegra' : (viFinal === 3 ? 'Equívoca' : (viFinal === 4 ? 'Invasão muscular' : 'Extravesical'))}</text>

        <rect x="38" y="151" width="168" height="13" rx="3" fill="rgba(2,6,14,0.86)"/>
        <text x="122" y="160" text-anchor="middle" fill="${col}" font-size="6.9" font-family="monospace" font-weight="700">
          VI-RADS ${viFinal} · SC:${sc} · DWI:${dwi} · DCE:${dce}
        </text>
      `;
      paintSingle('viPreview', imgMarkup, `RM SAGITAL T2 · VI-RADS ${viFinal}`, ov,
        [`Final: <b>VI-RADS ${viFinal}</b>`, `SC: <b>${sc}</b>`, `DWI: <b>${dwi}</b>`, `DCE: <b>${dce}</b>`],
        ['<strong>Hierarquia VI-RADS (Panebianco):</strong> DWI é a sequência dominante primária (se qualidade ótima); DWI ≤ 2 prevalece sobre SC 3 / DCE 3 equívocos.']
      );
    }

    // =======================================================================
    // 4. ACR O-RADS MRI — Real Axial T2 Female Pelvis MRI + DCE Curve Inset
    // =======================================================================
    if (document.getElementById('ormPreviewSvg')) {
      const type = document.getElementById('ormType')?.value || 'simples';
      const curve = document.getElementById('ormCurve')?.value || 'na';
      const isHigh = curve === 'tipo3' || type === 'peritoneal';
      const isInterm = !isHigh && (curve === 'tipo2' || type === 'solido');
      const col = isHigh ? '#ef4444' : (isInterm ? '#f59e0b' : '#10b981');
      const curvePath = curve === 'tipo3'
        ? 'M184,52 Q192,28 206,27 L228,28'
        : (curve === 'tipo2' ? 'M184,52 Q200,38 228,36' : 'M184,52 Q208,47 228,43');
      const curveLbl = (type === 'solido' && curve === 'na') ? 'SELECIONE CURVA DCE' : (curve === 'tipo3' ? 'TIPO 3 (ALTO RISCO)' : (curve === 'tipo2' ? 'TIPO 2 (INTERM.)' : (curve === 'tipo1' ? 'TIPO 1 (BAIXO RISCO)' : 'SEM TECIDO SÓLIDO')));
      const imgMarkup = `<image href="${ABD_IMG.pelvisF}" x="10" y="0" width="224" height="168" preserveAspectRatio="xMidYMid meet"/>`;
      const ov = `
        <path d="M40,124 L84,112" stroke="${col}" stroke-width="0.95" fill="none"/>
        <circle cx="86" cy="111.5" r="1.5" fill="${col}"/>
        <rect x="6" y="120" width="60" height="11" rx="2" fill="rgba(2,6,14,0.86)"/>
        <text x="36" y="127.5" text-anchor="middle" fill="${col}" font-size="5.8" font-family="monospace" font-weight="700">Lesão anexial</text>
        <path d="M188,82 L146,88" stroke="#38bdf8" stroke-width="0.9" fill="none"/>
        <circle cx="144" cy="88" r="1.4" fill="#38bdf8"/>
        <rect x="184" y="75" width="42" height="11" rx="2" fill="rgba(2,6,14,0.86)"/>
        <text x="205" y="82.5" text-anchor="middle" fill="#7dd3fc" font-size="5.8" font-family="monospace" font-weight="700">Útero</text>
        <rect x="176" y="18" width="58" height="42" rx="4" fill="rgba(2,6,14,0.88)" stroke="#334155" stroke-width="0.9"/>
        <text x="205" y="25.5" text-anchor="middle" fill="#94a3b8" font-size="5.2" font-family="monospace">CURVA DCE</text>
        <path d="M184,52 Q196,35 228,33" fill="none" stroke="#64748b" stroke-width="0.9" stroke-dasharray="2 1.5"/>
        <path d="${curvePath}" fill="none" stroke="${col}" stroke-width="1.8"/>
        <rect x="30" y="151" width="184" height="13" rx="3" fill="rgba(2,6,14,0.86)"/>
        <text x="122" y="160" text-anchor="middle" fill="${col}" font-size="6.8" font-family="monospace" font-weight="700">
          O-RADS RM · ${curveLbl}
        </text>
      `;
      paintSingle('ormPreview', imgMarkup, 'RM AXIAL T2 · PELVE / O-RADS', ov,
        [`Curva DCE: <b>${curveLbl}</b>`],
        ['<strong>Referência interna:</strong> comparar a curva de realce dinâmico (DCE) do tecido sólido com o <strong>miométrio externo</strong> (tracejado).']
      );
    }

    // =======================================================================
    // 5. QUEDA DE SINAL ADRENAL (RM CHEMICAL SHIFT) — Dual Real In/Out-of-Phase MRI!
    // =======================================================================
    if (document.getElementById('csPreviewSvg')) {
      const aip = num('csAip'), aop = num('csAop'), bip = num('csBip'), bop = num('csBop');
      const sii = (Number.isFinite(aip) && Number.isFinite(aop) && aip > 0) ? ((aip - aop) / aip) * 100 : null;
      const asr = (Number.isFinite(aip) && Number.isFinite(aop) && Number.isFinite(bip) && Number.isFinite(bop) && aip > 0 && bip > 0 && bop > 0)
        ? ((aop / bop) / (aip / bip)) : null;
      const isAdenoma = (sii !== null && sii > 16.5) || (asr !== null && asr < 0.71);
      const col = (sii === null && asr === null) ? '#38bdf8' : (isAdenoma ? '#10b981' : '#f59e0b');

      const dualSvg = `<svg viewBox="0 0 460 186" xmlns="http://www.w3.org/2000/svg" class="pacs-realistic-svg pacs-dual-svg" data-prefix="csPreview">
        <rect width="460" height="186" fill="#000000"/>
        <image href="${ABD_IMG.adrIp}" x="4" y="6" width="224" height="168" preserveAspectRatio="xMidYMid meet"/>
        <line x1="230" y1="6" x2="230" y2="180" stroke="#1e293b" stroke-width="1.5"/>
        <image href="${ABD_IMG.adrOp}" x="232" y="6" width="224" height="168" preserveAspectRatio="xMidYMid meet"/>

        <g class="pacs-overlay-layer">
          <!-- ROI Adrenal Esquerda + Baco (In-Phase) -->
          <circle cx="141" cy="102" r="7.2" fill="none" stroke="#38bdf8" stroke-width="1.3" stroke-dasharray="2 1.5"/>
          <circle cx="177" cy="122" r="9" fill="none" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="2 1.5"/>
          <path d="M162,44 L144,94" stroke="#38bdf8" stroke-width="0.85" fill="none"/>
          <rect x="134" y="32" width="60" height="10" rx="2" fill="rgba(2,6,14,0.85)"/>
          <text x="164" y="39" text-anchor="middle" fill="#7dd3fc" font-size="5.8" font-family="monospace" font-weight="700">Adrenal (IP)</text>

          <!-- ROI Adrenal Esquerda + Baco (Out-of-Phase: queda real de sinal!) -->
          <circle cx="369" cy="102" r="7.2" fill="none" stroke="${col}" stroke-width="1.5"/>
          <circle cx="405" cy="122" r="9" fill="none" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="2 1.5"/>
          <path d="M390,44 L372,94" stroke="${col}" stroke-width="0.85" fill="none"/>
          <rect x="356" y="32" width="74" height="10" rx="2" fill="rgba(2,6,14,0.85)"/>
          <text x="393" y="39" text-anchor="middle" fill="${col}" font-size="5.8" font-family="monospace" font-weight="700">Queda de sinal (OP)</text>
        </g>

        <rect x="6" y="5" width="128" height="14" rx="3" fill="rgba(2,6,14,0.85)"/>
        <text x="11" y="14.5" fill="#94a3b8" font-size="7.1" font-family="monospace" font-weight="700">RM T1 · EM FASE (IN-PHASE)</text>
        <rect x="236" y="5" width="154" height="14" rx="3" fill="rgba(2,6,14,0.85)"/>
        <text x="241" y="14.5" fill="#94a3b8" font-size="7.1" font-family="monospace" font-weight="700">RM T1 · FORA DE FASE (OUT-PHASE)</text>

        <rect x="92" y="169" width="276" height="14" rx="3" fill="rgba(2,6,14,0.88)"/>
        <text x="230" y="178.5" text-anchor="middle" fill="${col}" font-size="7.2" font-family="monospace" font-weight="700">
          ${sii !== null ? `SII = ${fmt(sii, 1)}%${asr !== null ? ` · ASR = ${fmt(asr, 2)}` : ''} (${isAdenoma ? 'ADENOMA RICO EM LIPÍDIOS' : 'SEM QUEDA SIGNIFICATIVA'})` : 'QUEDA DE SINAL (SII > 16,5% · ASR < 0,71 = ADENOMA)'}
        </text>
      </svg>`;

      const svgBox = document.getElementById('csPreviewSvg');
      svgBox.innerHTML = dualSvg;
      attachControls(svgBox,
        [`SII: <b>${sii !== null ? fmt(sii, 1) + '%' : '—'}</b>`, `ASR: <b>${asr !== null ? fmt(asr, 2) : '—'}</b>`],
        ['<strong>Artefato "tinta nanquim" (India-ink):</strong> identifica a sequência <b>Fora de Fase (OP)</b> na borda dos órgãos com gordura.',
         '<strong>Critério diagnóstico:</strong> queda visual + <b>SII &gt; 16,5%</b> ou <b>ASR &lt; 0,71</b> confirmam adenoma adrenal rico em lipídios.'],
        true
      );
    }

    // =======================================================================
    // 6. WASHOUT ADRENAL (TC MULTIFÁSICA) — Real CC0 Adrenal-Level CT
    // =======================================================================
    if (document.getElementById('washPreviewSvg')) {
      const pre = num('washPre'), ven = num('washVen'), del = num('washDel');
      const apw = (Number.isFinite(pre) && Number.isFinite(ven) && Number.isFinite(del) && (ven - pre) !== 0)
        ? ((ven - del) / (ven - pre)) * 100 : null;
      const rpw = (Number.isFinite(ven) && Number.isFinite(del) && ven !== 0)
        ? ((ven - del) / ven) * 100 : null;
      const isAd = (Number.isFinite(pre) && pre <= 10) || (apw !== null && apw >= 60) || (rpw !== null && rpw >= 40);
      const col = (apw === null && rpw === null && !Number.isFinite(pre)) ? '#38bdf8' : (isAd ? '#10b981' : '#f59e0b');
      // Nódulo adrenal esquerdo discreto realista na loja adrenal esquerda (anterolateral à aorta: x=148, y=94)
      const nodTone = Number.isFinite(pre) && pre <= 10 ? '#334155' : '#738294';
      const imgMarkup = `
        <image href="${ABD_IMG.adrenal}" x="10" y="0" width="224" height="168" preserveAspectRatio="xMidYMid meet"/>
        <ellipse cx="148" cy="94" rx="7.2" ry="5.8" fill="${nodTone}" opacity="0.88" filter="url(#abSoft_washPreview)"/>
      `;
      const ov = `
        <circle cx="148" cy="94" r="5" fill="none" stroke="${col}" stroke-width="1.2" stroke-dasharray="2 1.5"/>
        <path d="M184,74 L153,91" stroke="${col}" stroke-width="0.9" fill="none"/>
        <rect x="166" y="63" width="66" height="11" rx="2" fill="rgba(2,6,14,0.86)"/>
        <text x="199" y="70.5" text-anchor="middle" fill="${col}" font-size="5.8" font-family="monospace" font-weight="700">ROI Adrenal E</text>
        <rect x="26" y="150" width="192" height="13" rx="3" fill="rgba(2,6,14,0.86)"/>
        <text x="122" y="159" text-anchor="middle" fill="${col}" font-size="6.8" font-family="monospace" font-weight="700">
          ${apw !== null ? `APW ${fmt(apw, 0)}% · RPW ${fmt(rpw, 0)}% (${isAd ? 'ADENOMA' : 'INDETERMINADO'})` : (rpw !== null ? `RPW ${fmt(rpw, 0)}% (CORTE ≥ 40%)` : 'PRÉ (≤10 HU) · PORTAL 60s · TARDIA 15m')}
        </text>
      `;
      paintSingle('washPreview', imgMarkup, 'TC MULTIFÁSICA · ADRENAL', ov,
        [`Pré: <b>${Number.isFinite(pre) ? fmt(pre,0)+' HU' : '—'}</b>`, `APW: <b>${apw !== null ? fmt(apw,0)+'%' : '—'}</b>`, `RPW: <b>${rpw !== null ? fmt(rpw,0)+'%' : '—'}</b>`],
        ['<strong>ROI:</strong> cobrir 1/2 a 2/3 da lesão central (evitando bordas/gordura adjacente) nas fases sem contraste, portal (60–70 s) e tardia (15 min).',
         '<strong>Cortes de adenoma:</strong> Pré-C ≤ 10 HU, ou <b>APW ≥ 60%</b>, ou <b>RPW ≥ 40%</b>.']
      );
    }

    // =======================================================================
    // 7. BOSNIAK 2019 — Real CC0 Bilateral Kidneys CT + Dynamic Renal Cyst
    // =======================================================================
    if (document.getElementById('bosPreviewSvg')) {
      const prot = document.getElementById('bosProtrusao')?.value || 'none';
      const wall = document.getElementById('bosParede')?.value || 'fina';
      const sept = document.getElementById('bosSeptos')?.value || '0';
      const aten = document.getElementById('bosAten')?.value || 'agua';

      const isIV = prot === 'agudo_4';
      const isIII = !isIV && (prot === 'obtuso_3' || wall === 'espessa');
      const isIIF = !isIV && !isIII && (wall === 'minimamente' || sept === '4_plus' || aten === 'rm_t1_het');
      const isInc = !isIV && !isIII && !isIIF && aten === 'ct_het_no_enh';
      const isII = !isIV && !isIII && !isIIF && !isInc && (sept === '1_3' || aten !== 'agua');
      const cls = isIV ? 'IV' : (isIII ? 'III' : (isIIF ? 'IIF' : (isInc ? 'INCOMPLETO' : (isII ? 'II' : 'I'))));
      const col = (cls === 'I' || cls === 'II') ? '#10b981' : ((cls === 'IIF' || cls === 'INCOMPLETO') ? '#f59e0b' : '#ef4444');

      const fluidFill = (aten === 'hiper_70' || aten === '31_69_homog') ? '#8c99a8' : (aten === 'rm_t1_het' ? '#64748b' : '#1b2430');
      const wallW = wall === 'espessa' ? 2.8 : (wall === 'minimamente' ? 1.8 : 0.9);
      const wallStroke = wall === 'fina' ? '#94a3b8' : '#e2e8f0';
      const septSvg = sept === '0' ? '' : (sept === '1_3'
        ? `<line x1="152" y1="89" x2="170" y2="101" stroke="#cbd5e1" stroke-width="0.9"/>`
        : `<line x1="151" y1="89" x2="171" y2="100" stroke="#e2e8f0" stroke-width="1.2"/>
           <line x1="152" y1="101" x2="170" y2="88" stroke="#e2e8f0" stroke-width="1.2"/>
           <line x1="161" y1="84" x2="161" y2="106" stroke="#cbd5e1" stroke-width="1.1"/>
           <line x1="150" y1="95" x2="172" y2="95" stroke="#cbd5e1" stroke-width="1.0"/>`);
      const nodSvg = isIV
        ? `<circle cx="166" cy="98" r="4.6" fill="#f1f5f9" opacity="0.95" filter="url(#abGlow_bosPreview)"/>`
        : (prot === 'obtuso_3' ? `<ellipse cx="167" cy="98" rx="3.0" ry="2.0" fill="#e2e8f0" opacity="0.9"/>` : '');

      const imgMarkup = `
        <image href="${ABD_IMG.kidney}" x="10" y="0" width="224" height="168" preserveAspectRatio="xMidYMid meet"/>
        <circle cx="161" cy="95" r="11.5" fill="${fluidFill}" stroke="${wallStroke}" stroke-width="${wallW}"/>
        ${septSvg}
        ${nodSvg}
      `;
      const ov = `
        <path d="M202,62 L170,86" stroke="${col}" stroke-width="0.95" fill="none"/>
        <circle cx="169" cy="87" r="1.4" fill="${col}"/>
        <rect x="166" y="50" width="68" height="11" rx="2" fill="rgba(2,6,14,0.86)"/>
        <text x="200" y="57.5" text-anchor="middle" fill="${col}" font-size="6" font-family="monospace" font-weight="700">Bosniak ${cls}</text>
        <rect x="34" y="150" width="176" height="13" rx="3" fill="rgba(2,6,14,0.86)"/>
        <text x="122" y="159" text-anchor="middle" fill="${col}" font-size="6.9" font-family="monospace" font-weight="700">
          BOSNIAK ${cls} · PAREDE ${wall==='espessa'?'≥4mm':(wall==='minimamente'?'3mm':'≤2mm')}${isIV?' · NÓDULO +':''}
        </text>
      `;
      paintSingle('bosPreview', imgMarkup, `TC AXIAL RENAL · BOSNIAK ${cls}`, ov,
        [`Categoria: <b>Bosniak ${cls}</b>`, `Parede: <b>${wall==='espessa'?'Espessa (≥4 mm)':(wall==='minimamente'?'3 mm':'Fina (≤2 mm)')}</b>`],
        ['<strong>Bosniak 2019:</strong> fina ≤ 2 mm | minimamente espessada = 3 mm (IIF) | espessada ≥ 4 mm ou protrusão obtusa ≤ 3 mm (III) | nódulo com realce ≥ 4 mm ou margens agudas (IV).']
      );
    }

    // =======================================================================
    // 8. ccLS v2.0 — Real Renal Axial Slice + Clear Cell Features
    // =======================================================================
    if (document.getElementById('cclsPreviewSvg')) {
      const t2 = document.getElementById('cclsT2')?.value || 'hiper';
      const enh = document.getElementById('cclsEnh')?.value || 'intenso';
      const micro = document.getElementById('cclsMicro')?.value === 'sim';
      const fill = t2 === 'hiper' ? '#cbd5e1' : (t2 === 'iso' ? '#7b8794' : '#25303d');
      const ring = enh === 'intenso' ? '#ef4444' : (enh === 'moderado' ? '#f59e0b' : '#38bdf8');

      const imgMarkup = `
        <image href="${ABD_IMG.kidney}" x="10" y="0" width="224" height="168" preserveAspectRatio="xMidYMid meet"/>
        <circle cx="161" cy="95" r="11.5" fill="${fill}" opacity="0.88" filter="url(#abSoft_cclsPreview)"/>
      `;
      const ov = `
        <circle cx="161" cy="95" r="12.0" fill="none" stroke="${ring}" stroke-width="1.3" stroke-dasharray="${micro ? '3 2' : 'none'}"/>
        <path d="M202,62 L170,86" stroke="${ring}" stroke-width="0.95" fill="none"/>
        <rect x="164" y="50" width="70" height="11" rx="2" fill="rgba(2,6,14,0.86)"/>
        <text x="199" y="57.5" text-anchor="middle" fill="${ring}" font-size="5.8" font-family="monospace" font-weight="700">Massa renal</text>
        <rect x="30" y="150" width="184" height="13" rx="3" fill="rgba(2,6,14,0.86)"/>
        <text x="122" y="159" text-anchor="middle" fill="${ring}" font-size="6.8" font-family="monospace" font-weight="700">
          T2 ${t2.toUpperCase()} · REALCE ${enh.toUpperCase()}${micro ? ' · GORD. MICRO +' : ''}
        </text>
      `;
      paintSingle('cclsPreview', imgMarkup, 'RM RENAL · ccLS v2.0', ov,
        [`T2: <b>${t2}</b>`, `Corticomedular: <b>${enh}</b>`, `Gordura micro: <b>${micro ? 'Sim' : 'Não'}</b>`],
        ['<strong>Elegibilidade ccLS v2.0:</strong> massa renal sólida com <strong>≥ 25% de realce</strong> e sem gordura macroscópica (se &lt; 25% realce → Bosniak). No ramo T2 hipointenso + realce intenso, avaliar DWI e <strong>ADER (≥ 1,5 vs. &lt; 1,5)</strong>.']
      );
    }

    // =======================================================================
    // 9. CTSI MODIFICADO — Real CC0 Pancreas CT + Dynamic Inflammation/Necrosis
    // =======================================================================
    if (document.getElementById('ctsiPreviewSvg')) {
      const inf = parseInt(document.getElementById('ctsiInf')?.value || '0', 10) || 0;
      const nec = parseInt(document.getElementById('ctsiNec')?.value || '0', 10) || 0;
      const ext = document.getElementById('ctsiExtra')?.checked ? 2 : 0;
      const tot = inf + nec + ext;
      const col = tot <= 2 ? '#10b981' : (tot <= 6 ? '#f59e0b' : '#ef4444');

      // Corpo/cauda do pancreas real em pancreas_ct.jpg: x=112..166, y=68..88
      const fluidSvg = inf >= 4
        ? `<ellipse cx="144" cy="78" rx="34" ry="18" fill="#1e293b" opacity="0.62" filter="url(#abSoft_ctsiPreview)"/>
           <ellipse cx="164" cy="94" rx="16" ry="10" fill="#17202e" opacity="0.72" filter="url(#abSoft_ctsiPreview)"/>`
        : (inf >= 2 ? `<ellipse cx="144" cy="78" rx="28" ry="13" fill="#475569" opacity="0.42" filter="url(#abSoft_ctsiPreview)"/>` : '');
      const necSvg = nec >= 4
        ? `<ellipse cx="142" cy="77" rx="22" ry="7.5" fill="#111827" opacity="0.86" filter="url(#abSoft_ctsiPreview)"/>`
        : (nec >= 2 ? `<ellipse cx="148" cy="78" rx="11" ry="5.5" fill="#111827" opacity="0.82" filter="url(#abSoft_ctsiPreview)"/>` : '');

      const imgMarkup = `
        <image href="${ABD_IMG.pancreas}" x="10" y="0" width="224" height="168" preserveAspectRatio="xMidYMid meet"/>
        ${fluidSvg}
        ${necSvg}
      `;
      const ov = `
        <path d="M184,40 L136,79" stroke="${col}" stroke-width="0.95" fill="none"/>
        <circle cx="135" cy="80" r="1.6" fill="${col}"/>
        <rect x="160" y="28" width="74" height="11" rx="2" fill="rgba(2,6,14,0.86)"/>
        <text x="197" y="35.5" text-anchor="middle" fill="${col}" font-size="5.8" font-family="monospace" font-weight="700">${nec > 0 ? (nec >= 4 ? 'Necrose >30%' : 'Necrose ≤30%') : (inf >= 4 ? 'Coleções perip.' : 'Pâncreas')}</text>
        ${ext > 0 ? `<rect x="12" y="128" width="84" height="11" rx="2" fill="rgba(2,6,14,0.86)"/><text x="54" y="135.5" text-anchor="middle" fill="#fca5a5" font-size="5.8" font-family="monospace" font-weight="700">+ Extrapancreática</text>` : ''}
        <rect x="38" y="150" width="168" height="13" rx="3" fill="rgba(2,6,14,0.86)"/>
        <text x="122" y="159" text-anchor="middle" fill="${col}" font-size="6.9" font-family="monospace" font-weight="700">
          mCTSI ${tot}/10 · ${tot <= 2 ? 'LEVE' : (tot <= 6 ? 'MODERADA' : 'GRAVE')}
        </text>
      `;
      paintSingle('ctsiPreview', imgMarkup, `TC AXIAL · mCTSI ${tot}/10`, ov,
        [`Inflamação: <b>${inf}</b>`, `Necrose: <b>${nec}</b>`, `Extra: <b>${ext}</b>`],
        ['<strong>Melhor janela para necrose:</strong> 48–72 h após início da dor (parênquima sem realce &lt; 30 HU na fase venosa portal).']
      );
    }

    // =======================================================================
    // 10. TRAUMA ABDOMINAL (AAST) — Real CC0 CT switching by Organ (Liver/Spleen/Kidney)
    // =======================================================================
    if (document.getElementById('aastPreviewSvg')) {
      const org = document.getElementById('aastOrg')?.value || 'figado';
      const g = parseInt(document.getElementById('aastGrade')?.value || '2', 10);
      const rom = ['', 'I', 'II', 'III', 'IV', 'V'][g] || 'II';
      const col = g === 1 ? '#10b981' : (g === 2 ? '#f59e0b' : '#ef4444');
      const img = org === 'rim' ? ABD_IMG.kidney : ABD_IMG.liver;

      let injSvg = '';
      let px = 74, py = 80;
      if (org === 'figado') {
        px = 74; py = 80;
        // Laceracoes hipodensas reais no lobo hepatico direito (crescem do grau I ao V)
        if (g === 1) injSvg = `<path d="M54,76 L64,79" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>`;
        if (g === 2) injSvg = `<path d="M52,72 L76,82" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/>`;
        if (g === 3) injSvg = `<path d="M48,66 L88,88 M64,74 L76,62" stroke="#17202e" stroke-width="4.5" stroke-linecap="round"/><ellipse cx="52" cy="84" rx="8" ry="18" fill="#1e293b" opacity="0.72" filter="url(#abSoft_aastPreview)"/>`;
        if (g >= 4)  injSvg = `<path d="M48,58 L98,92 M58,92 L92,62 M74,56 L78,100" stroke="#0f172a" stroke-width="5.5" stroke-linecap="round"/><ellipse cx="72" cy="78" rx="22" ry="18" fill="#17202e" opacity="${g === 5 ? 0.78 : 0.55}" filter="url(#abSoft_aastPreview)"/>`;
      } else if (org === 'baco') {
        px = 166; py = 96;
        if (g === 1) injSvg = `<path d="M174,90 L166,94" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round"/>`;
        if (g === 2) injSvg = `<path d="M178,90 L160,100" stroke="#1e293b" stroke-width="3.4" stroke-linecap="round"/>`;
        if (g === 3) injSvg = `<path d="M180,86 L154,104" stroke="#111827" stroke-width="4.5" stroke-linecap="round"/><ellipse cx="176" cy="96" rx="6" ry="14" fill="#1e293b" opacity="0.75" filter="url(#abSoft_aastPreview)"/>`;
        if (g >= 4)  injSvg = `<path d="M182,84 L152,108 M158,84 L178,110" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/><ellipse cx="166" cy="96" rx="14" ry="14" fill="#111827" opacity="${g === 5 ? 0.8 : 0.58}" filter="url(#abSoft_aastPreview)"/>`;
      } else {
        px = 162; py = 108;
        if (g === 1) injSvg = `<ellipse cx="168" cy="108" rx="6" ry="9" fill="#334155" opacity="0.6" filter="url(#abSoft_aastPreview)"/>`;
        if (g === 2) injSvg = `<path d="M172,104 L162,108" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>`;
        if (g === 3) injSvg = `<path d="M176,102 L154,112" stroke="#111827" stroke-width="4" stroke-linecap="round"/>`;
        if (g >= 4)  injSvg = `<path d="M178,98 L148,114 M156,98 L172,118" stroke="#0f172a" stroke-width="4.5" stroke-linecap="round"/><ellipse cx="174" cy="112" rx="14" ry="12" fill="#1e293b" opacity="0.65" filter="url(#abSoft_aastPreview)"/>`;
      }

      const imgMarkup = `
        <image href="${img}" x="10" y="0" width="224" height="168" preserveAspectRatio="xMidYMid meet"/>
        ${injSvg}
      `;
      const ov = `
        <path d="M${org === 'figado' ? 28 : 208},46 L${px},${py}" stroke="${col}" stroke-width="0.95" fill="none"/>
        <circle cx="${px}" cy="${py}" r="1.5" fill="${col}"/>
        <rect x="${org === 'figado' ? 6 : 168}" y="35" width="68" height="11" rx="2" fill="rgba(2,6,14,0.86)"/>
        <text x="${org === 'figado' ? 40 : 202}" y="42.5" text-anchor="middle" fill="${col}" font-size="6" font-family="monospace" font-weight="700">${org.toUpperCase()} · AAST ${rom}</text>
        <rect x="34" y="150" width="176" height="13" rx="3" fill="rgba(2,6,14,0.86)"/>
        <text x="122" y="159" text-anchor="middle" fill="${col}" font-size="6.9" font-family="monospace" font-weight="700">
          TRAUMA ${org.toUpperCase()} · GRAU ${rom} (AAST)
        </text>
      `;
      const verLbl = org === 'rim' ? 'AAST 2025' : 'AAST 2018';
      const tipTxt = org === 'rim'
        ? '<strong>AAST Rim 2025 (Keihani et al.):</strong> laceração ≥ 2,5 cm ou extravasamento urinário = <strong>Grau III</strong>; sangramento ativo = <strong>Grau IV</strong> (ou <strong>V</strong> se artéria/veia principal, infarto completo ou rim multifragmentado).'
        : (org === 'baco'
          ? '<strong>AAST Baço 2018:</strong> pseudoaneurisma/FAV ou sangramento ativo confinado à cápsula = <strong>Grau IV</strong>; sangramento ativo livre para o peritônio = <strong>Grau V</strong>.'
          : '<strong>AAST Fígado 2018:</strong> sangramento ativo confinado ao parênquima = <strong>Grau III</strong>; rompendo para o peritônio = <strong>Grau IV</strong>; lesão venosa justa-hepática/VCI = <strong>Grau V</strong>.');
      paintSingle('aastPreview', imgMarkup, `TC TRAUMA · ${verLbl} GRAU ${rom}`, ov,
        [`Órgão: <b>${org === 'figado' ? 'Fígado' : (org === 'baco' ? 'Baço' : 'Rim')}</b>`, `Grau: <b>${verLbl} ${rom}</b>`],
        [tipTxt]
      );
    }

    // =======================================================================
    // 11. TABELA DE REFERÊNCIA ABDOME & PELVE — Real CC0 Abdominal CT Landmarks
    // =======================================================================
    if (document.getElementById('abdRefPreviewSvg')) {
      const imgMarkup = `<image href="${ABD_IMG.liver}" x="10" y="0" width="224" height="168" preserveAspectRatio="xMidYMid meet"/>`;
      const ov = `
        <!-- Caliper Aorta -->
        <circle cx="126" cy="84" r="6.5" fill="none" stroke="#ef4444" stroke-width="1.2"/>
        <path d="M126,76 L142,40" stroke="#ef4444" stroke-width="0.85" fill="none"/>
        <rect x="130" y="28" width="66" height="11" rx="2" fill="rgba(2,6,14,0.86)"/>
        <text x="163" y="35.5" text-anchor="middle" fill="#fca5a5" font-size="5.8" font-family="monospace" font-weight="700">Aorta &lt; 3,0 cm</text>
        <!-- Caliper Figado -->
        <line x1="56" y1="68" x2="108" y2="68" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="3 2"/>
        <rect x="14" y="48" width="68" height="11" rx="2" fill="rgba(2,6,14,0.86)"/>
        <text x="48" y="55.5" text-anchor="middle" fill="#7dd3fc" font-size="5.8" font-family="monospace" font-weight="700">Fígado ≤ 15,5cm</text>
        <!-- Caliper Baco -->
        <line x1="154" y1="96" x2="184" y2="96" stroke="#10b981" stroke-width="1.4" stroke-dasharray="3 2"/>
        <rect x="164" y="114" width="64" height="11" rx="2" fill="rgba(2,6,14,0.86)"/>
        <text x="196" y="121.5" text-anchor="middle" fill="#6ee7b7" font-size="5.8" font-family="monospace" font-weight="700">Baço ≤ 12 cm</text>
      `;
      paintSingle('abdRefPreview', imgMarkup, 'TC AXIAL · REFERÊNCIAS ABDOME', ov,
        ['Aorta: <b>&lt; 3,0 cm</b>', 'Fígado: <b>≤ 15,5 cm</b>', 'Baço: <b>≤ 12 cm</b>'],
        ['<strong>Referências anatômicas:</strong> medidas padronizadas em TC/RM/USG de adulto (aorta infrarrenal, lobo hepático direito LHC, eixo esplênico).']
      );
    }
  }

  window.renderRealisticAbdomeExams = renderRealisticAbdomeExams;
})();
