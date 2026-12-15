/* ==========================================================================
   RADREF — PLACAS RADIOLÓGICAS REALISTAS (MUSCULOESQUELÉTICO — 7 ARTICULAÇÕES)
   Radiografias reais CC0 (Wikimedia Commons) + RM 3T realistas em 22 viewports
   + camada interativa PACS, toggle de marcações e Lightbox com zoom.
   ========================================================================== */
(function initRealisticMskModule() {
  const V = '?v=27';
  const MSK_IMG = {
    spineCerv:       'assets/exams/msk/spine_cerv_lat_rx.jpg' + V,
    spineSag:        'assets/exams/msk/spine_sag_t2_mri.jpg' + V,
    spineAxial:      'assets/exams/msk/spine_axial_t2_mri.jpg' + V,
    elbowAp:         'assets/exams/msk/elbow_ap_rx.jpg' + V,
    elbowLat:        'assets/exams/msk/elbow_lat_rx.jpg' + V,
    elbowMri:        'assets/exams/msk/elbow_cor_mri.jpg' + V,
    kneeAp:          'assets/exams/msk/knee_ap_rx.jpg' + V,
    kneeLat:         'assets/exams/msk/knee_lat_rx.jpg' + V,
    kneeAxial:       'assets/exams/msk/knee_axial_mri.jpg' + V,
    wristPa:         'assets/exams/msk/wrist_pa_rx.jpg' + V,
    wristLat:        'assets/exams/msk/wrist_lat_rx.jpg' + V,
    shoulderAp:      'assets/exams/msk/shoulder_ap_rx.jpg' + V,
    shoulderCor:     'assets/exams/msk/shoulder_cor_mri.jpg' + V,
    shoulderY:       'assets/exams/msk/shoulder_y_t1_mri.jpg' + V,
    shoulderGlenoid: 'assets/exams/msk/shoulder_glenoid_enface.jpg' + V,
    shoulderAxialHs: 'assets/exams/msk/shoulder_axial_hillsachs.jpg' + V,
    hipAp:           'assets/exams/msk/hip_ap_rx.jpg' + V,
    hipCor:          'assets/exams/msk/hip_cor_mri.jpg' + V,
    ankleAp:         'assets/exams/msk/ankle_ap_rx.jpg' + V,
    footAp:          'assets/exams/msk/foot_ap_rx.jpg' + V,
    footLat:         'assets/exams/msk/foot_lat_rx.jpg' + V,
    calcLat:         'assets/exams/msk/calcaneus_lat_rx.jpg' + V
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

  function stateTab(key, fallback) {
    try {
      if (typeof mskSchemeState !== 'undefined' && mskSchemeState[key]) return mskSchemeState[key];
    } catch (_) {}
    return fallback;
  }

  function buildSingleSvg(prefix, imgKey, modLabel, tissueSvg, overlaySvg, defsExtra = '') {
    const ruler = `<g stroke="#64748b" stroke-width="0.7" opacity="0.55">
      <line x1="236" y1="26" x2="241" y2="26"/><line x1="238" y1="46" x2="241" y2="46"/>
      <line x1="236" y1="66" x2="241" y2="66"/><line x1="238" y1="86" x2="241" y2="86"/>
      <line x1="236" y1="106" x2="241" y2="106"/><line x1="238" y1="126" x2="241" y2="126"/>
      <line x1="236" y1="146" x2="241" y2="146"/>
    </g>`;
    return `<svg viewBox="0 0 244 168" xmlns="http://www.w3.org/2000/svg" class="pacs-realistic-svg" data-prefix="${prefix}">
      <defs>
        <filter id="mskSoft_${prefix}" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="1.6"/>
        </filter>
        <filter id="mskGlow_${prefix}" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="1.2" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        ${defsExtra}
      </defs>
      <rect width="244" height="168" fill="#000000"/>
      <image href="${MSK_IMG[imgKey]}" x="10" y="0" width="224" height="168" preserveAspectRatio="xMidYMid meet"/>
      ${tissueSvg || ''}
      <g class="pacs-overlay-layer">${overlaySvg || ''}</g>
      ${ruler}
      <rect x="4" y="4" width="${Math.min(206, modLabel.length * 4.65 + 12)}" height="14" rx="3" fill="rgba(2,6,14,0.82)"/>
      <text x="9" y="13.5" fill="#94a3b8" font-size="7.0" font-family="monospace" font-weight="700">${modLabel}</text>
    </svg>`;
  }

  function attachControls(svgBox, prefix, chips, steps, isDual = false) {
    svgBox.classList.add('pacs-zoomable');
    svgBox.classList.toggle('pacs-dual-plate', !!isDual);
    svgBox.title = 'Clique para ampliar em tela cheia';

    const chipsBox = document.getElementById(prefix + 'Chips');
    if (chipsBox && Array.isArray(chips)) {
      chipsBox.innerHTML = chips.map(c => `<span class="usg-chip">${c}</span>`).join('');
    }
    const howtoBox = document.getElementById(prefix + 'Howto');
    if (howtoBox && Array.isArray(steps)) {
      if (howtoBox.tagName === 'UL' || howtoBox.tagName === 'OL') {
        howtoBox.innerHTML = steps.map(s => `<li>${s}</li>`).join('');
      } else {
        howtoBox.innerHTML = steps.map(s => `<div>• ${s}</div>`).join('');
      }
    }
    const wrap = svgBox.closest('.usg-preview-wrap');
    if (wrap) {
      wrap.classList.toggle('pacs-dual-wrap', !!isDual);
      const legend = wrap.querySelector('.usg-legend');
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

  function paintMskSingle(prefix, imgKey, modLabel, tissueSvg, overlaySvg, chips, steps, defsExtra = '') {
    const svgBox = document.getElementById(prefix + 'Svg');
    if (!svgBox) return;
    svgBox.innerHTML = buildSingleSvg(prefix, imgKey, modLabel, tissueSvg, overlaySvg, defsExtra);
    attachControls(svgBox, prefix, chips, steps, false);
  }

  function tagPill(x, y, txt, color = '#38bdf8', anchor = 'middle') {
    const w = Math.max(26, txt.length * 4.5 + 10);
    const rx = anchor === 'start' ? x - 3 : (anchor === 'end' ? x - w + 3 : x - w / 2);
    return `<g>
      <rect x="${rx.toFixed(1)}" y="${(y - 8.5).toFixed(1)}" width="${w.toFixed(1)}" height="11.5" rx="2.5" fill="rgba(2,6,14,0.86)" stroke="${color}" stroke-width="0.65" opacity="0.95"/>
      <text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anchor}" fill="${color}" font-size="6.8" font-family="monospace" font-weight="700">${txt}</text>
    </g>`;
  }

  function renderRealisticMskExams() {
    // =========================================================================
    // 1A. COLUNA — Torg-Pavlov (RX Perfil Cervical)
    // =========================================================================
    if (document.getElementById('mskTorgPavlovSvg')) {
      const c = getNum('tpCanal'), b = getNum('tpCorpo');
      const ratio = (c > 0 && b > 0) ? (c / b) : NaN;
      const low = Number.isFinite(ratio) && ratio < 0.80;
      const colA = low ? '#ef4444' : '#38bdf8';
      const canalEnd = Number.isFinite(ratio) ? clamp(122 + ratio * 22, 132, 148) : 142;
      const ov = `
        <!-- Linha espinolaminar discreta de referencia -->
        <line x1="${canalEnd.toFixed(1)}" y1="54" x2="${(canalEnd + 3).toFixed(1)}" y2="122" stroke="#94a3b8" stroke-width="0.9" stroke-dasharray="2.5 2.5" opacity="0.55"/>
        <!-- Caliper B (Corpo Vertebral - HORIZONTAL AP) -->
        <line x1="100" y1="81" x2="100" y2="91" stroke="#10b981" stroke-width="1.4"/>
        <line x1="120" y1="81" x2="120" y2="91" stroke="#10b981" stroke-width="1.4"/>
        <line x1="100" y1="86" x2="120" y2="86" stroke="#10b981" stroke-width="2.2"/>
        <!-- Caliper A (Canal Espinhal - HORIZONTAL AP) -->
        <line x1="122" y1="81" x2="122" y2="91" stroke="${colA}" stroke-width="1.4"/>
        <line x1="${canalEnd.toFixed(1)}" y1="81" x2="${canalEnd.toFixed(1)}" y2="91" stroke="${colA}" stroke-width="1.4"/>
        <line x1="122" y1="86" x2="${canalEnd.toFixed(1)}" y2="86" stroke="${colA}" stroke-width="2.2"/>
        ${tagPill(70, 88, Number.isFinite(b) ? `B: ${fnum(b, 0)}mm` : 'B (Corpo)', '#34d399', 'middle')}
        ${tagPill(182, 88, Number.isFinite(c) ? `A: ${fnum(c, 0)}mm` : 'A (Canal AP)', colA, 'middle')}
        ${Number.isFinite(ratio) ? tagPill(122, 155, `A/B = ${fnum(ratio, 2)} ${low ? 'ESTENOSE' : 'NORMAL'}`, colA, 'middle') : ''}
      `;
      paintMskSingle('mskTorgPavlov', 'spineCerv', 'RX PERFIL CERVICAL · TORG-PAVLOV', '', ov,
        [`A/B: <b>${Number.isFinite(ratio) ? fnum(ratio, 2) : 'A ÷ B'}</b>`, `Corte: <b>&lt; 0,80 estenose</b>`],
        [
          '<strong>A (canal):</strong> parede posterior do corpo vertebral até a linha espinolaminar (nível C3–C6).',
          '<strong>B (corpo):</strong> diâmetro anteroposterior médio do mesmo corpo vertebral; independe de magnificação.'
        ]
      );
    }

    // =========================================================================
    // 1B. COLUNA — Meyerding (RM Sagital T2 Lombar)
    // =========================================================================
    if (document.getElementById('mskMeyerdingSvg')) {
      const s = getNum('meySlip'), pl = getNum('meyPlate');
      const pct = (s >= 0 && pl > 0) ? (s / pl) * 100 : NaN;
      const g = !Number.isFinite(pct) ? 'I–V' : (pct > 100 ? 'V' : (pct >= 75 ? 'IV' : (pct >= 50 ? 'III' : (pct >= 25 ? 'II' : 'I'))));
      const col = !Number.isFinite(pct) ? '#f59e0b' : (pct >= 50 ? '#ef4444' : (pct >= 25 ? '#f59e0b' : '#10b981'));
      const slipPx = Number.isFinite(pct) ? clamp((pct / 100) * 28, 3, 28) : 9;
      const ov = `
        <!-- Plato superior de S1 dividido em 4 quartos de 25% -->
        <line x1="112" y1="128" x2="140" y2="136" stroke="#10b981" stroke-width="1.8"/>
        <line x1="119" y1="127" x2="119" y2="133" stroke="#34d399" stroke-width="1.0"/>
        <line x1="126" y1="129" x2="126" y2="135" stroke="#34d399" stroke-width="1.0"/>
        <line x1="133" y1="131" x2="133" y2="137" stroke="#34d399" stroke-width="1.0"/>
        <!-- Tangente posterior de S1 (verde) e L5 (ambar/vermelho) -->
        <line x1="140" y1="108" x2="140" y2="148" stroke="#10b981" stroke-width="1.2" stroke-dasharray="3 2"/>
        <line x1="${(140 - slipPx).toFixed(1)}" y1="106" x2="${(140 - slipPx).toFixed(1)}" y2="134" stroke="${col}" stroke-width="1.4" stroke-dasharray="3 2"/>
        <line x1="${(140 - slipPx).toFixed(1)}" y1="118" x2="140" y2="118" stroke="${col}" stroke-width="2.1"/>
        <circle cx="${(140 - slipPx).toFixed(1)}" cy="118" r="2.0" fill="${col}"/>
        <circle cx="140" cy="118" r="2.0" fill="#10b981"/>
        ${tagPill(68, 118, Number.isFinite(pct) ? `Desliz.: ${fnum(pct, 0)}%` : 'Deslizamento', col, 'middle')}
        ${tagPill(190, 140, `Meyerding ${g}`, col, 'middle')}
      `;
      paintMskSingle('mskMeyerding', 'spineSag', `RM SAGITAL T2 · MEYERDING ${g}`, '', ov,
        [`Deslizamento: <b>${Number.isFinite(pct) ? fnum(pct, 0) + '%' : 'A ÷ B'}</b>`, `Grau: <b>${g}</b>`],
        [
          '<strong>Linha verde:</strong> platô superior da vértebra inferior (S1) dividido em 4 quartos de 25%.',
          '<strong>Linha de listese:</strong> distância entre a tangente posterior da vértebra superior (L5) e da inferior (S1).'
        ]
      );
    }

    // =========================================================================
    // 2. COLUNA — Schizas (RM Axial T2) & Lee (RM Sagital T2/T1)
    // =========================================================================
    if (document.getElementById('mskSpineStenSvg')) {
      const tab = stateTab('spineSten', 'schizas');
      if (tab === 'schizas') {
        const raw = document.getElementById('spSchizas')?.value || 'B|...|warn';
        const g = raw.split('|')[0] || 'B';
        const col = g === 'A' ? '#10b981' : (g === 'B' ? '#f59e0b' : '#ef4444');
        // Realistic tissue modification inside thecal sac (cx=122, cy=88) and posterior epidural fat (y=98..108)
        let tissue = '';
        if (g === 'B') {
          tissue = `
            <ellipse cx="122" cy="88" rx="13" ry="6.5" fill="#475569" opacity="0.58" filter="url(#mskSoft_mskSpineSten)"/>
            <g fill="#1e293b" opacity="0.85">
              <circle cx="115" cy="88" r="1.7"/><circle cx="119" cy="86" r="1.7"/><circle cx="123" cy="89" r="1.7"/>
              <circle cx="127" cy="87" r="1.7"/><circle cx="120" cy="91" r="1.6"/><circle cx="125" cy="91" r="1.6"/>
            </g>`;
        } else if (g === 'C') {
          tissue = `
            <ellipse cx="122" cy="88" rx="14.5" ry="7.2" fill="#334155" opacity="0.88" filter="url(#mskSoft_mskSpineSten)"/>
            <ellipse cx="122" cy="88" rx="10" ry="4.8" fill="#475569" opacity="0.78"/>`;
        } else if (g === 'D') {
          tissue = `
            <ellipse cx="122" cy="88" rx="15.5" ry="7.8" fill="#1e293b" opacity="0.94" filter="url(#mskSoft_mskSpineSten)"/>
            <!-- Obliteracao da gordura epidural posterior -->
            <path d="M113,95 L131,95 L122,110 Z" fill="#1e293b" opacity="0.92" filter="url(#mskSoft_mskSpineSten)"/>`;
        }
        const ov = `
          <ellipse cx="122" cy="88" rx="16.5" ry="8.8" fill="none" stroke="${col}" stroke-width="1.3" stroke-dasharray="3 2"/>
          <line x1="138" y1="86" x2="174" y2="74" stroke="${col}" stroke-width="1"/>
          ${tagPill(196, 74, `Saco (${g})`, col, 'middle')}
          <line x1="128" y1="103" x2="168" y2="112" stroke="${g === 'D' ? '#ef4444' : '#38bdf8'}" stroke-width="1"/>
          ${tagPill(196, 114, g === 'D' ? 'Gord. Post. (-)' : 'Gord. Post. (+)', g === 'D' ? '#fca5a5' : '#38bdf8', 'middle')}
        `;
        paintMskSingle('mskSpineSten', 'spineAxial', `RM AXIAL T2 · SCHIZAS GRAU ${g}`, tissue, ov,
          [`Schizas: <b>Grau ${g}</b>`, `Gord. Epidural Post.: <b>${g === 'D' ? 'Ausente' : 'Presente'}</b>`],
          [
            '<strong>A / B:</strong> raízes separáveis (A = amplo líquor; B = ocupam todo o saco).',
            '<strong>C / D:</strong> saco cinza homogêneo sem líquor (C = preserva gordura posterior; D = oblitera gordura posterior).'
          ]
        );
      } else {
        const raw = document.getElementById('spLee')?.value || '1|...';
        const g = parseInt(raw.split('|')[0], 10) || 0;
        const col = g === 0 ? '#10b981' : (g <= 2 ? '#f59e0b' : '#ef4444');
        // Foraminal inset zoom (Sagital T1 neural foramen)
        const fatOp = [0.92, 0.55, 0.14, 0.0][g];
        const rootRx = [5.5, 5.2, 4.8, 3.2][g];
        const rootRy = [5.5, 5.0, 4.4, 2.2][g];
        const ov = `
          <!-- Marcador no nivel do forame L4-L5 -->
          <circle cx="143" cy="105" r="7" fill="none" stroke="${col}" stroke-width="1.3" stroke-dasharray="2 2"/>
          <line x1="150" y1="101" x2="172" y2="82" stroke="${col}" stroke-width="1"/>
          <!-- Inset ampliado do forame neural em Sagital T1 -->
          <rect x="172" y="42" width="62" height="72" rx="5" fill="#090d16" stroke="${col}" stroke-width="1.2"/>
          <text x="203" y="53" text-anchor="middle" fill="#94a3b8" font-size="6.4" font-family="monospace" font-weight="700">FORAME (T1)</text>
          <!-- Pediculos superior e inferior -->
          <ellipse cx="203" cy="63" rx="14" ry="5" fill="#475569" stroke="#94a3b8" stroke-width="0.9"/>
          <ellipse cx="203" cy="101" rx="14" ry="5" fill="#475569" stroke="#94a3b8" stroke-width="0.9"/>
          <!-- Gordura perineural brilhante em T1 -->
          <ellipse cx="203" cy="82" rx="13" ry="13" fill="#e2e8f0" opacity="${fatOp}"/>
          ${g >= 1 ? `<path d="M189,70 Q203,76 217,70" stroke="#1e293b" stroke-width="${g >= 2 ? 6 : 4}" fill="none"/>` : ''}
          ${g >= 2 ? `<path d="M190,82 Q196,82 197,82 M209,82 Q215,82 216,82" stroke="#1e293b" stroke-width="5" fill="none"/>` : ''}
          <!-- Raiz nervosa -->
          <ellipse cx="203" cy="82" rx="${rootRx}" ry="${rootRy}" fill="#334155" stroke="${col}" stroke-width="1.3"/>
          ${tagPill(203, 126, `Lee Grau ${g}`, col, 'middle')}
        `;
        paintMskSingle('mskSpineSten', 'spineSag', `RM SAGITAL · LEE FORAMINAL ${g}`, '', ov,
          [`Lee: <b>Grau ${g}</b>`, `Raiz: <b>${g === 3 ? 'Colapso morfológico' : 'Morfologia preservada'}</b>`],
          [
            '<strong>Avaliar no corte Sagital T1</strong> (gordura perineural brilhante ao redor da raiz).',
            '<strong>0:</strong> normal · <strong>1:</strong> perda 2 direções · <strong>2:</strong> perda 4 direções · <strong>3:</strong> deformidade/colapso da raiz.'
          ]
        );
      }
    }

    // =========================================================================
    // 3. COLUNA — Pfirrmann (Disco L4-L5 em RM Sagital T2)
    // =========================================================================
    if (document.getElementById('mskPfirrmannSvg')) {
      const g = parseInt(document.getElementById('pfirrGrade')?.value || '3', 10);
      const rom = ['I', 'II', 'III', 'IV', 'V'][g - 1] || 'III';
      const col = g <= 2 ? '#10b981' : (g <= 4 ? '#f59e0b' : '#ef4444');
      // Realistic T2 signal modulation directly over L4-L5 disc (x=114..136, y=100..108)
      let tissue = '';
      if (g === 1) {
        tissue = `<ellipse cx="125" cy="104" rx="10" ry="3.2" fill="#f8fafc" opacity="0.55" filter="url(#mskSoft_mskPfirrmann)"/>`;
      } else if (g === 2) {
        tissue = `<ellipse cx="125" cy="104" rx="10" ry="3.2" fill="#e2e8f0" opacity="0.38" filter="url(#mskSoft_mskPfirrmann)"/>
          <line x1="117" y1="104" x2="133" y2="104" stroke="#0f172a" stroke-width="1.4" opacity="0.85"/>`;
      } else if (g === 3) {
        tissue = `<ellipse cx="125" cy="104" rx="11" ry="3.2" fill="#475569" opacity="0.72" filter="url(#mskSoft_mskPfirrmann)"/>`;
      } else if (g === 4) {
        tissue = `<ellipse cx="125" cy="104" rx="12" ry="3.6" fill="#0f172a" opacity="0.88" filter="url(#mskSoft_mskPfirrmann)"/>`;
      } else {
        tissue = `<rect x="112" y="100.5" width="26" height="6.8" rx="2" fill="#020617" opacity="0.95" filter="url(#mskSoft_mskPfirrmann)"/>
          <line x1="113" y1="104" x2="137" y2="104" stroke="#1e293b" stroke-width="1.5"/>`;
      }
      const hLbl = ['100% (Normal)', '100% + fenda', '↓ Discreta', '↓ Moderada', 'Colapso'][g - 1];
      const ov = `
        <rect x="111" y="99" width="28" height="10" rx="2.5" fill="none" stroke="${col}" stroke-width="1.2" stroke-dasharray="2.5 2"/>
        <line x1="139" y1="104" x2="174" y2="96" stroke="${col}" stroke-width="1.1"/>
        ${tagPill(198, 95, `Grau ${rom}`, col, 'middle')}
        ${tagPill(198, 110, hLbl, '#cbd5e1', 'middle')}
      `;
      paintMskSingle('mskPfirrmann', 'spineSag', `RM SAGITAL T2 · PFIRRMANN ${rom}`, tissue, ov,
        [`Pfirrmann: <b>Grau ${rom}</b>`, `Sinal T2: <b>${g <= 2 ? 'Alto' : (g === 3 ? 'Intermediário' : 'Baixo')}</b>`, `Altura: <b>${hLbl}</b>`],
        [
          '<strong>I–II:</strong> sinal T2 brilhante e altura preservada (II = fenda hipointensa intranuclear).',
          '<strong>III–V:</strong> desidratação progressiva (cinza → preto) com redução discreta (III), moderada (IV) até colapso discal (V).'
        ]
      );
    }

    // =========================================================================
    // 3B. COLUNA — Alterações de Modic I–III (DUAL PLATE: Sagital T1 vs. T2!)
    // =========================================================================
    if (document.getElementById('mskModicSvg')) {
      const t = document.getElementById('modicType')?.value || 'I';
      const col = t === 'I' ? '#f59e0b' : (t === 'II' ? '#38bdf8' : '#94a3b8');
      const t1Fill = t === 'II' ? '#f8fafc' : '#0b1120';
      const t1Op   = t === 'II' ? 0.78 : (t === 'III' ? 0.90 : 0.80);
      const t2Fill = t === 'III' ? '#0b1120' : '#f8fafc';
      const t2Op   = t === 'I' ? 0.82 : (t === 'II' ? 0.65 : 0.90);
      const t1Lbl  = t === 'II' ? 'T1 ↑ (Gordura)' : (t === 'I' ? 'T1 ↓ (Edema)' : 'T1 ↓ (Esclerose)');
      const t2Lbl  = t === 'III' ? 'T2 ↓ (Esclerose)' : (t === 'I' ? 'T2 ↑ (Edema)' : 'T2 ↑ (Gordura)');
      const stirLbl = t === 'I' ? 'STIR ↑ (Brilha)' : 'STIR ↓ (Suprime)';

      // Dual SVG (460x186): Left T1 at x=4,y=6,w=224,h=168; Right T2 at x=232,y=6,w=224,h=168
      // L4 inferior endplate & L5 superior endplate around x=114..136, y=97..114 (dual left x=108..130, y=103..120; right x=336..358, y=103..120)
      const svgBox = document.getElementById('mskModicSvg');
      svgBox.innerHTML = `<svg viewBox="0 0 460 186" xmlns="http://www.w3.org/2000/svg" class="pacs-realistic-svg pacs-dual-svg" data-prefix="mskModic">
        <defs>
          <filter id="modicBlur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.8"/></filter>
          <filter id="simT1"><feColorMatrix type="matrix" values="0.72 0 0 0 0.05  0 0.72 0 0 0.05  0 0 0.72 0 0.05  0 0 0 1 0"/></filter>
        </defs>
        <rect width="460" height="186" fill="#000000"/>
        <!-- Placa Esquerda: Sagital T1 (liquor escurecido para referencia visual T1) -->
        <image href="${MSK_IMG.spineSag}" x="4" y="6" width="224" height="168" preserveAspectRatio="xMidYMid meet" filter="url(#simT1)"/>
        <path d="M135,16 Q131,72 135,116 Q138,142 152,168" stroke="#090d16" stroke-width="11" fill="none" opacity="0.76" filter="url(#modicBlur)"/>
        <!-- Platos L4-L5 em T1 -->
        <rect x="108" y="99" width="23" height="6.5" rx="2" fill="${t1Fill}" opacity="${t1Op}" filter="url(#modicBlur)"/>
        <rect x="108" y="114" width="23" height="6.5" rx="2" fill="${t1Fill}" opacity="${t1Op}" filter="url(#modicBlur)"/>

        <line x1="230" y1="6" x2="230" y2="180" stroke="#1e293b" stroke-width="1.5"/>

        <!-- Placa Direita: Sagital T2 -->
        <image href="${MSK_IMG.spineSag}" x="232" y="6" width="224" height="168" preserveAspectRatio="xMidYMid meet"/>
        <!-- Platos L4-L5 em T2 -->
        <rect x="336" y="99" width="23" height="6.5" rx="2" fill="${t2Fill}" opacity="${t2Op}" filter="url(#modicBlur)"/>
        <rect x="336" y="114" width="23" height="6.5" rx="2" fill="${t2Fill}" opacity="${t2Op}" filter="url(#modicBlur)"/>

        <g class="pacs-overlay-layer">
          <rect x="106" y="97" width="27" height="25" rx="3" fill="none" stroke="${col}" stroke-width="1.2" stroke-dasharray="2.5 2"/>
          <line x1="133" y1="109" x2="162" y2="100" stroke="${col}" stroke-width="1"/>
          ${tagPill(188, 100, t1Lbl, col, 'middle')}

          <rect x="334" y="97" width="27" height="25" rx="3" fill="none" stroke="${col}" stroke-width="1.2" stroke-dasharray="2.5 2"/>
          <line x1="361" y1="109" x2="390" y2="100" stroke="${col}" stroke-width="1"/>
          ${tagPill(416, 100, t2Lbl, col, 'middle')}
          ${tagPill(416, 116, stirLbl, t === 'I' ? '#fbbf24' : '#94a3b8', 'middle')}
        </g>

        <rect x="6" y="6" width="118" height="14" rx="3" fill="rgba(2,6,14,0.84)"/>
        <text x="11" y="15.5" fill="#94a3b8" font-size="7.1" font-family="monospace" font-weight="700">SAGITAL T1 · MODIC ${t}</text>
        <rect x="234" y="6" width="118" height="14" rx="3" fill="rgba(2,6,14,0.84)"/>
        <text x="239" y="15.5" fill="#94a3b8" font-size="7.1" font-family="monospace" font-weight="700">SAGITAL T2 · MODIC ${t}</text>
      </svg>`;
      attachControls(svgBox, 'mskModic',
        [`Modic: <b>Tipo ${t}</b>`, `T1: <b>${t === 'II' ? 'Hipersinal' : 'Hipossinal'}</b>`, `T2: <b>${t === 'III' ? 'Hipossinal' : 'Hipersinal'}</b>`, `STIR: <b>${t === 'I' ? 'Hipersinal' : 'Hipossinal'}</b>`],
        [
          '<strong>Modic I (edema):</strong> T1↓ T2↑ STIR↑ — fase inflamatória/dolorosa (afastar espondilodiscite se disco brilhante ou erosões).',
          '<strong>Modic II (gordura):</strong> T1↑ T2↑ STIR↓ (mais comum) · <strong>Modic III (esclerose):</strong> T1↓ T2↓.'
        ], true
      );
    }

    // =========================================================================
    // 4. COTOVELO — Mason (RX AP Cotovelo)
    // =========================================================================
    if (document.getElementById('mskMasonSvg')) {
      const t = document.getElementById('masonType')?.value || 'II';
      const col = t === 'I' ? '#10b981' : (t === 'II' ? '#f59e0b' : '#ef4444');
      // Radial head in elbow_ap_rx.jpg: x=122..145, y=84..96
      let fxSvg = '';
      if (t === 'I') {
        fxSvg = `<path d="M135,84 L133,96" stroke="${col}" stroke-width="1.7" stroke-linecap="round"/>`;
      } else if (t === 'II') {
        fxSvg = `
          <path d="M134,84 L132,96" stroke="${col}" stroke-width="1.9" stroke-linecap="round"/>
          <path d="M136,86 L146,87 L144,97 L135,96 Z" fill="rgba(245,158,11,0.16)" stroke="${col}" stroke-width="1.4"/>
          <line x1="135" y1="90" x2="147" y2="90" stroke="${col}" stroke-width="1.1" stroke-dasharray="2 1.5"/>`;
      } else if (t === 'III') {
        fxSvg = `
          <path d="M128,84 L126,96 M137,84 L139,96 M123,90 L146,89" stroke="${col}" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M123,84 L147,85 L145,98 L122,96 Z" fill="rgba(239,68,68,0.14)" stroke="${col}" stroke-width="1.2" stroke-dasharray="2.5 2"/>`;
      } else {
        fxSvg = `
          <path d="M128,87 L126,99 M137,87 L140,99 M123,93 L146,92" stroke="${col}" stroke-width="1.8" stroke-linecap="round"/>
          <!-- Seta de luxacao / perda de congruencia radiocapitelar -->
          <path d="M135,76 L149,88" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="2 2"/>
          <circle cx="135" cy="76" r="2.4" fill="#38bdf8"/>
          <circle cx="149" cy="88" r="2.4" fill="#ef4444"/>`;
      }
      const ov = `
        ${fxSvg}
        <line x1="146" y1="90" x2="176" y2="82" stroke="${col}" stroke-width="1"/>
        ${tagPill(200, 82, `Mason ${t}`, col, 'middle')}
        ${t === 'IV' ? tagPill(200, 97, '+ Luxação', '#fca5a5', 'middle') : tagPill(200, 97, t === 'I' ? '< 2 mm' : (t === 'II' ? '≥ 2 mm' : 'Cominutiva'), '#cbd5e1', 'middle')}
      `;
      paintMskSingle('mskMason', 'elbowAp', `RX AP COTOVELO · MASON ${t}`, '', ov,
        [`Classificação: <b>Mason ${t}</b>`, `Critério: <b>${t === 'I' ? 'Sem desvio (< 2 mm)' : (t === 'II' ? 'Desvio ≥ 2 mm' : (t === 'III' ? 'Cominutiva' : 'Com luxação'))}</b>`],
        [
          '<strong>I:</strong> sem desvio (&lt; 2 mm) · <strong>II:</strong> parcial com desvio ≥ 2 mm.',
          '<strong>III:</strong> cominutiva completa · <strong>IV:</strong> associada à luxação (pesquisar tríade terrível).'
        ]
      );
    }

    // =========================================================================
    // 5. COTOVELO — Alinhamento (Linha Radiocapitelar + Coxins Adiposos RX Perfil 90°)
    // =========================================================================
    if (document.getElementById('mskElbowAlignSvg')) {
      const rcl = document.getElementById('elbRcl')?.value || 'normal';
      const fat = document.getElementById('elbFat')?.value || 'none';
      const carry = getNum('elbCarry');
      const isLux = rcl === 'lux';
      const rclCol = isLux ? '#ef4444' : '#10b981';

      // Realistic radiolucent fat pad signs in elbow_lat_rx.jpg (capitellum cx=152, cy=122)
      let tissue = '';
      if (fat === 'ant' || fat === 'post') {
        // Anterior "sail sign" (dark radiolucent triangle anterior to distal humerus)
        tissue += `<path d="M148,112 L134,106 L146,86 Z" fill="#090d16" opacity="0.72" filter="url(#mskSoft_mskElbowAlign)"/>`;
      }
      if (fat === 'post') {
        // Posterior fat pad sign (always abnormal!)
        tissue += `<path d="M167,114 Q176,105 168,90 Z" fill="#090d16" opacity="0.78" filter="url(#mskSoft_mskElbowAlign)"/>`;
      }

      const ov = `
        <!-- Centro do capitulo umeral -->
        <circle cx="150" cy="120" r="8.5" fill="none" stroke="#38bdf8" stroke-width="1.1" stroke-dasharray="2.5 2"/>
        <circle cx="150" cy="120" r="2.2" fill="#38bdf8"/>
        <!-- Linha radiocapitelar (eixo do colo do radio -> centro do capitulo) -->
        <line x1="68" y1="${isLux ? 142 : 131}" x2="174" y2="${isLux ? 136 : 117}" stroke="${rclCol}" stroke-width="1.8" stroke-dasharray="4 2"/>
        <!-- Linha umeral anterior (cortical anterior do umero -> terco medio do capitulo) -->
        <line x1="146" y1="32" x2="146" y2="132" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="2.5 2.5" opacity="0.82"/>
        <!-- Coxins adiposos -->
        ${(fat === 'ant' || fat === 'post') ? `<path d="M148,112 L134,106 L146,86 Z" fill="none" stroke="#f59e0b" stroke-width="1.2" stroke-dasharray="2 1.5"/>${tagPill(96, 86, 'Sinal da Vela (+)', '#fbbf24', 'middle')}` : ''}
        ${fat === 'post' ? `<path d="M167,114 Q177,105 168,90 Z" fill="none" stroke="#ef4444" stroke-width="1.3"/>${tagPill(206, 98, 'Coxim Post. (+)', '#fca5a5', 'middle')}` : ''}
        ${tagPill(112, 154, isLux ? 'RCL ALTERADA (LUXAÇÃO)' : 'RCL ALINHADA', rclCol, 'middle')}
        ${Number.isFinite(carry) ? tagPill(204, 34, `Carry ${fnum(carry, 1)}°`, (carry < 5 || carry > 15) ? '#f59e0b' : '#34d399', 'middle') : ''}
      `;
      paintMskSingle('mskElbowAlign', 'elbowLat', 'RX PERFIL 90° · RCL & COXINS', tissue, ov,
        [`RCL: <b>${isLux ? 'Alterada' : 'Normal'}</b>`, `Coxim: <b>${fat === 'post' ? 'Posterior +' : (fat === 'ant' ? 'Vela anterior +' : 'Normal')}</b>`, `Carry: <b>${Number.isFinite(carry) ? fnum(carry, 1) + '°' : '5°–15°'}</b>`],
        [
          '<strong>Linha radiocapitelar (RCL):</strong> eixo do colo do rádio deve cruzar o centro do capítulo em todas as incidências.',
          '<strong>Coxim posterior visível:</strong> sempre patológico (derrame articular — pesquisar fratura oculta de cabeça do rádio/supracondilar).'
        ]
      );
    }

    // =========================================================================
    // 6. COTOVELO — Epicondilite & Bíceps Distal (RM Coronal DP FS)
    // =========================================================================
    if (document.getElementById('mskElbowMriSvg')) {
      const tend = document.getElementById('elbTendon')?.value || 'ext';
      const gr = document.getElementById('elbGrade')?.value || 'part_low';
      const col = gr === 'tend' ? '#38bdf8' : (gr === 'part_low' ? '#f59e0b' : '#ef4444');
      const posMap = {
        ext:    { cx: 81,  cy: 90,  lx: 40,  ly: 60,  lbl: 'Extensor Comum' },
        flex:   { cx: 156, cy: 90,  lx: 198, ly: 60,  lbl: 'Flexor-Pronador' },
        biceps: { cx: 108, cy: 134, lx: 196, ly: 136, lbl: 'Bíceps Distal' }
      };
      const p = posMap[tend] || posMap.ext;
      const sigOp = gr === 'tend' ? 0.35 : (gr === 'part_low' ? 0.58 : (gr === 'part_high' ? 0.78 : 0.94));
      const rSig = gr === 'tend' ? 5 : (gr === 'part_low' ? 6.5 : (gr === 'part_high' ? 8 : 10));
      // Realistic hyperintense T2/DP FS tendon edema / fluid-filled gap
      const tissue = `
        <ellipse cx="${p.cx}" cy="${p.cy}" rx="${rSig * 0.7}" ry="${rSig * 1.15}" fill="#f8fafc" opacity="${sigOp}" filter="url(#mskSoft_mskElbowMri)"/>
        ${gr === 'full' ? `<line x1="${p.cx - 4}" y1="${p.cy - 2}" x2="${p.cx + 4}" y2="${p.cy + 2}" stroke="#ffffff" stroke-width="2.4" filter="url(#mskSoft_mskElbowMri)"/>` : ''}
      `;
      const gLbl = { tend: 'Tendinopatia', part_low: 'Parcial <50%', part_high: 'Parcial >50%', full: 'Rotura Total' }[gr] || 'Parcial';
      const ov = `
        <ellipse cx="${p.cx}" cy="${p.cy}" rx="${rSig + 2.5}" ry="${rSig + 4}" fill="none" stroke="${col}" stroke-width="1.2" stroke-dasharray="2.5 2"/>
        <line x1="${p.cx}" y1="${p.cy - rSig - 3}" x2="${p.lx}" y2="${p.ly + 4}" stroke="${col}" stroke-width="1"/>
        ${tagPill(p.lx, p.ly, p.lbl, col, 'middle')}
        ${tagPill(p.lx, p.ly + 14, gLbl, '#f8fafc', 'middle')}
      `;
      paintMskSingle('mskElbowMri', 'elbowMri', 'RM CORONAL DP FS · COTOVELO', tissue, ov,
        [`Tendão: <b>${p.lbl}</b>`, `Grau: <b>${gLbl}</b>`],
        [
          '<strong>Lateral (extensor):</strong> origem do ECRB no epicôndilo lateral ("tennis elbow").',
          '<strong>Medial (flexor) / Bíceps distal:</strong> avaliar espessamento, hipersinal líquido em DP FS/T2 e extensão da rotura (&lt;50%, &gt;50% ou transfixante).'
        ]
      );
    }

    // =========================================================================
    // 7. JOELHO — Altura Patelar (Insall-Salvati & Caton-Deschamps RX Perfil)
    // =========================================================================
    if (document.getElementById('mskPatHeightSvg')) {
      const tab = stateTab('patHeight', 'is');
      if (tab === 'is') {
        const lt = getNum('isLt'), lp = getNum('isLp');
        const idx = (lt > 0 && lp > 0) ? (lt / lp) : NaN;
        const col = !Number.isFinite(idx) ? '#f59e0b' : ((idx >= 0.8 && idx <= 1.2) ? '#10b981' : '#f59e0b');
        // Patella in knee_lat_rx.jpg: sup pole (86,44), inf pole (82,82), TAT (122,124)
        const ov = `
          <!-- LP (comprimento diagonal da patela) -->
          <line x1="86" y1="43" x2="82" y2="83" stroke="#38bdf8" stroke-width="2.0"/>
          <circle cx="86" cy="43" r="2.3" fill="#38bdf8"/><circle cx="82" cy="83" r="2.3" fill="#38bdf8"/>
          <!-- LT (tendao patelar ate a TAT) -->
          <line x1="82" y1="83" x2="122" y2="124" stroke="${col}" stroke-width="2.0" stroke-dasharray="3.5 2"/>
          <circle cx="122" cy="124" r="2.4" fill="${col}"/>
          ${tagPill(44, 62, Number.isFinite(lp) ? `LP ${fnum(lp, 0)}mm` : 'LP (Patela)', '#38bdf8', 'middle')}
          ${tagPill(54, 112, Number.isFinite(lt) ? `LT ${fnum(lt, 0)}mm` : 'LT (Tendão)', col, 'middle')}
          ${tagPill(148, 127, 'TAT', col, 'middle')}
          ${Number.isFinite(idx) ? tagPill(192, 34, `IS = ${fnum(idx, 2)}`, col, 'middle') : ''}
        `;
        paintMskSingle('mskPatHeight', 'kneeLat', 'RX PERFIL JOELHO · INSALL-SALVATI', '', ov,
          [`LT ÷ LP: <b>${Number.isFinite(idx) ? fnum(idx, 2) : '0,8 – 1,2'}</b>`, `Status: <b>${!Number.isFinite(idx) ? 'Referência' : (idx > 1.2 ? 'Patela alta' : (idx < 0.8 ? 'Patela baixa' : 'Normal'))}</b>`],
          [
            '<strong>LP (azul):</strong> maior eixo diagonal da patela (polo superior ao inferior).',
            '<strong>LT (âmbar):</strong> polo inferior da patela (superfície profunda) até a tuberosidade anterior da tíbia (TAT).'
          ]
        );
      } else {
        const at = getNum('cdAt'), ap = getNum('cdAp');
        const idx = (at > 0 && ap > 0) ? (at / ap) : NaN;
        const col = !Number.isFinite(idx) ? '#10b981' : ((idx >= 0.6 && idx <= 1.2) ? '#10b981' : '#f59e0b');
        // Articular surface of patella: (90,48) -> (91,76); anterosuperior tibial plateau (118,92)
        const ov = `
          <line x1="90" y1="48" x2="91" y2="76" stroke="#38bdf8" stroke-width="2.1"/>
          <circle cx="90" cy="48" r="2.3" fill="#38bdf8"/><circle cx="91" cy="76" r="2.3" fill="#38bdf8"/>
          <line x1="91" y1="76" x2="118" y2="92" stroke="${col}" stroke-width="2.1" stroke-dasharray="3.5 2"/>
          <circle cx="118" cy="92" r="2.4" fill="${col}"/>
          ${tagPill(44, 62, Number.isFinite(ap) ? `AP ${fnum(ap, 0)}mm` : 'AP (Artic.)', '#38bdf8', 'middle')}
          ${tagPill(52, 98, Number.isFinite(at) ? `AT ${fnum(at, 0)}mm` : 'AT (Platô)', col, 'middle')}
          ${Number.isFinite(idx) ? tagPill(192, 34, `CD = ${fnum(idx, 2)}`, col, 'middle') : ''}
        `;
        paintMskSingle('mskPatHeight', 'kneeLat', 'RX PERFIL JOELHO · CATON-DESCHAMPS', '', ov,
          [`AT ÷ AP: <b>${Number.isFinite(idx) ? fnum(idx, 2) : '0,6 – 1,2'}</b>`, `Status: <b>${!Number.isFinite(idx) ? 'Referência' : (idx > 1.2 ? 'Patela alta' : (idx < 0.6 ? 'Patela baixa' : 'Normal'))}</b>`],
          [
            '<strong>AP (azul):</strong> extensão da superfície articular da patela.',
            '<strong>AT (verde):</strong> borda inferior da superfície articular patelar ao ângulo anterossuperior do platô tibial.'
          ]
        );
      }
    }

    // =========================================================================
    // 8. JOELHO — Instabilidade Patelofemoral (TT-TG, Sulco, Tilt — RM Axial)
    // =========================================================================
    if (document.getElementById('mskPatInstabSvg')) {
      const tab = stateTab('patInstab', 'tttg');
      if (tab === 'tttg') {
        const v = getNum('mskTttg');
        const col = !Number.isFinite(v) ? '#f59e0b' : (v > 20 ? '#ef4444' : (v >= 15 ? '#f59e0b' : '#10b981'));
        const offsetPx = Number.isFinite(v) ? clamp(v * 1.45, 10, 40) : 20;
        const xTg = 122, xTt = 122 + offsetPx;
        const ov = `
          <!-- Linha bicondilar posterior (y=124) -->
          <line x1="68" y1="124" x2="178" y2="124" stroke="#cbd5e1" stroke-width="1.3" stroke-dasharray="4 2"/>
          <!-- Perpendicular do fundo do sulco troclear (TG) -->
          <line x1="${xTg}" y1="48" x2="${xTg}" y2="124" stroke="#38bdf8" stroke-width="1.6"/>
          <circle cx="${xTg}" cy="48" r="2.4" fill="#38bdf8"/>
          <!-- Perpendicular sobreposta da TAT (TT) -->
          <line x1="${xTt.toFixed(1)}" y1="22" x2="${xTt.toFixed(1)}" y2="124" stroke="${col}" stroke-width="1.6"/>
          <circle cx="${xTt.toFixed(1)}" cy="24" r="2.6" fill="${col}"/>
          <!-- Distancia TT-TG -->
          <line x1="${xTg}" y1="68" x2="${xTt.toFixed(1)}" y2="68" stroke="${col}" stroke-width="2.2"/>
          ${tagPill(122 + offsetPx / 2, 60, Number.isFinite(v) ? `${fnum(v, 1)} mm` : 'TT-TG', col, 'middle')}
          ${tagPill(192, 134, 'Linha Bicondilar', '#cbd5e1', 'middle')}
        `;
        paintMskSingle('mskPatInstab', 'kneeAxial', 'RM AXIAL JOELHO · TT-TG', '', ov,
          [`TT-TG: <b>${Number.isFinite(v) ? fnum(v, 1) + ' mm' : '< 15 mm'}</b>`, `Corte: <b>&gt; 20 mm patológico</b>`],
          [
            '<strong>Linha tracejada:</strong> tangente aos côndilos femorais posteriores.',
            '<strong>Perpendiculares:</strong> fundo do sulco troclear (azul) vs. centro da TAT sobreposta (âmbar/vermelho).'
          ]
        );
      } else if (tab === 'sulco') {
        const s = getNum('knSulco');
        const abn = Number.isFinite(s) && s >= 145;
        const col = abn ? '#f59e0b' : '#38bdf8';
        const depthY = Number.isFinite(s) ? clamp(40 + (180 - s) * 0.25, 42, 56) : 49;
        const ov = `
          <line x1="96" y1="42" x2="122" y2="${depthY.toFixed(1)}" stroke="${col}" stroke-width="2.0"/>
          <line x1="148" y1="41" x2="122" y2="${depthY.toFixed(1)}" stroke="${col}" stroke-width="2.0"/>
          <circle cx="122" cy="${depthY.toFixed(1)}" r="2.2" fill="${col}"/>
          <path d="M110,${(depthY - 4).toFixed(1)} Q122,${(depthY - 12).toFixed(1)} 134,${(depthY - 4).toFixed(1)}" fill="none" stroke="#f59e0b" stroke-width="1.5"/>
          ${tagPill(122, 22, Number.isFinite(s) ? `Sulco ${fnum(s, 0)}°` : 'Sulco < 145°', col, 'middle')}
        `;
        paintMskSingle('mskPatInstab', 'kneeAxial', 'RM AXIAL JOELHO · SULCO TROCLEAR', '', ov,
          [`Sulco: <b>${Number.isFinite(s) ? fnum(s, 0) + '°' : '< 145°'}</b>`, `Displasia: <b>≥ 145°</b>`],
          [
            'Medido ~3 cm acima da interlinha articular, entre as facetas trocleares medial e lateral.',
            'Valores ≥ 145° indicam tróclea rasa / displasia troclear.'
          ]
        );
      } else {
        const t = getNum('knTilt');
        const abn = Number.isFinite(t) && t >= 20;
        const col = abn ? '#f59e0b' : '#10b981';
        const ang = Number.isFinite(t) ? clamp(t, -5, 40) : 10;
        const rad = degToRad(ang);
        const dx = 32 * Math.cos(rad), dy = 32 * Math.sin(rad);
        const ov = `
          <line x1="68" y1="124" x2="178" y2="124" stroke="#38bdf8" stroke-width="1.3" stroke-dasharray="4 2"/>
          <line x1="88" y1="34" x2="156" y2="34" stroke="#38bdf8" stroke-width="1.0" stroke-dasharray="3 2" opacity="0.8"/>
          <line x1="${(122 - dx).toFixed(1)}" y1="${(34 + dy).toFixed(1)}" x2="${(122 + dx).toFixed(1)}" y2="${(34 - dy).toFixed(1)}" stroke="${col}" stroke-width="2.0"/>
          ${tagPill(188, 28, Number.isFinite(t) ? `Tilt ${fnum(t, 0)}°` : 'Tilt < 20°', col, 'middle')}
        `;
        paintMskSingle('mskPatInstab', 'kneeAxial', 'RM AXIAL JOELHO · PATELLAR TILT', '', ov,
          [`Tilt: <b>${Number.isFinite(t) ? fnum(t, 0) + '°' : '< 20°'}</b>`, `Alterado: <b>≥ 20°</b>`],
          [
            'Ângulo entre o maior eixo transverso da patela e a linha bicondilar posterior.',
            'Inclinação ≥ 20° sugere lateralização / subluxação patelar.'
          ]
        );
      }
    }

    // =========================================================================
    // 9. JOELHO — Kellgren-Lawrence (RX AP Joelho)
    // =========================================================================
    if (document.getElementById('mskKlSvg')) {
      const raw = document.getElementById('knKl')?.value || '2|...';
      const g = parseInt(raw.split('|')[0], 10) || 0;
      const col = g <= 1 ? '#10b981' : (g === 2 ? '#f59e0b' : '#ef4444');
      // Medial compartment on right side of knee_ap_rx.jpg (x=124..166, joint line y=87)
      let tissue = '';
      if (g >= 3) {
        // Subchondral sclerosis bright band + narrowed medial joint space
        tissue += `<path d="M126,91 Q145,93 162,90" stroke="#f8fafc" stroke-width="${g === 4 ? 4.2 : 2.6}" fill="none" opacity="0.72" filter="url(#mskSoft_mskKl)"/>`;
        tissue += `<path d="M126,86 Q145,87 162,85" stroke="#cbd5e1" stroke-width="${g === 4 ? 3.5 : 2.0}" fill="none" opacity="${g === 4 ? 0.85 : 0.45}" filter="url(#mskSoft_mskKl)"/>`;
      }
      const ov = `
        <!-- Caliper de espaco articular medial -->
        <line x1="145" y1="81" x2="145" y2="${g === 4 ? 86 : (g === 3 ? 88 : 92)}" stroke="${col}" stroke-width="2.0"/>
        <line x1="140" y1="81" x2="150" y2="81" stroke="${col}" stroke-width="1.2"/>
        <line x1="140" y1="${g === 4 ? 86 : (g === 3 ? 88 : 92)}" x2="150" y2="${g === 4 ? 86 : (g === 3 ? 88 : 92)}" stroke="${col}" stroke-width="1.2"/>
        <!-- Osteofitos marginais (KL >= 2) -->
        ${g >= 2 ? `<path d="M164,83 L175,86 L163,91" fill="none" stroke="#f59e0b" stroke-width="1.5"/><path d="M88,84 L78,87 L89,91" fill="none" stroke="#f59e0b" stroke-width="1.3"/>` : ''}
        ${tagPill(200, 74, `KL Grau ${g}`, col, 'middle')}
        ${tagPill(200, 90, g === 0 ? 'Normal' : (g === 1 ? 'Duvidoso' : (g === 2 ? 'Osteófito' : (g === 3 ? 'Red. Espaço' : 'Osso-Osso'))), '#cbd5e1', 'middle')}
      `;
      paintMskSingle('mskKl', 'kneeAp', `RX AP CARGA · KELLGREN-LAWRENCE ${g}`, tissue, ov,
        [`KL: <b>Grau ${g}</b>`, `Espaço: <b>${g <= 1 ? 'Normal' : (g === 2 ? 'Preservado/leve' : (g === 3 ? 'Reduzido' : 'Colapso'))}</b>`],
        [
          '<strong>0–1:</strong> normal ou osteófito duvidoso · <strong>2:</strong> osteófito definido, espaço preservado.',
          '<strong>3:</strong> redução moderada do espaço + esclerose · <strong>4:</strong> colapso acentuado, osteófitos grandes e deformidade.'
        ]
      );
    }

    // =========================================================================
    // 10. JOELHO — Outerbridge (Cartilagem Patelar — RM Axial DP FS)
    // =========================================================================
    if (document.getElementById('mskOuterbridgeSvg')) {
      const g = parseInt(document.getElementById('outGrade')?.value || '2', 10);
      const rom = ['I', 'II', 'III', 'IV'][g - 1] || 'II';
      const col = g === 1 ? '#10b981' : (g <= 3 ? '#f59e0b' : '#ef4444');
      // Patellar cartilage along posterior patellar facet (cx=122, y=38..43)
      let tissue = '';
      if (g === 1) {
        tissue = `<ellipse cx="128" cy="39" rx="6" ry="2.2" fill="#f8fafc" opacity="0.55" filter="url(#mskSoft_mskOuterbridge)"/>`;
      } else if (g === 2) {
        tissue = `<path d="M126,41 L128,38.5" stroke="#ffffff" stroke-width="1.8" opacity="0.9"/>`;
      } else if (g === 3) {
        tissue = `<path d="M124,42 L127,36.5 L131,41" fill="#f8fafc" opacity="0.88"/>`;
      } else {
        tissue = `<path d="M122,42 L127,34.5 L133,41" fill="#ffffff" opacity="0.95"/>
          <!-- Edema osseo subcondral patelar em grau IV -->
          <ellipse cx="127" cy="32" rx="9" ry="4.5" fill="#f8fafc" opacity="0.62" filter="url(#mskSoft_mskOuterbridge)"/>`;
      }
      const ov = `
        <circle cx="127" cy="39" r="9" fill="none" stroke="${col}" stroke-width="1.2" stroke-dasharray="2.5 2"/>
        <line x1="136" y1="36" x2="174" y2="28" stroke="${col}" stroke-width="1"/>
        ${tagPill(200, 28, `Outerbridge ${rom}`, col, 'middle')}
        ${tagPill(200, 43, g === 1 ? 'Edema focal' : (g === 2 ? 'Fissura <50%' : (g === 3 ? 'Defeito >50%' : 'Osso exposto')), '#cbd5e1', 'middle')}
      `;
      paintMskSingle('mskOuterbridge', 'kneeAxial', `RM AXIAL DP FS · OUTERBRIDGE ${rom}`, tissue, ov,
        [`Outerbridge: <b>Grau ${rom}</b>`, `Profundidade: <b>${g === 1 ? 'Intacta' : (g === 2 ? '< 50%' : (g === 3 ? '> 50%' : 'Espessura total'))}</b>`],
        [
          '<strong>I:</strong> edema/amolecimento sem fissura · <strong>II:</strong> fissura &lt; 50% da espessura.',
          '<strong>III:</strong> erosão &gt; 50% sem expor osso · <strong>IV:</strong> defeito total + exposição/edema subcondral.'
        ]
      );
    }

    // =========================================================================
    // 11. JOELHO — Schatzker (Platô Tibial — RX AP Joelho)
    // =========================================================================
    if (document.getElementById('mskSchatzkerSvg')) {
      const t = document.getElementById('schatzType')?.value || 'II';
      const dep = getNum('schatzDep');
      const col = (t === 'I' || t === 'II' || t === 'III') ? '#f59e0b' : '#ef4444';
      // Tibial plateau in knee_ap_rx.jpg: lateral (left, above fibular head) x=80..118 y=87..115; medial (right) x=122..164 y=87..115
      let fx = '';
      if (t === 'I') {
        fx = `<path d="M100,87 L92,114 L79,108" fill="none" stroke="${col}" stroke-width="2.0" stroke-linecap="round"/>`;
      } else if (t === 'II') {
        fx = `<path d="M102,87 L92,116" fill="none" stroke="${col}" stroke-width="2.0"/>
          <path d="M84,94 L101,94" fill="none" stroke="#ef4444" stroke-width="2.2"/>
          <path d="M92,87 L92,93" stroke="#ef4444" stroke-width="1.3"/>`;
      } else if (t === 'III') {
        fx = `<path d="M88,87 L88,96 L106,96 L106,87" fill="rgba(245,158,11,0.18)" stroke="${col}" stroke-width="1.9"/>`;
      } else if (t === 'IV') {
        fx = `<path d="M126,87 L138,122 L162,112" fill="none" stroke="${col}" stroke-width="2.1" stroke-linecap="round"/>`;
      } else if (t === 'V') {
        fx = `<path d="M102,87 L90,118 M132,87 L144,118" fill="none" stroke="${col}" stroke-width="2.1" stroke-linecap="round"/>`;
      } else {
        fx = `<path d="M102,87 L90,118 M132,87 L144,118 M86,122 L154,122" fill="none" stroke="${col}" stroke-width="2.1" stroke-linecap="round"/>`;
      }
      const ov = `
        ${fx}
        ${tagPill(198, 108, `Schatzker ${t}`, col, 'middle')}
        ${Number.isFinite(dep) && dep > 0 ? tagPill(198, 123, `Degrau ${fnum(dep, 1)}mm`, '#fca5a5', 'middle') : tagPill(198, 123, (t === 'I' || t === 'II' || t === 'III') ? 'Platô Lateral' : (t === 'IV' ? 'Platô Medial' : 'Bicondilar'), '#cbd5e1', 'middle')}
      `;
      paintMskSingle('mskSchatzker', 'kneeAp', `RX AP JOELHO · SCHATZKER ${t}`, '', ov,
        [`Schatzker: <b>Tipo ${t}</b>`, `Degrau: <b>${Number.isFinite(dep) && dep > 0 ? fnum(dep, 1) + ' mm' : 'Avaliar em TC'}</b>`],
        [
          '<strong>I–III (Lateral):</strong> I cisalhamento · II cisalhamento + depressão · III depressão pura.',
          '<strong>IV–VI (Alta energia):</strong> IV medial · V bicondilar · VI dissociação metáfise-diáfise.'
        ]
      );
    }

    // =========================================================================
    // 12. MÃO E PUNHO — Rádio Distal (DUAL PLATE: PA + Perfil!)
    // =========================================================================
    if (document.getElementById('mskWristRadSvg')) {
      const inc = getNum('wrInc'), tilt = getNum('wrTilt'), uln = getNum('wrUlnar');
      const incCol = !Number.isFinite(inc) ? '#38bdf8' : ((inc < 15 || inc > 25) ? '#f59e0b' : '#10b981');
      const tiltCol = !Number.isFinite(tilt) ? '#38bdf8' : (tilt < 0 ? '#ef4444' : ((tilt < 10 || tilt > 25) ? '#f59e0b' : '#10b981'));
      const ulnCol = !Number.isFinite(uln) ? '#10b981' : (Math.abs(uln) > 2 ? '#f59e0b' : '#10b981');

      // Dual SVG (460x186): Left PA plate at x=4,y=6,w=224,h=168; Right Lat plate at x=232,y=6,w=224,h=168
      const incAng = Number.isFinite(inc) ? clamp(inc, 0, 40) : 22;
      const incDy = Math.tan(degToRad(incAng)) * 40;
      const tiltAng = Number.isFinite(tilt) ? clamp(tilt, -30, 35) : 12;
      const tiltDy = Math.tan(degToRad(tiltAng)) * 32;
      const ulnOff = Number.isFinite(uln) ? clamp(uln * 2.2, -10, 10) : 0;

      const svgBox = document.getElementById('mskWristRadSvg');
      svgBox.innerHTML = `<svg viewBox="0 0 460 186" xmlns="http://www.w3.org/2000/svg" class="pacs-realistic-svg pacs-dual-svg" data-prefix="mskWristRad">
        <rect width="460" height="186" fill="#000000"/>
        <image href="${MSK_IMG.wristPa}" x="4" y="6" width="224" height="168" preserveAspectRatio="xMidYMid meet"/>
        <line x1="230" y1="6" x2="230" y2="180" stroke="#1e293b" stroke-width="1.5"/>
        <image href="${MSK_IMG.wristLat}" x="232" y="6" width="224" height="168" preserveAspectRatio="xMidYMid meet"/>
        <g class="pacs-overlay-layer">
          <!-- PA: Eixo do radio + perpendicular + inclinacao radial -->
          <line x1="134" y1="102" x2="134" y2="168" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3 2"/>
          <line x1="114" y1="102" x2="164" y2="102" stroke="#cbd5e1" stroke-width="1.1" stroke-dasharray="3 2"/>
          <line x1="114" y1="102" x2="154" y2="${(102 - incDy).toFixed(1)}" stroke="${incCol}" stroke-width="2.0"/>
          <!-- PA: Variancia ulnar (ulna vs canto ulnar do radio) -->
          <line x1="82" y1="${(102 - ulnOff).toFixed(1)}" x2="114" y2="${(102 - ulnOff).toFixed(1)}" stroke="${ulnCol}" stroke-width="1.6"/>
          ${tagPill(176, 86, Number.isFinite(inc) ? `Incl. ${fnum(inc, 0)}°` : 'Incl. 15–25°', incCol, 'middle')}
          ${tagPill(58, 102, Number.isFinite(uln) ? `Var. ${uln > 0 ? '+' : ''}${fnum(uln, 1)}mm` : 'Var. ±2mm', ulnCol, 'middle')}

          <!-- PERFIL: Eixo do radio + perpendicular + tilt volar/dorsal -->
          <line x1="354" y1="96" x2="354" y2="168" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3 2"/>
          <line x1="328" y1="96" x2="378" y2="96" stroke="#cbd5e1" stroke-width="1.1" stroke-dasharray="3 2"/>
          <line x1="334" y1="96" x2="366" y2="${(96 + tiltDy).toFixed(1)}" stroke="${tiltCol}" stroke-width="2.1"/>
          <text x="322" y="88" fill="#64748b" font-size="6.8" font-family="monospace">DORSAL</text>
          <text x="372" y="88" fill="#64748b" font-size="6.8" font-family="monospace">VOLAR</text>
          ${tagPill(404, 114, Number.isFinite(tilt) ? `Tilt ${fnum(tilt, 0)}°` : 'Tilt 10–25°', tiltCol, 'middle')}
        </g>
        <rect x="6" y="6" width="116" height="14" rx="3" fill="rgba(2,6,14,0.84)"/>
        <text x="11" y="15.5" fill="#94a3b8" font-size="7.1" font-family="monospace" font-weight="700">RX PA · INCLINAÇÃO/VAR.</text>
        <rect x="234" y="6" width="122" height="14" rx="3" fill="rgba(2,6,14,0.84)"/>
        <text x="239" y="15.5" fill="#94a3b8" font-size="7.1" font-family="monospace" font-weight="700">RX PERFIL · TILT VOLAR</text>
      </svg>`;
      attachControls(svgBox, 'mskWristRad',
        [`Incl. Radial: <b>${Number.isFinite(inc) ? fnum(inc, 1) + '°' : '15°–25°'}</b>`, `Tilt Volar: <b>${Number.isFinite(tilt) ? fnum(tilt, 1) + '°' : '10°–25°'}</b>`, `Var. Ulnar: <b>${Number.isFinite(uln) ? (uln > 0 ? '+' : '') + fnum(uln, 1) + ' mm' : '−2 a +2 mm'}</b>`],
        [
          '<strong>PA:</strong> inclinação radial (15°–25°) e variância ulnar em posição neutra (−2 a +2 mm).',
          '<strong>Perfil:</strong> tilt volar normal 10°–25°; valores negativos indicam angulação dorsal (padrão Colles).'
        ], true
      );
    }

    // =========================================================================
    // 13. MÃO E PUNHO — Instabilidade Carpal (DISI / VISI — RX Perfil Punho)
    // =========================================================================
    if (document.getElementById('mskWristCarpalSvg')) {
      const sl = getNum('wrSlAng'), cl = getNum('wrClAng'), gap = getNum('wrSlGap');
      const isDisi = Number.isFinite(sl) && sl > 60;
      const isVisi = Number.isFinite(sl) && sl < 30;
      const abn = isDisi || isVisi || (Number.isFinite(cl) && cl > 20) || (Number.isFinite(gap) && gap >= 3);
      const col = abn ? '#ef4444' : '#10b981';

      // Lunate center (124, 62) in wrist_lat_rx.jpg (carpus is at y=46..86, above distal radius!)
      const lunDeg = isDisi ? -24 : (isVisi ? 22 : 0);
      const scaphDeg = Number.isFinite(sl) ? clamp(sl + lunDeg, 15, 78) : 45;
      const lr = degToRad(lunDeg), sr = degToRad(scaphDeg);
      const ov = `
        <!-- Eixo do capitato (referencia vertical superior) -->
        <line x1="124" y1="24" x2="124" y2="62" stroke="#38bdf8" stroke-width="1.3" stroke-dasharray="3 2"/>
        <!-- Eixo do semilunar -->
        <line x1="${(124 - Math.sin(lr) * 18).toFixed(1)}" y1="${(62 + Math.cos(lr) * 18).toFixed(1)}" x2="${(124 + Math.sin(lr) * 24).toFixed(1)}" y2="${(62 - Math.cos(lr) * 24).toFixed(1)}" stroke="${col}" stroke-width="2.0"/>
        <!-- Eixo do escafoide -->
        <line x1="${(124 - Math.sin(sr) * 16).toFixed(1)}" y1="${(62 + Math.cos(sr) * 16).toFixed(1)}" x2="${(124 + Math.sin(sr) * 26).toFixed(1)}" y2="${(62 - Math.cos(sr) * 26).toFixed(1)}" stroke="#f59e0b" stroke-width="2.0"/>
        <circle cx="124" cy="62" r="2.3" fill="#ffffff"/>
        <text x="66" y="38" fill="#94a3b8" font-size="6.8" font-family="monospace">DORSAL</text>
        <text x="166" y="38" fill="#94a3b8" font-size="6.8" font-family="monospace">VOLAR</text>
        ${tagPill(192, 64, isDisi ? 'DISI (>60°)' : (isVisi ? 'VISI (<30°)' : (Number.isFinite(sl) ? `SL ${fnum(sl, 0)}°` : 'SL 30°–60°')), col, 'middle')}
        ${Number.isFinite(cl) ? tagPill(192, 80, `CL ${fnum(cl, 0)}°`, cl > 20 ? '#ef4444' : '#38bdf8', 'middle') : ''}
        ${Number.isFinite(gap) ? tagPill(192, 96, `Gap ${fnum(gap, 1)}mm`, gap >= 3 ? '#ef4444' : '#34d399', 'middle') : ''}
      `;
      paintMskSingle('mskWristCarpal', 'wristLat', 'RX PERFIL PUNHO · ESCAFOLUNAR / DISI-VISI', '', ov,
        [`Âng. SL: <b>${Number.isFinite(sl) ? fnum(sl, 0) + '°' : '30°–60°'}</b>`, `Âng. CL: <b>${Number.isFinite(cl) ? fnum(cl, 0) + '°' : '≤ 20°'}</b>`, `Gap SL: <b>${Number.isFinite(gap) ? fnum(gap, 1) + ' mm' : '< 3 mm'}</b>`],
        [
          '<strong>DISI (SL &gt; 60°):</strong> semilunar bascula dorsalmente (associado à lesão do ligamento escafolunar).',
          '<strong>VISI (SL &lt; 30°):</strong> semilunar bascula volarmente (associado à lesão lunopiramidal); gap SL ≥ 3 mm = Terry-Thomas.'
        ]
      );
    }

    // =========================================================================
    // 14A. MÃO E PUNHO — Frykman (RX PA Rádio Distal)
    // =========================================================================
    if (document.getElementById('mskWristFrykSvg')) {
      const f = document.getElementById('wrFryk')?.value || 'III';
      const fNum = { I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6, VII: 7, VIII: 8 }[f] || 3;
      const ulnarSty = fNum % 2 === 0;
      const intraRc = fNum === 3 || fNum === 4 || fNum === 7 || fNum === 8;
      const intraDruj = fNum >= 5;
      const col = fNum >= 6 ? '#ef4444' : (fNum === 1 ? '#10b981' : '#f59e0b');
      let fx = `<path d="M120,114 L158,110" stroke="#f59e0b" stroke-width="2.1" stroke-linecap="round"/>`;
      if (intraRc) fx += `<path d="M138,112 L141,94" stroke="#ef4444" stroke-width="2.1" stroke-linecap="round"/>`;
      if (intraDruj) fx += `<path d="M132,113 L118,101" stroke="#ef4444" stroke-width="2.1" stroke-linecap="round"/>`;
      if (ulnarSty) fx += `<path d="M84,96 L94,94" stroke="#ef4444" stroke-width="2.3" stroke-linecap="round"/>`;
      const ov = `
        ${fx}
        ${tagPill(196, 112, `Frykman ${f}`, col, 'middle')}
        ${intraRc ? tagPill(196, 94, 'Radiocarpal +', '#fca5a5', 'middle') : ''}
        ${intraDruj ? tagPill(196, 128, 'ARUD +', '#fca5a5', 'middle') : ''}
        ${ulnarSty ? tagPill(52, 94, 'Estiloide Ulnar', '#fca5a5', 'middle') : ''}
      `;
      paintMskSingle('mskWristFryk', 'wristPa', `RX PA PUNHO · FRYKMAN TIPO ${f}`, '', ov,
        [`Tipo: <b>Frykman ${f}</b>`, `Articular: <b>${intraRc && intraDruj ? 'Radiocarpal + ARUD' : (intraRc ? 'Radiocarpal' : (intraDruj ? 'ARUD' : 'Extra-articular'))}</b>`, `Estiloide Ulnar: <b>${ulnarSty ? 'Fraturada' : 'Íntegra'}</b>`],
        [
          '<strong>I–II:</strong> extra-articular · <strong>III–IV:</strong> intra-articular radiocarpal · <strong>V–VI:</strong> ARUD · <strong>VII–VIII:</strong> ambas.',
          '<strong>Tipos pares (II, IV, VI, VIII):</strong> associam fratura do processo estiloide da ulna.'
        ]
      );
    }

    // =========================================================================
    // 14B. MÃO E PUNHO — Fratura do Escafoide (RX PA — Risco de NAV)
    // =========================================================================
    if (document.getElementById('mskWristScaphSvg')) {
      const s = document.getElementById('wrScaph')?.value || 'waist';
      const scCol = s === 'prox' ? '#ef4444' : (s === 'waist' ? '#f59e0b' : '#10b981');
      const scLine = s === 'prox' ? 'M135,86 L143,82' : (s === 'waist' ? 'M140,78 L151,74' : 'M146,69 L157,66');
      const scTag = s === 'prox' ? 'Polo Proximal (NAV >80%)' : (s === 'waist' ? 'Cintura (NAV ~30%)' : 'Polo Distal (NAV <10%)');
      const ov = `
        <!-- Contorno do escafoide -->
        <ellipse cx="146" cy="76" rx="9" ry="14" transform="rotate(24 146 76)" fill="none" stroke="#38bdf8" stroke-width="1.0" stroke-dasharray="2.5 2"/>
        <!-- Seta de vascularizacao retrograda (distal -> proximal) -->
        <path d="M162,62 Q160,76 144,88" fill="none" stroke="#38bdf8" stroke-width="1.3" stroke-dasharray="2 1.5"/>
        <polygon points="141,90 147,89 144,85" fill="#38bdf8"/>
        <!-- Linha de fratura na zona selecionada -->
        <path d="${scLine}" stroke="${scCol}" stroke-width="2.5" stroke-linecap="round"/>
        ${tagPill(196, 48, scTag, scCol, 'middle')}
        ${tagPill(198, 108, 'Fluxo Retrógrado', '#38bdf8', 'middle')}
      `;
      paintMskSingle('mskWristScaph', 'wristPa', `RX PA PUNHO · ESCAFOIDE (${s === 'prox' ? 'PROXIMAL' : (s === 'waist' ? 'CINTURA' : 'DISTAL')})`, '', ov,
        [`Zona: <b>${s === 'prox' ? 'Polo proximal' : (s === 'waist' ? 'Cintura' : 'Polo distal')}</b>`, `Risco NAV: <b>${s === 'prox' ? '> 80–90%' : (s === 'waist' ? '~30%' : 'Baixo')}</b>`],
        [
          '<strong>Irrigação retrógrada:</strong> ramo dorsal da artéria radial entra distalmente e nutre o polo proximal.',
          '<strong>Quanto mais proximal a fratura, maior o risco de NAV</strong> e pseudoartrose (RM indicada se RX oculta).'
        ]
      );
    }

    // =========================================================================
    // 15A. OMBRO — Glenoid Track (DUAL TC REAL: Sagital En Face D/d + Axial HSI vs GT)
    // =========================================================================
    if (document.getElementById('mskShoulderGtSvg')) {
      const D = getNum('shD'), d = getNum('shLoss') || 0, hsi = getNum('shHsi');
      const hasD = Number.isFinite(D) && D > 0;
      const hasHsi = Number.isFinite(hsi) && hsi > 0;
      const hasCalc = hasD && hasHsi;
      const gt = hasD ? Math.max(0, 0.83 * D - d) : NaN;
      const off = hasCalc && hsi > gt;
      const col = !hasCalc ? '#38bdf8' : (off ? '#ef4444' : '#10b981');

      // PAINEL ESQUERDO (TC Sagital Obliqua En Face real — image x=4 y=14 w=224 h=168)
      // Melhor circulo calibrado nos 2/3 inferiores da glenoide real: cx=124, cy=126, r=34 (diam=68px)
      // ANT=esquerda (coracoide anterossuperior + fragmento Bankart osseo), POST=direita
      const gR = 34, gCx = 124, gCy = 126;
      const lossRatio = hasD ? clamp(d / D, 0, 0.44) : 0.20; // default acompanha a perda ossea anterior real da TC (~20%)
      const lossPx = lossRatio * (gR * 2);
      const cutX = gCx - gR + lossPx;
      const dyChord = Math.sqrt(Math.max(0, gR * gR - (cutX - gCx) * (cutX - gCx)));
      const yTop = gCy - dyChord, yBot = gCy + dyChord;
      const gtWidthPx = Math.max(6, 0.83 * (gR * 2) - lossPx);
      const gtRightX = clamp(cutX + gtWidthPx, cutX + 6, gCx + gR);

      // Crescente de perda ossea anterior 'd' (puro SVG path sem IDs -> 100% seguro no Lightbox)
      const lossCrescentPath = lossPx > 1
        ? `M${cutX.toFixed(1)},${yTop.toFixed(1)} A${gR},${gR} 0 0,0 ${cutX.toFixed(1)},${yBot.toFixed(1)} Z`
        : '';

      // PAINEL DIREITO (TC Axial real da cabeca umeral com Hill-Sachs posterolateral — image x=232 y=14 w=224 h=168)
      // Eixo tangencial calibrado ao longo da cortical posterolateral:
      // Footprint do manguito (origem t=0) em (280, 112) -> posteromedial ao longo do defeito HS (ux=0.846, uy=0.534)
      // Normal posterolateral para fora da cortical: (nx=-0.534, ny=0.846)
      const fpX = 280, fpY = 112;
      const ux = 0.846, uy = 0.534;
      const nx = -0.534, ny = 0.846;
      const scaleMm = hasD ? (50 / Math.max(D, 24)) : 1.85;
      const gtAxPx = Number.isFinite(gt) ? clamp(gt * scaleMm, 12, 54) : 36;
      const hsiAxPx = hasHsi ? clamp(hsi * scaleMm, 12, 56) : 25;
      const bbPx = clamp(hsiAxPx * 0.30, 6, 13);

      // Pontos auxiliares na cortical e nos trilhos paralelos de medicao (HSI a +11px, GT a +23px)
      const pt = (t, offN) => ({
        x: (fpX + t * ux + offN * nx).toFixed(1),
        y: (fpY + t * uy + offN * ny).toFixed(1)
      });
      const fpCort = pt(0, 0), fpRailEnd = pt(0, 28);
      const hsi0 = pt(0, 11), hsiBb = pt(bbPx, 11), hsiEnd = pt(hsiAxPx, 11), hsiCortEnd = pt(hsiAxPx, 0);
      const gt0 = pt(0, 23), gtEnd = pt(gtAxPx, 23), gtCortEnd = pt(gtAxPx, -2);
      const bbMid = pt(bbPx * 0.5, 5.5), hsMid = pt(bbPx + (hsiAxPx - bbPx) * 0.55, 5.5);
      const gtLbl = pt(gtAxPx * 0.52, 34.5);

      const svgBox = document.getElementById('mskShoulderGtSvg');
      svgBox.innerHTML = `<svg viewBox="0 0 460 186" xmlns="http://www.w3.org/2000/svg" class="pacs-realistic-svg pacs-dual-svg" data-prefix="mskShoulderGt">
        <rect width="460" height="186" fill="#030710"/>

        <!-- ========== PLACA ESQUERDA: TC SAGITAL EN FACE REAL (GLENOIDE D & d) ========== -->
        <image href="${MSK_IMG.shoulderGlenoid}" x="4" y="14" width="224" height="168" preserveAspectRatio="xMidYMid meet"/>
        <rect x="4" y="14" width="224" height="168" fill="none" stroke="#1e293b" stroke-width="0.8"/>

        <!-- ========== PLACA DIREITA: TC AXIAL REAL CABEÇA UMERAL (HSI vs. GT) ========== -->
        <image href="${MSK_IMG.shoulderAxialHs}" x="232" y="14" width="224" height="168" preserveAspectRatio="xMidYMid meet"/>
        <rect x="232" y="14" width="224" height="168" fill="none" stroke="#1e293b" stroke-width="0.8"/>

        <g class="pacs-overlay-layer">
          <!-- OVERLAYS ESQUERDO: Circulo Best-Fit (D), Perda Ossea Anterior (d) e Glenoid Track (GT) -->
          ${lossCrescentPath ? `<path d="${lossCrescentPath}" fill="rgba(239,68,68,0.30)" stroke="#ef4444" stroke-width="1.0" stroke-dasharray="2.5 1.8"/>` : ''}
          <circle cx="${gCx}" cy="${gCy}" r="${gR}" fill="none" stroke="#38bdf8" stroke-width="1.35" stroke-dasharray="3.2 2"/>
          ${lossPx > 1 ? `<line x1="${cutX.toFixed(1)}" y1="${yTop.toFixed(1)}" x2="${cutX.toFixed(1)}" y2="${yBot.toFixed(1)}" stroke="#ef4444" stroke-width="1.8"/>` : ''}

          <!-- Diametro D -->
          <line x1="${gCx - gR}" y1="${gCy}" x2="${gCx + gR}" y2="${gCy}" stroke="#38bdf8" stroke-width="1.15" stroke-dasharray="2.5 2"/>
          <line x1="${gCx - gR}" y1="${gCy - 4}" x2="${gCx - gR}" y2="${gCy + 4}" stroke="#38bdf8" stroke-width="1.2"/>
          <line x1="${gCx + gR}" y1="${gCy - 4}" x2="${gCx + gR}" y2="${gCy + 4}" stroke="#38bdf8" stroke-width="1.2"/>
          <line x1="${gCx + gR}" y1="${gCy - 12}" x2="170" y2="108" stroke="#38bdf8" stroke-width="0.7" opacity="0.7"/>
          ${tagPill(192, 108, hasD ? `D=${fnum(D, 1)}mm` : 'D (Best-Fit)', '#38bdf8', 'middle')}

          <!-- Perda ossea anterior 'd' -->
          ${lossPx > 1 ? `<line x1="${gCx - gR}" y1="${gCy}" x2="${cutX.toFixed(1)}" y2="${gCy}" stroke="#ef4444" stroke-width="2.4"/>
            <line x1="65" y1="126" x2="${gCx - gR}" y2="126" stroke="#ef4444" stroke-width="0.7" opacity="0.75"/>
            ${tagPill(40, 126, Number.isFinite(d) && d > 0 ? `d=${fnum(d, 1)}mm` : 'd (perda)', '#ef4444', 'middle')}` : ''}

          <!-- Glenoid Track (GT = 0,83D - d) -->
          <line x1="${cutX.toFixed(1)}" y1="${gCy + 14}" x2="${gtRightX.toFixed(1)}" y2="${gCy + 14}" stroke="${col}" stroke-width="2.2"/>
          <circle cx="${cutX.toFixed(1)}" cy="${gCy + 14}" r="2.1" fill="${col}"/>
          <circle cx="${gtRightX.toFixed(1)}" cy="${gCy + 14}" r="2.1" fill="${col}"/>
          <line x1="${gtRightX.toFixed(1)}" y1="${gCy + 14}" x2="168" y2="142" stroke="${col}" stroke-width="0.7" opacity="0.75"/>
          ${tagPill(192, 142, Number.isFinite(gt) ? `GT ${fnum(gt, 1)}mm` : '0,83D − d', col, 'middle')}

          <text x="58" y="54" text-anchor="middle" fill="#cbd5e1" font-size="5.5" font-family="monospace" paint-order="stroke" stroke="#030710" stroke-width="2">CORACOIDE</text>
          <text x="16" y="102" fill="#94a3b8" font-size="5.8" font-family="monospace">ANT</text>
          <text x="196" y="88" fill="#94a3b8" font-size="5.8" font-family="monospace">POST</text>

          <!-- OVERLAYS DIREITO: Comparacao HSI (= HS + Ponte Ossea BB) vs. GT na TC Axial real -->
          ${tagPill(344, 26, hasCalc ? (off ? 'OFF-TRACK (HSI > GT)' : 'ON-TRACK (HSI ≤ GT)') : (hasHsi ? `HSI = ${fnum(hsi, 1)} mm` : 'HSI = HS + BB'), col, 'middle')}

          <!-- Origem: Footprint do manguito rotador (infraespinal) -->
          <line x1="${fpCort.x}" y1="${fpCort.y}" x2="${fpRailEnd.x}" y2="${fpRailEnd.y}" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="2.5 1.5"/>
          <circle cx="${fpCort.x}" cy="${fpCort.y}" r="2.3" fill="#38bdf8"/>
          <line x1="256" y1="100" x2="${fpCort.x}" y2="${fpCort.y}" stroke="#38bdf8" stroke-width="0.7" opacity="0.75"/>
          <text x="254" y="96" text-anchor="middle" fill="#7dd3fc" font-size="5.4" font-family="monospace" font-weight="700" paint-order="stroke" stroke="#030710" stroke-width="2.2">MANGUITO</text>

          <!-- Linha de fronteira medial do Glenoid Track (verde) projetada sobre a cabeca umeral -->
          <line x1="${gtCortEnd.x}" y1="${gtCortEnd.y}" x2="${gtEnd.x}" y2="${gtEnd.y}" stroke="#10b981" stroke-width="1.2" stroke-dasharray="2.5 1.8"/>
          <line x1="${gt0.x}" y1="${gt0.y}" x2="${gtEnd.x}" y2="${gtEnd.y}" stroke="#10b981" stroke-width="2.1"/>
          <circle cx="${gt0.x}" cy="${gt0.y}" r="1.9" fill="#38bdf8"/>
          <circle cx="${gtEnd.x}" cy="${gtEnd.y}" r="2.1" fill="#10b981"/>
          <text x="${gtLbl.x}" y="${gtLbl.y}" text-anchor="middle" fill="#34d399" font-size="5.8" font-family="monospace" font-weight="700" paint-order="stroke" stroke="#030710" stroke-width="2.4">${Number.isFinite(gt) ? `GT ${fnum(gt, 1)}mm` : 'Glenoid Track (GT)'}</text>

          <!-- Medida HSI = BB (ponte ossea) + HS (Hill-Sachs) -->
          <line x1="${hsiCortEnd.x}" y1="${hsiCortEnd.y}" x2="${hsiEnd.x}" y2="${hsiEnd.y}" stroke="${off ? '#ef4444' : '#f59e0b'}" stroke-width="1.0" stroke-dasharray="2 1.5"/>
          <line x1="${hsi0.x}" y1="${hsi0.y}" x2="${hsiBb.x}" y2="${hsiBb.y}" stroke="#cbd5e1" stroke-width="2.1"/>
          <line x1="${hsiBb.x}" y1="${hsiBb.y}" x2="${hsiEnd.x}" y2="${hsiEnd.y}" stroke="${off ? '#ef4444' : '#f59e0b'}" stroke-width="2.3"/>
          <circle cx="${hsi0.x}" cy="${hsi0.y}" r="1.8" fill="#38bdf8"/>
          <circle cx="${hsiEnd.x}" cy="${hsiEnd.y}" r="2.2" fill="${off ? '#ef4444' : '#f59e0b'}"/>
          <text x="${bbMid.x}" y="${bbMid.y}" text-anchor="middle" fill="#e2e8f0" font-size="5.1" font-family="monospace" font-weight="700" paint-order="stroke" stroke="#030710" stroke-width="2.2">BB</text>
          <text x="${hsMid.x}" y="${hsMid.y}" text-anchor="middle" fill="${off ? '#fca5a5' : '#fde68a'}" font-size="5.5" font-family="monospace" font-weight="700" paint-order="stroke" stroke="#030710" stroke-width="2.2">HS</text>

          <text x="425" y="76" text-anchor="middle" fill="#cbd5e1" font-size="5.4" font-family="monospace" paint-order="stroke" stroke="#030710" stroke-width="2">GLENOIDE</text>
          <text x="242" y="176" fill="#94a3b8" font-size="5.6" font-family="monospace">LAT</text>
          <text x="434" y="108" fill="#94a3b8" font-size="5.6" font-family="monospace" paint-order="stroke" stroke="#030710" stroke-width="2">MED</text>
        </g>

        <rect x="4" y="1.5" width="204" height="11.5" rx="2.5" fill="rgba(2,6,14,0.92)"/>
        <text x="9" y="9.8" fill="#94a3b8" font-size="6.4" font-family="monospace" font-weight="700">TC SAGITAL EN FACE · GLENOIDE (D &amp; d)</text>
        <rect x="232" y="1.5" width="212" height="11.5" rx="2.5" fill="rgba(2,6,14,0.92)"/>
        <text x="237" y="9.8" fill="${col}" font-size="6.4" font-family="monospace" font-weight="700">TC AXIAL CABEÇA UMERAL · HSI vs. GT</text>
      </svg>`;

      attachControls(svgBox, 'mskShoulderGt',
        [
          `GT: <b>${Number.isFinite(gt) ? fnum(gt, 1) + ' mm' : '0,83 × D − d'}</b>`,
          `HSI: <b>${hasHsi ? fnum(hsi, 1) + ' mm' : 'HS + Ponte Óssea'}</b>`,
          `Status: <b>${!hasCalc ? 'Aguardando medidas' : (off ? 'OFF-TRACK (Engaging)' : 'ON-TRACK')}</b>`
        ],
        [
          '<strong>Sagital En Face (esq.):</strong> círculo de melhor ajuste nos 2/3 inferiores da glenoide (<strong>D</strong>) e largura da perda óssea anterior (<strong>d</strong>) → <strong>GT = 0,83 × D − d</strong>.',
          '<strong>Axial Cabeça Umeral (dir.):</strong> medir <strong>HSI = Hill-Sachs (HS) + ponte óssea intacta (BB)</strong> a partir da borda medial do manguito (footprint). Se <strong>HSI &gt; GT → Off-track</strong>.'
        ],
        true
      );
    }

    // =========================================================================
    // 15B. OMBRO — Retração de Patte (RM Coronal DP FS)
    // =========================================================================
    if (document.getElementById('mskShoulderPatteSvg')) {
      const p = parseInt(document.getElementById('shPatte')?.value || '2', 10) || 2;
      const col = p === 1 ? '#10b981' : (p === 2 ? '#f59e0b' : '#ef4444');
      const stumpX = p === 1 ? 82 : (p === 2 ? 106 : 132);
      const stumpY = p === 1 ? 51 : (p === 2 ? 46 : 44);
      const tissue = `<path d="M74,54 Q${(74 + stumpX) / 2},${stumpY - 2} ${stumpX},${stumpY}" stroke="#f8fafc" stroke-width="4.5" stroke-linecap="round" fill="none" opacity="0.82" filter="url(#mskSoft_mskShoulderPatte)"/>`;
      const ov = `
        <line x1="74" y1="36" x2="74" y2="62" stroke="#64748b" stroke-width="0.9" stroke-dasharray="2 2"/>
        <line x1="104" y1="32" x2="104" y2="58" stroke="#64748b" stroke-width="0.9" stroke-dasharray="2 2"/>
        <line x1="132" y1="32" x2="132" y2="62" stroke="#64748b" stroke-width="0.9" stroke-dasharray="2 2"/>
        <text x="74" y="33" text-anchor="middle" fill="#94a3b8" font-size="6.5" font-family="monospace">P1</text>
        <text x="104" y="29" text-anchor="middle" fill="#94a3b8" font-size="6.5" font-family="monospace">P2</text>
        <text x="132" y="29" text-anchor="middle" fill="#94a3b8" font-size="6.5" font-family="monospace">P3</text>
        <line x1="75" y1="53" x2="${stumpX}" y2="${stumpY}" stroke="${col}" stroke-width="1.8"/>
        <circle cx="${stumpX}" cy="${stumpY}" r="3.0" fill="${col}"/>
        ${tagPill(192, 34, `Patte Grau ${p}`, col, 'middle')}
      `;
      paintMskSingle('mskShoulderPatte', 'shoulderCor', `RM CORONAL DP FS · PATTE GRAU ${p}`, tissue, ov,
        [`Patte: <b>Grau ${p}</b>`, `Coto: <b>${p === 1 ? 'Próx. inserção' : (p === 2 ? 'Cabeça umeral' : 'Nível glenoide')}</b>`],
        [
          '<strong>Patte 1:</strong> coto próximo à inserção óssea (tubérculo maior).',
          '<strong>Patte 2:</strong> coto no nível da cabeça umeral · <strong>Patte 3:</strong> coto retraído até a glenoide.'
        ]
      );
    }

    // =========================================================================
    // 16. OMBRO — Goutallier (Plano Y da Escápula — RM Sagital T1)
    // =========================================================================
    if (document.getElementById('mskGoutallierSvg')) {
      const musc = document.getElementById('goutMuscle')?.value || 'supraespinal';
      const g = parseInt(document.getElementById('goutGrade')?.value || '2', 10);
      const col = g <= 1 ? '#10b981' : (g === 2 ? '#f59e0b' : '#ef4444');
      // Exact muscle fossa coordinates in shoulder_y_t1_mri.jpg
      const mPos = {
        supraespinal:    { cx: 122, cy: 36, rx: 20, ry: 9,  lbl: 'Supraespinal', lx: 194, ly: 24 },
        infraespinal:    { cx: 152, cy: 76, rx: 16, ry: 20, lbl: 'Infraespinal', lx: 198, ly: 78 },
        subescapular:    { cx: 88,  cy: 90, rx: 14, ry: 22, lbl: 'Subescapular', lx: 44,  ly: 92 },
        'redondo menor': { cx: 146, cy: 112, rx: 11, ry: 11, lbl: 'Redondo Menor', lx: 196, ly: 118 }
      };
      const mp = mPos[musc] || mPos.supraespinal;
      // Realistic T1-hyperintense intramuscular fatty streaks/replacement!
      let fatSvg = '';
      if (g >= 1) {
        const streaks = [
          `<path d="M${mp.cx - mp.rx * 0.6},${mp.cy - mp.ry * 0.2} Q${mp.cx},${mp.cy - mp.ry * 0.4} ${mp.cx + mp.rx * 0.6},${mp.cy - mp.ry * 0.1}" stroke="#f8fafc" stroke-width="1.3" fill="none" opacity="0.65"/>`
        ];
        if (g >= 2) streaks.push(`<path d="M${mp.cx - mp.rx * 0.5},${mp.cy + mp.ry * 0.25} Q${mp.cx},${mp.cy + mp.ry * 0.05} ${mp.cx + mp.rx * 0.55},${mp.cy + mp.ry * 0.3}" stroke="#f8fafc" stroke-width="1.8" fill="none" opacity="0.72"/>`);
        if (g >= 3) streaks.push(`<ellipse cx="${mp.cx}" cy="${mp.cy}" rx="${(mp.rx * 0.68).toFixed(1)}" ry="${(mp.ry * 0.65).toFixed(1)}" fill="#e2e8f0" opacity="0.56" filter="url(#mskSoft_mskGoutallier)"/>`);
        if (g >= 4) streaks.push(`<ellipse cx="${mp.cx}" cy="${mp.cy}" rx="${(mp.rx * 0.85).toFixed(1)}" ry="${(mp.ry * 0.82).toFixed(1)}" fill="#f8fafc" opacity="0.78" filter="url(#mskSoft_mskGoutallier)"/>`);
        fatSvg = streaks.join('');
      }
      const gTag = ['Normal', 'Estrias', 'Músc > Gord', 'Músc = Gord', 'Gord > Músc'][g] || '';
      const ov = `
        <ellipse cx="${mp.cx}" cy="${mp.cy}" rx="${mp.rx}" ry="${mp.ry}" fill="none" stroke="${col}" stroke-width="1.3" stroke-dasharray="3 2"/>
        ${tagPill(mp.lx, mp.ly, `${mp.lbl}`, col, 'middle')}
        ${tagPill(122, 156, `Goutallier ${g} · ${gTag}`, '#f8fafc', 'middle')}
      `;
      paintMskSingle('mskGoutallier', 'shoulderY', `RM SAGITAL T1 (Y) · GOUTALLIER ${g}`, fatSvg, ov,
        [`Músculo: <b>${mp.lbl}</b>`, `Grau: <b>Goutallier ${g}</b> (${gTag})`],
        [
          '<strong>Avaliar em Sagital T1</strong> no corte mais lateral onde a espinha se une ao corpo da escápula ("Y escapular").',
          '<strong>0–2:</strong> normal a moderado (&lt;50% gordura) · <strong>3–4:</strong> ≥ 50% lipossubstituição (pior prognóstico cirúrgico).'
        ]
      );
    }

    // =========================================================================
    // 16B. OMBRO — Morfologia do Acrômio: Bigliani I–III (RM Plano Y Escapular)
    // =========================================================================
    if (document.getElementById('mskBiglianiSvg')) {
      const t = document.getElementById('biglianiType')?.value || 'II';
      const col = t === 'III' ? '#f59e0b' : '#10b981';
      // Acromion anterior-inferior arch in shoulder_y_t1_mri.jpg: x=68..106, y=38..56 (above supraspinatus outlet!)
      let acrPath = '';
      if (t === 'I') {
        acrPath = `<path d="M74,44 L108,35" fill="none" stroke="${col}" stroke-width="2.4" stroke-linecap="round"/>`;
      } else if (t === 'II') {
        acrPath = `<path d="M72,48 Q90,38 108,36" fill="none" stroke="${col}" stroke-width="2.4" stroke-linecap="round"/>`;
      } else {
        acrPath = `<path d="M70,56 Q77,42 90,39 Q100,37 108,36" fill="none" stroke="${col}" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M70,56 L77,46 L82,50 Z" fill="rgba(245,158,11,0.35)" stroke="${col}" stroke-width="1.2"/>`;
      }
      const ov = `
        ${acrPath}
        <!-- Destaque do desfiladeiro do supraespinal abaixo do acromio -->
        <line x1="78" y1="46" x2="86" y2="57" stroke="${t === 'III' ? '#ef4444' : '#38bdf8'}" stroke-width="1.4" stroke-dasharray="2 1.5"/>
        <text x="64" y="34" fill="#94a3b8" font-size="6.4" font-family="monospace">ANT</text>
        <text x="166" y="34" fill="#94a3b8" font-size="6.4" font-family="monospace">POST</text>
        ${tagPill(192, 52, `Bigliani Tipo ${t}`, col, 'middle')}
        ${tagPill(192, 67, t === 'I' ? 'Plano (~17%)' : (t === 'II' ? 'Curvo (~43%)' : 'Ganchoso (~40%)'), '#cbd5e1', 'middle')}
      `;
      paintMskSingle('mskBigliani', 'shoulderY', `RM SAGITAL (Y) · BIGLIANI TIPO ${t}`, '', ov,
        [`Bigliani: <b>Tipo ${t}</b>`, `Morfologia: <b>${t === 'I' ? 'Plano' : (t === 'II' ? 'Curvo' : 'Ganchoso')}</b>`, `Impacto: <b>${t === 'III' ? 'Alto risco' : (t === 'II' ? 'Moderado' : 'Baixo')}</b>`],
        [
          '<strong>Avaliar no corte Sagital Oblíquo mais lateral</strong> passando pela articulação acromioclavicular / desfiladeiro do supraespinal.',
          '<strong>Tipo I:</strong> plano · <strong>Tipo II:</strong> curvo · <strong>Tipo III:</strong> ganchoso anteroinferior (maior risco de impacto e rotura do supraespinal).'
        ]
      );
    }

    // =========================================================================
    // 17. OMBRO — Neer (Úmero Proximal — RX AP Ombro)
    // =========================================================================
    if (document.getElementById('mskNeerSvg')) {
      const p = parseInt(document.getElementById('neerParts')?.value || '2', 10);
      const col = p === 1 ? '#10b981' : (p === 2 ? '#f59e0b' : '#ef4444');
      // Proximal humerus in shoulder_ap_rx.jpg: surgical neck y=82, anatomical neck (106,36)->(138,70), GT (98,48), LT (118,62)
      let fx = '';
      if (p === 1) {
        fx = `<path d="M104,82 L139,80" stroke="${col}" stroke-width="1.6" stroke-dasharray="3 2"/>`;
      } else if (p === 2) {
        fx = `<path d="M103,82 L140,80" stroke="${col}" stroke-width="2.2" stroke-linecap="round"/>`;
      } else if (p === 3) {
        fx = `<path d="M103,82 L140,80" stroke="${col}" stroke-width="2.2"/>
          <path d="M111,42 L106,81" stroke="${col}" stroke-width="2.0"/>`;
      } else {
        fx = `<path d="M103,82 L140,80" stroke="${col}" stroke-width="2.2"/>
          <path d="M111,42 L106,81" stroke="${col}" stroke-width="2.0"/>
          <path d="M111,42 L137,68" stroke="#ef4444" stroke-width="2.0"/>
          <path d="M116,56 L124,81" stroke="#f59e0b" stroke-width="1.7"/>`;
      }
      const ov = `
        ${fx}
        ${tagPill(194, 48, `Neer ${p} Parte${p > 1 ? 's' : ''}`, col, 'middle')}
        ${tagPill(194, 63, p === 1 ? 'Sem desvio' : (p === 4 ? 'Alto risco NAV' : `${p - 1} segm. desviado${p > 2 ? 's' : ''}`), '#cbd5e1', 'middle')}
      `;
      paintMskSingle('mskNeer', 'shoulderAp', `RX AP OMBRO · NEER ${p} PARTE${p > 1 ? 'S' : ''}`, '', ov,
        [`Neer: <b>${p} parte${p > 1 ? 's' : ''}</b>`, `Critério: <b>&gt; 1 cm ou &gt; 45°</b>`],
        [
          '<strong>4 segmentos anatômicos:</strong> cabeça (colo anatômico), tubérculo maior, tubérculo menor e diáfise (colo cirúrgico).',
          'Só conta como "parte" o segmento deslocado <strong>&gt; 1 cm</strong> ou angulado <strong>&gt; 45°</strong>.'
        ]
      );
    }

    // =========================================================================
    // 18. QUADRIL — Ângulo Alfa (RM Coronal/Oblíqua) & Wiberg LCE (RX AP Bacia)
    // =========================================================================
    if (document.getElementById('mskHipNewSvg')) {
      const tab = stateTab('hip', 'alfa');
      if (tab === 'alfa') {
        const alfa = getNum('hipAlfa');
        const isCam = Number.isFinite(alfa) && alfa > 60;
        const isBorder = Number.isFinite(alfa) && alfa >= 55 && alfa <= 60;
        const col = !Number.isFinite(alfa) ? '#38bdf8' : (isCam ? '#ef4444' : (isBorder ? '#f59e0b' : '#10b981'));
        const statusLbl = !Number.isFinite(alfa) ? '<55° Norm · >60° CAM' : (isCam ? 'CAM (>60° · Lisboa)' : (isBorder ? 'Limítrofe (55–60°)' : 'Normal (<55°)'));
        const chipLbl = !Number.isFinite(alfa) ? 'Normal <55° | Lim. 55–60° | CAM >60°' : (isCam ? 'Morfologia CAM (> 60°)' : (isBorder ? 'Faixa limítrofe (55°–60°)' : 'Normal (< 55°)'));
        // Femoral head in hip_cor_mri.jpg: center (120,72), r=16; neck axis down-left at ~142°
        const ang = Number.isFinite(alfa) ? clamp(alfa, 35, 85) : 50;
        const neckAngle = 142; // degrees in screen coords
        const camAngle = neckAngle + ang; // clockwise toward superior head-neck junction
        const nx = 120 + 36 * Math.cos(degToRad(neckAngle)), ny = 72 + 36 * Math.sin(degToRad(neckAngle));
        const cx2 = 120 + 26 * Math.cos(degToRad(camAngle)), cy2 = 72 + 26 * Math.sin(degToRad(camAngle));
        const ov = `
          <circle cx="120" cy="72" r="16" fill="none" stroke="#38bdf8" stroke-width="1.3" stroke-dasharray="3 2"/>
          <circle cx="120" cy="72" r="2.2" fill="#38bdf8"/>
          <line x1="120" y1="72" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="#38bdf8" stroke-width="1.8"/>
          <line x1="120" y1="72" x2="${cx2.toFixed(1)}" y2="${cy2.toFixed(1)}" stroke="${col}" stroke-width="2.0"/>
          ${tagPill(192, 54, Number.isFinite(alfa) ? `Alfa ${fnum(alfa, 0)}°` : 'Alfa < 55°', col, 'middle')}
          ${tagPill(192, 69, statusLbl, '#cbd5e1', 'middle')}
        `;
        paintMskSingle('mskHipNew', 'hipCor', 'RM QUADRIL · ÂNGULO ALFA (LISBOA)', '', ov,
          [`Alfa: <b>${Number.isFinite(alfa) ? fnum(alfa, 0) + '°' : '< 55°'}</b>`, `IFA: <b>${chipLbl}</b>`],
          [
            '<strong>Círculo (azul):</strong> melhor ajuste à cabeça femoral; reta 1 = eixo do colo femoral (plano axial oblíquo / radial).',
            '<strong>Acordo de Lisboa:</strong> &lt; 55° normal · <strong>55°–60° limítrofe</strong> (avaliar clínica/offset) · <strong>&gt; 60° morfologia CAM</strong>.'
          ]
        );
      } else {
        const wib = getNum('hipWib');
        const col = !Number.isFinite(wib) ? '#38bdf8' : (wib < 20 ? '#ef4444' : ((wib < 25 || wib > 40) ? '#f59e0b' : '#10b981'));
        // Femoral head in hip_ap_rx.jpg: center (122,48), r=24; vertical up (122,12), lateral sourcil edge
        const ang = Number.isFinite(wib) ? clamp(wib, 8, 55) : 32;
        const rad = degToRad(ang);
        const lx = 122 - 42 * Math.sin(rad), ly = 48 - 42 * Math.cos(rad);
        const ov = `
          <circle cx="122" cy="48" r="22" fill="none" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="3 2"/>
          <circle cx="122" cy="48" r="2.3" fill="#38bdf8"/>
          <line x1="122" y1="48" x2="122" y2="8" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="3 2"/>
          <line x1="122" y1="48" x2="${lx.toFixed(1)}" y2="${ly.toFixed(1)}" stroke="${col}" stroke-width="2.0"/>
          <circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="2.3" fill="${col}"/>
          ${tagPill(192, 30, Number.isFinite(wib) ? `Wiberg ${fnum(wib, 0)}°` : 'LCE 25°–40°', col, 'middle')}
          ${tagPill(192, 45, !Number.isFinite(wib) ? 'Normal 25–40°' : (wib < 20 ? 'Displasia (<20°)' : (wib > 40 ? 'Pincer (>40°)' : (wib < 25 ? 'Limítrofe' : 'Normal'))), '#cbd5e1', 'middle')}
        `;
        paintMskSingle('mskHipNew', 'hipAp', 'RX AP BACIA · WIBERG (LCE)', '', ov,
          [`Wiberg: <b>${Number.isFinite(wib) ? fnum(wib, 0) + '°' : '25°–40°'}</b>`, `Corte: <b>&lt;20° displasia | &gt;40° Pincer</b>`],
          [
            '<strong>Vertical:</strong> perpendicular à linha inter-lágrimas passando pelo centro da cabeça femoral.',
            '<strong>Oblíqua:</strong> centro da cabeça até a borda lateral do teto acetabular (sourcil).'
          ]
        );
      }
    }

    // =========================================================================
    // 19. QUADRIL — Tönnis & Colo-Diafisário NSA (RX AP Quadril)
    // =========================================================================
    if (document.getElementById('mskHipAnglesSvg')) {
      const ton = getNum('hipTonnis'), nsa = getNum('hipNsa');
      const tCol = !Number.isFinite(ton) ? '#38bdf8' : (ton > 10 ? '#ef4444' : (ton < 0 ? '#f59e0b' : '#10b981'));
      const nCol = !Number.isFinite(nsa) ? '#f59e0b' : ((nsa < 120 || nsa > 135) ? '#f59e0b' : '#10b981');

      const tAng = Number.isFinite(ton) ? clamp(ton, -12, 26) : 6;
      const tDy = Math.tan(degToRad(tAng)) * 30;
      const ov = `
        <!-- Angulo de Tonnis no teto acetabular (x=104..134, y=24) -->
        <line x1="98" y1="24" x2="140" y2="24" stroke="#cbd5e1" stroke-width="1.1" stroke-dasharray="3 2"/>
        <line x1="134" y1="24" x2="104" y2="${(24 - tDy).toFixed(1)}" stroke="${tCol}" stroke-width="2.0"/>
        <!-- Angulo colo-diafisario (NSA): eixo colo (122,48)->(82,84) e eixo diafise (82,84)->(68,154) -->
        <line x1="122" y1="48" x2="82" y2="84" stroke="${nCol}" stroke-width="2.0"/>
        <line x1="82" y1="84" x2="68" y2="154" stroke="${nCol}" stroke-width="2.0"/>
        <circle cx="82" cy="84" r="2.4" fill="${nCol}"/>
        ${tagPill(192, 26, Number.isFinite(ton) ? `Tönnis ${fnum(ton, 1)}°` : 'Tönnis 0°–10°', tCol, 'middle')}
        ${tagPill(148, 128, Number.isFinite(nsa) ? `NSA ${fnum(nsa, 0)}°` : 'NSA 120°–135°', nCol, 'middle')}
      `;
      paintMskSingle('mskHipAngles', 'hipAp', 'RX AP QUADRIL · TÖNNIS & NSA', '', ov,
        [`Tönnis: <b>${Number.isFinite(ton) ? fnum(ton, 1) + '°' : '0°–10°'}</b>`, `NSA: <b>${Number.isFinite(nsa) ? fnum(nsa, 0) + '°' : '120°–135°'}</b>`],
        [
          '<strong>Tönnis (teto acetabular):</strong> 0°–10° normal · &gt;10° displasia · &lt;0° sobrecobertura.',
          '<strong>NSA (colo-diafisário):</strong> 120°–135° normal · &lt;120° coxa vara · &gt;135° coxa valga.'
        ]
      );
    }

    // =========================================================================
    // 20. QUADRIL — Osteonecrose Ficat-Arlet I–IV (RM Coronal T1 Quadril)
    // =========================================================================
    if (document.getElementById('mskHipAvnSvg')) {
      const stg = document.getElementById('avnStage')?.value || 'II';
      const col = (stg === 'I' || stg === 'II') ? '#f59e0b' : '#ef4444';
      // Weight-bearing dome of right femoral head in hip_cor_mri.jpg: cx=120, cy=72, dome top y=56..68
      let tissue = '';
      if (stg === 'I') {
        // Geographic low-T1 serpentine band (double-line sign)
        tissue = `<path d="M107,68 Q118,58 131,67" fill="none" stroke="#0f172a" stroke-width="2.2" opacity="0.85"/>`;
      } else if (stg === 'II') {
        tissue = `<path d="M106,68 Q119,56 132,68 Z" fill="#64748b" opacity="0.52" filter="url(#mskSoft_mskHipAvn)"/>
          <path d="M106,68 Q119,56 132,68" fill="none" stroke="#0f172a" stroke-width="2.4" opacity="0.88"/>`;
      } else if (stg === 'III') {
        // Subchondral crescent fracture + mild dome flattening
        tissue = `<path d="M106,68 Q119,59 132,68 Z" fill="#334155" opacity="0.65" filter="url(#mskSoft_mskHipAvn)"/>
          <path d="M109,61 Q119,57 129,61" fill="none" stroke="#f8fafc" stroke-width="2.0" opacity="0.92"/>
          <path d="M106,68 Q119,59 132,68" fill="none" stroke="#0f172a" stroke-width="2.5"/>`;
      } else {
        // Advanced collapse + secondary OA
        tissue = `<path d="M105,69 L112,62 L127,62 L133,69 Z" fill="#1e293b" opacity="0.8" filter="url(#mskSoft_mskHipAvn)"/>
          <path d="M107,61 L130,61" stroke="#020617" stroke-width="2.6"/>`;
      }
      const ov = `
        <path d="M105,68 Q119,54 133,68" fill="none" stroke="${col}" stroke-width="1.2" stroke-dasharray="2.5 2"/>
        <line x1="131" y1="60" x2="168" y2="48" stroke="${col}" stroke-width="1"/>
        ${tagPill(196, 48, `Ficat-Arlet ${stg}`, col, 'middle')}
        ${tagPill(196, 63, stg === 'I' ? 'RX nl · RM +' : (stg === 'II' ? 'Sem colapso' : (stg === 'III' ? 'Sinal crescente' : 'Colapso + OA')), '#cbd5e1', 'middle')}
      `;
      paintMskSingle('mskHipAvn', 'hipCor', `RM CORONAL T1 · FICAT-ARLET ${stg}`, tissue, ov,
        [`Estágio: <b>Ficat-Arlet ${stg}</b>`, `Esfericidade: <b>${(stg === 'I' || stg === 'II') ? 'Preservada' : 'Colapso articular'}</b>`],
        [
          '<strong>I:</strong> RX normal, RM com linha geográfica · <strong>II:</strong> esclerose/cistos sem colapso.',
          '<strong>III:</strong> sinal do crescente / achatamento subcondral · <strong>IV:</strong> colapso + osteoartrite secundária.'
        ]
      );
    }

    // =========================================================================
    // 21A. TORNOZELO E PÉ — Hálux Valgo (RX AP Pé com Carga — HVA & IMA)
    // =========================================================================
    if (document.getElementById('mskFootHalluxSvg')) {
      const hva = getNum('ftHva'), ima = getNum('ftIma');
      const hCol = !Number.isFinite(hva) ? '#38bdf8' : (hva > 40 ? '#ef4444' : (hva >= 15 ? '#f59e0b' : '#10b981'));
      const iCol = !Number.isFinite(ima) ? '#10b981' : (ima >= 9 ? '#f59e0b' : '#10b981');
      const hAng = Number.isFinite(hva) ? clamp(hva, 0, 50) : 12;
      const hx = 106 + 32 * Math.sin(degToRad(hAng)), hy = 56 - 32 * Math.cos(degToRad(hAng));
      const ov = `
        <line x1="112" y1="104" x2="106" y2="56" stroke="#38bdf8" stroke-width="1.9"/>
        <line x1="106" y1="56" x2="102" y2="26" stroke="#38bdf8" stroke-width="1.1" stroke-dasharray="2.5 2"/>
        <line x1="106" y1="56" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="${hCol}" stroke-width="2.0"/>
        <line x1="122" y1="102" x2="117" y2="54" stroke="${iCol}" stroke-width="1.8"/>
        ${tagPill(54, 42, Number.isFinite(hva) ? `HVA ${fnum(hva, 0)}°` : 'HVA < 15°', hCol, 'middle')}
        ${tagPill(188, 76, Number.isFinite(ima) ? `IMA ${fnum(ima, 0)}°` : 'IMA < 9°', iCol, 'middle')}
      `;
      paintMskSingle('mskFootHallux', 'footAp', 'RX AP PÉ CARGA · HVA & IMA', '', ov,
        [`HVA: <b>${Number.isFinite(hva) ? fnum(hva, 0) + '°' : '< 15°'}</b>`, `IMA: <b>${Number.isFinite(ima) ? fnum(ima, 0) + '°' : '< 9°'}</b>`],
        [
          '<strong>HVA (Hálux Valgo):</strong> eixo do 1º MTT com a falange proximal do hálux (normal &lt; 15°).',
          '<strong>IMA (Intermetatarsal):</strong> ângulo entre os eixos longitudinais do 1º e 2º MTT (normal &lt; 9°).'
        ]
      );
    }

    // =========================================================================
    // 21B. TORNOZELO E PÉ — Arco Plantar (RX Perfil Pé com Carga — Meary & Pitch)
    // =========================================================================
    if (document.getElementById('mskFootArchSvg')) {
      const meary = getNum('ftMeary'), pitch = getNum('ftPitch');
      const mCol = !Number.isFinite(meary) ? '#38bdf8' : (Math.abs(meary) > 4 ? '#f59e0b' : '#10b981');
      const pCol = !Number.isFinite(pitch) ? '#10b981' : ((pitch < 20 || pitch > 30) ? '#f59e0b' : '#10b981');
      const mOff = Number.isFinite(meary) ? clamp(-meary * 0.9, -18, 18) : 0;
      const pAng = Number.isFinite(pitch) ? clamp(pitch, 5, 42) : 23;
      const pDy = Math.tan(degToRad(pAng)) * 44;
      const ov = `
        <line x1="176" y1="86" x2="144" y2="96" stroke="#38bdf8" stroke-width="1.9"/>
        <line x1="144" y1="96" x2="72" y2="${(115 + mOff).toFixed(1)}" stroke="${mCol}" stroke-width="2.0"/>
        <line x1="70" y1="130" x2="212" y2="130" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3 2"/>
        <line x1="190" y1="130" x2="146" y2="${(130 - pDy).toFixed(1)}" stroke="${pCol}" stroke-width="1.9"/>
        ${tagPill(78, 78, Number.isFinite(meary) ? `Meary ${fnum(meary, 0)}°` : 'Meary ±4°', mCol, 'middle')}
        ${tagPill(178, 148, Number.isFinite(pitch) ? `Pitch ${fnum(pitch, 0)}°` : 'Pitch 20–30°', pCol, 'middle')}
      `;
      paintMskSingle('mskFootArch', 'footLat', 'RX PERFIL PÉ CARGA · MEARY & PITCH', '', ov,
        [`Meary: <b>${Number.isFinite(meary) ? fnum(meary, 0) + '°' : '−4° a +4°'}</b>`, `Pitch: <b>${Number.isFinite(pitch) ? fnum(pitch, 0) + '°' : '20°–30°'}</b>`],
        [
          '<strong>Meary:</strong> eixo do tálus vs. eixo do 1º MTT (normal 0° ± 4°; &lt; −4° pé plano; &gt; +4° pé cavo).',
          '<strong>Pitch do calcâneo:</strong> borda plantar do calcâneo vs. plano de apoio (normal 20°–30°).'
        ]
      );
    }

    // =========================================================================
    // 22. TORNOZELO E PÉ — Calcâneo (Böhler & Gissane — RX Perfil Calcâneo Zoom)
    // =========================================================================
    if (document.getElementById('mskCalcSvg')) {
      const tab = stateTab('calc', 'bohler');
      if (tab === 'bohler') {
        const boh = getNum('mskBohler');
        const col = !Number.isFinite(boh) ? '#38bdf8' : (boh < 20 ? '#ef4444' : (boh <= 40 ? '#10b981' : '#f59e0b'));
        // In calcaneus_lat_rx.jpg: posterior tuberosity (206,100), posterior facet apex (150,82), anterior process (108,92)
        const ov = `
          <!-- Reta posterior (tuberosidade -> apice faceta posterior, prolongada) -->
          <line x1="208" y1="101" x2="108" y2="68" stroke="#38bdf8" stroke-width="1.7" stroke-dasharray="3 2"/>
          <line x1="208" y1="101" x2="150" y2="82" stroke="${col}" stroke-width="2.1"/>
          <!-- Reta anterior (apice faceta posterior -> processo anterior) -->
          <line x1="150" y1="82" x2="106" y2="93" stroke="${col}" stroke-width="2.1"/>
          <circle cx="208" cy="101" r="2.2" fill="${col}"/>
          <circle cx="150" cy="82" r="2.5" fill="#ffffff"/>
          <circle cx="106" cy="93" r="2.2" fill="${col}"/>
          <!-- Arco de Bohler -->
          <path d="M126,75 A24,24 0 0,0 126,88" fill="none" stroke="${col}" stroke-width="1.6"/>
          ${tagPill(74, 72, Number.isFinite(boh) ? `Böhler ${fnum(boh, 0)}°` : 'Böhler 20°–40°', col, 'middle')}
        `;
        paintMskSingle('mskCalc', 'calcLat', 'RX PERFIL CALCÂNEO · ÂNGULO DE BÖHLER', '', ov,
          [`Böhler: <b>${Number.isFinite(boh) ? fnum(boh, 0) + '°' : '20°–40°'}</b>`, `Corte: <b>&lt; 20° afundamento</b>`],
          [
            'Reta 1: ponto mais alto da tuberosidade posterior ao ápice da faceta articular posterior.',
            'Reta 2: ápice da faceta posterior ao processo anterior; valores &lt; 20° indicam colapso/fratura articular.'
          ]
        );
      } else {
        const gis = getNum('ftGissane');
        const abn = Number.isFinite(gis) && (gis < 120 || gis > 145);
        const col = !Number.isFinite(gis) ? '#f59e0b' : (abn ? '#ef4444' : '#10b981');
        // Gissane vertex at calcaneal sulcus (128,97): posterior facet slope (150,82)->(128,97) & anterior beak (128,97)->(106,92)
        const ov = `
          <line x1="150" y1="82" x2="128" y2="97" stroke="${col}" stroke-width="2.2"/>
          <line x1="128" y1="97" x2="106" y2="92" stroke="${col}" stroke-width="2.2"/>
          <circle cx="128" cy="97" r="2.5" fill="#ffffff"/>
          <path d="M118,94 A14,14 0 0,1 138,90" fill="none" stroke="${col}" stroke-width="1.5"/>
          ${tagPill(86, 74, Number.isFinite(gis) ? `Gissane ${fnum(gis, 0)}°` : 'Gissane 120°–145°', col, 'middle')}
        `;
        paintMskSingle('mskCalc', 'calcLat', 'RX PERFIL CALCÂNEO · ÂNGULO DE GISSANE', '', ov,
          [`Gissane: <b>${Number.isFinite(gis) ? fnum(gis, 0) + '°' : '120°–145°'}</b>`, `Status: <b>${!Number.isFinite(gis) ? 'Normal 120°–145°' : (abn ? 'Alterado (fratura)' : 'Normal')}</b>`],
          [
            'Ângulo crucial formado pela vertente descendente da faceta posterior e a vertente ascendente do processo anterior.',
            'Aumento &gt; 145° (ou redução &lt; 120°) acompanha afundamento da faceta subtalar posterior.'
          ]
        );
      }
    }

    // =========================================================================
    // 23. TORNOZELO E PÉ — Danis-Weber (A, B, C) & Sindesmose (RX AP Mortise)
    // =========================================================================
    if (document.getElementById('mskWeberSvg')) {
      const t = document.getElementById('weberType')?.value || 'B';
      const tfc = getNum('weberTfc');
      const tfcAbn = Number.isFinite(tfc) && tfc >= 6;
      const col = t === 'A' ? '#10b981' : (t === 'B' ? '#f59e0b' : '#ef4444');
      // In ankle_ap_rx.jpg: tibial plafond y=102, syndesmosis level y=96, fibula shaft x=142..156
      let fx = '';
      if (t === 'A') {
        fx = `<path d="M144,114 L158,111" stroke="${col}" stroke-width="2.3" stroke-linecap="round"/>`;
      } else if (t === 'B') {
        fx = `<path d="M139,102 L154,84" stroke="${col}" stroke-width="2.3" stroke-linecap="round"/>`;
      } else {
        fx = `<path d="M135,62 L150,53" stroke="${col}" stroke-width="2.3" stroke-linecap="round"/>`;
      }
      const ov = `
        <!-- Nivel do plafon tibial / sindesmose -->
        <line x1="88" y1="102" x2="168" y2="102" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="3.5 2"/>
        <!-- Espaco claro tibiofibular (1 cm acima do plafon) -->
        <line x1="131" y1="92" x2="142" y2="92" stroke="${tfcAbn || t === 'C' ? '#ef4444' : '#34d399'}" stroke-width="2.0"/>
        ${fx}
        ${tagPill(196, 58, `Weber Tipo ${t}`, col, 'middle')}
        ${tagPill(196, 73, t === 'A' ? 'Infrassindesmal' : (t === 'B' ? 'Transsindesmal' : 'Suprassindesmal'), '#cbd5e1', 'middle')}
        ${Number.isFinite(tfc) ? tagPill(196, 92, `TFC ${fnum(tfc, 1)}mm`, tfcAbn ? '#ef4444' : '#34d399', 'middle') : ''}
        ${tagPill(64, 102, 'Plafon / Sind.', '#38bdf8', 'middle')}
      `;
      paintMskSingle('mskWeber', 'ankleAp', `RX MORTISE TORNOZELO · WEBER ${t}`, '', ov,
        [`Danis-Weber: <b>Tipo ${t}</b>`, `Sindesmose: <b>${t === 'A' ? 'Íntegra' : (t === 'B' ? '~50% lesão' : 'Rota (Maisonneuve?)')}</b>`, `TFC: <b>${Number.isFinite(tfc) ? fnum(tfc, 1) + ' mm' : '< 6 mm'}</b>`],
        [
          '<strong>A (infra):</strong> abaixo do plafon tibial · <strong>B (trans):</strong> no nível da sindesmose · <strong>C (supra):</strong> acima da sindesmose.',
          '<strong>Espaço claro tibiofibular (TFC):</strong> medido 1 cm acima do plafon; ≥ 6 mm indica lesão sindesmal.'
        ]
      );
    }
  }

  window.renderRealisticMskExams = renderRealisticMskExams;
})();
