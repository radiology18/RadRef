/* ==========================================================================
   RADREF — PLACAS RADIOLÓGICAS REALISTAS (USG & DOPPLER)
   ACR TI-RADS 2017 (Tireoide), ACR O-RADS USG v2022 (Anexial),
   Doppler Renal (IR / RAR) e Doppler Carotídeo (Consenso SRU 2003)
   + toggle de marcações PACS e Lightbox com zoom.
   ========================================================================== */
(function initRealisticUsgModule() {
  const V = '?v=22';
  const USG_IMG = {
    thyNormal:  'assets/exams/usg/usg_thyroid_normal.jpg' + V,
    thyTr5:     'assets/exams/usg/usg_thyroid_tr5.jpg' + V,
    ovSimple:   'assets/exams/usg/usg_ovary_simple.jpg' + V,
    ovPapil:    'assets/exams/usg/usg_ovary_papillary.jpg' + V,
    carotid:    'assets/exams/usg/usg_doppler_carotid.jpg' + V,
    renal:      'assets/exams/usg/usg_doppler_renal.jpg' + V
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

  function tagPill(x, y, txt, color = '#38bdf8', anchor = 'middle') {
    const w = Math.max(26, txt.length * 4.45 + 10);
    const rx = anchor === 'start' ? x - 3 : (anchor === 'end' ? x - w + 3 : x - w / 2);
    return `<g>
      <rect x="${rx.toFixed(1)}" y="${(y - 8.5).toFixed(1)}" width="${w.toFixed(1)}" height="11.5" rx="2.5" fill="rgba(2,6,14,0.88)" stroke="${color}" stroke-width="0.65"/>
      <text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anchor}" fill="${color}" font-size="6.7" font-family="monospace" font-weight="700">${txt}</text>
    </g>`;
  }

  function attachControls(svgBox, prefix, chips, steps, isDual = false) {
    svgBox.classList.add('pacs-zoomable');
    svgBox.classList.toggle('pacs-dual-plate', !!isDual);
    svgBox.title = 'Clique para ampliar em tela cheia';

    const chipsBox = document.getElementById(prefix + 'Chips');
    if (chipsBox && Array.isArray(chips)) {
      chipsBox.innerHTML = chips.map(c => `<span class="usg-chip">${c}</span>`).join('');
    }
    const wrap = svgBox.closest('.usg-preview-wrap');
    if (wrap) {
      wrap.classList.toggle('pacs-dual-wrap', !!isDual);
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

  function paintSingle(prefix, imgKey, modLabel, tissueSvg, overlaySvg, chips, steps, defsExtra = '') {
    const svgBox = document.getElementById(prefix + 'Svg');
    if (!svgBox) return;
    const ruler = `<g stroke="#64748b" stroke-width="0.7" opacity="0.55">
      <line x1="236" y1="26" x2="241" y2="26"/><line x1="238" y1="46" x2="241" y2="46"/>
      <line x1="236" y1="66" x2="241" y2="66"/><line x1="238" y1="86" x2="241" y2="86"/>
      <line x1="236" y1="106" x2="241" y2="106"/><line x1="238" y1="126" x2="241" y2="126"/>
      <line x1="236" y1="146" x2="241" y2="146"/>
    </g>`;
    svgBox.innerHTML = `<svg viewBox="0 0 244 168" xmlns="http://www.w3.org/2000/svg" class="pacs-realistic-svg" data-prefix="${prefix}">
      <defs>
        <filter id="usgSoft_${prefix}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.6"/></filter>
        <filter id="usgMicro_${prefix}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="0.65"/></filter>
        ${defsExtra}
      </defs>
      <rect width="244" height="168" fill="#000000"/>
      <image href="${USG_IMG[imgKey]}" x="10" y="0" width="224" height="168" preserveAspectRatio="xMidYMid meet"/>
      ${tissueSvg || ''}
      <g class="pacs-overlay-layer">${overlaySvg || ''}</g>
      ${ruler}
      <rect x="4" y="4" width="${Math.min(208, modLabel.length * 4.65 + 12)}" height="14" rx="3" fill="rgba(2,6,14,0.86)"/>
      <text x="9" y="13.5" fill="#94a3b8" font-size="7.0" font-family="monospace" font-weight="700">${modLabel}</text>
    </svg>`;
    attachControls(svgBox, prefix, chips, steps, false);
  }

  function paintDual(prefix, leftImg, leftLabel, rightLabel, tissueSvg, overlaySvg, chips, steps, defsExtra = '') {
    const svgBox = document.getElementById(prefix + 'Svg');
    if (!svgBox) return;
    svgBox.innerHTML = `<svg viewBox="0 0 460 186" xmlns="http://www.w3.org/2000/svg" class="pacs-realistic-svg pacs-dual-svg" data-prefix="${prefix}">
      <defs>
        <filter id="usgSoft_${prefix}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.5"/></filter>
        <filter id="usgMicro_${prefix}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="0.65"/></filter>
        ${defsExtra}
      </defs>
      <rect width="460" height="186" fill="#000000"/>
      <image href="${USG_IMG[leftImg]}" x="4" y="6" width="224" height="168" preserveAspectRatio="xMidYMid meet"/>
      <line x1="230" y1="6" x2="230" y2="180" stroke="#1e293b" stroke-width="1.5"/>
      ${tissueSvg || ''}
      <g class="pacs-overlay-layer">${overlaySvg || ''}</g>
      <rect x="6" y="6" width="${Math.min(216, leftLabel.length * 4.5 + 12)}" height="14" rx="3" fill="rgba(2,6,14,0.88)"/>
      <text x="11" y="15.5" fill="#94a3b8" font-size="6.9" font-family="monospace" font-weight="700">${leftLabel}</text>
      <rect x="234" y="6" width="${Math.min(218, rightLabel.length * 4.5 + 12)}" height="14" rx="3" fill="rgba(2,6,14,0.88)"/>
      <text x="239" y="15.5" fill="#94a3b8" font-size="6.9" font-family="monospace" font-weight="700">${rightLabel}</text>
    </svg>`;
    attachControls(svgBox, prefix, chips, steps, true);
  }

  // ===========================================================================
  // RENDERIZADOR PRINCIPAL DE TODOS OS VIEWPORTS REALISTAS DE USG & DOPPLER
  // ===========================================================================
  function renderRealisticUsgExams() {
    // -------------------------------------------------------------------------
    // 1. ACR TI-RADS (2017) — USG Tireoide Modo B Realista (14 MHz)
    // -------------------------------------------------------------------------
    if (document.getElementById('trPreviewSvg') && document.getElementById('trComp')) {
      const compRaw  = document.getElementById('trComp').value.split('|')[0];
      const ecoRaw   = document.getElementById('trEco').value.split('|')[0];
      const formaRaw = document.getElementById('trForma').value.split('|')[0];
      const margRaw  = document.getElementById('trMarg').value.split('|')[0];
      const margIdx  = document.getElementById('trMarg').selectedIndex;
      const f1 = !!document.getElementById('trFoco1')?.checked;
      const f2 = !!document.getElementById('trFoco2')?.checked;
      const f3 = !!document.getElementById('trFoco3')?.checked;
      const diam = getNum('trDiam');

      const isSpong = compRaw === '0s';
      const isCystic = compRaw === '0';
      const isAutoTr1 = isSpong || isCystic;
      const pts = isAutoTr1 ? 0 : (parseInt(compRaw, 10) + parseInt(ecoRaw, 10) + parseInt(formaRaw, 10) + parseInt(margRaw, 10) + (f1 ? 1 : 0) + (f2 ? 2 : 0) + (f3 ? 3 : 0));
      const cat = (isAutoTr1 || pts <= 1) ? 'TR1' : (pts === 2 ? 'TR2' : (pts === 3 ? 'TR3' : (pts <= 6 ? 'TR4' : 'TR5')));
      const col = (cat === 'TR1' || cat === 'TR2') ? '#10b981' : (cat === 'TR3' ? '#38bdf8' : (cat === 'TR4' ? '#f59e0b' : '#ef4444'));

      // Use real TR5 thyroid ultrasound photo when the classic TR5 papillary pattern is selected!
      const isClassicTr5Photo = !isSpong && compRaw === '2' && (ecoRaw === '2' || ecoRaw === '3') && formaRaw === '3' && f3 && margRaw !== '3';
      const cx = 118, cy = 78;
      const isTall = formaRaw === '3';
      const rx = isTall ? 21 : 32;
      const ry = isTall ? 31 : 21;

      let tissue = '';
      if (!isClassicTr5Photo) {
        let fill = '#64748b';
        if (compRaw === '0') fill = '#04070d';
        else if (isSpong) fill = 'url(#trSpongPat)';
        else if (ecoRaw === '0') fill = '#04070d';
        else if (ecoRaw === '1') fill = '#7b8794';
        else if (ecoRaw === '2') fill = '#334155';
        else fill = '#131a26';

        // Posterior enhancement for cystic/mixed
        if (compRaw === '0' || compRaw === '1') {
          tissue += `<polygon points="${cx - 16},${cy + ry - 2} ${cx + 16},${cy + ry - 2} ${cx + 22},144 ${cx - 22},144" fill="#f8fafc" opacity="0.16" filter="url(#usgSoft_trPreview)"/>`;
        }
        // Nodule body blended into real thyroid parenchyma
        if (margRaw === '2' || margRaw === '3') {
          const d = isTall
            ? `M${cx},${cy - 32} C${cx + 12},${cy - 34} ${cx + 24},${cy - 20} ${cx + 20},${cy - 6} C${cx + 25},${cy + 8} ${cx + 18},${cy + 26} ${cx + 8},${cy + 32} C${cx - 4},${cy + 36} ${cx - 16},${cy + 28} ${cx - 21},${cy + 14} C${cx - 26},${cy - 2} ${cx - 22},${cy - 20} ${cx - 12},${cy - 28} Z`
            : `M${cx},${cy - 22} C${cx + 16},${cy - 26} ${cx + 34},${cy - 14} ${cx + 31},${cy - 2} C${cx + 36},${cy + 10} ${cx + 24},${cy + 22} ${cx + 10},${cy + 21} C${cx - 6},${cy + 26} ${cx - 26},${cy + 20} ${cx - 32},${cy + 8} C${cx - 36},${cy - 6} ${cx - 22},${cy - 22} ${cx},${cy - 22} Z`;
          tissue += `<path d="${d}" fill="${fill}" opacity="0.90" filter="url(#usgMicro_trPreview)"/>`;
        } else {
          const filt = 'url(#usgSoft_trPreview)';
          tissue += `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" opacity="${compRaw === '0' ? 0.90 : 0.68}" filter="${filt}"/>`;
        }
        // Mixed cystic areas inside nodule
        if (compRaw === '1') {
          tissue += `<ellipse cx="${cx - 9}" cy="${cy + 3}" rx="${(rx * 0.36).toFixed(1)}" ry="${(ry * 0.42).toFixed(1)}" fill="#04070d" opacity="0.92" filter="url(#usgMicro_trPreview)"/>
            <circle cx="${cx + 11}" cy="${cy - 5}" r="${(Math.min(rx, ry) * 0.24).toFixed(1)}" fill="#04070d" opacity="0.9"/>`;
        }
        // Extrathyroidal extension into anterior strap muscles
        if (margRaw === '3') {
          tissue += `<path d="M${cx - 10},${cy - ry + 4} Q${cx},${cy - ry - 14} ${cx + 12},${cy - ry + 4} Z" fill="${fill}" opacity="0.92" filter="url(#usgMicro_trPreview)"/>`;
        }
        // Macrocalcification + posterior acoustic shadow
        if (f1) {
          tissue += `<ellipse cx="${cx - 6}" cy="${cy - 1}" rx="6.5" ry="3.5" fill="#f8fafc" opacity="0.96"/>
            <polygon points="${cx - 12},${cy + 2} ${cx + 1},${cy + 2} ${cx + 5},148 ${cx - 16},148" fill="#02050a" opacity="0.78" filter="url(#usgSoft_trPreview)"/>`;
        }
        // Peripheral rim calcification
        if (f2) {
          tissue += `<path d="M${cx - rx + 3},${cy - 5} A${rx - 3},${ry - 3} 0 0,1 ${cx + rx - 3},${cy - 5}" fill="none" stroke="#f8fafc" stroke-width="2.6" stroke-linecap="round" opacity="0.95"/>`;
        }
        // Punctate echogenic foci (microcalcifications)
        if (f3) {
          const ptsArr = [[cx - 9, cy - 7], [cx + 5, cy - 9], [cx - 2, cy + 3], [cx + 11, cy + 4], [cx - 12, cy + 8], [cx + 3, cy + 12], [cx - 4, cy - 12]];
          tissue += ptsArr.map(([px, py]) => `<circle cx="${px}" cy="${py}" r="1.25" fill="#ffffff" opacity="0.96"/>`).join('');
        }
      }

      const ov = `
        <!-- Calipers de forma (L x A) -->
        <line x1="${(cx - rx).toFixed(1)}" y1="${cy}" x2="${(cx + rx).toFixed(1)}" y2="${cy}" stroke="#38bdf8" stroke-width="1.3" stroke-dasharray="2.5 2"/>
        <line x1="${cx}" y1="${(cy - ry).toFixed(1)}" x2="${cx}" y2="${(cy + ry).toFixed(1)}" stroke="${isTall ? '#ef4444' : '#10b981'}" stroke-width="1.5" stroke-dasharray="2.5 2"/>
        ${margRaw === '3' ? `<path d="M${cx - 14},${cy - ry - 3} L${cx + 14},${cy - ry - 3}" stroke="#ef4444" stroke-width="1.6"/>${tagPill(cx, 26, 'EXTENSÃO EXTRATIREOIDIANA (+3)', '#ef4444', 'middle')}` : ''}
        ${tagPill(44, 152, `${cat} (${pts} pts)`, col, 'middle')}
        ${tagPill(188, 152, isTall ? 'Mais alto > largo' : (Number.isFinite(diam) && diam > 0 ? `${fnum(diam, 1)} cm` : 'Largo > alto'), isTall ? '#fca5a5' : '#cbd5e1', 'middle')}
      `;

      const compLbl = document.getElementById('trComp').selectedOptions[0].text.split(' (')[0];
      const ecoLbl  = document.getElementById('trEco').selectedOptions[0].text.split(' (')[0];
      const margLbl = document.getElementById('trMarg').selectedOptions[0].text.split(' (')[0];
      const focos = [];
      if (f1) focos.push('Macrocalcif. (+1)');
      if (f2) focos.push('Periférica (+2)');
      if (f3) focos.push('Puntiformes (+3)');

      const defsExtra = `<pattern id="trSpongPat" width="6" height="6" patternUnits="userSpaceOnUse">
        <rect width="6" height="6" fill="#64748b"/>
        <circle cx="2" cy="2" r="1.4" fill="#060910"/><circle cx="4.8" cy="4.6" r="1.2" fill="#060910"/>
      </pattern>`;

      paintSingle('trPreview', isClassicTr5Photo ? 'thyTr5' : 'thyNormal', `USG TIREOIDE 14 MHz · ${cat} (${pts} pts)`, tissue, ov,
        [`Comp: <b>${compLbl}</b>`, `Eco: <b>${ecoLbl}</b>`, `Forma: <b>${isTall ? 'Mais alto que largo (+3)' : 'Mais largo que alto'}</b>`, `Margem: <b>${margLbl}</b>`, `Focos: <b>${focos.length ? focos.join(', ') : 'Nenhum'}</b>`],
        [
          '<strong>Limiares de PAAF:</strong> TR3 ≥ 2,5 cm · TR4 ≥ 1,5 cm · TR5 ≥ 1,0 cm.',
          '<strong>Regra oficial:</strong> TR1 (0–1 pt) e TR2 (2 pts) não requerem PAAF/seguimento · Seg.: TR3 ≥ 1,5 | TR4 ≥ 1,0 | TR5 ≥ 0,5 cm.'
        ], defsExtra
      );
    }

    // -------------------------------------------------------------------------
    // 2. ACR O-RADS USG v2022 — USG Transvaginal Modo B & Color Doppler
    // -------------------------------------------------------------------------
    if (document.getElementById('orPreviewSvg') && document.getElementById('orType')) {
      const tp = document.getElementById('orType').value;
      const meno = document.getElementById('orMeno')?.value || 'pre';
      const diam = getNum('orDiam');
      const hasD = Number.isFinite(diam) && diam > 0;
      const usePapilPhoto = (tp === 'papilar_1_3' || tp === 'solido_liso' || tp === 'alto_risco');
      const isLowBenign = ['fisiologico', 'simples', 'tipico', 'uniloc_naosimples_liso', 'uniloc_solido_liso', 'biloc_liso'].includes(tp) && (!hasD || diam < 10);
      const isRisk3 = ['uniloc_irreg', 'solido_liso_cs1'].includes(tp) || (tp === 'multiloc_liso' && (!hasD || diam < 10)) || (['simples', 'tipico', 'uniloc_naosimples_liso', 'uniloc_solido_liso', 'biloc_liso'].includes(tp) && hasD && diam >= 10);
      const col = isLowBenign ? '#10b981' : (isRisk3 ? '#f59e0b' : '#ef4444');

      // On usg_ovary_simple.jpg: cyst center cx=140, cy=78, r=25
      let tissue = '';
      if (!usePapilPhoto) {
        if (tp === 'tipico') {
          tissue = `<circle cx="140" cy="78" r="24" fill="#64748b" opacity="0.46" filter="url(#usgSoft_orPreview)"/>`;
        } else if (tp === 'uniloc_naosimples_liso' || tp === 'uniloc_solido_liso') {
          tissue = `<circle cx="140" cy="78" r="24" fill="#475569" opacity="0.34" filter="url(#usgSoft_orPreview)"/>
            <path d="M122,92 Q140,86 158,92 A24,24 0 0,1 122,92 Z" fill="#94a3b8" opacity="0.38" filter="url(#usgSoft_orPreview)"/>`;
        } else if (tp === 'biloc_liso') {
          tissue = `<line x1="140" y1="54" x2="140" y2="102" stroke="#cbd5e1" stroke-width="1.8" opacity="0.9" filter="url(#usgMicro_orPreview)"/>`;
        } else if (tp === 'uniloc_irreg') {
          tissue = `<path d="M118,78 C119,66 128,58 140,56 C152,58 161,66 162,78 C160,92 152,98 140,100 C128,98 120,92 118,78 Z" fill="none" stroke="#f59e0b" stroke-width="2.2" stroke-dasharray="4 2" opacity="0.85"/>`;
        } else if (tp === 'solido_liso_cs1') {
          tissue = `<circle cx="140" cy="78" r="23" fill="#64748b" opacity="0.72" filter="url(#usgMicro_orPreview)"/>
            <polygon points="122,98 158,98 164,148 116,148" fill="#02050a" opacity="0.58" filter="url(#usgSoft_orPreview)"/>`;
        } else if (tp === 'multiloc_liso') {
          tissue = `<path d="M117,76 Q140,84 163,74 M140,54 Q136,78 143,102" fill="none" stroke="#cbd5e1" stroke-width="1.8" opacity="0.88" filter="url(#usgMicro_orPreview)"/>`;
        }
      }

      const cx = usePapilPhoto ? 122 : 140;
      const cy = usePapilPhoto ? 76 : 78;
      const rx = usePapilPhoto ? 40 : 26;
      const ov = `
        <!-- Caliper de maior diametro -->
        <line x1="${(cx - rx).toFixed(1)}" y1="${cy}" x2="${(cx + rx).toFixed(1)}" y2="${cy}" stroke="${col}" stroke-width="1.5" stroke-dasharray="3 2"/>
        <circle cx="${(cx - rx).toFixed(1)}" cy="${cy}" r="2.2" fill="${col}"/><circle cx="${(cx + rx).toFixed(1)}" cy="${cy}" r="2.2" fill="${col}"/>
        ${usePapilPhoto ? `<circle cx="124" cy="86" r="14" fill="none" stroke="#ef4444" stroke-width="1.3" stroke-dasharray="2.5 2"/>${tagPill(188, 128, 'Projeção Papilar + Fluxo', '#fca5a5', 'middle')}` : ''}
        ${tagPill(cx, 38, Number.isFinite(diam) && diam > 0 ? `Ø ${fnum(diam, 1)} cm` : (tp === 'fisiologico' ? 'Folículo ≤ 3 cm' : 'Maior Diâmetro'), col, 'middle')}
        ${tagPill(54, 152, meno === 'pos' ? 'Pós-menopausa' : 'Pré-menopausa', '#38bdf8', 'middle')}
      `;

      const tpLbl = document.getElementById('orType').selectedOptions[0].text.split(' (')[0];
      paintSingle('orPreview', usePapilPhoto ? 'ovPapil' : 'ovSimple', `USG TV ${usePapilPhoto ? 'COLOR DOPPLER' : 'MODO B'} · O-RADS`, tissue, ov,
        [`Padrão: <b>${tpLbl}</b>`, `Status: <b>${meno === 'pos' ? 'Pós-menopausa' : 'Pré-menopausa'}</b>`, `Ø: <b>${Number.isFinite(diam) && diam > 0 ? fnum(diam, 1) + ' cm' : '—'}</b>`],
        [
          '<strong>O-RADS 2 v2022 (&lt; 1%):</strong> cisto simples (&gt;3 cm pré-meno / qualquer &lt;10 cm pós-meno), unilocular não-simples liso, bilocular liso ou lesão benigna clássica &lt; 10 cm.',
          '<strong>O-RADS 3 vs. 4–5:</strong> sólido liso CS 1 (ou c/ sombra CS 2–3) = O-RADS 3; projeções papilares, sólido irregular ou CS 4 = O-RADS 4–5.'
        ]
      );
    }

    // -------------------------------------------------------------------------
    // 3. DOPPLER RENAL (IR & RAR) — Placa Dupla Color Doppler + Espectro Pulsado
    // -------------------------------------------------------------------------
    if (document.getElementById('dopplerPreviewSvg')) {
      const vps = getNum('irVps'), vdf = getNum('irVdf');
      const ir = (vps > 0 && vdf >= 0) ? ((vps - vdf) / vps) : NaN;
      const ren = getNum('rarRen'), ao = getNum('rarAo');
      const rar = (ren > 0 && ao > 0) ? (ren / ao) : NaN;
      const irHigh = Number.isFinite(ir) && ir > 0.70;
      const rarSig = (Number.isFinite(rar) && rar >= 3.5) || (Number.isFinite(ren) && ren >= 200);
      const col = rarSig ? '#ef4444' : (irHigh ? '#f59e0b' : '#10b981');

      // Dynamic spectral waveform on right panel (x=242..448, baseline y=150)
      const irSim = Number.isFinite(ir) ? clamp(ir, 0.35, 0.96) : 0.62;
      const peakY = rarSig ? 48 : 66;
      const baseY = 150;
      const amp = baseY - peakY;
      const diasY = clamp(baseY - amp * (1 - irSim), 82, 146);
      const isTardus = rarSig;

      // Build 3 realistic cardiac cycles
      let waveD = `M246,${diasY.toFixed(1)}`;
      for (let i = 0; i < 3; i++) {
        const x0 = 246 + i * 66;
        if (isTardus) {
          // Tardus-parvus rounded slow-rising systolic upstroke
          waveD += ` C${x0 + 14},${diasY.toFixed(1)} ${x0 + 20},${(peakY + 20).toFixed(1)} ${x0 + 30},${(peakY + 18).toFixed(1)} Q${x0 + 46},${(peakY + 24).toFixed(1)} ${x0 + 66},${diasY.toFixed(1)}`;
        } else {
          // Crisp low-resistance renal arterial waveform with early systolic peak + dicrotic notch
          waveD += ` L${x0 + 10},${peakY.toFixed(1)} Q${x0 + 16},${(peakY + 14).toFixed(1)} ${x0 + 23},${(peakY + 11).toFixed(1)} Q${x0 + 40},${(diasY - 6).toFixed(1)} ${x0 + 66},${diasY.toFixed(1)}`;
        }
      }
      const waveFill = waveD + ` L444,${baseY} L246,${baseY} Z`;

      const ov = `
        <!-- Left plate (usg_doppler_renal.jpg at x=4,y=6): Doppler sample gate on interlobar artery (142, 70) -->
        <line x1="118" y1="20" x2="152" y2="96" stroke="#38bdf8" stroke-width="1.1" stroke-dasharray="3 2"/>
        <line x1="136" y1="67" x2="144" y2="64" stroke="#facc15" stroke-width="2.0"/>
        <line x1="138" y1="73" x2="146" y2="70" stroke="#facc15" stroke-width="2.0"/>
        ${tagPill(64, 42, 'Art. Interlobar (IR)', '#facc15', 'middle')}

        <!-- Right panel: Pulsed-Wave Spectral Doppler screen -->
        <rect x="236" y="24" width="218" height="152" rx="5" fill="#050a12" stroke="#1e293b" stroke-width="1"/>
        <!-- Spectral grid lines -->
        <g stroke="#1e293b" stroke-width="0.7">
          <line x1="242" y1="54" x2="450" y2="54"/><line x1="242" y1="86" x2="450" y2="86"/>
          <line x1="242" y1="118" x2="450" y2="118"/>
        </g>
        <!-- Baseline -->
        <line x1="242" y1="${baseY}" x2="450" y2="${baseY}" stroke="#64748b" stroke-width="1.1"/>
        <!-- Spectral envelope -->
        <path d="${waveFill}" fill="${col}" fill-opacity="0.22"/>
        <path d="${waveD}" fill="none" stroke="${col}" stroke-width="2.1" stroke-linejoin="round"/>
        <!-- VPS & VDF calipers -->
        <line x1="256" y1="${isTardus ? peakY + 18 : peakY}" x2="312" y2="${isTardus ? peakY + 18 : peakY}" stroke="#38bdf8" stroke-width="1.1" stroke-dasharray="2.5 2"/>
        <circle cx="${isTardus ? 276 : 256}" cy="${isTardus ? peakY + 18 : peakY}" r="2.4" fill="#38bdf8"/>
        <circle cx="312" cy="${diasY.toFixed(1)}" r="2.4" fill="#facc15"/>
        ${tagPill(344, 38, Number.isFinite(ir) ? `IR = ${fnum(ir, 2)} (${irHigh ? 'ELEVADO' : 'NORMAL'})` : (Number.isFinite(rar) ? `RAR = ${fnum(rar, 2)}` : 'IR = (VPS − VDF) / VPS'), col, 'middle')}
        ${Number.isFinite(rar) ? tagPill(344, 166, `RAR ${fnum(rar, 2)} ${rarSig ? '· ESTENOSE ≥ 60%!' : '· Normal'}`, rarSig ? '#ef4444' : '#34d399', 'middle') : tagPill(344, 166, `VPS: ${Number.isFinite(vps) ? fnum(vps, 0) : '—'} · VDF: ${Number.isFinite(vdf) ? fnum(vdf, 0) : '—'} cm/s`, '#cbd5e1', 'middle')}
      `;

      paintDual('dopplerPreview', 'renal', 'COLOR DOPPLER · ARTÉRIAS RENAIS', 'DOPPLER ESPECTRAL · IR & RAR',
        '', ov,
        [`IR: <b>${Number.isFinite(ir) ? fnum(ir, 2) : '0,50–0,70'}</b>`, `RAR: <b>${Number.isFinite(rar) ? fnum(rar, 2) : '< 3,5'}</b>`, `VPS Renal: <b>${Number.isFinite(ren) ? fnum(ren, 0) + ' cm/s' : '< 180–200'}</b>`],
        [
          '<strong>IR intrarrenal (artéria interlobar):</strong> normal 0,50–0,70; valores &gt; 0,70 sugerem nefropatia parenquimatosa ou obstrução.',
          '<strong>Estenose ≥ 60% (artéria renal principal):</strong> RAR ≥ 3,5 ou VPS renal ≥ 180–200 cm/s (pesquisar onda <em>tardus-parvus</em> distal).'
        ]
      );
    }

    // -------------------------------------------------------------------------
    // 4. DOPPLER CAROTÍDEO (SRU 2003) — Placa Dupla Color Doppler + Espectro ACI
    // -------------------------------------------------------------------------
    if (document.getElementById('carPreviewSvg')) {
      const vpsIca = getNum('carVpsIca'), vdfIca = getNum('carVdfIca'), vpsCca = getNum('carVpsCca');
      const placa = document.getElementById('carPlaca')?.value === 'sim';
      const ratio = (vpsIca >= 0 && vpsCca > 0) ? (vpsIca / vpsCca) : NaN;
      const isOccl = Number.isFinite(vpsIca) && vpsIca === 0;
      const isHigh = Number.isFinite(vpsIca) && placa && (vpsIca > 230 || (vpsIca >= 125 && Number.isFinite(ratio) && ratio > 4.0 && Number.isFinite(vdfIca) && vdfIca > 100));
      const isMod  = !isHigh && Number.isFinite(vpsIca) && placa && vpsIca >= 125;
      const isDisc = !isOccl && !isHigh && !isMod && Number.isFinite(vpsIca) && ((!placa && vpsIca >= 125) || (Number.isFinite(ratio) && ratio >= 2.0) || (Number.isFinite(vdfIca) && vdfIca >= 40));
      const col = (isOccl || isHigh) ? '#ef4444' : ((isMod || isDisc) ? '#f59e0b' : '#10b981');

      const baseY = 150;
      const peakY = isOccl ? baseY : (isHigh ? 44 : (isMod ? 66 : 94));
      const diasY = isOccl ? baseY : (isHigh ? 104 : (isMod ? 120 : 132));
      let waveD = `M246,${diasY}`;
      if (isOccl) {
        waveD = `M246,${baseY} L446,${baseY}`;
      } else {
        for (let i = 0; i < 3; i++) {
          const x0 = 246 + i * 66;
          waveD += ` L${x0 + 11},${peakY} Q${x0 + 20},${peakY + 14} ${x0 + 28},${peakY + 18} Q${x0 + 46},${diasY - 6} ${x0 + 66},${diasY}`;
        }
      }
      const waveFill = isOccl ? '' : `<path d="${waveD} L444,${baseY} L246,${baseY} Z" fill="${col}" fill-opacity="${isHigh ? 0.36 : (isMod ? 0.28 : 0.16)}"/>`;

      const sruLbl = isOccl ? 'OCLUSÃO TOTAL' : (isHigh ? 'ESTENOSE ≥ 70%' : (isMod ? 'ESTENOSE 50–69%' : (isDisc ? 'CRITÉRIOS DISCORDANTES' : (Number.isFinite(vpsIca) ? (placa ? 'ESTENOSE < 50%' : 'NORMAL') : 'SRU 2003 (ACI)'))));
      const ov = `
        <!-- Left plate (usg_doppler_carotid.jpg at x=4,y=6): Doppler beam & <=60 angle cursor at proximal ICA aliasing jet (142,84) -->
        <line x1="168" y1="24" x2="122" y2="124" stroke="#38bdf8" stroke-width="1.1" stroke-dasharray="3 2"/>
        <!-- Angle correction bar aligned with flow jet -->
        <line x1="128" y1="90" x2="156" y2="78" stroke="#facc15" stroke-width="2.0"/>
        <circle cx="142" cy="84" r="3.2" fill="none" stroke="#facc15" stroke-width="1.4"/>
        ${tagPill(58, 42, 'ACC → Bulbo', '#38bdf8', 'middle')}
        ${tagPill(174, 42, 'ACI (Âng. ≤ 60°)', '#facc15', 'middle')}
        ${placa ? tagPill(146, 134, 'Placa + Sombra', '#fbbf24', 'middle') : ''}

        <!-- Right panel: Spectral Doppler ACI -->
        <rect x="236" y="24" width="218" height="152" rx="5" fill="#050a12" stroke="#1e293b" stroke-width="1"/>
        <!-- SRU threshold lines (125 and 230 cm/s) -->
        <line x1="242" y1="56" x2="450" y2="56" stroke="#ef4444" stroke-width="0.8" stroke-dasharray="3 2" opacity="0.65"/>
        <text x="448" y="53" text-anchor="end" fill="#fca5a5" font-size="5.8" font-family="monospace">230 cm/s (≥70%)</text>
        <line x1="242" y1="92" x2="450" y2="92" stroke="#f59e0b" stroke-width="0.8" stroke-dasharray="3 2" opacity="0.65"/>
        <text x="448" y="89" text-anchor="end" fill="#fde68a" font-size="5.8" font-family="monospace">125 cm/s (50–69%)</text>
        <line x1="242" y1="${baseY}" x2="450" y2="${baseY}" stroke="#64748b" stroke-width="1.1"/>
        ${waveFill}
        <path d="${waveD}" fill="none" stroke="${col}" stroke-width="2.1" stroke-linejoin="round"/>
        ${tagPill(344, 38, sruLbl, col, 'middle')}
        ${tagPill(344, 166, Number.isFinite(vpsIca) ? `VPS ${fnum(vpsIca, 0)} cm/s${Number.isFinite(ratio) ? ' · ACI/ACC ' + fnum(ratio, 2) : ''}` : 'Informe VPS ACI (cm/s)', '#cbd5e1', 'middle')}
      `;

      paintDual('carPreview', 'carotid', 'COLOR DOPPLER · BIFURCAÇÃO CAROTÍDEA', 'ESPECTRO PULSADO · CONSENSO SRU',
        '', ov,
        [`VPS ACI: <b>${Number.isFinite(vpsIca) ? fnum(vpsIca, 0) + ' cm/s' : '< 125'}</b>`, `ACI/ACC: <b>${Number.isFinite(ratio) ? fnum(ratio, 2) : '< 2,0'}</b>`, `VDF ACI: <b>${Number.isFinite(vdfIca) ? fnum(vdfIca, 0) + ' cm/s' : '< 40'}</b>`],
        [
          '<strong>Ângulo Doppler obrigatório entre 45° e 60°</strong> paralelo ao eixo do jato na maior estenose (aliasing).',
          '<strong>Primários SRU 2003 (VPS + placa):</strong> &lt;125 (&lt;50%) · 125–230 (50–69%) · &gt;230 cm/s (≥70%). ACI/ACC e VDF são parâmetros adicionais (IAC 2021: opção de 180 cm/s).'
        ]
      );
    }
  }

  window.renderRealisticUsgExams = renderRealisticUsgExams;
})();
