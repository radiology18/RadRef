/* ==========================================================================
   RADREF — PLACAS RADIOLÓGICAS REALISTAS (PEDIATRIA)
   Biometria Abdominal Pediátrica, Método de Graf (DDQ), Estenose Hipertrófica
   do Piloro, Salter-Harris (I–V), Papile / Volpe (HPIV USTF), UTD Pós-Natal
   (Hidronefrose), Invaginação Intestinal, Escroto Agudo (Doppler) e Quadril
   Pediátrico (SCFE / Derrame / Perthes).
   + toggle de marcações PACS e Lightbox com zoom.
   ========================================================================== */
(function initRealisticPedModule() {
  const V = '?v=23';
  const PED_IMG = {
    graf:       'assets/exams/ped/ped_graf_hip.jpg' + V,
    pylorus:    'assets/exams/ped/ped_pylorus_hps.jpg' + V,
    ustf:       'assets/exams/ped/ped_ustf_coronal.jpg' + V,
    invag:      'assets/exams/ped/ped_intussusception.jpg' + V,
    hydro:      'assets/exams/ped/ped_hydronephrosis.jpg' + V,
    physis:     'assets/exams/ped/ped_physis_wrist.jpg' + V,
    testis:     'assets/exams/ped/ped_testis_doppler.jpg' + V,
    hipAp:      'assets/exams/msk/hip_ap_rx.jpg' + V
  };

  function getNum(id) {
    const el = document.getElementById(id);
    if (!el || el.value === '') return NaN;
    const v = parseFloat(String(el.value).replace(',', '.'));
    return Number.isFinite(v) ? v : NaN;
  }

  function fnum(v, d = 1) {
    return Number.isFinite(v) ? v.toFixed(d).replace('.', ',') : '—';
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function degToRad(deg) {
    return (deg * Math.PI) / 180;
  }

  function tagPill(x, y, txt, color = '#38bdf8', anchor = 'middle') {
    const w = Math.max(26, txt.length * 4.45 + 10);
    const rx = anchor === 'start' ? x - 3 : (anchor === 'end' ? x - w + 3 : x - w / 2);
    return `<g>
      <rect x="${rx.toFixed(1)}" y="${(y - 8.5).toFixed(1)}" width="${w.toFixed(1)}" height="11.5" rx="2.5" fill="rgba(2,6,14,0.88)" stroke="${color}" stroke-width="0.65"/>
      <text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anchor}" fill="${color}" font-size="6.6" font-family="monospace" font-weight="700">${txt}</text>
    </g>`;
  }

  function attachControls(svgBox, prefix, chips, steps) {
    svgBox.classList.add('pacs-zoomable');
    svgBox.classList.remove('pacs-dual-plate');
    svgBox.title = 'Clique para ampliar em tela cheia';

    const chipsBox = document.getElementById(prefix + 'Chips');
    if (chipsBox && Array.isArray(chips)) {
      chipsBox.innerHTML = chips.map(c => `<span class="usg-chip">${c}</span>`).join('');
    }
    const wrap = svgBox.closest('.usg-preview-wrap');
    if (wrap) {
      wrap.classList.remove('pacs-dual-wrap');
      const legend = wrap.querySelector('.usg-legend');
      if (legend && Array.isArray(steps) && steps.length) {
        let hw = legend.querySelector('.msk-howto');
        if (!hw) { hw = document.createElement('div'); hw.className = 'msk-howto'; legend.appendChild(hw); }
        hw.innerHTML = steps.map(s => `<div>• ${s}</div>`).join('');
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

  function paintPedSingle(prefix, imgKey, modLabel, tissueSvg, overlaySvg, chips, steps, opts = {}) {
    const svgBox = document.getElementById(prefix + 'Svg');
    if (!svgBox) return;
    const mirror = opts.mirror ? ' transform="translate(244,0) scale(-1,1)"' : '';
    const ruler = opts.noRuler ? '' : `<g stroke="#64748b" stroke-width="0.7" opacity="0.55">
      <line x1="236" y1="26" x2="241" y2="26"/><line x1="238" y1="46" x2="241" y2="46"/>
      <line x1="236" y1="66" x2="241" y2="66"/><line x1="238" y1="86" x2="241" y2="86"/>
      <line x1="236" y1="106" x2="241" y2="106"/><line x1="238" y1="126" x2="241" y2="126"/>
      <line x1="236" y1="146" x2="241" y2="146"/>
    </g>`;
    svgBox.innerHTML = `<svg viewBox="0 0 244 168" xmlns="http://www.w3.org/2000/svg" class="pacs-realistic-svg" data-prefix="${prefix}">
      <defs>
        <filter id="pedSoft_${prefix}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.0"/></filter>
        <filter id="pedMicro_${prefix}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="0.8"/></filter>
        ${opts.defsExtra || ''}
      </defs>
      <rect width="244" height="168" fill="#000000"/>
      <image href="${PED_IMG[imgKey]}" x="10" y="0" width="224" height="168" preserveAspectRatio="xMidYMid meet"${mirror}/>
      ${tissueSvg || ''}
      <g class="pacs-overlay-layer">${overlaySvg || ''}</g>
      ${ruler}
      <rect x="4" y="4" width="${Math.min(220, modLabel.length * 4.55 + 12)}" height="14" rx="3" fill="rgba(2,6,14,0.86)"/>
      <text x="9" y="13.5" fill="#94a3b8" font-size="6.8" font-family="monospace" font-weight="700">${modLabel}</text>
    </svg>`;
    attachControls(svgBox, prefix, chips, steps);
  }

  function renderRealisticPedExams() {
    // =========================================================================
    // 1. BIOMETRIA ABDOMINAL PEDIÁTRICA — Gráfico PACS Comparativo por Idade
    // =========================================================================
    const bioSvg = document.getElementById('pedBioPreviewSvg');
    if (bioSvg && typeof pedRefData !== 'undefined') {
      const key = document.getElementById('pedAgeGroup')?.value || '1a';
      const ref = pedRefData[key] || pedRefData['1a'];
      const fg = getNum('pedFigado'), bc = getNum('pedBaco'), rd = getNum('pedRimD'), re = getNum('pedRimE');
      const maxScale = Math.max(16, ref.figMax + 2, Number.isFinite(fg) ? fg + 1 : 0);
      const x0 = 62, barW = 152;
      const toX = (cm) => x0 + clamp(cm / maxScale, 0, 1) * barW;

      const rows = [
        { name: 'Fígado', val: fg, min: 0, max: ref.figMax, y: 40 },
        { name: 'Baço',   val: bc, min: 0, max: ref.bacoMax, y: 70 },
        { name: 'Rim D',  val: rd, min: ref.rimMin, max: ref.rimMax, y: 100 },
        { name: 'Rim E',  val: re, min: ref.rimMin, max: ref.rimMax, y: 130 }
      ];

      let gridSvg = '';
      for (let cm = 0; cm <= 16; cm += 4) {
        const gx = toX(cm);
        gridSvg += `<line x1="${gx.toFixed(1)}" y1="26" x2="${gx.toFixed(1)}" y2="146" stroke="#1e293b" stroke-width="0.7" stroke-dasharray="2 2"/>
          <text x="${gx.toFixed(1)}" y="158" text-anchor="middle" fill="#64748b" font-size="6.2" font-family="monospace">${cm}cm</text>`;
      }

      let barsSvg = '';
      rows.forEach((r) => {
        const xMax = toX(r.max);
        const xMin = r.min > 0 ? toX(r.min) : x0;
        const hasVal = Number.isFinite(r.val) && r.val > 0;
        const isHigh = hasVal && r.val > r.max;
        const isLow = hasVal && r.min > 0 && r.val < r.min;
        const barCol = !hasVal ? '#38bdf8' : ((isHigh || isLow) ? '#f59e0b' : '#10b981');
        const valX = hasVal ? toX(r.val) : xMax;

        barsSvg += `
          <text x="56" y="${r.y + 4}" text-anchor="end" fill="#cbd5e1" font-size="7.2" font-family="monospace" font-weight="700">${r.name}</text>
          <rect x="${x0}" y="${r.y - 6}" width="${barW}" height="12" rx="3" fill="#0f172a" stroke="#1e293b" stroke-width="0.7"/>
          <!-- Faixa de referencia esperada -->
          <rect x="${xMin.toFixed(1)}" y="${r.y - 6}" width="${Math.max(3, xMax - xMin).toFixed(1)}" height="12" rx="2" fill="rgba(56,189,248,0.16)"/>
          <!-- Barra medida ou limite -->
          <rect x="${x0}" y="${r.y - 3.5}" width="${Math.max(2, valX - x0).toFixed(1)}" height="7" rx="2" fill="${barCol}" opacity="${hasVal ? '0.92' : '0.45'}"/>
          <!-- Corte superior (ref) -->
          <line x1="${xMax.toFixed(1)}" y1="${r.y - 8}" x2="${xMax.toFixed(1)}" y2="${r.y + 8}" stroke="#38bdf8" stroke-width="1.3"/>
          <text x="236" y="${r.y + 3}" text-anchor="end" fill="${hasVal ? barCol : '#94a3b8'}" font-size="6.4" font-family="monospace" font-weight="700">${hasVal ? fnum(r.val, 1) : '≤' + fnum(r.max, 1)}</text>
        `;
      });

      const modLabel = `BIOMETRIA USG · ${ref.label.split(' (')[0].toUpperCase()}`;
      bioSvg.innerHTML = `<svg viewBox="0 0 244 168" xmlns="http://www.w3.org/2000/svg" class="pacs-realistic-svg" data-prefix="pedBioPreview">
        <rect width="244" height="168" fill="#040812"/>
        ${gridSvg}
        <g class="pacs-overlay-layer">${barsSvg}</g>
        <rect x="4" y="4" width="${Math.min(220, modLabel.length * 4.55 + 12)}" height="14" rx="3" fill="rgba(2,6,14,0.9)"/>
        <text x="9" y="13.5" fill="#94a3b8" font-size="6.8" font-family="monospace" font-weight="700">${modLabel}</text>
      </svg>`;

      attachControls(bioSvg, 'pedBioPreview',
        [
          `Fígado: <b>≤ ${fnum(ref.figMax, 1)} cm</b>`,
          `Baço: <b>≤ ${fnum(ref.bacoMax, 1)} cm</b>`,
          `Rins: <b>${fnum(ref.rimMin, 1)}–${fnum(ref.rimMax, 1)} cm</b>`
        ],
        [
          '<strong>Traço azul vertical:</strong> limite superior de referência (Konuş / Siegel) para a faixa etária selecionada.',
          '<strong>Barras verdes/âmbar:</strong> aparecem automaticamente conforme você digita as medidas do paciente.'
        ]
      );
    }

    // =========================================================================
    // 2. MÉTODO DE GRAF (DDQ) — USG Coronal de Quadril Infantil
    // =========================================================================
    if (document.getElementById('grafPreviewSvg')) {
      const alfaIn = getNum('grafAlfa');
      const betaIn = getNum('grafBeta');
      const age = document.getElementById('grafAge')?.value || 'lt3';
      const alfa = Number.isFinite(alfaIn) ? clamp(alfaIn, 25, 80) : 63;
      const beta = Number.isFinite(betaIn) ? clamp(betaIn, 25, 95) : 52;

      let gCol = '#10b981', gType = 'Tipo Ia';
      if (alfa >= 60) { gCol = '#10b981'; gType = beta <= 55 ? 'Tipo Ia' : 'Tipo Ib'; }
      else if (alfa >= 50) { gCol = age === 'lt3' ? '#f59e0b' : '#ef4444'; gType = age === 'lt3' ? 'Tipo IIa' : 'Tipo IIb'; }
      else if (alfa >= 43) { gCol = '#ef4444'; gType = beta > 77 ? 'Tipo D' : 'Tipo IIc'; }
      else { gCol = '#ef4444'; gType = 'Tipo III/IV'; }

      // Verified anatomy in ped_graf_hip.jpg:
      // Horizontal iliac wing baseline y=45, x=18..178
      // Baseline/bony-roof intersection ~(130, 45); lower limb of os ilium at (104, 102) -> angle ~65 deg
      const bx = 130, by = 45;
      const radA = degToRad(alfa);
      const ax2 = bx - 64 * Math.cos(radA), ay2 = by + 64 * Math.sin(radA);

      // Cartilage roof (beta): starts at bony promontory (128, 52) across labrum; larger beta = labrum pushed superolaterally (upward)
      const px = 128, py = 52;
      const labAngleDeg = clamp((beta - 46) * 0.95, -14, 52); // 52 deg -> slight upward along labrum; 80 deg -> sharply upward
      const radB = degToRad(labAngleDeg);
      const lx2 = px + 52 * Math.cos(radB), ly2 = py - 52 * Math.sin(radB);

      // Angle alpha arc (radius 20 from (bx, by) going left along baseline down to bony roof line)
      const arcAx1 = bx - 20, arcAy1 = by;
      const arcAx2 = bx - 20 * Math.cos(radA), arcAy2 = by + 20 * Math.sin(radA);

      const ov = `
        <!-- Linha Base (asa do ilio reta/horizontal) -->
        <line x1="18" y1="${by}" x2="184" y2="${by}" stroke="#38bdf8" stroke-width="1.8"/>
        <!-- Linha do Teto Osseo (Angulo Alfa) -->
        <line x1="${bx}" y1="${by}" x2="${ax2.toFixed(1)}" y2="${ay2.toFixed(1)}" stroke="${gCol}" stroke-width="2.1"/>
        <circle cx="${ax2.toFixed(1)}" cy="${ay2.toFixed(1)}" r="2.2" fill="${gCol}"/>
        <path d="M${arcAx1},${arcAy1} A20,20 0 0,0 ${arcAx2.toFixed(1)},${arcAy2.toFixed(1)}" fill="none" stroke="${gCol}" stroke-width="1.3"/>
        <!-- Linha do Teto Cartilaginoso / Labrum (Angulo Beta) -->
        <line x1="${px}" y1="${py}" x2="${lx2.toFixed(1)}" y2="${ly2.toFixed(1)}" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="3.5 2"/>
        <circle cx="${px}" cy="${py}" r="2.3" fill="#ffffff"/>
        <!-- Marcadores de referencia -->
        ${tagPill(52, 36, 'Linha Base (Ílio)', '#38bdf8', 'middle')}
        ${tagPill(64, 118, `α = ${fnum(alfa, 0)}°`, gCol, 'middle')}
        ${tagPill(192, 34, `β = ${fnum(beta, 0)}°`, '#f59e0b', 'middle')}
        ${tagPill(188, 148, gType, gCol, 'middle')}
      `;

      paintPedSingle('grafPreview', 'graf', `USG QUADRIL · GRAF ${gType.toUpperCase()}`, '', ov,
        [
          `α (Ósseo): <b>${Number.isFinite(alfaIn) ? fnum(alfaIn, 0) + '°' : '≥ 60° (Ref)'}</b>`,
          `β (Cartil.): <b>${Number.isFinite(betaIn) ? fnum(betaIn, 0) + '°' : '≤ 55° (Ref)'}</b>`,
          `Class.: <b>${gType}</b>`
        ],
        [
          '<strong>Plano padrão de Graf:</strong> asa do ílio reta/horizontal (azul), borda inferior do ílio visível e labrum ecogênico.',
          '<strong>α (teto ósseo):</strong> ≥ 60° normal · 50–59° IIa (&lt;3m) / IIb (≥3m) · 43–49° IIc/D · &lt; 43° III/IV.'
        ]
      );
    }

    // =========================================================================
    // 3. ESTENOSE HIPERTRÓFICA DO PILORO (EHP) — USG Longitudinal
    // =========================================================================
    if (document.getElementById('pilPreviewSvg')) {
      const m = getNum('pilMusc'), c = getNum('pilComp'), d = getNum('pilDiam');
      const posM = Number.isFinite(m) && m >= 3.0;
      const borderM = Number.isFinite(m) && m >= 2.5 && m < 3.0;
      const posC = Number.isFinite(c) && c >= 15.0;
      const mCol = !Number.isFinite(m) ? '#ef4444' : (posM ? '#ef4444' : (borderM ? '#f59e0b' : '#10b981'));
      const cCol = !Number.isFinite(c) ? '#f59e0b' : (posC ? '#ef4444' : '#10b981');

      // Verified anatomy in ped_pylorus_hps.jpg:
      // Gastric antrum (fluid-filled dark) left: x=46..114, y=68..116
      // Pyloric channel horizontal: x=114..186, y=86
      // Superior thickened hypoechoic muscular wall: y=70..82 at x=148
      const ov = `
        <!-- Caliper Espessura Muscular (parede superior hipoecogenica) -->
        <line x1="148" y1="70" x2="148" y2="82" stroke="${mCol}" stroke-width="2.1"/>
        <line x1="143" y1="70" x2="153" y2="70" stroke="${mCol}" stroke-width="1.5"/>
        <line x1="143" y1="82" x2="153" y2="82" stroke="${mCol}" stroke-width="1.5"/>
        <line x1="148" y1="70" x2="162" y2="52" stroke="${mCol}" stroke-width="0.9" stroke-dasharray="2 1.5"/>
        ${tagPill(176, 48, Number.isFinite(m) ? `Músculo ${fnum(m, 1)}mm` : 'Músculo ≥ 3mm', mCol, 'middle')}

        <!-- Caliper Comprimento do Canal Pilorico -->
        <line x1="114" y1="116" x2="186" y2="116" stroke="${cCol}" stroke-width="2.0"/>
        <line x1="114" y1="90" x2="114" y2="120" stroke="${cCol}" stroke-width="1.2" stroke-dasharray="2 1.5"/>
        <line x1="186" y1="90" x2="186" y2="120" stroke="${cCol}" stroke-width="1.2" stroke-dasharray="2 1.5"/>
        ${tagPill(150, 132, Number.isFinite(c) ? `Canal ${fnum(c, 1)}mm` : 'Canal ≥ 15–17mm', cCol, 'middle')}

        <!-- Antro Gastrico -->
        ${tagPill(64, 54, 'Antro Gástrico', '#38bdf8', 'middle')}
        ${Number.isFinite(d) ? tagPill(196, 152, `Ø Transv ${fnum(d, 1)}mm`, '#cbd5e1', 'middle') : ''}
      `;

      paintPedSingle('pilPreview', 'pylorus', 'USG LONGITUDINAL · PILORO (EHP)', '', ov,
        [
          `Músculo: <b>${Number.isFinite(m) ? fnum(m, 1) + ' mm' : '≥ 3,0 mm'}</b>`,
          `Canal: <b>${Number.isFinite(c) ? fnum(c, 1) + ' mm' : '≥ 15–17 mm'}</b>`,
          `Status: <b>${(posM && (posC || !Number.isFinite(c))) ? 'Positivo EHP' : (!Number.isFinite(m) && !Number.isFinite(c) ? 'Referência' : (posM || posC || borderM ? 'Limítrofe' : 'Normal'))}</b>`
        ],
        [
          '<strong>Espessura muscular (parede única):</strong> ≥ 3,0 mm é o critério mais específico para EHP.',
          '<strong>Regra dinâmica:</strong> observar por 5–10 min ausência de abertura do canal e passagem de líquido gástrico (sinal do ombro / duplo trilho).'
        ]
      );
    }

    // =========================================================================
    // 4. FRATURAS FISÁRIAS — SALTER-HARRIS (I–V) — RX Punho Fise Aberta
    // =========================================================================
    if (document.getElementById('salterPreviewSvg')) {
      const t = document.getElementById('shType')?.value || 'II';
      const col = t === 'I' ? '#10b981' : (t === 'II' ? '#f59e0b' : '#ef4444');
      // Verified anatomy in ped_physis_wrist.jpg:
      // Distal radius open physis: x=124, y=64..86; metaphysis left x=90..123; epiphysis right x=126..138
      let fxSvg = '';
      if (t === 'I') {
        fxSvg = `
          <line x1="124" y1="62" x2="124" y2="88" stroke="${col}" stroke-width="2.6" stroke-linecap="round"/>
          ${tagPill(172, 136, 'S — Apenas Fise', col, 'middle')}
        `;
      } else if (t === 'II') {
        fxSvg = `
          <polygon points="124,74 124,63 102,63" fill="rgba(245,158,11,0.28)" stroke="none"/>
          <path d="M124,88 L124,74 L100,62" fill="none" stroke="${col}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
          ${tagPill(86, 46, 'Thurston-Holland', col, 'middle')}
          ${tagPill(172, 136, 'A — Fise + Metáfise', col, 'middle')}
        `;
      } else if (t === 'III') {
        fxSvg = `
          <path d="M124,62 L124,76 L140,76" fill="none" stroke="${col}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
          <circle cx="139" cy="76" r="2.6" fill="${col}"/>
          ${tagPill(176, 136, 'L — Intra-articular', col, 'middle')}
        `;
      } else if (t === 'IV') {
        fxSvg = `
          <path d="M100,62 L124,75 L140,83" fill="none" stroke="${col}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
          <circle cx="139" cy="82.5" r="2.6" fill="${col}"/>
          ${tagPill(174, 136, 'T — Metáfise+Fise+Epífise', col, 'middle')}
        `;
      } else {
        fxSvg = `
          <rect x="121" y="63" width="6" height="24" rx="2" fill="rgba(239,68,68,0.42)" stroke="${col}" stroke-width="1.4"/>
          <path d="M98,75 L117,75 M113,71 L118,75 L113,79" fill="none" stroke="${col}" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M150,75 L131,75 M135,71 L130,75 L135,79" fill="none" stroke="${col}" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
          ${tagPill(172, 136, 'R — Esmagamento Fisário', col, 'middle')}
        `;
      }

      const ov = `
        <!-- Guias anatomicos -->
        <line x1="124" y1="54" x2="124" y2="61" stroke="#38bdf8" stroke-width="1.1"/>
        <text x="92" y="108" text-anchor="middle" fill="#94a3b8" font-size="6.2" font-family="monospace">METÁFISE</text>
        <text x="124" y="51" text-anchor="middle" fill="#38bdf8" font-size="6.4" font-family="monospace" font-weight="700">FISE</text>
        <text x="152" y="108" text-anchor="middle" fill="#94a3b8" font-size="6.2" font-family="monospace">EPÍFISE</text>
        ${fxSvg}
        ${tagPill(192, 30, `Salter-Harris ${t}`, col, 'middle')}
      `;

      paintPedSingle('salterPreview', 'physis', `RX PUNHO · SALTER-HARRIS TIPO ${t}`, '', ov,
        [
          `Tipo: <b>Salter-Harris ${t}</b>`,
          `Mnemônico: <b>${{ I: 'S (Straight)', II: 'A (Above)', III: 'L (Lower)', IV: 'T (Through)', V: 'R (Rammed)' }[t]}</b>`,
          `Articular: <b>${(t === 'III' || t === 'IV') ? 'Sim (redução anatômica)' : 'Não'}</b>`
        ],
        [
          '<strong>S-A-L-T-R:</strong> I (só fise), II (+ metáfise, ~75%), III (+ epífise), IV (atravessa tudo), V (compressão axial).',
          '<strong>Tipos III, IV e V:</strong> maior risco de barra óssea fisária e distúrbio de crescimento.'
        ],
        { noRuler: true }
      );
    }

    // =========================================================================
    // 5. HEMORRAGIA DA MATRIZ GERMINATIVA / HPIV — PAPILE I–IV (USTF Coronal)
    // =========================================================================
    if (document.getElementById('papilePreviewSvg')) {
      const g = document.getElementById('papileGrade')?.value || 'II';
      const col = g === 'I' ? '#10b981' : (g === 'II' ? '#f59e0b' : '#ef4444');
      // Verified anatomy in ped_ustf_coronal.jpg:
      // Right frontal horn (viewer left) cx=111, cy=73; Left frontal horn (viewer right) cx=131, cy=73
      // Caudothalamic grooves: Right (106, 82), Left (136, 82)
      // Left periventricular white matter: (152, 62)
      let tissue = '';
      let ov = '';
      if (g === 'I') {
        tissue = `
          <ellipse cx="136" cy="82" rx="5.5" ry="4.2" fill="#f1f5f9" opacity="0.82" filter="url(#pedMicro_papilePreview)"/>
        `;
        ov = `
          <circle cx="136" cy="82" r="8.5" fill="none" stroke="${col}" stroke-width="1.6" stroke-dasharray="2.5 1.8"/>
          <line x1="143" y1="78" x2="174" y2="62" stroke="${col}" stroke-width="1.1"/>
          ${tagPill(188, 56, 'Matriz Germinativa', col, 'middle')}
          ${tagPill(188, 148, 'Papile Grau I', col, 'middle')}
        `;
      } else if (g === 'II') {
        tissue = `
          <ellipse cx="134" cy="77" rx="5.8" ry="8.0" fill="#f1f5f9" opacity="0.82" filter="url(#pedMicro_papilePreview)"/>
        `;
        ov = `
          <ellipse cx="133" cy="76" rx="9" ry="11" fill="none" stroke="${col}" stroke-width="1.6" stroke-dasharray="3 2"/>
          <line x1="142" y1="72" x2="174" y2="56" stroke="${col}" stroke-width="1.1"/>
          ${tagPill(188, 50, 'HIV ≤ 50% s/ Dilat.', col, 'middle')}
          ${tagPill(188, 148, 'Papile Grau II', col, 'middle')}
        `;
      } else if (g === 'III') {
        tissue = `
          <!-- Dilatacao bilateral dos cornos frontais + coagulo intraventricular >50% -->
          <ellipse cx="107" cy="72" rx="11" ry="14" fill="#090d14" opacity="0.78" filter="url(#pedMicro_papilePreview)"/>
          <ellipse cx="137" cy="72" rx="12" ry="15" fill="#090d14" opacity="0.78" filter="url(#pedMicro_papilePreview)"/>
          <ellipse cx="138" cy="75" rx="9.5" ry="10.5" fill="#e2e8f0" opacity="0.86" filter="url(#pedMicro_papilePreview)"/>
        `;
        ov = `
          <ellipse cx="137" cy="72" rx="14" ry="16" fill="none" stroke="${col}" stroke-width="1.7" stroke-dasharray="3 2"/>
          <line x1="125" y1="72" x2="149" y2="72" stroke="#f59e0b" stroke-width="1.6"/>
          ${tagPill(188, 48, 'HIV >50% + Dilat.', col, 'middle')}
          ${tagPill(188, 148, 'Papile Grau III', col, 'middle')}
        `;
      } else {
        tissue = `
          <!-- Dilatacao + infarto hemorragico venoso periventricular em leque (Volpe) -->
          <ellipse cx="108" cy="73" rx="10" ry="13" fill="#090d14" opacity="0.72" filter="url(#pedMicro_papilePreview)"/>
          <ellipse cx="136" cy="73" rx="11" ry="14" fill="#090d14" opacity="0.72" filter="url(#pedMicro_papilePreview)"/>
          <ellipse cx="137" cy="76" rx="8.5" ry="9.5" fill="#e2e8f0" opacity="0.85" filter="url(#pedMicro_papilePreview)"/>
          <path d="M138,74 Q154,48 176,56 Q174,80 144,86 Z" fill="#f1f5f9" opacity="0.76" filter="url(#pedSoft_papilePreview)"/>
        `;
        ov = `
          <path d="M138,74 Q154,48 176,56 Q174,80 144,86 Z" fill="none" stroke="${col}" stroke-width="1.8" stroke-dasharray="3 2"/>
          ${tagPill(182, 42, 'Infarto Venoso PV', col, 'middle')}
          ${tagPill(188, 148, 'Papile Grau IV', col, 'middle')}
        `;
      }

      ov += `<text x="98" y="42" fill="#94a3b8" font-size="6.4" font-family="monospace">D</text>
             <text x="142" y="42" fill="#94a3b8" font-size="6.4" font-family="monospace">E</text>`;

      paintPedSingle('papilePreview', 'ustf', `USTF CORONAL · PAPILE GRAU ${g}`, tissue, ov,
        [
          `Papile: <b>Grau ${g}</b>`,
          `Local: <b>${{ I: 'Sulco caudotalâmico', II: 'Intraventricular s/ dilat.', III: 'HIV > 50% + dilat.', IV: 'Infarto venoso PV' }[g]}</b>`
        ],
        [
          '<strong>Corte coronal nos forames de Monro:</strong> avaliar sulco caudotalâmico, cornos frontais e substância branca periventricular.',
          '<strong>Grau IV (Volpe):</strong> representa infarto hemorrágico venoso periventricular (não mera extensão direta do sangue ventricular).'
        ]
      );
    }

    // =========================================================================
    // 6. HIDRONEFROSE PEDIÁTRICA — UTD PÓS-NATAL (P1–P3) + SFU
    // =========================================================================
    if (document.getElementById('utdPreviewSvg')) {
      const aprpd = getNum('utdAprpd');
      const calyx = document.getElementById('utdCalyx')?.value || 'central';
      const parench = document.getElementById('utdParench')?.value || 'normal';
      const ureter = document.getElementById('utdUreter')?.value || 'normal';

      const hasA = Number.isFinite(aprpd) && aprpd >= 0;
      let grade = 'Normal', col = '#10b981';
      if (parench === 'abnormal') { grade = 'UTD P3'; col = '#ef4444'; }
      else if ((hasA && aprpd >= 15) || calyx === 'peripheral' || ureter === 'dilated') { grade = 'UTD P2'; col = '#f59e0b'; }
      else if ((hasA && aprpd >= 10) || calyx === 'central') { grade = 'UTD P1'; col = '#f59e0b'; }

      // Verified anatomy in ped_hydronephrosis.jpg:
      // Kidney cx=122, cy=82, rx=62, ry=36; dilated pelvis x=104..136, y=72..92; calyces x=136..164, y=62..94
      const aprpdCol = !hasA ? '#38bdf8' : (aprpd >= 15 ? '#ef4444' : (aprpd >= 10 ? '#f59e0b' : '#10b981'));
      const cortexCol = parench === 'abnormal' ? '#ef4444' : '#10b981';

      let extraOv = '';
      if (calyx === 'central') {
        extraOv += `<circle cx="138" cy="78" r="8" fill="none" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="2.5 1.8"/>
          ${tagPill(188, 62, 'Cálices Centrais', '#f59e0b', 'middle')}`;
      } else if (calyx === 'peripheral') {
        extraOv += `<ellipse cx="154" cy="80" rx="14" ry="18" fill="none" stroke="#ef4444" stroke-width="1.7" stroke-dasharray="3 2"/>
          ${tagPill(192, 62, 'Cálices Periféricos', '#ef4444', 'middle')}`;
      }
      if (parench === 'abnormal') {
        extraOv += `<line x1="122" y1="47" x2="122" y2="60" stroke="#ef4444" stroke-width="2.0"/>
          ${tagPill(122, 38, 'Afinamento Cortical (P3)', '#ef4444', 'middle')}`;
      } else {
        extraOv += `<line x1="122" y1="47" x2="122" y2="60" stroke="${cortexCol}" stroke-width="1.6"/>
          ${tagPill(122, 38, 'Córtex Preservado', cortexCol, 'middle')}`;
      }
      if (ureter === 'dilated') {
        extraOv += `<path d="M102,94 Q92,114 86,136" fill="none" stroke="#f59e0b" stroke-width="2.4" stroke-dasharray="3 2"/>
          ${tagPill(64, 140, 'Ureter Dilatado', '#f59e0b', 'middle')}`;
      }

      const ov = `
        <!-- Caliper APRPD na pelve renal -->
        <line x1="116" y1="71" x2="116" y2="93" stroke="${aprpdCol}" stroke-width="2.2"/>
        <line x1="111" y1="71" x2="121" y2="71" stroke="${aprpdCol}" stroke-width="1.4"/>
        <line x1="111" y1="93" x2="121" y2="93" stroke="${aprpdCol}" stroke-width="1.4"/>
        ${tagPill(64, 84, hasA ? `APRPD ${fnum(aprpd, 1)}mm` : 'APRPD (Pelve)', aprpdCol, 'middle')}
        ${extraOv}
        ${tagPill(194, 148, grade, col, 'middle')}
      `;

      paintPedSingle('utdPreview', 'hydro', `USG RENAL · ${grade} (PÓS-NATAL)`, '', ov,
        [
          `APRPD: <b>${hasA ? fnum(aprpd, 1) + ' mm' : 'Corte ≥ 10 mm'}</b>`,
          `Cálices: <b>${calyx === 'peripheral' ? 'Periféricos' : (calyx === 'central' ? 'Centrais' : 'Ausente')}</b>`,
          `UTD: <b>${grade}</b>`
        ],
        [
          '<strong>APRPD (plano transverso):</strong> &lt; 10 mm normal · 10–14,9 mm (P1) · ≥ 15 mm (P2).',
          '<strong>Regra de upgrade:</strong> cálices periféricos ou ureter dilatado → mínimo <strong>P2</strong>; afinamento/ecogenicidade cortical ou bexiga alterada → <strong>P3</strong>.'
        ]
      );
    }

    // =========================================================================
    // 7A. URGÊNCIAS — INVAGINAÇÃO INTESTINAL (Sinal do Alvo)
    // =========================================================================
    if (document.getElementById('pedInvagSvg')) {
      const t = document.getElementById('invagType')?.value || 'ileocolic';
      const diam = getNum('invagDiam');
      const hasD = Number.isFinite(diam) && diam > 0;
      const isColic = t === 'ileocolic' || (hasD && diam >= 2.5);
      const col = isColic ? '#ef4444' : '#10b981';

      // Verified anatomy in ped_intussusception.jpg: concentric target sign cx=124, cy=82, r=42
      const ov = `
        <circle cx="124" cy="82" r="42" fill="none" stroke="${col}" stroke-width="1.6" stroke-dasharray="4 2.5"/>
        <circle cx="124" cy="82" r="20" fill="none" stroke="#f59e0b" stroke-width="1.2" stroke-dasharray="2.5 2"/>
        <!-- Caliper diametro transverso total -->
        <line x1="82" y1="82" x2="166" y2="82" stroke="${col}" stroke-width="2.0"/>
        <line x1="82" y1="77" x2="82" y2="87" stroke="${col}" stroke-width="1.5"/>
        <line x1="166" y1="77" x2="166" y2="87" stroke="${col}" stroke-width="1.5"/>
        ${tagPill(124, 32, hasD ? `Ø ${fnum(diam, 1)} cm` : (isColic ? 'Ø > 2,5–3,0 cm' : 'Ø < 2,0–2,5 cm'), col, 'middle')}
        ${tagPill(182, 148, isColic ? 'Ileocólica · Urgência' : 'Ileoileal · Transitória', col, 'middle')}
        ${tagPill(64, 148, 'Sinal do Alvo', '#38bdf8', 'middle')}
      `;

      paintPedSingle('pedInvag', 'invag', `USG ABDOME · ${isColic ? 'INVAGINAÇÃO ILEOCÓLICA' : 'ILEOILEAL TRANSITÓRIA'}`, '', ov,
        [
          `Tipo: <b>${isColic ? 'Ileocólica' : 'Ileoileal'}</b>`,
          `Diâmetro: <b>${hasD ? fnum(diam, 1) + ' cm' : (isColic ? '> 2,5 cm' : '< 2,0 cm')}</b>`
        ],
        [
          '<strong>Sinal do alvo (transverso) / pseudo-rim (longitudinal):</strong> camadas concêntricas de parede intestinal + gordura/linfonodos mesentéricos invaginados.',
          '<strong>Pesquisar sinais de alerta:</strong> líquido livre aprisionado entre as camadas e ausência de fluxo mural ao Doppler.'
        ]
      );
    }

    // =========================================================================
    // 7B. URGÊNCIAS — ESCROTO AGUDO (Color Doppler "Buddy View")
    // =========================================================================
    if (document.getElementById('pedScrotumSvg')) {
      const t = document.getElementById('scrotType')?.value || 'torsion';
      const side = document.getElementById('scrotSide')?.value || 'esquerdo';
      // Base image ped_testis_doppler.jpg: Normal perfused right testis on viewer LEFT (cx=78, cy=88),
      // Ischemic enlarged left testis on viewer RIGHT (cx=168, cy=86).
      // Mirror horizontally when affected side is 'direito' so affected side matches anatomical orientation!
      const isLeft = side === 'esquerdo';
      const affX = isLeft ? 168 : 76;
      const normX = isLeft ? 78 : 166;
      const col = t === 'torsion' ? '#ef4444' : '#f59e0b';

      let tissue = '';
      let extraOv = '';
      if (t === 'torsion') {
        extraOv = `
          <circle cx="${affX}" cy="86" r="35" fill="none" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="4 2.5"/>
          ${tagPill(affX, 34, 'FLUXO AUSENTE', '#ef4444', 'middle')}
          ${tagPill(affX, 146, 'TORÇÃO · EMERGÊNCIA', '#ef4444', 'middle')}
        `;
      } else if (t === 'appendix') {
        tissue = `
          <!-- Fluxo intratesticular preservado + nodulo avascular no polo superior -->
          <circle cx="${affX - 6}" cy="84" r="3.5" fill="#ef4444" opacity="0.72" filter="url(#pedMicro_pedScrotum)"/>
          <circle cx="${affX + 8}" cy="92" r="3.2" fill="#3b82f6" opacity="0.72" filter="url(#pedMicro_pedScrotum)"/>
          <circle cx="${affX + 2}" cy="53" r="6.5" fill="#e2e8f0" opacity="0.82" filter="url(#pedMicro_pedScrotum)"/>
        `;
        extraOv = `
          <circle cx="${affX + 2}" cy="53" r="9" fill="none" stroke="#f59e0b" stroke-width="1.8"/>
          ${tagPill(affX, 34, 'Apêndice Avascular', '#f59e0b', 'middle')}
          ${tagPill(affX, 146, 'Fluxo Testicular OK', '#10b981', 'middle')}
        `;
      } else {
        tissue = `
          <!-- Hiperemia difusa ao Color Doppler no lado acometido -->
          <circle cx="${affX - 10}" cy="76" r="5" fill="#ef4444" opacity="0.75" filter="url(#pedSoft_pedScrotum)"/>
          <circle cx="${affX + 8}" cy="78" r="5.5" fill="#f97316" opacity="0.78" filter="url(#pedSoft_pedScrotum)"/>
          <circle cx="${affX - 2}" cy="92" r="6" fill="#ef4444" opacity="0.75" filter="url(#pedSoft_pedScrotum)"/>
          <circle cx="${affX + 12}" cy="94" r="4.5" fill="#3b82f6" opacity="0.75" filter="url(#pedSoft_pedScrotum)"/>
          <circle cx="${affX - 12}" cy="94" r="4.5" fill="#3b82f6" opacity="0.70" filter="url(#pedSoft_pedScrotum)"/>
          <circle cx="${affX + 2}" cy="64" r="4.8" fill="#ef4444" opacity="0.72" filter="url(#pedSoft_pedScrotum)"/>
        `;
        extraOv = `
          <circle cx="${affX}" cy="86" r="35" fill="none" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="3.5 2"/>
          ${tagPill(affX, 34, 'HIPEREMIA DIFUSA', '#f59e0b', 'middle')}
          ${tagPill(affX, 146, 'Orquiepididimite', '#f59e0b', 'middle')}
        `;
      }

      const ov = `
        <circle cx="${normX}" cy="88" r="31" fill="none" stroke="#10b981" stroke-width="1.3" stroke-dasharray="3 2"/>
        ${tagPill(normX, 34, 'Fluxo Normal', '#10b981', 'middle')}
        <text x="48" y="136" fill="#94a3b8" font-size="6.8" font-family="monospace" font-weight="700">TD</text>
        <text x="196" y="136" fill="#94a3b8" font-size="6.8" font-family="monospace" font-weight="700">TE</text>
        ${extraOv}
      `;

      paintPedSingle('pedScrotum', 'testis', `COLOR DOPPLER · BUDDY VIEW (${isLeft ? 'TE' : 'TD'})`, tissue, ov,
        [
          `Achado: <b>${t === 'torsion' ? 'Torção Testicular' : (t === 'appendix' ? 'Torção de Apêndice' : 'Orquiepididimite')}</b>`,
          `Lado: <b>${isLeft ? 'Esquerdo' : 'Direito'}</b>`
        ],
        [
          '<strong>Ajuste do Doppler:</strong> calibrar ganho e baixo PRF (≤ 5 cm/s) primeiro no testículo assintomático ("buddy view").',
          '<strong>Atenção:</strong> torção intermitente ou precoce pode manter fluxo arterial inicial — sempre pesquisar o <em>sinal do redemoinho</em> no cordão espermático.'
        ],
        { mirror: !isLeft }
      );
    }

    // =========================================================================
    // 7C. URGÊNCIAS — QUADRIL PEDIÁTRICO (SCFE Linha de Klein / Derrame / Perthes)
    // =========================================================================
    if (document.getElementById('pedHipUrgSvg')) {
      const t = document.getElementById('hipUrgType')?.value || 'scfe';
      const col = t === 'scfe' ? '#ef4444' : '#f59e0b';
      // Verified coordinates in hip_ap_rx.jpg:
      // Femoral head cx=122, cy=48, r=22; neck axis (122,48)->(82,84); superior neck cortex (70,68)->(108,34)
      let ov = '';
      if (t === 'scfe') {
        ov = `
          <!-- Linha de Klein tangente a borda superior do colo femoral -->
          <line x1="66" y1="70" x2="122" y2="18" stroke="#ef4444" stroke-width="2.2"/>
          <!-- Epifise deslizada posteromedialmente (nao interceptada por Klein) -->
          <circle cx="128" cy="54" r="18" fill="rgba(239,68,68,0.16)" stroke="#ef4444" stroke-width="1.6" stroke-dasharray="3 2"/>
          <path d="M116,44 L125,52" fill="none" stroke="#f59e0b" stroke-width="1.8" stroke-linecap="round"/>
          ${tagPill(64, 34, 'Linha de Klein', '#ef4444', 'middle')}
          ${tagPill(188, 52, 'Trethowan +', '#ef4444', 'middle')}
          ${tagPill(188, 67, 'SCFE (Deslizamento)', '#cbd5e1', 'middle')}
        `;
      } else if (t === 'effusion') {
        ov = `
          <!-- Destaque do recesso capsular anterior ao longo do colo femoral -->
          <path d="M80,68 Q96,50 112,38 Q106,60 88,76 Z" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="1.7"/>
          <line x1="90" y1="56" x2="98" y2="66" stroke="#f59e0b" stroke-width="2.0"/>
          ${tagPill(64, 36, 'Recesso Capsular', '#38bdf8', 'middle')}
          ${tagPill(186, 52, 'USG > 5 mm', '#f59e0b', 'middle')}
          ${tagPill(186, 67, 'ou Δ > 2 mm', '#cbd5e1', 'middle')}
        `;
      } else {
        ov = `
          <!-- Sinal do crescente / achatamento do domo epifisario (Perthes) -->
          <path d="M107,33 Q122,25 137,34" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round"/>
          <ellipse cx="122" cy="46" rx="20" ry="15" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.4" stroke-dasharray="3 2"/>
          ${tagPill(186, 36, 'Sinal do Crescente', '#f59e0b', 'middle')}
          ${tagPill(186, 51, 'Perthes (4–8 anos)', '#cbd5e1', 'middle')}
        `;
      }

      paintPedSingle('pedHipUrg', 'hipAp', `QUADRIL PEDIÁTRICO · ${t === 'scfe' ? 'SCFE (LINHA DE KLEIN)' : (t === 'effusion' ? 'DERRAME ARTICULAR' : 'LEGG-CALVÉ-PERTHES')}`, '', ov,
        [
          `Cenário: <b>${t === 'scfe' ? 'Epifisiólise (SCFE)' : (t === 'effusion' ? 'Derrame Articular' : 'Perthes')}</b>`,
          `Sinal-chave: <b>${t === 'scfe' ? 'Trethowan + (Klein)' : (t === 'effusion' ? 'Cápsula > 5 mm' : 'Crescente / Coxa plana')}</b>`
        ],
        [
          '<strong>SCFE (10–15 anos):</strong> Linha de Klein (borda superior do colo) deve normalmente cruzar o terço lateral da epífise; pedir sempre perfil em rã (Lauenstein).',
          '<strong>Derrame (USG):</strong> espaço cápsula–colo &gt; 5 mm ou diferença &gt; 2 mm; usar critérios de Kocher para diferenciar artrite séptica vs. sinovite transitória.'
        ],
        { noRuler: true }
      );
    }
  }

  window.renderRealisticPedExams = renderRealisticPedExams;
})();
