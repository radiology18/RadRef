/* ==========================================================================
   RADREF — PAINÉIS & GRÁFICOS PACS INTERATIVOS (GERAL & CONTRASTE)
   Geral: Elipsoide 3-Eixos, PSAD Gauge, Dose Efetiva TC (DLP->mSv),
          RECIST 1.1 Chart e Curva Exponencial VDT (Schwartz).
   Contraste: Dosagem vs. Teto 24h, KDIGO CKD-EPI 2021, Extravasamento,
              Algoritmo de Reações Agudas e Linha do Tempo de Pré-medicação.
   + toggle de marcações PACS e Lightbox com zoom.
   ========================================================================== */
(function initRealisticGeralContrasteModule() {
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
      <rect x="${rx.toFixed(1)}" y="${(y - 8.5).toFixed(1)}" width="${w.toFixed(1)}" height="11.5" rx="2.5" fill="rgba(2,6,14,0.9)" stroke="${color}" stroke-width="0.65"/>
      <text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anchor}" fill="${color}" font-size="6.5" font-family="monospace" font-weight="700">${txt}</text>
    </g>`;
  }

  function paintCardSvg(prefix, modLabel, bodySvg, overlaySvg, chips, steps) {
    const svgBox = document.getElementById(prefix + 'Svg');
    if (!svgBox) return;
    svgBox.innerHTML = `<svg viewBox="0 0 244 168" xmlns="http://www.w3.org/2000/svg" class="pacs-realistic-svg" data-prefix="${prefix}">
      <rect width="244" height="168" fill="#040812"/>
      ${bodySvg}
      <g class="pacs-overlay-layer">${overlaySvg || ''}</g>
      <rect x="4" y="4" width="${Math.min(228, modLabel.length * 4.5 + 12)}" height="14" rx="3" fill="rgba(2,6,14,0.9)"/>
      <text x="9" y="13.5" fill="#94a3b8" font-size="6.7" font-family="monospace" font-weight="700">${modLabel}</text>
    </svg>`;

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

  function renderRealisticGeralContraste() {
    // =========================================================================
    // GERAL 1: VOLUME ELIPSOIDE UNIVERSAL (2 PLANOS ORTOGONAIS L×A e P×A)
    // =========================================================================
    if (document.getElementById('elipPreviewSvg')) {
      const org = document.getElementById('elipOrgao')?.value || 'Próstata';
      const L = getNum('elipL'), A = getNum('elipA'), P = getNum('elipP');
      const u = (typeof elipUnit !== 'undefined' && elipUnit === 'mm') ? 'mm' : 'cm';
      const fac = u === 'mm' ? 0.1 : 1;
      const kMap = {
        'Próstata': 0.52,
        'Bexiga (resíduo pós-miccional)': 0.625,
        'Lobo Tireoidiano': 0.479
      };
      const k = kMap[org] || (Math.PI / 6);
      const hasAll = L > 0 && A > 0 && P > 0;
      const vol = hasAll ? (L * fac) * (A * fac) * (P * fac) * k : NaN;

      const body = `
        <rect x="8" y="24" width="110" height="114" rx="5" fill="#07101f" stroke="#1e293b" stroke-width="0.9"/>
        <rect x="126" y="24" width="110" height="114" rx="5" fill="#07101f" stroke="#1e293b" stroke-width="0.9"/>
        <text x="63" y="36" text-anchor="middle" fill="#64748b" font-size="6.2" font-family="monospace">PLANO SAGITAL (L × A)</text>
        <text x="181" y="36" text-anchor="middle" fill="#64748b" font-size="6.2" font-family="monospace">PLANO AXIAL (P × A)</text>
        <ellipse cx="63" cy="84" rx="38" ry="26" fill="#172338" stroke="#94a3b8" stroke-width="1.3"/>
        <ellipse cx="181" cy="84" rx="34" ry="26" fill="#172338" stroke="#94a3b8" stroke-width="1.3"/>
      `;
      const ov = `
        <!-- Eixo L (azul) e A (verde) no sagital -->
        <line x1="25" y1="84" x2="101" y2="84" stroke="#38bdf8" stroke-width="1.8"/>
        <line x1="63" y1="58" x2="63" y2="110" stroke="#10b981" stroke-width="1.8" stroke-dasharray="3 2"/>
        <!-- Eixo P (ambar) e A (verde) no axial -->
        <line x1="147" y1="84" x2="215" y2="84" stroke="#f59e0b" stroke-width="1.8"/>
        <line x1="181" y1="58" x2="181" y2="110" stroke="#10b981" stroke-width="1.4" stroke-dasharray="3 2" opacity="0.8"/>
        ${tagPill(63, 126, Number.isFinite(L) ? `L ${fnum(L, 1)} · A ${fnum(A, 1)}` : 'L × A', '#38bdf8', 'middle')}
        ${tagPill(181, 126, Number.isFinite(P) ? `P ${fnum(P, 1)} ${u}` : 'Transverso (P)', '#f59e0b', 'middle')}
        ${tagPill(122, 155, Number.isFinite(vol) ? `Vol = ${fnum(vol, 1)} cm³ (k=${fnum(k, 3)})` : `Fator k = ${fnum(k, 3)}`, '#10b981', 'middle')}
      `;

      paintCardSvg('elipPreview', `VOLUMETRIA · ${org.split(' (')[0].toUpperCase()}`, body, ov,
        [
          `Fator: <b>${fnum(k, 3)}</b>`,
          `Volume: <b>${Number.isFinite(vol) ? fnum(vol, 1) + ' cm³' : '—'}</b>`
        ],
        [
          '<strong>Sagital:</strong> maior eixo craniocaudal/longitudinal (L) e anteroposterior (A) perpendicular.',
          '<strong>Axial/Transverso:</strong> maior largura látero-lateral (P) na mesma região anatômica.'
        ]
      );
    }

    // =========================================================================
    // GERAL 2: DENSIDADE DE PSA (PSAD RISK GAUGE)
    // =========================================================================
    if (document.getElementById('psadPreviewSvg')) {
      const psa = getNum('psadPsa'), vol = getNum('psadVol');
      const psad = (Number.isFinite(psa) && Number.isFinite(vol) && vol > 0) ? (psa / vol) : NaN;
      const x0 = 20, w = 204;
      const toX = (v) => x0 + clamp(v / 0.30, 0, 1) * w;
      const col = !Number.isFinite(psad) ? '#38bdf8' : (psad >= 0.20 ? '#ef4444' : (psad >= 0.15 ? '#f59e0b' : '#10b981'));

      const body = `
        <!-- Faixas de risco PSAD: 0-0.10 (verde), 0.10-0.15 (verde claro), 0.15-0.20 (ambar), 0.20-0.30 (vermelho) -->
        <rect x="${x0}" y="68" width="${(toX(0.10) - x0).toFixed(1)}" height="22" rx="3" fill="#10b981" opacity="0.32"/>
        <rect x="${toX(0.10).toFixed(1)}" y="68" width="${(toX(0.15) - toX(0.10)).toFixed(1)}" height="22" fill="#38bdf8" opacity="0.28"/>
        <rect x="${toX(0.15).toFixed(1)}" y="68" width="${(toX(0.20) - toX(0.15)).toFixed(1)}" height="22" fill="#f59e0b" opacity="0.34"/>
        <rect x="${toX(0.20).toFixed(1)}" y="68" width="${(toX(0.30) - toX(0.20)).toFixed(1)}" height="22" rx="3" fill="#ef4444" opacity="0.34"/>
        <rect x="${x0}" y="68" width="${w}" height="22" rx="3" fill="none" stroke="#334155" stroke-width="0.9"/>
        ${[0, 0.10, 0.15, 0.20, 0.30].map(t => `<line x1="${toX(t).toFixed(1)}" y1="64" x2="${toX(t).toFixed(1)}" y2="96" stroke="#64748b" stroke-width="0.8"/>
          <text x="${toX(t).toFixed(1)}" y="108" text-anchor="middle" fill="#94a3b8" font-size="6.2" font-family="monospace">${t.toFixed(2).replace('.', ',')}</text>`).join('')}
        <text x="${toX(0.05).toFixed(1)}" y="81" text-anchor="middle" fill="#6ee7b7" font-size="5.8" font-family="monospace">MUITO BAIXO</text>
        <text x="${toX(0.175).toFixed(1)}" y="81" text-anchor="middle" fill="#fde68a" font-size="5.8" font-family="monospace">≥0,15</text>
        <text x="${toX(0.25).toFixed(1)}" y="81" text-anchor="middle" fill="#fca5a5" font-size="5.8" font-family="monospace">ALTO RISCO</text>
      `;

      const ov = Number.isFinite(psad)
        ? `<line x1="${toX(psad).toFixed(1)}" y1="48" x2="${toX(psad).toFixed(1)}" y2="96" stroke="${col}" stroke-width="2.2"/>
           <circle cx="${toX(psad).toFixed(1)}" cy="79" r="4.5" fill="${col}" stroke="#ffffff" stroke-width="1.2"/>
           ${tagPill(clamp(toX(psad), 56, 188), 42, `PSAD = ${fnum(psad, 2)}`, col, 'middle')}
           ${tagPill(122, 142, psad >= 0.15 ? 'Atenção PI-RADS 3 (≥ 0,15)' : 'Baixo risco (< 0,15)', col, 'middle')}`
        : `${tagPill(toX(0.15), 46, 'Corte PI-RADS 3: 0,15', '#f59e0b', 'middle')}
           ${tagPill(122, 142, 'PSAD = PSA ÷ Volume', '#38bdf8', 'middle')}`;

      paintCardSvg('psadPreview', 'ACR PI-RADS v2.1 · DENSIDADE DE PSA', body, ov,
        [
          `PSAD: <b>${Number.isFinite(psad) ? fnum(psad, 2) : '< 0,15'}</b>`,
          `Limiar biópsia: <b>≥ 0,15 ng/mL/cm³</b>`
        ],
        [
          '<strong>&lt; 0,10–0,15:</strong> baixo risco de CaP clinicamente significativo (em PI-RADS 3, favorece seguimento).',
          '<strong>≥ 0,15–0,20:</strong> maior risco — apoia indicação de biópsia em lesões indeterminadas (PI-RADS 3).'
        ]
      );
    }

    // =========================================================================
    // GERAL 3: DOSE EFETIVA DE TC (DLP -> mSv vs. REFERÊNCIAS)
    // =========================================================================
    if (document.getElementById('radDosePreviewSvg')) {
      const regVal = document.getElementById('radRegion')?.value || '0.014|Tórax (Adulto)';
      const k = parseFloat(regVal.split('|')[0]) || 0.014;
      const dlp = getNum('radDlp');
      const msv = (Number.isFinite(dlp) && dlp > 0) ? dlp * k : NaN;
      const maxS = Math.max(25, Number.isFinite(msv) ? msv * 1.15 : 25);
      const x0 = 66, bw = 152;
      const toW = (v) => clamp(v / maxS, 0, 1) * bw;
      const col = !Number.isFinite(msv) ? '#38bdf8' : (msv > 20 ? '#ef4444' : (msv > 10 ? '#f59e0b' : '#10b981'));

      const refs = [
        { lbl: 'Fundo/ano', v: 3.0,  c: '#64748b', y: 42 },
        { lbl: 'TC Tórax',  v: 6.5,  c: '#38bdf8', y: 68 },
        { lbl: 'TC Abdome', v: 10.0, c: '#f59e0b', y: 94 },
        { lbl: 'Este Exame',v: Number.isFinite(msv) ? msv : 0, c: col, y: 124 }
      ];

      const body = refs.map(r => `
        <text x="60" y="${r.y + 4}" text-anchor="end" fill="${r.lbl === 'Este Exame' ? '#f8fafc' : '#94a3b8'}" font-size="6.4" font-family="monospace" font-weight="${r.lbl === 'Este Exame' ? '700' : '400'}">${r.lbl}</text>
        <rect x="${x0}" y="${r.y - 6}" width="${bw}" height="12" rx="3" fill="#0c1526"/>
        <rect x="${x0}" y="${r.y - 4}" width="${Math.max(2, toW(r.v)).toFixed(1)}" height="8" rx="2" fill="${r.c}" opacity="${r.v > 0 ? '0.88' : '0.2'}"/>
        <text x="${(x0 + bw + 4).toFixed(1)}" y="${r.y + 3}" fill="${r.c}" font-size="6.1" font-family="monospace" font-weight="700">${r.v > 0 ? fnum(r.v, 1) : '—'}</text>
      `).join('');

      const ov = Number.isFinite(msv)
        ? tagPill(122, 154, `${fnum(msv, 2)} mSv ≈ ${Math.round(msv / 0.02)} RX Tórax PA`, col, 'middle')
        : tagPill(122, 154, 'E (mSv) = DLP × fator k', '#38bdf8', 'middle');

      paintCardSvg('radDosePreview', 'PROTEÇÃO RADIOLÓGICA · DOSE EFETIVA (mSv)', body, ov,
        [
          `Dose: <b>${Number.isFinite(msv) ? fnum(msv, 2) + ' mSv' : '—'}</b>`,
          `Fator k: <b>${fnum(k, 4)}</b>`
        ],
        [
          '<strong>Referências práticas:</strong> RX Tórax PA ≈ 0,02 mSv · Radiação natural de fundo ≈ 3 mSv/ano.',
          '<strong>ALARA:</strong> estimativa padronizada para paciente padrão; usar fatores k pediátricos em crianças.'
        ]
      );
    }

    // =========================================================================
    // GERAL 4: RECIST 1.1 — COMPARATIVO BASELINE / NADIR / ATUAL
    // =========================================================================
    if (document.getElementById('recPreviewSvg')) {
      const base = getNum('recBase'), nadir = getNum('recNadir'), curr = getNum('recCurr');
      const hasAll = Number.isFinite(base) && base > 0 && Number.isFinite(nadir) && nadir >= 0 && Number.isFinite(curr) && curr >= 0;
      const bVal = hasAll ? base : 85, nVal = hasAll ? nadir : 60, cVal = hasAll ? curr : 55;
      const maxV = Math.max(bVal, nVal, cVal, 10) * 1.25;
      const baseY = 136, maxH = 92;
      const toY = (v) => baseY - clamp(v / maxV, 0, 1) * maxH;

      const rpLine = toY(bVal * 0.70);
      const pdLine = toY(Math.max(nVal * 1.20, nVal + 5));
      const newL = document.getElementById('recNewLesion')?.checked || document.getElementById('recNonTargetPD')?.checked;
      const crNodes = document.getElementById('recCrNodes')?.checked;
      const isPd = newL || (hasAll && ((nVal > 0 && ((cVal - nVal) / nVal) >= 0.20 && (cVal - nVal) >= 5) || (nVal === 0 && cVal >= 5)));
      const isCr = hasAll && !isPd && (cVal === 0 || crNodes);
      const isRp = hasAll && !isPd && !isCr && ((cVal - bVal) / bVal) <= -0.30;
      const cCol = !hasAll ? '#38bdf8' : (isPd ? '#ef4444' : (isCr || isRp ? '#10b981' : '#f59e0b'));

      const bar = (x, v, lbl, col) => {
        const y = toY(v);
        return `
          <rect x="${x}" y="${y.toFixed(1)}" width="34" height="${Math.max(2, baseY - y).toFixed(1)}" rx="3" fill="${col}" opacity="0.72"/>
          <text x="${x + 17}" y="${(y - 4).toFixed(1)}" text-anchor="middle" fill="#f8fafc" font-size="6.8" font-family="monospace" font-weight="700">${fnum(v, 0)}mm</text>
          <text x="${x + 17}" y="148" text-anchor="middle" fill="#94a3b8" font-size="6.4" font-family="monospace">${lbl}</text>
        `;
      };

      const body = `
        <line x1="22" y1="${baseY}" x2="224" y2="${baseY}" stroke="#475569" stroke-width="1"/>
        ${bar(38, bVal, 'Baseline', '#38bdf8')}
        ${bar(105, nVal, 'Nadir', '#94a3b8')}
        ${bar(172, cVal, 'Atual', cCol)}
      `;
      const ov = `
        <line x1="22" y1="${rpLine.toFixed(1)}" x2="224" y2="${rpLine.toFixed(1)}" stroke="#10b981" stroke-width="1.2" stroke-dasharray="3 2"/>
        <text x="24" y="${(rpLine - 3).toFixed(1)}" text-anchor="start" fill="#10b981" font-size="5.8" font-family="monospace">-30% (RP)</text>
        <line x1="22" y1="${pdLine.toFixed(1)}" x2="224" y2="${pdLine.toFixed(1)}" stroke="#ef4444" stroke-width="1.2" stroke-dasharray="3 2"/>
        <text x="224" y="${(pdLine - 3).toFixed(1)}" text-anchor="end" fill="#ef4444" font-size="5.8" font-family="monospace">+20%/+5mm (PD)</text>
      `;

      paintCardSvg('recPreview', 'RECIST 1.1 · RESPOSTA DE LESÕES-ALVO', body, ov,
        [
          `RP: <b>≤ −30% vs Baseline</b>`,
          `PD: <b>≥ +20% e ≥ +5 mm vs Nadir</b>`
        ],
        [
          '<strong>Resposta Parcial (RP):</strong> redução ≥ 30% na soma em relação ao exame <em>baseline</em>.',
          '<strong>Progressão (PD):</strong> aumento ≥ 20% <strong>E</strong> ≥ 5 mm em relação ao menor valor (<em>nadir</em>), ou nova lesão inequívoca.'
        ]
      );
    }

    // =========================================================================
    // GERAL 5: VDT (CURVA EXPONENCIAL DE SCHWARTZ)
    // =========================================================================
    if (document.getElementById('vdtPreviewSvg')) {
      const m1 = getNum('vdtM1'), m2 = getNum('vdtM2');
      let dt = NaN;
      const isDateMode = document.getElementById('vdtTimeDates')?.classList.contains('active');
      if (isDateMode) {
        const d1 = document.getElementById('vdtDate1')?.value, d2 = document.getElementById('vdtDate2')?.value;
        if (d1 && d2) dt = Math.round((new Date(d2) - new Date(d1)) / 86400000);
      } else {
        dt = getNum('vdtDays');
      }
      const isVol = document.getElementById('vdtModeVol')?.classList.contains('active');
      const hasV = Number.isFinite(m1) && Number.isFinite(m2) && Number.isFinite(dt) && m1 > 0 && m2 > 0 && dt > 0;
      const vdt = (hasV && m2 > m1) ? (isVol ? (dt * Math.LN2) / Math.log(m2 / m1) : (dt * Math.LN2) / (3 * Math.log(m2 / m1))) : NaN;
      const isInf = Number.isFinite(vdt) && vdt < 30;
      const col = !hasV ? '#38bdf8' : (m2 <= m1 ? '#10b981' : (isInf ? '#f59e0b' : (vdt < 400 ? '#ef4444' : (vdt <= 600 ? '#f59e0b' : '#10b981'))));

      // Plot relative volume ratio V(t)/V0 over 0..600 days (y: 1x at y=132, 4x at y=34)
      const toX = (d) => 32 + clamp(d / 600, 0, 1) * 194;
      const toY = (vr) => 132 - clamp((vr - 1) / 3, 0, 1) * 96;
      const mkSlope = (doublingDays) => {
        const pts = [];
        for (let d = 0; d <= 600; d += 60) pts.push(`${toX(d).toFixed(1)},${toY(Math.pow(2, d / doublingDays)).toFixed(1)}`);
        return pts.join(' ');
      };

      let ptOv = '';
      if (hasV) {
        const vr = isVol ? (m2 / m1) : Math.pow(m2 / m1, 3);
        const px = toX(dt), py = toY(vr);
        ptOv = `
          <line x1="32" y1="132" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="${col}" stroke-width="2.2"/>
          <circle cx="32" cy="132" r="3" fill="#cbd5e1"/>
          <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4.5" fill="${col}" stroke="#ffffff" stroke-width="1.2"/>
          ${tagPill(clamp(px, 64, 186), clamp(py - 12, 34, 120), Number.isFinite(vdt) ? (isInf ? `VDT ${Math.round(vdt)}d (Infec.?)` : `VDT ${Math.round(vdt)}d`) : 'Estável / Redução', col, 'middle')}
        `;
      }

      const body = `
        <line x1="32" y1="132" x2="226" y2="132" stroke="#475569" stroke-width="1"/>
        <line x1="32" y1="32" x2="32" y2="132" stroke="#475569" stroke-width="1"/>
        <line x1="32" y1="${toY(2).toFixed(1)}" x2="226" y2="${toY(2).toFixed(1)}" stroke="#334155" stroke-width="0.7" stroke-dasharray="2 2"/>
        <text x="28" y="${(toY(2) + 2.5).toFixed(1)}" text-anchor="end" fill="#64748b" font-size="5.8" font-family="monospace">2×V</text>
        <text x="28" y="134" text-anchor="end" fill="#64748b" font-size="5.8" font-family="monospace">1×V</text>
        <text x="${toX(400).toFixed(1)}" y="146" text-anchor="middle" fill="#ef4444" font-size="5.8" font-family="monospace">400d</text>
        <text x="${toX(600).toFixed(1)}" y="146" text-anchor="middle" fill="#10b981" font-size="5.8" font-family="monospace">600d</text>
        <polyline points="${mkSlope(400)}" fill="none" stroke="#ef4444" stroke-width="1.3" stroke-dasharray="3 2"/>
        <polyline points="${mkSlope(600)}" fill="none" stroke="#10b981" stroke-width="1.3" stroke-dasharray="3 2"/>
        <text x="224" y="${(toY(Math.pow(2, 600 / 400)) - 3).toFixed(1)}" text-anchor="end" fill="#ef4444" font-size="5.8" font-family="monospace">VDT=400d</text>
        <text x="224" y="${(toY(2) + 9).toFixed(1)}" text-anchor="end" fill="#10b981" font-size="5.8" font-family="monospace">VDT=600d</text>
      `;

      paintCardSvg('vdtPreview', 'SCHWARTZ / BTS · DUPLICAÇÃO VOLUMÉTRICA', body, ptOv,
        [
          `VDT: <b>${Number.isFinite(vdt) ? Math.round(vdt) + ' dias' : (hasV && m2 <= m1 ? 'Sem crescimento' : '—')}</b>`,
          `Suspeito: <b>30–399d (&lt;30d: infec.?)</b>`
        ],
        [
          '<strong>&lt; 30 dias:</strong> crescimento extremamente rápido favorece etiologia infecciosa/inflamatória (reavaliar curto prazo).',
          '<strong>30–399 dias (acima da curva vermelha):</strong> faixa típica de neoplasia maligna · <strong>&gt; 600 dias:</strong> indolente/benigno (atenção a sub-sólidos).'
        ]
      );
    }

    // =========================================================================
    // CONTRASTE 1: DOSAGEM POR PESO vs. TETO 24h & gI/TFGe
    // =========================================================================
    if (document.getElementById('cdPreviewSvg')) {
      const agent = document.getElementById('cdAgent')?.value || 'iodo_300';
      const isPed = document.getElementById('cdGroup')?.value === 'ped';
      const w = getNum('cdWeight'), egfr = getNum('cdEgfr');
      const isIodo = agent.startsWith('iodo_');
      const hasW = Number.isFinite(w) && w > 0;

      let rec = 0, maxD = 150, giRatio = NaN;
      if (hasW) {
        if (isIodo) {
          const conc = parseInt(agent.split('_')[1], 10);
          const scen = document.getElementById('cdIodoScenario')?.value || 'rotina';
          const mlKg = isPed ? (scen === 'cranio' ? 1.5 : 2.0) : (scen === 'cranio' ? 1.0 : (scen === 'angio' ? 1.8 : 1.5));
          const cap = isPed ? Math.min(120, w * 2.0) : (scen === 'cranio' ? 100 : 150);
          rec = Math.min(w * mlKg, cap);
          maxD = isPed ? Math.min(150, w * 3.0) : Math.min(250, Math.max(150, w * 3.0));
          if (Number.isFinite(egfr) && egfr > 0) giRatio = ((rec * conc) / 1000) / egfr;
        } else if (agent === 'gd_eob' || agent === 'gd_pico') {
          rec = w * 0.1; maxD = rec;
        } else {
          const mlKg = agent === 'gd_10' ? 0.1 : 0.2;
          rec = w * mlKg; maxD = rec * 3;
        }
      }
      const pct = hasW && maxD > 0 ? clamp(rec / maxD, 0, 1) : 0;
      const col = (Number.isFinite(egfr) && egfr < 30) ? '#ef4444' : ((Number.isFinite(giRatio) && giRatio > 1.0) ? '#f59e0b' : '#10b981');
      const gdDoseSub = agent === 'gd_eob' ? '0,025 mmol/kg' : (agent === 'gd_pico' ? '0,05 mmol/kg' : '0,1 mmol/kg');

      const body = `
        <text x="16" y="46" fill="#cbd5e1" font-size="6.8" font-family="monospace" font-weight="700">DOSE POR EXAME vs. LIMITE 24H</text>
        <rect x="16" y="54" width="212" height="22" rx="4" fill="#0d172a" stroke="#334155" stroke-width="0.9"/>
        ${hasW ? `<rect x="18" y="56" width="${Math.max(4, pct * 208).toFixed(1)}" height="18" rx="3" fill="${col}" opacity="0.78"/>` : ''}
        <text x="122" y="68" text-anchor="middle" fill="${hasW ? '#ffffff' : '#94a3b8'}" font-size="7.2" font-family="monospace" font-weight="700">${hasW ? fnum(rec, isIodo ? 0 : 1) + ' mL / Máx 24h: ' + fnum(maxD, isIodo ? 0 : 1) + ' mL' : 'Informe o peso (kg)'}</text>
        <!-- Bloco Seguranca Renal & Intervalo -->
        <rect x="16" y="92" width="100" height="54" rx="5" fill="#07101f" stroke="#1e293b"/>
        <text x="66" y="106" text-anchor="middle" fill="#94a3b8" font-size="6.1" font-family="monospace">RAZÃO gI / TFGe</text>
        <text x="66" y="126" text-anchor="middle" fill="${Number.isFinite(giRatio) ? (giRatio > 1 ? '#f59e0b' : '#10b981') : '#64748b'}" font-size="11" font-family="monospace" font-weight="700">${Number.isFinite(giRatio) ? fnum(giRatio, 2) : (isIodo ? '≤ 1,0' : 'Gd')}</text>
        <text x="66" y="139" text-anchor="middle" fill="#64748b" font-size="5.6" font-family="monospace">${isIodo ? 'Ideal ≤ 1,0' : gdDoseSub}</text>

        <rect x="128" y="92" width="100" height="54" rx="5" fill="#07101f" stroke="#1e293b"/>
        <text x="178" y="106" text-anchor="middle" fill="#94a3b8" font-size="6.1" font-family="monospace">INTERVALO 2ª DOSE</text>
        <text x="178" y="126" text-anchor="middle" fill="${Number.isFinite(egfr) && egfr < 30 ? '#ef4444' : '#38bdf8'}" font-size="10.5" font-family="monospace" font-weight="700">${Number.isFinite(egfr) && egfr < 30 ? (isIodo ? '≥ 48h' : '≥ 7 dias') : '≥ 4 horas'}</text>
        <text x="178" y="139" text-anchor="middle" fill="#64748b" font-size="5.6" font-family="monospace">CBR / ESUR 2025</text>
      `;

      paintCardSvg('cdPreview', `DOSAGEM · ${isIodo ? 'IODO (TC)' : 'GADOLÍNIO (RM)'}`, body, '',
        [
          `Volume: <b>${hasW ? fnum(rec, isIodo ? 0 : 1) + ' mL' : '—'}</b>`,
          `Teto 24h: <b>${hasW ? fnum(maxD, isIodo ? 0 : 1) + ' mL' : '—'}</b>`
        ],
        [
          '<strong>Relação gI / TFGe ≤ 1,0:</strong> reduz risco de nefropatia associada ao contraste iodado.',
          '<strong>Intervalo mínimo entre 2 injeções:</strong> ≥ 4h (TFGe &gt; 30) | ≥ 48h para iodo ou ≥ 7 dias para gadolínio (TFGe &lt; 30).'
        ]
      );
    }

    // =========================================================================
    // CONTRASTE 2: FUNÇÃO RENAL CKD-EPI 2021 (ESTADIAMENTO KDIGO G1–G5)
    // =========================================================================
    if (document.getElementById('ckdPreviewSvg')) {
      const cr = getNum('ckdCr'), age = getNum('ckdAge'), sex = document.getElementById('ckdSex')?.value || 'M';
      let egfr = NaN;
      if (Number.isFinite(cr) && Number.isFinite(age) && cr > 0 && age >= 18) {
        const kappa = sex === 'F' ? 0.7 : 0.9, alpha = sex === 'F' ? -0.241 : -0.302, mult = sex === 'F' ? 1.012 : 1.0;
        const r = cr / kappa;
        egfr = 142 * Math.pow(Math.min(r, 1), alpha) * Math.pow(Math.max(r, 1), -1.200) * Math.pow(0.9938, age) * mult;
      }
      const x0 = 16, bw = 212;
      const toX = (v) => x0 + clamp(v / 120, 0, 1) * bw;
      const col = !Number.isFinite(egfr) ? '#38bdf8' : (egfr < 30 ? '#ef4444' : (egfr < 45 ? '#f59e0b' : '#10b981'));

      const body = `
        <rect x="${x0}" y="54" width="${(toX(30) - x0).toFixed(1)}" height="22" rx="3" fill="#ef4444" opacity="0.38"/>
        <rect x="${toX(30).toFixed(1)}" y="54" width="${(toX(45) - toX(30)).toFixed(1)}" height="22" fill="#f59e0b" opacity="0.38"/>
        <rect x="${toX(45).toFixed(1)}" y="54" width="${(toX(120) - toX(45)).toFixed(1)}" height="22" rx="3" fill="#10b981" opacity="0.32"/>
        <rect x="${x0}" y="54" width="${bw}" height="22" rx="3" fill="none" stroke="#334155" stroke-width="0.9"/>
        ${[0, 15, 30, 45, 60, 90, 120].map(t => `<line x1="${toX(t).toFixed(1)}" y1="50" x2="${toX(t).toFixed(1)}" y2="80" stroke="#64748b" stroke-width="0.7"/>
          <text x="${toX(t).toFixed(1)}" y="91" text-anchor="middle" fill="#94a3b8" font-size="5.8" font-family="monospace">${t}</text>`).join('')}
        <text x="${toX(15).toFixed(1)}" y="68" text-anchor="middle" fill="#fca5a5" font-size="6.0" font-family="monospace" font-weight="700">G4/G5</text>
        <text x="${toX(37.5).toFixed(1)}" y="68" text-anchor="middle" fill="#fde68a" font-size="6.0" font-family="monospace" font-weight="700">G3b</text>
        <text x="${toX(82).toFixed(1)}" y="68" text-anchor="middle" fill="#6ee7b7" font-size="6.0" font-family="monospace" font-weight="700">G1–G3a (SEGURO)</text>

        <!-- Cartoes Iodo vs Gadolinio -->
        <rect x="16" y="104" width="100" height="48" rx="5" fill="#07101f" stroke="${Number.isFinite(egfr) && egfr < 30 ? '#ef4444' : '#1e293b'}"/>
        <text x="66" y="118" text-anchor="middle" fill="#94a3b8" font-size="6.1" font-family="monospace">IODO IV (ESUR)</text>
        <text x="66" y="136" text-anchor="middle" fill="${Number.isFinite(egfr) && egfr < 30 ? '#ef4444' : (Number.isFinite(egfr) && egfr < 45 ? '#f59e0b' : '#10b981')}" font-size="7.2" font-family="monospace" font-weight="700">${Number.isFinite(egfr) && egfr < 30 ? 'HIDRATAR / ALERTA' : 'SEGURO ROTINA'}</text>

        <rect x="128" y="104" width="100" height="48" rx="5" fill="#07101f" stroke="#1e293b"/>
        <text x="178" y="118" text-anchor="middle" fill="#94a3b8" font-size="6.1" font-family="monospace">GD GRUPO II (ACR)</text>
        <text x="178" y="136" text-anchor="middle" fill="#10b981" font-size="7.0" font-family="monospace" font-weight="700">MACROCÍCLICO OK</text>
      `;

      const ov = Number.isFinite(egfr)
        ? `<line x1="${toX(egfr).toFixed(1)}" y1="36" x2="${toX(egfr).toFixed(1)}" y2="80" stroke="${col}" stroke-width="2.2"/>
           <circle cx="${toX(egfr).toFixed(1)}" cy="65" r="4.5" fill="${col}" stroke="#ffffff" stroke-width="1.2"/>
           ${tagPill(clamp(toX(egfr), 58, 186), 31, `TFGe ${fnum(egfr, 1)}`, col, 'middle')}`
        : tagPill(toX(30), 34, 'Corte ESUR: 30 mL/min', '#ef4444', 'middle');

      paintCardSvg('ckdPreview', 'CKD-EPI 2021 · RISCO RENAL (KDIGO)', body, ov,
        [
          `TFGe: <b>${Number.isFinite(egfr) ? fnum(egfr, 1) + ' mL/min' : '—'}</b>`,
          `Corte Iodo IV: <b>&lt; 30 mL/min</b>`
        ],
        [
          '<strong>TFGe &gt; 30 (ESUR 2025 / ACR):</strong> sem necessidade de profilaxia para iodo IV ou suspensão de metformina.',
          '<strong>TFGe ≤ 30:</strong> hidratar se iodo IV, suspender metformina por 48h e usar Gadolínio Grupo II (macrocíclico / Gadopiclenol).'
        ]
      );
    }

    // =========================================================================
    // CONTRASTE 3: EXTRAVASAMENTO (VOLUME & MATRIZ DE ALARME)
    // =========================================================================
    if (document.getElementById('extPreviewSvg')) {
      const agent = document.getElementById('extAgent')?.value || 'iodo_baixa';
      const vol = getNum('extVol');
      const bolhas = document.getElementById('extBolhas')?.checked;
      const neuro = document.getElementById('extNeuro')?.checked;
      const perf = document.getElementById('extPerf')?.checked;
      const dorso = document.getElementById('extDorso')?.checked;
      const lim = agent === 'gadolinio' ? 20 : 100;
      const highV = Number.isFinite(vol) && vol >= lim;
      const alarm = bolhas || neuro || perf || highV;
      const col = alarm ? '#ef4444' : ((dorso || (Number.isFinite(vol) && vol >= 30)) ? '#f59e0b' : '#10b981');

      const pillBox = (x, y, lbl, active) => `
        <rect x="${x}" y="${y}" width="102" height="24" rx="4" fill="${active ? 'rgba(239,68,68,0.22)' : '#091120'}" stroke="${active ? '#ef4444' : '#1e293b'}" stroke-width="1"/>
        <circle cx="${x + 11}" cy="${y + 12}" r="3.2" fill="${active ? '#ef4444' : '#334155'}"/>
        <text x="${x + 20}" y="${y + 14.5}" fill="${active ? '#fca5a5' : '#94a3b8'}" font-size="6.4" font-family="monospace" font-weight="700">${lbl}</text>
      `;

      const pct = Number.isFinite(vol) && vol > 0 ? clamp(vol / (lim * 1.2), 0, 1) : 0.15;
      const body = `
        <text x="16" y="38" fill="#cbd5e1" font-size="6.4" font-family="monospace">VOLUME EXTRAVASADO (CORTE ALERTA ≥ ${lim} mL)</text>
        <rect x="16" y="44" width="212" height="16" rx="3" fill="#0c1526" stroke="#334155" stroke-width="0.8"/>
        <rect x="18" y="46" width="${Math.max(4, pct * 208).toFixed(1)}" height="12" rx="2" fill="${col}" opacity="0.82"/>
        <text x="122" y="55" text-anchor="middle" fill="#ffffff" font-size="6.8" font-family="monospace" font-weight="700">${Number.isFinite(vol) ? fnum(vol, 0) + ' mL' : 'Volume não informado'}</text>
        ${pillBox(16, 72, 'Bolhas / Necrose', bolhas)}
        ${pillBox(126, 72, 'Dor / Parestesia', neuro)}
        ${pillBox(16, 102, 'Perfusão / Tensão', perf)}
        ${pillBox(126, 102, 'Dorso Mão / Pé', dorso)}
      `;
      const ov = tagPill(122, 148, alarm ? 'ACIONAR AVALIAÇÃO CIRÚRGICA' : (dorso || (Number.isFinite(vol) && vol >= 30) ? 'OBSERVAÇÃO 30–60 MIN' : 'MANEJO CONSERVADOR LOCAL'), col, 'middle');

      paintCardSvg('extPreview', 'ACR / ESUR · TRIAGEM DE EXTRAVASAMENTO', body, ov,
        [
          `Agente: <b>${agent === 'gadolinio' ? 'Gadolínio (≥20mL)' : 'Iodo (≥100mL)'}</b>`,
          `Conduta: <b>${alarm ? 'Parecer Cirúrgico' : 'Elevação + Compressa'}</b>`
        ],
        [
          '<strong>Imediato:</strong> parar injeção, elevar membro acima do coração e aplicar compressa; reavaliar dor/perfusão.',
          '<strong>Critério ACR:</strong> a decisão por avaliação cirúrgica baseia-se prioritariamente em sinais clínicos (bolhas, parestesia, dor intensa, déficit de perfusão/tensão), mais do que no volume isolado.'
        ]
      );
    }

    // =========================================================================
    // CONTRASTE 4: ALGORITMO DE REAÇÕES AGUDAS (GRAVIDADE & 1ª LINHA)
    // =========================================================================
    if (document.getElementById('rxPreviewSvg')) {
      const type = document.getElementById('rxType')?.value || 'urticaria_leve';
      const isPed = document.getElementById('rxGroup')?.value === 'ped';
      const w = getNum('rxWeight');
      const hasW = Number.isFinite(w) && w > 0;

      const lvl = type === 'urticaria_leve' ? 1 : ((type === 'urticaria_mod' || type === 'hipotensao_bradi') ? 2 : 3);
      const col = lvl === 1 ? '#10b981' : (lvl === 2 ? '#f59e0b' : '#ef4444');
      const drugMap = {
        urticaria_leve: ['OBSERVAÇÃO · 20–30 min', 'Anti-H1 opcional se sintomático'],
        urticaria_mod:  ['DIFENIDRAMINA IV/VO', isPed && hasW ? `${fnum(Math.min(w, 50), 0)} mg + Corticoide IV` : '25–50 mg + Hidrocortisona IV'],
        broncoespasmo:  ['SALBUTAMOL + O₂', 'Se grave/refratário: Adrenalina IM'],
        edema_laringe:  ['ADRENALINA IM IMEDIATA', isPed && hasW ? `${fnum(Math.min(w * 0.01, 0.3), 2)} mg IM (vasto lateral)` : '0,3–0,5 mg IM (vasto lateral)'],
        hipotensao_bradi:['ELEVAR MMII + VOLUME IV', 'Se bradicardia refratária: Atropina IV'],
        anafilaxia:     ['ADRENALINA IM + VOLUME', isPed && hasW ? `${fnum(Math.min(w * 0.01, 0.3), 2)} mg IM + ${fnum(w * 20, 0)} mL SF` : '0,3–0,5 mg IM + 1000 mL SF rápido']
      };
      const [dMain, dSub] = drugMap[type] || drugMap.urticaria_leve;

      const stepBox = (x, title, active, c) => `
        <rect x="${x}" y="32" width="66" height="24" rx="4" fill="${active ? c : '#0c1526'}" opacity="${active ? '0.28' : '1'}" stroke="${active ? c : '#1e293b'}" stroke-width="${active ? '1.5' : '0.8'}"/>
        <text x="${x + 33}" y="46.5" text-anchor="middle" fill="${active ? '#ffffff' : '#64748b'}" font-size="6.4" font-family="monospace" font-weight="700">${title}</text>
      `;

      const body = `
        ${stepBox(14, '1. LEVE', lvl === 1, '#10b981')}
        ${stepBox(89, '2. MODERADA', lvl === 2, '#f59e0b')}
        ${stepBox(164, '3. EMERGÊNCIA', lvl === 3, '#ef4444')}
        <!-- Caixa de 1a Linha -->
        <rect x="14" y="70" width="216" height="62" rx="6" fill="#07101f" stroke="${col}" stroke-width="1.6"/>
        <text x="122" y="86" text-anchor="middle" fill="#94a3b8" font-size="6.1" font-family="monospace">CONDUTA / DROGA DE 1ª LINHA</text>
        <text x="122" y="105" text-anchor="middle" fill="${col}" font-size="9.5" font-family="monospace" font-weight="700">${dMain}</text>
        <text x="122" y="121" text-anchor="middle" fill="#e2e8f0" font-size="6.8" font-family="monospace">${dSub}</text>
      `;
      const ov = tagPill(122, 152, 'ABCDE: Parar infusão · Manter acesso · O₂', '#38bdf8', 'middle');

      paintCardSvg('rxPreview', 'ACR / ESUR · RESGATE EM REAÇÃO AGUDA', body, ov,
        [
          `Gravidade: <b>${lvl === 1 ? 'Leve' : (lvl === 2 ? 'Moderada' : 'EMERGÊNCIA')}</b>`,
          `1ª Linha: <b>${dMain}</b>`
        ],
        [
          '<strong>Anafilaxia / Edema laríngeo:</strong> Adrenalina 1:1.000 IM no vasto lateral da coxa é a 1ª linha imediata (não atrasar).',
          '<strong>Vasovagal vs. Anafilaxia:</strong> bradicardia + palidez = vasovagal (MMII + SF + Atropina); taquicardia + urticária/estridor = anafilaxia (Adrenalina IM).'
        ]
      );
    }

    // =========================================================================
    // CONTRASTE 5: LINHA DO TEMPO DE PRÉ-MEDICAÇÃO & METFORMINA
    // =========================================================================
    if (document.getElementById('premedPreviewSvg')) {
      const sc = document.getElementById('pmScenario')?.value || 'eletiva';
      let nodes = [], col = '#f59e0b', subtitle = '';
      if (sc === 'eletiva') {
        col = '#f59e0b'; subtitle = 'Eletivo 13h · Prednisona 50mg + Anti-H1';
        nodes = [
          { x: 28,  t: '-13h', l: 'Pred 50mg' },
          { x: 92,  t: '-7h',  l: 'Pred 50mg' },
          { x: 156, t: '-1h',  l: 'Pred+Dif.' },
          { x: 216, t: '0h',   l: 'EXAME' }
        ];
      } else if (sc === 'urgencia') {
        col = '#ef4444'; subtitle = 'Urgência 5h · Hidrocortisona 200mg IV';
        nodes = [
          { x: 42,  t: '-5h', l: 'Hidro 200IV' },
          { x: 122, t: '-1h', l: 'Hidro+Dif.' },
          { x: 204, t: '0h',  l: 'EXAME' }
        ];
      } else if (sc === 'met_ok') {
        col = '#10b981'; subtitle = 'TFGe ≥ 30 (sem IRA) · Manter Metformina';
        nodes = [
          { x: 48,  t: 'Antes', l: 'Manter' },
          { x: 122, t: '0h',    l: 'EXAME' },
          { x: 196, t: 'Após',  l: 'Manter' }
        ];
      } else {
        col = '#ef4444'; subtitle = 'TFGe < 30 / IRA · Suspender 48h';
        nodes = [
          { x: 42,  t: '0h',   l: 'Suspender' },
          { x: 122, t: '+48h', l: 'Checar Cr' },
          { x: 202, t: 'OK',   l: 'Reintroduzir' }
        ];
      }

      const body = `
        <line x1="28" y1="86" x2="216" y2="86" stroke="${col}" stroke-width="2.2"/>
        ${nodes.map(n => `
          <circle cx="${n.x}" cy="86" r="6" fill="#040812" stroke="${col}" stroke-width="2.2"/>
          <text x="${n.x}" y="68" text-anchor="middle" fill="${col}" font-size="7.4" font-family="monospace" font-weight="700">${n.t}</text>
          <text x="${n.x}" y="106" text-anchor="middle" fill="#e2e8f0" font-size="6.4" font-family="monospace">${n.l}</text>
        `).join('')}
      `;
      const ov = tagPill(122, 144, subtitle, col, 'middle');

      paintCardSvg('premedPreview', 'ACR / ESUR · LINHA DO TEMPO DE PREPARO', body, ov,
        [
          `Protocolo: <b>${sc === 'eletiva' ? 'Eletivo 13h' : (sc === 'urgencia' ? 'Urgência 5h' : (sc === 'met_ok' ? 'Manter Metformina' : 'Suspender 48h'))}</b>`
        ],
        [
          '<strong>Pré-medicação:</strong> não elimina 100% o risco (reações <em>breakthrough</em>) — trocar o agente de contraste é mais eficaz que apenas pré-medicar.',
          '<strong>Metformina (ESUR v10):</strong> manter se TFGe ≥ 30 sem IRA; suspender por 48h e rechecar função renal se TFGe &lt; 30 ou IRA.'
        ]
      );
    }
  }

  window.renderRealisticGeralContraste = renderRealisticGeralContraste;
})();
