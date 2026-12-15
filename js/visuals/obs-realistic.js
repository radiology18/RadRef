/* ==========================================================================
   RADREF — PLACAS & MONITORES PACS REALISTAS (OBSTETRÍCIA)
   IG/DPP + CCN/TN (placa USG real 12s), Doppler Obstétrico 4 vasos (AU, ACM,
   AUt, Ducto Venoso), Líquido Amniótico (ILA/MBV), Colo Uterino & Placenta,
   PFE Hadlock + Curva p3–p90, Viabilidade Precoce (SRU) e Gemelaridade (λ/T).
   + toggle de marcações PACS e Lightbox com zoom.
   ========================================================================== */
(function initRealisticObsModule() {
  const V = '?v=24';
  const OBS_IMG = {
    crlNt: 'assets/exams/obs/obs_crl_nt.jpg' + V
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
      <text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anchor}" fill="${color}" font-size="6.6" font-family="monospace" font-weight="700">${txt}</text>
    </g>`;
  }

  function attachControls(svgBox, prefix, chips, steps, isDual = false, extraTabsHtml = '') {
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
      if (legend) {
        let tabsEl = legend.querySelector('.obs-doppler-tabs');
        if (extraTabsHtml) {
          if (!tabsEl) {
            tabsEl = document.createElement('div');
            tabsEl.className = 'msk-scheme-tabs obs-doppler-tabs';
            const titleEl = legend.querySelector('.usg-legend-title');
            if (titleEl && titleEl.nextSibling) legend.insertBefore(tabsEl, titleEl.nextSibling);
            else legend.prepend(tabsEl);
          }
          tabsEl.innerHTML = extraTabsHtml;
        } else if (tabsEl) {
          tabsEl.remove();
        }
        if (Array.isArray(steps) && steps.length) {
          let hw = legend.querySelector('.msk-howto');
          if (!hw) { hw = document.createElement('div'); hw.className = 'msk-howto'; legend.appendChild(hw); }
          hw.innerHTML = steps.map(s => `<div>• ${s}</div>`).join('');
        }
        if (!wrap.querySelector('.pacs-mini-controls')) {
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
  }

  function speckleDefs(prefix) {
    return `
      <filter id="obsSpeckle_${prefix}" x="0%" y="0%" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.62" numOctaves="2" seed="7" result="noise"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.72  0 0 0 0 0.78  0 0 0 0 0.85  0 0 0 0.16 0" in="noise" result="grain"/>
        <feComposite in="grain" in2="SourceGraphic" operator="atop"/>
      </filter>
      <filter id="obsSoft_${prefix}" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="1.4"/>
      </filter>
      <radialGradient id="obsSector_${prefix}" cx="50%" cy="6%" r="96%">
        <stop offset="0%" stop-color="#334155"/>
        <stop offset="52%" stop-color="#1e293b"/>
        <stop offset="100%" stop-color="#0b111c"/>
      </radialGradient>
      <clipPath id="obsCone_${prefix}">
        <path d="M74,10 Q122,22 170,10 L236,136 Q122,172 8,136 Z"/>
      </clipPath>
    `;
  }

  function paintBmodePlate(prefix, modLabel, anatomySvg, overlaySvg, chips, steps) {
    const svgBox = document.getElementById(prefix + 'Svg');
    if (!svgBox) return;
    const ruler = `<g stroke="#64748b" stroke-width="0.7" opacity="0.55">
      <line x1="236" y1="26" x2="241" y2="26"/><line x1="238" y1="46" x2="241" y2="46"/>
      <line x1="236" y1="66" x2="241" y2="66"/><line x1="238" y1="86" x2="241" y2="86"/>
      <line x1="236" y1="106" x2="241" y2="106"/><line x1="238" y1="126" x2="241" y2="126"/>
      <line x1="236" y1="146" x2="241" y2="146"/>
    </g>`;
    svgBox.innerHTML = `<svg viewBox="0 0 244 168" xmlns="http://www.w3.org/2000/svg" class="pacs-realistic-svg" data-prefix="${prefix}">
      <defs>${speckleDefs(prefix)}</defs>
      <rect width="244" height="168" fill="#000000"/>
      <g clip-path="url(#obsCone_${prefix})" filter="url(#obsSpeckle_${prefix})">
        <rect width="244" height="168" fill="url(#obsSector_${prefix})"/>
        ${anatomySvg}
      </g>
      <g class="pacs-overlay-layer">${overlaySvg || ''}</g>
      ${ruler}
      <rect x="4" y="4" width="${Math.min(224, modLabel.length * 4.55 + 12)}" height="14" rx="3" fill="rgba(2,6,14,0.88)"/>
      <text x="9" y="13.5" fill="#94a3b8" font-size="6.8" font-family="monospace" font-weight="700">${modLabel}</text>
    </svg>`;
    attachControls(svgBox, prefix, chips, steps, false);
  }

  function renderRealisticObsExams() {
    // =========================================================================
    // 1. IG & DPP — DUM / CCN + TN (PLACA REAL 12 SEMANAS FMF: obs_crl_nt.jpg)
    // =========================================================================
    const igBox = document.getElementById('igPreviewSvg');
    if (igBox) {
      const ccn = getNum('igCcn');
      const tn = getNum('igTn');
      const hasCcn = Number.isFinite(ccn) && ccn >= 2 && ccn <= 84;
      const hasTn = Number.isFinite(tn) && tn > 0;
      let gaLbl = 'CCN 45–84 mm (11–13s6d)';
      if (hasCcn) {
        const gaDays = Math.round(8.052 * Math.sqrt(ccn * 1.037) + 23.73);
        gaLbl = `CCN ${fnum(ccn, 1)}mm · ${Math.floor(gaDays / 7)}s ${gaDays % 7}d`;
      }
      const tnCol = !hasTn ? '#38bdf8' : (tn >= 3.5 ? '#ef4444' : (tn >= 2.5 ? '#f59e0b' : '#10b981'));

      // Calibrated coordinates on obs_crl_nt.jpg (640x480 inside x=10..234, y=0..168):
      // Crown ~(70, 82), Rump ~(170, 90), Nasal bone ~(109, 77), Dorsal neck NT space ~(118, 99..106)
      const ov = `
        <!-- Caliper CCN (Crown to Rump) -->
        <line x1="70" y1="82" x2="170" y2="90" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="3.5 2"/>
        <path d="M67,82 L73,82 M70,79 L70,85" stroke="#38bdf8" stroke-width="1.6"/>
        <path d="M167,90 L173,90 M170,87 L170,93" stroke="#38bdf8" stroke-width="1.6"/>
        ${tagPill(122, 52, gaLbl, '#38bdf8', 'middle')}

        <!-- Caliper Translucencia Nucal (TN) -->
        <line x1="118" y1="99" x2="118" y2="107" stroke="${tnCol}" stroke-width="2.0"/>
        <line x1="114" y1="99" x2="122" y2="99" stroke="${tnCol}" stroke-width="1.3"/>
        <line x1="114" y1="107" x2="122" y2="107" stroke="${tnCol}" stroke-width="1.3"/>
        ${tagPill(118, 132, hasTn ? `TN ${fnum(tn, 1)} mm` : 'TN < p95', tnCol, 'middle')}

        <!-- Osso Nasal -->
        <circle cx="109" cy="77" r="3.5" fill="none" stroke="#10b981" stroke-width="1.1"/>
        ${tagPill(184, 34, 'Osso Nasal', '#10b981', 'middle')}
      `;

      igBox.innerHTML = `<svg viewBox="0 0 244 168" xmlns="http://www.w3.org/2000/svg" class="pacs-realistic-svg" data-prefix="igPreview">
        <rect width="244" height="168" fill="#000000"/>
        <image href="${OBS_IMG.crlNt}" x="10" y="0" width="224" height="168" preserveAspectRatio="xMidYMid meet"/>
        <g class="pacs-overlay-layer">${ov}</g>
        <g stroke="#64748b" stroke-width="0.7" opacity="0.55">
          <line x1="236" y1="26" x2="241" y2="26"/><line x1="238" y1="46" x2="241" y2="46"/>
          <line x1="236" y1="66" x2="241" y2="66"/><line x1="238" y1="86" x2="241" y2="86"/>
          <line x1="236" y1="106" x2="241" y2="106"/><line x1="238" y1="126" x2="241" y2="126"/>
          <line x1="236" y1="146" x2="241" y2="146"/>
        </g>
        <rect x="4" y="4" width="176" height="14" rx="3" fill="rgba(2,6,14,0.86)"/>
        <text x="9" y="13.5" fill="#94a3b8" font-size="6.8" font-family="monospace" font-weight="700">USG 1º TRIMESTRE · PLANO FMF (CCN/TN)</text>
      </svg>`;

      attachControls(igBox, 'igPreview',
        [
          `CCN: <b>${hasCcn ? fnum(ccn, 1) + ' mm' : '2–84 mm'}</b>`,
          `TN: <b>${hasTn ? fnum(tn, 1) + ' mm' : '< 2,5–3,0 mm'}</b>`
        ],
        [
          '<strong>Critérios FMF:</strong> corte sagital mediano estrito, feto em posição neutra (nem hiperestendido nem fletido), ocupando ≥ 75% da tela.',
          '<strong>Janela da TN:</strong> CCN entre <strong>45 e 84 mm</strong> (11s0d a 13s6d); medir <em>inner-to-inner</em> no maior espaço anecoico nucal.'
        ],
        false
      );
    }

    // =========================================================================
    // 2. DOPPLER OBSTÉTRICO — MONITOR PACS DUAL (4 VASOS + ESPECTRO DINÂMICO)
    // =========================================================================
    const dopBox = document.getElementById('obsDopplerPreviewSvg');
    if (dopBox) {
      const focus = window.__obsDopplerVessel || 'au';
      const ig = getNum('obsIgWeeks');
      const auDiast = document.getElementById('obsAuDiast')?.value || 'normal';
      const ipAu = getNum('obsIpAu'), ipAcm = getNum('obsIpAcm'), pvsAcm = getNum('obsPvsAcm');
      const utD = getNum('obsUtD'), utE = getNum('obsUtE');
      const utNotch = document.getElementById('obsUtNotch')?.value || 'ausente';
      const dvOnda = document.getElementById('obsDvOnda')?.value || 'positiva';
      const dvIp = getNum('obsDvIp');

      const rcp = (Number.isFinite(ipAcm) && ipAcm > 0 && Number.isFinite(ipAu) && ipAu > 0) ? (ipAcm / ipAu) : NaN;
      const mom = (Number.isFinite(pvsAcm) && pvsAcm > 0 && Number.isFinite(ig) && ig >= 18 && ig <= 40) ? (pvsAcm / Math.exp(2.31 + 0.0464 * ig)) : NaN;
      const utMean = (Number.isFinite(utD) && Number.isFinite(utE)) ? (utD + utE) / 2 : (Number.isFinite(utD) ? utD : (Number.isFinite(utE) ? utE : NaN));

      const auCol = (auDiast === 'reversa' || auDiast === 'zero') ? '#ef4444' : (auDiast === 'elevado' ? '#f59e0b' : '#10b981');
      const acmCol = ((Number.isFinite(rcp) && rcp < 1.0) || (Number.isFinite(mom) && mom > 1.5)) ? '#ef4444' : '#10b981';
      const autCol = ((Number.isFinite(utMean) && utMean > 1.45) || utNotch !== 'ausente') ? '#f59e0b' : '#10b981';
      const dvCol = (dvOnda === 'reversa' || dvOnda === 'ausente') ? '#ef4444' : '#10b981';

      // Left Panel: Hemodynamic Cascade Dashboard (4 vessels live summary)
      const cardRow = (y, key, title, metric, col) => {
        const active = focus === key;
        return `
          <rect x="14" y="${y}" width="194" height="31" rx="4" fill="${active ? 'rgba(56,189,248,0.14)' : '#09101d'}" stroke="${active ? col : '#1e293b'}" stroke-width="${active ? '1.3' : '0.8'}"/>
          <circle cx="24" cy="${y + 15.5}" r="3.5" fill="${col}"/>
          <text x="33" y="${y + 12.5}" fill="#e2e8f0" font-size="7.1" font-family="monospace" font-weight="700">${title}</text>
          <text x="33" y="${y + 23.5}" fill="${col}" font-size="6.4" font-family="monospace" font-weight="700">${metric}</text>
        `;
      };

      const auMetric = auDiast === 'reversa' ? 'DIÁSTOLE REVERSA · CRÍTICO' : (auDiast === 'zero' ? 'DIÁSTOLE ZERO · GRAVE' : (auDiast === 'elevado' ? `IP ↑ (${Number.isFinite(ipAu) ? fnum(ipAu, 2) : '>p95'})` : `Normal${Number.isFinite(ipAu) ? ' · IP ' + fnum(ipAu, 2) : ''}`));
      const acmMetric = Number.isFinite(rcp) ? `RCP ${fnum(rcp, 2)}${rcp < 1 ? ' (CENTRALIZ.)' : ''}${Number.isFinite(mom) ? ' · ' + fnum(mom, 2) + 'MoM' : ''}` : (Number.isFinite(mom) ? `PVS ${fnum(mom, 2)} MoM${mom > 1.5 ? ' (ANEMIA)' : ''}` : 'RCP > 1,0 | PVS ≤ 1,5 MoM');
      const autMetric = `${Number.isFinite(utMean) ? 'IP méd ' + fnum(utMean, 2) : 'IP < 1,45'} · ${utNotch === 'ausente' ? 's/ incisura' : 'Incis. ' + utNotch}`;
      const dvMetric = `Onda A ${dvOnda}${Number.isFinite(dvIp) ? ' · IP ' + fnum(dvIp, 2) : ''}`;

      const leftSvg = `
        <rect x="6" y="18" width="210" height="162" rx="5" fill="#050912" stroke="#1e293b" stroke-width="0.9"/>
        <text x="16" y="31" fill="#7dd3fc" font-size="6.8" font-family="monospace" font-weight="700">CASCATA HEMODINÂMICA FETAL</text>
        ${cardRow(38, 'au',  '1. ARTÉRIA UMBILICAL (AU)', auMetric, auCol)}
        ${cardRow(73, 'acm', '2. CEREBRAL MÉDIA (ACM)', acmMetric, acmCol)}
        ${cardRow(108, 'aut','3. ARTÉRIAS UTERINAS (AUt)', autMetric, autCol)}
        ${cardRow(143, 'dv', '4. DUCTO VENOSO (DV)', dvMetric, dvCol)}
      `;

      // Right Panel: Live Spectral Doppler Waveform (x=226..450, baseline y=132)
      const baseY = 132;
      let wavePath = '', fillPath = '', waveCol = '#10b981', rightTitle = '', waveTag = '';

      if (focus === 'au') {
        waveCol = auCol;
        rightTitle = 'ESPECTRO · ARTÉRIA UMBILICAL';
        let pts = [];
        for (let c = 0; c < 3; c++) {
          const sx = 236 + c * 68;
          if (auDiast === 'normal') {
            pts.push(`M${sx},${baseY - 22} L${sx + 10},${baseY - 72} Q${sx + 28},${baseY - 40} ${sx + 68},${baseY - 22}`);
          } else if (auDiast === 'elevado') {
            pts.push(`M${sx},${baseY - 9} L${sx + 9},${baseY - 74} Q${sx + 26},${baseY - 26} ${sx + 68},${baseY - 9}`);
          } else if (auDiast === 'zero') {
            pts.push(`M${sx},${baseY} L${sx + 9},${baseY - 70} Q${sx + 22},${baseY - 12} ${sx + 38},${baseY} L${sx + 68},${baseY}`);
          } else {
            pts.push(`M${sx},${baseY + 2} L${sx + 9},${baseY - 68} L${sx + 26},${baseY} Q${sx + 44},${baseY + 22} ${sx + 64},${baseY + 2} L${sx + 68},${baseY + 2}`);
          }
        }
        wavePath = pts.join(' ');
        fillPath = `${wavePath} L440,${baseY} L236,${baseY} Z`;
        waveTag = auDiast === 'reversa' ? 'DIÁSTOLE REVERSA (FLUXO NEGATIVO)' : (auDiast === 'zero' ? 'DIÁSTOLE ZERO (AUSENTE)' : (auDiast === 'elevado' ? 'ALTA RESISTÊNCIA (IP > p95)' : 'DIÁSTOLE POSITIVA PRESERVADA'));
      } else if (focus === 'acm') {
        waveCol = acmCol;
        rightTitle = 'ESPECTRO · ARTÉRIA CEREBRAL MÉDIA';
        const isCent = Number.isFinite(rcp) && rcp < 1.0;
        const peakH = (Number.isFinite(mom) && mom > 1.5) ? 88 : 66;
        const diastH = isCent ? 34 : 13;
        let pts = [];
        for (let c = 0; c < 3; c++) {
          const sx = 236 + c * 68;
          pts.push(`M${sx},${baseY - diastH} L${sx + 9},${baseY - peakH} Q${sx + 28},${baseY - (diastH + 16)} ${sx + 68},${baseY - diastH}`);
        }
        wavePath = pts.join(' ');
        fillPath = `${wavePath} L440,${baseY} L236,${baseY} Z`;
        waveTag = isCent ? 'CENTRALIZAÇÃO (DIÁSTOLE ↑ · RCP < 1,0)' : ((Number.isFinite(mom) && mom > 1.5) ? `PVS ELEVADA (${fnum(mom, 2)} MoM · ANEMIA)` : 'ALTA RESISTÊNCIA NORMAL (RCP > 1,0)');
      } else if (focus === 'aut') {
        waveCol = autCol;
        rightTitle = 'ESPECTRO · ARTÉRIA UTERINA';
        const hasNotch = utNotch !== 'ausente' || (Number.isFinite(utMean) && utMean > 1.45);
        let pts = [];
        for (let c = 0; c < 3; c++) {
          const sx = 236 + c * 68;
          if (hasNotch) {
            // Classic protodiastolic notch dip!
            pts.push(`M${sx},${baseY - 14} L${sx + 10},${baseY - 74} L${sx + 21},${baseY - 22} Q${sx + 30},${baseY - 38} ${sx + 44},${baseY - 24} L${sx + 68},${baseY - 14}`);
          } else {
            pts.push(`M${sx},${baseY - 34} L${sx + 11},${baseY - 72} Q${sx + 30},${baseY - 52} ${sx + 68},${baseY - 34}`);
          }
        }
        wavePath = pts.join(' ');
        fillPath = `${wavePath} L440,${baseY} L236,${baseY} Z`;
        waveTag = hasNotch ? 'INCISURA PROTODIASTÓLICA (NOTCH)' : 'BAIXA RESISTÊNCIA · SEM INCISURA';
      } else {
        waveCol = dvCol;
        rightTitle = 'ESPECTRO · DUCTO VENOSO (S–D–a)';
        const aDip = dvOnda === 'reversa' ? (baseY + 18) : (dvOnda === 'ausente' ? baseY : (baseY - 20));
        let pts = [];
        for (let c = 0; c < 3; c++) {
          const sx = 236 + c * 68;
          pts.push(`M${sx},${aDip} L${sx + 14},${baseY - 70} Q${sx + 26},${baseY - 40} ${sx + 38},${baseY - 56} Q${sx + 52},${baseY - 34} ${sx + 60},${aDip} L${sx + 68},${aDip}`);
        }
        wavePath = pts.join(' ');
        fillPath = `${wavePath} L440,${baseY} L236,${baseY} Z`;
        waveTag = dvOnda === 'reversa' ? 'ONDA A REVERSA · ACIDEMIA IMINENTE' : (dvOnda === 'ausente' ? 'ONDA A AUSENTE · ALERTA GRAVE' : 'TRIFÁSICA NORMAL (S · D · a+)');
      }

      const rightSvg = `
        <rect x="224" y="18" width="230" height="162" rx="5" fill="#030710" stroke="#1e293b" stroke-width="0.9"/>
        <!-- Grid espectral -->
        <line x1="232" y1="62" x2="446" y2="62" stroke="#1e293b" stroke-width="0.6" stroke-dasharray="2 2"/>
        <line x1="232" y1="97" x2="446" y2="97" stroke="#1e293b" stroke-width="0.6" stroke-dasharray="2 2"/>
        <!-- Linha de base 0 cm/s -->
        <line x1="232" y1="${baseY}" x2="446" y2="${baseY}" stroke="#94a3b8" stroke-width="1.1"/>
        <text x="234" y="${baseY - 3}" fill="#94a3b8" font-size="6.0" font-family="monospace">0</text>
        <!-- Onda espectral -->
        <path d="${fillPath}" fill="${waveCol}" opacity="0.22"/>
        <path d="${wavePath}" fill="none" stroke="${waveCol}" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round"/>
        ${focus === 'dv' ? `<text x="250" y="54" fill="#cbd5e1" font-size="6.5" font-family="monospace" font-weight="700">S</text><text x="274" y="68" fill="#cbd5e1" font-size="6.5" font-family="monospace" font-weight="700">D</text><text x="296" y="${dvOnda === 'reversa' ? 160 : 122}" fill="${dvCol}" font-size="7" font-family="monospace" font-weight="700">a</text>` : ''}
        ${tagPill(339, 34, waveTag, waveCol, 'middle')}
        <text x="444" y="172" text-anchor="end" fill="#64748b" font-size="6.0" font-family="monospace">DOPPLER PULSADO (PW)</text>
      `;

      dopBox.innerHTML = `<svg viewBox="0 0 460 186" xmlns="http://www.w3.org/2000/svg" class="pacs-realistic-svg pacs-dual-svg" data-prefix="obsDopplerPreview">
        <rect width="460" height="186" fill="#000000"/>
        ${leftSvg}
        <g class="pacs-overlay-layer">${rightSvg}</g>
        <rect x="6" y="3" width="166" height="12" rx="2.5" fill="rgba(2,6,14,0.9)"/>
        <text x="11" y="11.5" fill="#94a3b8" font-size="6.5" font-family="monospace" font-weight="700">DOPPLER OBSTÉTRICO · PAINEL 4 VASOS</text>
        <rect x="224" y="3" width="${Math.min(226, rightTitle.length * 4.5 + 12)}" height="12" rx="2.5" fill="rgba(2,6,14,0.9)"/>
        <text x="229" y="11.5" fill="${waveCol}" font-size="6.5" font-family="monospace" font-weight="700">${rightTitle}</text>
      </svg>`;

      const tabsHtml = [
        ['au',  'AU · Umbilical'],
        ['acm', 'ACM · Cerebral'],
        ['aut', 'AUt · Uterina'],
        ['dv',  'DV · Ducto Venoso']
      ].map(([k, lbl]) => `<button type="button" class="msk-stab ${focus === k ? 'active' : ''}" onclick="setObsDopplerFocus('${k}')">${lbl}</button>`).join('');

      attachControls(dopBox, 'obsDopplerPreview',
        [
          `AU: <b>${auDiast}</b>`,
          `RCP: <b>${Number.isFinite(rcp) ? fnum(rcp, 2) : '> 1,0'}</b>`,
          `PVS ACM: <b>${Number.isFinite(mom) ? fnum(mom, 2) + ' MoM' : '≤ 1,5 MoM'}</b>`,
          `DV Onda A: <b>${dvOnda}</b>`
        ],
        [
          '<strong>Progressão da insuficiência placentária:</strong> IP AU↑ → queda IP ACM / RCP &lt; 1,0 (centralização) → diástole zero/reversa na AU → onda A ausente/reversa no DV.',
          '<strong>Anemia fetal (Mari):</strong> PVS ACM &gt; 1,5 MoM para a IG (18–40 semanas) — insonar o terço proximal da ACM com ângulo próximo a 0°.'
        ],
        true,
        tabsHtml
      );
    }

    // =========================================================================
    // 3. LÍQUIDO AMNIÓTICO — ILA (4 QUADRANTES) & MBV
    // =========================================================================
    if (document.getElementById('ilaPreviewSvg')) {
      const q1 = getNum('ilaQ1'), q2 = getNum('ilaQ2'), q3 = getNum('ilaQ3'), q4 = getNum('ilaQ4');
      const mbv = getNum('ilaMbv');
      const hasIla = [q1, q2, q3, q4].every(v => Number.isFinite(v) && v >= 0);
      const hasMbv = Number.isFinite(mbv) && mbv >= 0;
      const ila = hasIla ? (q1 + q2 + q3 + q4) : NaN;
      const maxQ = hasIla ? Math.max(q1, q2, q3, q4) : (hasMbv ? mbv : 4.5);

      const abnIla = hasIla && (ila < 5 || ila >= 24);
      const abnMbv = hasMbv && (mbv < 2 || mbv >= 8);
      const col = (abnIla || abnMbv) ? '#ef4444' : '#10b981';

      const qBox = (x, y, lbl, val) => {
        const hasV = Number.isFinite(val) && val >= 0;
        const fillH = hasV ? clamp(val * 4.5, 4, 34) : 18;
        return `
          <rect x="${x}" y="${y}" width="54" height="44" rx="5" fill="#060c18" stroke="#334155" stroke-width="0.9"/>
          <rect x="${x + 4}" y="${y + 40 - fillH}" width="46" height="${fillH.toFixed(1)}" rx="3" fill="${col}" opacity="0.22"/>
          <text x="${x + 27}" y="${y + 13}" text-anchor="middle" fill="#94a3b8" font-size="6.4" font-family="monospace" font-weight="700">${lbl}</text>
          <text x="${x + 27}" y="${y + 30}" text-anchor="middle" fill="${hasV ? '#f8fafc' : '#64748b'}" font-size="8.6" font-family="monospace" font-weight="700">${hasV ? fnum(val, 1) + ' cm' : '—'}</text>
        `;
      };

      const pocketH = clamp(maxQ * 7.5, 14, 72);
      const py1 = 84 - pocketH / 2, py2 = 84 + pocketH / 2;

      const svgBox = document.getElementById('ilaPreviewSvg');
      svgBox.innerHTML = `<svg viewBox="0 0 244 168" xmlns="http://www.w3.org/2000/svg" class="pacs-realistic-svg" data-prefix="ilaPreview">
        <rect width="244" height="168" fill="#040812"/>
        <!-- 4 Quadrantes Uterinos (Esquerda) -->
        ${qBox(12, 34, 'QSD', q1)}
        ${qBox(72, 34, 'QSE', q2)}
        ${qBox(12, 84, 'QID', q3)}
        ${qBox(72, 84, 'QIE', q4)}
        <line x1="69" y1="30" x2="69" y2="132" stroke="#38bdf8" stroke-width="0.9" stroke-dasharray="2.5 2"/>
        <line x1="8" y1="81" x2="130" y2="81" stroke="#38bdf8" stroke-width="0.9" stroke-dasharray="2.5 2"/>
        <!-- Caliper MBV (Direita) -->
        <rect x="142" y="34" width="90" height="94" rx="6" fill="#07101f" stroke="#1e293b" stroke-width="0.9"/>
        <ellipse cx="187" cy="84" rx="28" ry="${(pocketH / 2 + 4).toFixed(1)}" fill="#02050b" stroke="#475569" stroke-width="1.2"/>
        <g class="pacs-overlay-layer">
          <line x1="187" y1="${py1.toFixed(1)}" x2="187" y2="${py2.toFixed(1)}" stroke="${col}" stroke-width="2.1"/>
          <line x1="181" y1="${py1.toFixed(1)}" x2="193" y2="${py1.toFixed(1)}" stroke="${col}" stroke-width="1.5"/>
          <line x1="181" y1="${py2.toFixed(1)}" x2="193" y2="${py2.toFixed(1)}" stroke="${col}" stroke-width="1.5"/>
          ${tagPill(187, 146, hasMbv ? `MBV ${fnum(mbv, 1)} cm` : (hasIla ? `ILA ${fnum(ila, 1)} cm` : 'MBV 2–8 cm'), col, 'middle')}
          ${tagPill(69, 146, hasIla ? `ILA = ${fnum(ila, 1)} cm` : 'ILA 5–24 cm', col, 'middle')}
        </g>
        <rect x="4" y="4" width="166" height="14" rx="3" fill="rgba(2,6,14,0.88)"/>
        <text x="9" y="13.5" fill="#94a3b8" font-size="6.8" font-family="monospace" font-weight="700">LÍQUIDO AMNIÓTICO · ILA &amp; MBV</text>
      </svg>`;

      attachControls(svgBox, 'ilaPreview',
        [
          `ILA: <b>${hasIla ? fnum(ila, 1) + ' cm' : '5,0–23,9 cm'}</b>`,
          `MBV: <b>${hasMbv ? fnum(mbv, 1) + ' cm' : '2,0–7,9 cm'}</b>`
        ],
        [
          '<strong>Técnica:</strong> transdutor perpendicular ao solo, bolsões livres de cordão umbilical e partes fetais.',
          '<strong>Oligoâmnio:</strong> ILA &lt; 5 cm ou MBV &lt; 2 cm · <strong>Polidrâmnio (ACOG/ISUOG):</strong> ILA ≥ 24 cm ou MBV ≥ 8 cm (MBV é preferido para evitar sobrediagnóstico de oligoâmnio).'
        ],
        false
      );
    }

    // =========================================================================
    // 4. COLO UTERINO (USTV) & INSERÇÃO PLACENTÁRIA
    // =========================================================================
    if (document.getElementById('cervixPreviewSvg')) {
      const len = getNum('cervixLen');
      const funnel = document.getElementById('cervixFunnel')?.value || 'none';
      const plac = getNum('placDist');
      const hasLen = Number.isFinite(len) && len >= 0;
      const hasPlac = Number.isFinite(plac) && plac >= 0;

      const cLenPx = hasLen ? clamp(len * 2.1, 22, 92) : 72;
      const oeX = 186;
      const oiX = oeX - cLenPx;
      const cCol = !hasLen ? '#38bdf8' : (len <= 15 ? '#ef4444' : (len <= 25 ? '#f59e0b' : '#10b981'));
      const pCol = !hasPlac ? '#94a3b8' : (plac === 0 ? '#ef4444' : (plac < 20 ? '#f59e0b' : '#10b981'));

      // Funnelling shape at internal os (left side of canal)
      let funnelPath = '';
      if (funnel === 'Y') funnelPath = `<polygon points="${oiX},92 ${oiX - 18},76 ${oiX - 18},108" fill="#050912" opacity="0.92"/>`;
      else if (funnel === 'V') funnelPath = `<polygon points="${oiX + 8},92 ${oiX - 24},68 ${oiX - 24},116" fill="#050912" opacity="0.92"/>`;
      else if (funnel === 'U') funnelPath = `<path d="M${oiX - 26},64 Q${oiX + 16},66 ${oiX + 16},92 Q${oiX + 16},118 ${oiX - 26},120 Z" fill="#050912" opacity="0.94"/>`;

      // Placental edge approaching internal os
      const placX = hasPlac ? (plac === 0 ? oiX + 14 : clamp(oiX - plac * 1.4, 34, oiX - 4)) : 48;

      const anatomy = `
        <!-- Cavidade amniotica a esquerda (anecoica) -->
        <ellipse cx="58" cy="92" rx="52" ry="44" fill="#050912"/>
        <!-- Bexiga vazia anterior -->
        <ellipse cx="94" cy="40" rx="26" ry="9" fill="#070c16" stroke="#334155" stroke-width="0.9"/>
        <!-- Borda placentaria (ecogenica homogenea) -->
        <path d="M26,44 Q${placX},48 ${placX},68 Q${placX - 8},76 26,64 Z" fill="#94a3b8" opacity="0.62" filter="url(#obsSoft_cervixPreview)"/>
        <!-- Labios cervicais anterior e posterior -->
        <rect x="${oiX}" y="66" width="${cLenPx.toFixed(1)}" height="23" rx="8" fill="#475569" opacity="0.68"/>
        <rect x="${oiX}" y="95" width="${cLenPx.toFixed(1)}" height="23" rx="8" fill="#475569" opacity="0.68"/>
        <!-- Canal endocervical -->
        <line x1="${oiX}" y1="92" x2="${oeX}" y2="92" stroke="#e2e8f0" stroke-width="2.0" opacity="0.78"/>
        ${funnelPath}
      `;

      const ov = `
        <!-- Caliper Comprimento Cervical (OI -> OE) -->
        <line x1="${oiX.toFixed(1)}" y1="92" x2="${oeX}" y2="92" stroke="${cCol}" stroke-width="2.2" stroke-dasharray="3.5 2"/>
        <circle cx="${oiX.toFixed(1)}" cy="92" r="2.6" fill="${cCol}"/>
        <circle cx="${oeX}" cy="92" r="2.6" fill="${cCol}"/>
        <text x="${oiX.toFixed(1)}" y="128" text-anchor="middle" fill="#cbd5e1" font-size="6.4" font-family="monospace">OI</text>
        <text x="${oeX}" y="128" text-anchor="middle" fill="#cbd5e1" font-size="6.4" font-family="monospace">OE</text>
        ${tagPill((oiX + oeX) / 2, 144, hasLen ? `Colo ${fnum(len, 0)} mm` : 'Colo > 25 mm', cCol, 'middle')}
        <!-- Distancia Placenta -> OI -->
        ${hasPlac ? `<line x1="${placX.toFixed(1)}" y1="68" x2="${oiX.toFixed(1)}" y2="90" stroke="${pCol}" stroke-width="1.8"/>` : ''}
        ${tagPill(64, 34, hasPlac ? (plac === 0 ? 'PLACENTA PRÉVIA' : `Placenta ${fnum(plac, 0)}mm OI`) : 'Placenta ≥ 20mm', pCol, 'middle')}
        ${funnel !== 'none' ? tagPill(182, 34, `Funnelling ${funnel}`, '#f59e0b', 'middle') : ''}
      `;

      paintBmodePlate('cervixPreview', 'USTV SAGITAL · COLO UTERINO & OI', anatomy, ov,
        [
          `Colo: <b>${hasLen ? fnum(len, 0) + ' mm' : '> 25 mm'}</b>`,
          `Placenta→OI: <b>${hasPlac ? (plac === 0 ? 'Prévia (0 mm)' : fnum(plac, 0) + ' mm') : '≥ 20 mm'}</b>`
        ],
        [
          '<strong>Técnica USTV (18–24s):</strong> bexiga vazia, sem pressão excessiva do transdutor, registrar a menor de 3 medidas.',
          '<strong>Placenta:</strong> ≥ 20 mm normal · &lt; 20 mm inserção baixa (reavaliar ~32s) · 0 mm (recobre OI) = placenta prévia.'
        ]
      );
    }

    // =========================================================================
    // 5. PESO FETAL ESTIMADO (PFE — HADLOCK) + CURVA p3–p90 (20–40 SEM)
    // =========================================================================
    const pfeBox = document.getElementById('pfePreviewSvg');
    if (pfeBox) {
      const ig = getNum('pfeIg');
      const dbpMm = getNum('pfeDbp'), ccMm = getNum('pfeCc'), caMm = getNum('pfeCa'), cfMm = getNum('pfeCf');
      const hasAll = Number.isFinite(ccMm) && ccMm > 0 && Number.isFinite(caMm) && caMm > 0 && Number.isFinite(cfMm) && cfMm > 0;
      let pfe = NaN;
      if (hasAll) {
        const cc = ccMm / 10, ca = caMm / 10, cf = cfMm / 10, dbp = (Number.isFinite(dbpMm) && dbpMm > 0) ? dbpMm / 10 : NaN;
        const lg = Number.isFinite(dbp)
          ? (1.3596 + 0.0064 * cc + 0.0424 * ca + 0.174 * cf + 0.00061 * dbp * ca - 0.00386 * ca * cf)
          : (1.326 - 0.00326 * ca * cf + 0.0107 * cc + 0.0438 * ca + 0.158 * cf);
        pfe = Math.round(Math.pow(10, lg));
      }

      // Build Hadlock 1991 curves from 20 to 40w inside x=34..228, y=28..146 (0..4500g)
      const toX = (w) => 34 + ((w - 20) / 20) * 194;
      const toY = (g) => 146 - clamp(g / 4500, 0, 1) * 118;
      const hadlockMed = (w) => Math.exp(0.578 + 0.332 * w - 0.00354 * w * w);

      const mkCurve = (mult) => {
        const pts = [];
        for (let w = 20; w <= 40; w += 2) pts.push(`${toX(w).toFixed(1)},${toY(hadlockMed(w) * mult).toFixed(1)}`);
        return pts.join(' ');
      };

      let ptSvg = '';
      let dotCol = '#38bdf8';
      if (Number.isFinite(pfe) && Number.isFinite(ig) && ig >= 20 && ig <= 40) {
        const med = hadlockMed(ig);
        const px = toX(ig), py = toY(pfe);
        if (pfe < med * 0.774) dotCol = '#ef4444';
        else if (pfe < med * 0.846 || pfe > med * 1.154) dotCol = '#f59e0b';
        else dotCol = '#10b981';
        ptSvg = `
          <line x1="${px.toFixed(1)}" y1="28" x2="${px.toFixed(1)}" y2="146" stroke="${dotCol}" stroke-width="0.9" stroke-dasharray="2 2"/>
          <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4.5" fill="${dotCol}" stroke="#ffffff" stroke-width="1.3"/>
          ${tagPill(clamp(px, 64, 184), clamp(py - 12, 34, 134), `${pfe}g (${fnum(ig, 0)}s)`, dotCol, 'middle')}
        `;
      }

      pfeBox.innerHTML = `<svg viewBox="0 0 244 168" xmlns="http://www.w3.org/2000/svg" class="pacs-realistic-svg" data-prefix="pfePreview">
        <rect width="244" height="168" fill="#040812"/>
        <!-- Grid de semanas e peso -->
        ${[1000, 2000, 3000, 4000].map(g => `<line x1="34" y1="${toY(g).toFixed(1)}" x2="228" y2="${toY(g).toFixed(1)}" stroke="#1e293b" stroke-width="0.6" stroke-dasharray="2 2"/>
          <text x="30" y="${(toY(g) + 2.5).toFixed(1)}" text-anchor="end" fill="#64748b" font-size="5.8" font-family="monospace">${g / 1000}kg</text>`).join('')}
        ${[20, 24, 28, 32, 36, 40].map(w => `<line x1="${toX(w).toFixed(1)}" y1="28" x2="${toX(w).toFixed(1)}" y2="146" stroke="#1e293b" stroke-width="0.6"/>
          <text x="${toX(w).toFixed(1)}" y="157" text-anchor="middle" fill="#64748b" font-size="6.0" font-family="monospace">${w}s</text>`).join('')}
        <!-- Curvas Hadlock 1991: p90, p50, p10, p3 -->
        <polyline points="${mkCurve(1.154)}" fill="none" stroke="#f59e0b" stroke-width="1.2" stroke-dasharray="3 2"/>
        <polyline points="${mkCurve(1.0)}"   fill="none" stroke="#10b981" stroke-width="1.7"/>
        <polyline points="${mkCurve(0.846)}" fill="none" stroke="#f59e0b" stroke-width="1.2" stroke-dasharray="3 2"/>
        <polyline points="${mkCurve(0.774)}" fill="none" stroke="#ef4444" stroke-width="1.2" stroke-dasharray="2 2"/>
        <text x="230" y="${(toY(hadlockMed(40) * 1.154) + 2).toFixed(1)}" fill="#f59e0b" font-size="5.6" font-family="monospace">p90</text>
        <text x="230" y="${(toY(hadlockMed(40)) + 2).toFixed(1)}" fill="#10b981" font-size="5.6" font-family="monospace">p50</text>
        <text x="230" y="${(toY(hadlockMed(40) * 0.846) + 2).toFixed(1)}" fill="#f59e0b" font-size="5.6" font-family="monospace">p10</text>
        <text x="230" y="${(toY(hadlockMed(40) * 0.774) + 2).toFixed(1)}" fill="#ef4444" font-size="5.6" font-family="monospace">p3</text>
        <g class="pacs-overlay-layer">${ptSvg}</g>
        <rect x="4" y="4" width="176" height="14" rx="3" fill="rgba(2,6,14,0.9)"/>
        <text x="9" y="13.5" fill="#94a3b8" font-size="6.8" font-family="monospace" font-weight="700">CURVA HADLOCK (1991) · p3 / p10 / p50 / p90</text>
      </svg>`;

      attachControls(pfeBox, 'pfePreview',
        [
          `PFE: <b>${Number.isFinite(pfe) ? pfe.toLocaleString('pt-BR') + ' g' : '—'}</b>`,
          `Cortes: <b>&lt;p3 RCIU | p10–p90 AIG | &gt;p90 GIG</b>`
        ],
        [
          '<strong>Hadlock IV:</strong> DBP + CC + CA + CF (erro inerente de ± 10–15%).',
          '<strong>Delphi / ISUOG:</strong> PFE ou CA &lt; p3 define RCIU isoladamente; entre p3 e p10, integrar com Doppler AU/ACM/RCP.'
        ],
        false
      );
    }

    // =========================================================================
    // 6A. 1º TRIMESTRE — GESTAÇÃO PRECOCE (LÉXICO SRU 2024)
    // =========================================================================
    if (document.getElementById('obsSruSvg')) {
      const sg = getNum('sruSg'), ccn = getNum('sruCcn');
      const bcf = document.getElementById('sruBcf')?.value || 'ausente';
      const vv = document.getElementById('sruVv')?.value || 'presente';
      const hasSg = Number.isFinite(sg) && sg > 0;
      const hasCcn = Number.isFinite(ccn) && ccn > 0;

      const isDiag = bcf === 'ausente' && ((hasCcn && ccn >= 7) || (hasSg && sg >= 25 && !hasCcn));
      const isSusp = bcf === 'ausente' && !isDiag && ((hasCcn && ccn < 7) || (hasSg && sg >= 16 && sg < 25));
      const col = bcf === 'presente' ? '#10b981' : (isDiag ? '#ef4444' : (isSusp ? '#f59e0b' : '#38bdf8'));

      const sacRx = hasSg ? clamp(sg * 1.65, 22, 54) : 38;
      const sacRy = sacRx * 0.72;
      const vvR = vv === 'aumentada' ? 11 : 6.5;
      const embLen = hasCcn ? clamp(ccn * 2.4, 8, 34) : 14;

      const anatomy = `
        <!-- Anel decidual ecogenico + Saco gestacional anecoico -->
        <ellipse cx="122" cy="84" rx="${(sacRx + 6).toFixed(1)}" ry="${(sacRy + 5).toFixed(1)}" fill="#94a3b8" opacity="0.55" filter="url(#obsSoft_obsSru)"/>
        <ellipse cx="122" cy="84" rx="${sacRx.toFixed(1)}" ry="${sacRy.toFixed(1)}" fill="#04070e"/>
        ${vv !== 'ausente' ? `<circle cx="${(122 - sacRx * 0.28).toFixed(1)}" cy="82" r="${vvR}" fill="#04070e" stroke="#e2e8f0" stroke-width="1.8"/>` : ''}
        ${(hasCcn || bcf === 'presente') ? `<ellipse cx="${(122 + sacRx * 0.14).toFixed(1)}" cy="86" rx="${(embLen / 2).toFixed(1)}" ry="5.5" fill="#cbd5e1" opacity="0.92"/>` : ''}
      `;

      const ov = `
        <!-- Caliper SG medio -->
        <line x1="${(122 - sacRx).toFixed(1)}" y1="84" x2="${(122 + sacRx).toFixed(1)}" y2="84" stroke="#38bdf8" stroke-width="1.3" stroke-dasharray="3 2"/>
        ${tagPill(60, 38, hasSg ? `SG ${fnum(sg, 1)} mm` : 'SG ≥ 25mm (EPL)', hasSg && sg >= 25 && !hasCcn ? '#ef4444' : '#38bdf8', 'middle')}
        ${(hasCcn || bcf === 'presente') ? `<circle cx="${(122 + sacRx * 0.14).toFixed(1)}" cy="86" r="${(embLen / 2 + 4).toFixed(1)}" fill="none" stroke="${col}" stroke-width="1.4" stroke-dasharray="2.5 1.5"/>` : ''}
        ${tagPill(182, 38, hasCcn ? `CCN ${fnum(ccn, 1)} mm` : 'CCN ≥ 7mm (EPL)', col, 'middle')}
        ${tagPill(122, 148, bcf === 'presente' ? 'ATV. CARDÍACA PRESENTE' : (isDiag ? 'PERDA GEST. PRECOCE (EPL)' : (isSusp ? 'SUSPEITA EPL · REPETIR 7–14d' : 'INDETERMINADO')), col, 'middle')}
      `;

      paintBmodePlate('obsSru', 'USTV 1º TRIMESTRE · LÉXICO SRU 2024', anatomy, ov,
        [
          `SG: <b>${hasSg ? fnum(sg, 1) + ' mm' : 'Corte ≥ 25 mm'}</b>`,
          `CCN: <b>${hasCcn ? fnum(ccn, 1) + ' mm' : 'Corte ≥ 7 mm'}</b>`,
          `Atv. Cardíaca: <b>${bcf === 'presente' ? 'Presente' : 'Ausente'}</b>`
        ],
        [
          '<strong>Perda gestacional precoce (EPL — SRU 2024):</strong> CCN ≥ 7 mm sem atividade cardíaca <em>ou</em> SG médio ≥ 25 mm sem embrião.',
          '<strong>Léxico SRU 2024:</strong> preferir "atividade cardíaca presente/ausente" e "perda gestacional precoce (EPL)" em vez de "viável/inviável/falha".'
        ]
      );
    }

    // =========================================================================
    // 6B. 1º TRIMESTRE — CORIONICIDADE GEMELAR (SINAL LAMBDA λ vs. SINAL T)
    // =========================================================================
    if (document.getElementById('obsTwinsSvg')) {
      const t = document.getElementById('twinsType')?.value || 'dcda';
      const col = t === 'dcda' ? '#10b981' : (t === 'mcda' ? '#f59e0b' : '#ef4444');

      let anatomy = '', ov = '';
      if (t === 'dcda') {
        anatomy = `
          <!-- Placenta superior + dois sacos separados com cunha triangular corionica (Lambda) -->
          <path d="M40,26 Q122,42 204,26 L216,56 Q122,66 28,56 Z" fill="#94a3b8" opacity="0.65" filter="url(#obsSoft_obsTwins)"/>
          <ellipse cx="82" cy="100" rx="37" ry="38" fill="#04070e"/>
          <ellipse cx="162" cy="100" rx="37" ry="38" fill="#04070e"/>
          <!-- Cunha triangular (Lambda / Twin Peak) + membrana espessa -->
          <polygon points="104,54 140,54 125,84 119,84" fill="#cbd5e1" opacity="0.82"/>
          <line x1="122" y1="80" x2="122" y2="142" stroke="#cbd5e1" stroke-width="3.6"/>
        `;
        ov = `
          <path d="M108,56 L122,84 L136,56" fill="none" stroke="${col}" stroke-width="2.1"/>
          ${tagPill(122, 34, 'Sinal do Lambda (λ) · DCDA', col, 'middle')}
          ${tagPill(122, 148, 'Membrana Espessa (> 2 mm)', col, 'middle')}
        `;
      } else if (t === 'mcda') {
        anatomy = `
          <path d="M40,26 Q122,42 204,26 L216,56 Q122,66 28,56 Z" fill="#94a3b8" opacity="0.65" filter="url(#obsSoft_obsTwins)"/>
          <ellipse cx="84" cy="100" rx="37" ry="38" fill="#04070e"/>
          <ellipse cx="160" cy="100" rx="37" ry="38" fill="#04070e"/>
          <!-- Membrana fina em angulo reto (Sinal do T) -->
          <line x1="122" y1="58" x2="122" y2="142" stroke="#e2e8f0" stroke-width="1.3"/>
        `;
        ov = `
          <line x1="104" y1="58" x2="140" y2="58" stroke="${col}" stroke-width="2.1"/>
          <line x1="122" y1="58" x2="122" y2="132" stroke="${col}" stroke-width="1.6" stroke-dasharray="3 2"/>
          ${tagPill(122, 34, 'Sinal do T · MCDA', col, 'middle')}
          ${tagPill(122, 148, 'Risco STFF · USG a cada 2 sem', col, 'middle')}
        `;
      } else {
        anatomy = `
          <path d="M40,26 Q122,42 204,26 L216,56 Q122,66 28,56 Z" fill="#94a3b8" opacity="0.65" filter="url(#obsSoft_obsTwins)"/>
          <ellipse cx="122" cy="100" rx="74" ry="40" fill="#04070e"/>
          <ellipse cx="94" cy="102" rx="14" ry="8" fill="#cbd5e1" opacity="0.88"/>
          <ellipse cx="150" cy="98" rx="14" ry="8" fill="#cbd5e1" opacity="0.88"/>
        `;
        ov = `
          <ellipse cx="122" cy="100" rx="74" ry="40" fill="none" stroke="${col}" stroke-width="1.6" stroke-dasharray="4 2.5"/>
          ${tagPill(122, 34, 'Sem Membrana · MCMA', col, 'middle')}
          ${tagPill(122, 148, 'Cavidade Única · Alto Risco', col, 'middle')}
        `;
      }

      paintBmodePlate('obsTwins', `USG GEMELAR · ${t.toUpperCase()}`, anatomy, ov,
        [
          `Tipo: <b>${t.toUpperCase()}</b>`,
          `Sinal: <b>${t === 'dcda' ? 'Lambda (λ)' : (t === 'mcda' ? 'Sinal do T' : 'Sem membrana')}</b>`
        ],
        [
          '<strong>Melhor janela (&lt; 14 semanas):</strong> após 14–16 semanas o sinal do Lambda pode regredir — documentar corionicidade obrigatoriamente no 1º trimestre.',
          '<strong>MCDA:</strong> rastreamento de STFF (MBV, bexigas e Doppler ACM/AU) a cada 2 semanas a partir de 16 semanas.'
        ]
      );
    }
  }

  window.renderRealisticObsExams = renderRealisticObsExams;
})();
