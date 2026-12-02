/* ==========================================================================
   RADREF — PLACAS RADIOLÓGICAS REALISTAS (NEURO: TC / RM / ANGIO-TC)
   Combina imagens realistas de exame (640x480) + camada SVG interativa PACS.
   ========================================================================== */
(function initRealisticNeuroModule() {
  const V = '?v=9';
  const NEURO_IMG = {
    aspects:      'assets/exams/neuro/aspects_ct.jpg' + V,
    aspectsSupra: 'assets/exams/neuro/aspects_supra_ct_v2.jpg' + V,
    nascet:       'assets/exams/neuro/nascet_cta.jpg' + V,
    evans:        'assets/exams/neuro/evans_ct.jpg' + V,
    abc2:         'assets/exams/neuro/abc2_ct.jpg' + V,
    fazekas:      'assets/exams/neuro/fazekas_flair.jpg' + V,
    mta:          (g) => `assets/exams/neuro/mta_${Math.max(0, Math.min(4, g))}.jpg${V}`,
    fisher:       (key) => `assets/exams/neuro/fisher_${key}.jpg${V}`,
    nirads:       'assets/exams/neuro/nirads_neck_ct.jpg' + V
  };

  function buildRealisticPlateSvg(prefix, imgMarkup, modLabel, overlaySvg, defsExtra = '') {
    const ruler = `<g stroke="#64748b" stroke-width="0.7" opacity="0.6">
      <line x1="236" y1="26" x2="241" y2="26"/><line x1="238" y1="46" x2="241" y2="46"/>
      <line x1="236" y1="66" x2="241" y2="66"/><line x1="238" y1="86" x2="241" y2="86"/>
      <line x1="236" y1="106" x2="241" y2="106"/><line x1="238" y1="126" x2="241" y2="126"/>
      <line x1="236" y1="146" x2="241" y2="146"/>
    </g>`;
    return `<svg viewBox="0 0 244 168" xmlns="http://www.w3.org/2000/svg" class="pacs-realistic-svg" data-prefix="${prefix}">
      <defs>
        <filter id="glow_${prefix}" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="2.0" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="soft_${prefix}" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.8"/>
        </filter>
        <filter id="ctBlood_${prefix}" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="1.4" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        ${defsExtra}
      </defs>
      <rect width="244" height="168" fill="#000000"/>
      ${imgMarkup}
      <g class="pacs-overlay-layer">${overlaySvg}</g>
      ${ruler}
      <rect x="4" y="4" width="${Math.min(196, modLabel.length * 4.7 + 12)}" height="14" rx="3" fill="rgba(2,6,14,0.80)"/>
      <text x="9" y="13.5" fill="#94a3b8" font-size="7.2" font-family="monospace" font-weight="700">${modLabel}</text>
    </svg>`;
  }

  function paintRealisticExam(prefix, imgSrcOrMarkup, modLabel, overlaySvg, chips, steps, defsExtra = '', isRawMarkup = false) {
    const svgBox = document.getElementById(prefix + 'Svg');
    const chipsBox = document.getElementById(prefix + 'Chips');
    if (!svgBox) return;

    const imgMarkup = isRawMarkup
      ? imgSrcOrMarkup
      : `<image href="${imgSrcOrMarkup}" x="10" y="0" width="224" height="168" preserveAspectRatio="xMidYMid meet"/>`;

    svgBox.innerHTML = buildRealisticPlateSvg(prefix, imgMarkup, modLabel, overlaySvg, defsExtra);
    svgBox.classList.add('pacs-zoomable');
    svgBox.title = 'Clique para ampliar em tela cheia';

    if (chipsBox && Array.isArray(chips)) {
      chipsBox.innerHTML = chips.map(c => `<span class="usg-chip">${c}</span>`).join('');
    }

    const wrap = svgBox.closest('.usg-preview-wrap');
    if (wrap) {
      const legend = wrap.querySelector('.usg-legend');
      if (legend && Array.isArray(steps) && steps.length) {
        let howto = legend.querySelector('.msk-howto');
        if (!howto) {
          howto = document.createElement('div');
          howto.className = 'msk-howto';
          legend.appendChild(howto);
        }
        howto.innerHTML = steps.map(s => `<div>• ${s}</div>`).join('');
      }
      let ctrl = wrap.querySelector('.pacs-mini-controls');
      if (!ctrl && legend) {
        ctrl = document.createElement('div');
        ctrl.className = 'pacs-mini-controls';
        ctrl.innerHTML = `
          <button type="button" class="pacs-mini-btn" data-action="toggle-overlay">🎯 Ocultar marcações</button>
          <button type="button" class="pacs-mini-btn" data-action="zoom-exam">🔍 Ampliar</button>
        `;
        legend.appendChild(ctrl);
      }
    }
  }

  function renderRealisticNeuroExams() {
    // =======================================================================
    // 1. MTA — RM Coronal T1 REALISTA (Placas anatômicas mta_0..4 sem círculos)
    // =======================================================================
    if (document.getElementById('mtaPreviewSvg')) {
      const g = parseInt(document.getElementById('mtaGrade')?.value || '1', 10);
      const side = document.getElementById('mtaSide')?.value || 'bilateral simétrica';
      const gRight = side.includes('esquerda') ? Math.max(0, g - 1) : g;
      const gLeft  = side.includes('direita')  ? Math.max(0, g - 1) : g;
      const colFor = (lvl) => lvl <= 1 ? '#10b981' : (lvl === 2 ? '#f59e0b' : '#ef4444');

      // Compoe hemisferio D (esquerda da tela) e E (direita da tela) com sua placa anatomica real correspondente!
      const defs = `
        <clipPath id="mtaClipR"><rect x="10" y="0" width="112" height="168"/></clipPath>
        <clipPath id="mtaClipL"><rect x="122" y="0" width="112" height="168"/></clipPath>
      `;
      const imgMarkup = (gRight === gLeft)
        ? `<image href="${NEURO_IMG.mta(g)}" x="10" y="0" width="224" height="168" preserveAspectRatio="xMidYMid meet"/>`
        : `<image href="${NEURO_IMG.mta(gRight)}" x="10" y="0" width="224" height="168" preserveAspectRatio="xMidYMid meet" clip-path="url(#mtaClipR)"/>
           <image href="${NEURO_IMG.mta(gLeft)}"  x="10" y="0" width="224" height="168" preserveAspectRatio="xMidYMid meet" clip-path="url(#mtaClipL)"/>`;

      // Ponteiros sutis estilo PACS (sem circulos coloridos cobrindo a anatomia!)
      const ov = `
        <text x="16" y="34" fill="#cbd5e1" font-size="8.5" font-family="monospace" font-weight="700">D</text>
        <text x="222" y="34" fill="#cbd5e1" font-size="8.5" font-family="monospace" font-weight="700">E</text>
        ${gRight !== gLeft ? `
          <text x="16" y="45" fill="${colFor(gRight)}" font-size="6.6" font-family="monospace" font-weight="700">MTA ${gRight}</text>
          <text x="206" y="45" fill="${colFor(gLeft)}" font-size="6.6" font-family="monospace" font-weight="700">MTA ${gLeft}</text>
        ` : ''}
        <!-- Setas discretas apontando fissura coroideia, corno temporal e hipocampo -->
        <g stroke-width="0.9" fill="none" opacity="0.92">
          <!-- Fissura coroideia (apontando lado D) -->
          <path d="M40,93 L86,102" stroke="#38bdf8"/>
          <circle cx="88" cy="102.5" r="1.4" fill="#38bdf8"/>
          <rect x="4" y="86" width="40" height="10" rx="2" fill="rgba(2,6,14,0.82)"/>
          <text x="24" y="93" text-anchor="middle" fill="#7dd3fc" font-size="5.6" font-family="monospace">F. coroid.</text>
          <!-- Corno temporal (apontando lado E) -->
          <path d="M202,94 L164,106" stroke="#fbbf24"/>
          <circle cx="162" cy="106.5" r="1.4" fill="#fbbf24"/>
          <rect x="196" y="86" width="44" height="10" rx="2" fill="rgba(2,6,14,0.82)"/>
          <text x="218" y="93" text-anchor="middle" fill="#fde68a" font-size="5.6" font-family="monospace">Corno temp.</text>
          <!-- Hipocampo (apontando lado E inferior) -->
          <path d="M196,126 L154,112" stroke="${colFor(gLeft)}"/>
          <circle cx="152" cy="111.5" r="1.4" fill="${colFor(gLeft)}"/>
          <rect x="194" y="121" width="44" height="10" rx="2" fill="rgba(2,6,14,0.82)"/>
          <text x="216" y="128" text-anchor="middle" fill="${colFor(gLeft)}" font-size="5.6" font-family="monospace">Hipocampo</text>
        </g>
        <text x="122" y="135" text-anchor="middle" fill="#cbd5e1" font-size="6.4" font-family="monospace" font-weight="700" opacity="0.82">PONTE</text>
        <rect x="34" y="152" width="176" height="12" rx="3" fill="rgba(2,6,14,0.84)"/>
        <text x="122" y="160.5" text-anchor="middle" fill="${colFor(g)}" font-size="6.6" font-family="monospace" font-weight="700">
          ${g === 0 ? 'NORMAL · FISSURA E CORNO ESTREITOS' :
            g === 1 ? 'MTA 1 · ALARG. LEVE DA FISSURA COROIDEIA' :
            g === 2 ? 'MTA 2 · ABRE CORNO TEMP. + ↓ LEVE HIPOCAMPO' :
            g === 3 ? 'MTA 3 · ATROFIA HIPOCAMPAL MODERADA' :
                      'MTA 4 · ATROFIA ACENTUADA + CORNO DILATADO'}
        </text>
      `;

      paintRealisticExam(
        'mtaPreview', imgMarkup, `RM CORONAL T1 · MTA ${g}/4`, ov,
        [
          `MTA: <b>Grau ${g}/4</b>`,
          `Fissura: <b>${g === 0 ? 'Normal' : (g === 1 ? 'Alarg. leve' : 'Alargada')}</b>`,
          `Corno Temp.: <b>${g <= 1 ? 'Normal' : (g === 2 ? 'Leve' : 'Alargado')}</b>`,
          `Hipocampo: <b>${g <= 1 ? 'Preservado' : (g === 2 ? '↓ Discreta' : (g === 3 ? '↓ Moderada' : '↓ Acentuada'))}</b>`
        ],
        [
          '<strong>Plano:</strong> RM Coronal T1 perpendicular ao eixo do tronco, passando pela <strong>ponte anterior</strong>.',
          '<strong>Alterações morfológicas:</strong> <b>0</b> = normal; <b>1</b> = alarga só a fissura coroideia; <b>2</b> = abre corno temporal + ↓ leve da altura hipocampal; <b>3–4</b> = redução progressiva acentuada do hipocampo com dilatação ex-vacuo.'
        ],
        defs,
        true
      );
    }

    // =======================================================================
    // 2. FAZEKAS — RM Axial FLAIR (Periventricular fazPeri + Profunda fazDeep)
    // =======================================================================
    if (document.getElementById('fazPreviewSvg')) {
      const pv = parseInt(document.getElementById('fazPeri')?.value || '0', 10);
      const dwm = parseInt(document.getElementById('fazDeep')?.value || '0', 10);
      const maxG = Math.max(pv, dwm);
      const col = maxG <= 1 ? '#10b981' : (maxG === 2 ? '#f59e0b' : '#ef4444');

      let pvSvg = '';
      if (pv === 1) {
        pvSvg = `
          <ellipse cx="107" cy="51" rx="6.5" ry="3.2" fill="#ffffff" opacity="0.92" filter="url(#glow_fazPreview)"/>
          <ellipse cx="137" cy="51" rx="6.5" ry="3.2" fill="#ffffff" opacity="0.92" filter="url(#glow_fazPreview)"/>
          <ellipse cx="104" cy="112" rx="5.5" ry="3" fill="#ffffff" opacity="0.88" filter="url(#glow_fazPreview)"/>
          <ellipse cx="140" cy="112" rx="5.5" ry="3" fill="#ffffff" opacity="0.88" filter="url(#glow_fazPreview)"/>
        `;
      } else if (pv === 2) {
        pvSvg = `
          <path d="M108,49 C101,56 100,92 103,114" fill="none" stroke="#ffffff" stroke-width="6.5" stroke-linecap="round" opacity="0.9" filter="url(#soft_fazPreview)"/>
          <path d="M136,49 C143,56 144,92 141,114" fill="none" stroke="#ffffff" stroke-width="6.5" stroke-linecap="round" opacity="0.9" filter="url(#soft_fazPreview)"/>
          <ellipse cx="107" cy="50" rx="8" ry="4.5" fill="#ffffff" opacity="0.92" filter="url(#soft_fazPreview)"/>
          <ellipse cx="137" cy="50" rx="8" ry="4.5" fill="#ffffff" opacity="0.92" filter="url(#soft_fazPreview)"/>
        `;
      } else if (pv >= 3) {
        pvSvg = `
          <path d="M107,46 C89,55 85,96 101,118" fill="none" stroke="#ffffff" stroke-width="13" stroke-linecap="round" opacity="0.95" filter="url(#soft_fazPreview)"/>
          <path d="M137,46 C155,55 159,96 143,118" fill="none" stroke="#ffffff" stroke-width="13" stroke-linecap="round" opacity="0.95" filter="url(#soft_fazPreview)"/>
          <ellipse cx="96" cy="52" rx="13" ry="8" fill="#ffffff" opacity="0.85" filter="url(#soft_fazPreview)"/>
          <ellipse cx="148" cy="52" rx="13" ry="8" fill="#ffffff" opacity="0.85" filter="url(#soft_fazPreview)"/>
          <ellipse cx="97" cy="112" rx="11" ry="7" fill="#ffffff" opacity="0.82" filter="url(#soft_fazPreview)"/>
          <ellipse cx="147" cy="112" rx="11" ry="7" fill="#ffffff" opacity="0.82" filter="url(#soft_fazPreview)"/>
        `;
      }

      let dwmSvg = '';
      if (dwm === 1) {
        dwmSvg = `
          <circle cx="84" cy="64" r="2.6" fill="#fef08a" opacity="0.92" filter="url(#glow_fazPreview)"/>
          <circle cx="160" cy="74" r="2.8" fill="#fef08a" opacity="0.92" filter="url(#glow_fazPreview)"/>
          <circle cx="88" cy="100" r="2.4" fill="#fef08a" opacity="0.88" filter="url(#glow_fazPreview)"/>
          <circle cx="154" cy="104" r="2.2" fill="#fef08a" opacity="0.88" filter="url(#glow_fazPreview)"/>
        `;
      } else if (dwm === 2) {
        dwmSvg = `
          <ellipse cx="83" cy="68" rx="6.5" ry="4.5" fill="#fef08a" opacity="0.9" filter="url(#soft_fazPreview)"/>
          <ellipse cx="161" cy="72" rx="7" ry="4.8" fill="#fef08a" opacity="0.9" filter="url(#soft_fazPreview)"/>
          <ellipse cx="86" cy="99" rx="5.5" ry="4" fill="#fef08a" opacity="0.88" filter="url(#soft_fazPreview)"/>
          <ellipse cx="157" cy="101" rx="6" ry="4" fill="#fef08a" opacity="0.88" filter="url(#soft_fazPreview)"/>
        `;
      } else if (dwm >= 3) {
        dwmSvg = `
          <ellipse cx="82" cy="80" rx="13" ry="22" fill="#fef08a" opacity="0.86" filter="url(#soft_fazPreview)"/>
          <ellipse cx="162" cy="80" rx="13" ry="22" fill="#fef08a" opacity="0.86" filter="url(#soft_fazPreview)"/>
        `;
      }

      const ov = `
        <g style="mix-blend-mode:screen;">${pvSvg}${dwmSvg}</g>
        <text x="16" y="34" fill="#cbd5e1" font-size="8.5" font-family="monospace" font-weight="700">D</text>
        <text x="222" y="34" fill="#cbd5e1" font-size="8.5" font-family="monospace" font-weight="700">E</text>
        <rect x="46" y="150" width="152" height="13" rx="3" fill="rgba(2,6,14,0.82)"/>
        <text x="122" y="159" text-anchor="middle" fill="${col}" font-size="7" font-family="monospace" font-weight="700">
          PV: ${pv}/3 · SB Profunda: ${dwm}/3
        </text>
      `;

      paintRealisticExam(
        'fazPreview', NEURO_IMG.fazekas, `RM AXIAL FLAIR · FAZEKAS ${maxG}`, ov,
        [`Periventricular: <b>Grau ${pv}</b>`, `SB Profunda: <b>Grau ${dwm}</b>`, `Global: <b>Fazekas ${maxG}</b>`],
        [
          '<strong>Sequência:</strong> RM Axial FLAIR (líquor escuro; lesões de gliose/microangiopatia ficam hiperintensas).',
          '<strong>Graus:</strong> <b>1</b> = caps/focos puntiformes; <b>2</b> = halo liso / início de confluência; <b>3</b> = grandes áreas confluentes.'
        ]
      );
    }

    // =======================================================================
    // 3. ASPECTS — 2 Cortes Axiais de TC: Ganglionar + Supraganglionar (TC v2)
    // =======================================================================
    if (document.getElementById('aspPreviewSvg')) {
      const sideVal = document.getElementById('aspSide')?.value || 'esquerdo';
      const isLeftHem = sideVal === 'esquerdo';
      const checkedCodes = new Set(
        Array.from(document.querySelectorAll('.asp-chk:checked')).map(el => (el.value || '').split(' ')[0].trim().toUpperCase())
      );
      const has = (code) => checkedCodes.has(code);
      const score = Math.max(0, 10 - checkedCodes.size);
      const mx = (cx, dx) => isLeftHem ? (cx + dx) : (cx - dx);

      const gangRegions = [
        { k: 'C',  dx: 13, y: 66,  rx: 6.5, ry: 8.5 },
        { k: 'L',  dx: 26, y: 82,  rx: 8.5, ry: 12.5 },
        { k: 'IC', dx: 15, y: 83,  rx: 4.2, ry: 8.5 },
        { k: 'I',  dx: 38, y: 82,  rx: 4.2, ry: 13.5 },
        { k: 'M1', dx: 46, y: 49,  rx: 12,  ry: 8.5 },
        { k: 'M2', dx: 52, y: 82,  rx: 9.5, ry: 14.5 },
        { k: 'M3', dx: 45, y: 117, rx: 12,  ry: 9.5 }
      ];

      const supraRegions = [
        { k: 'M4', dx: 44, y: 50,  rx: 13,  ry: 10 },
        { k: 'M5', dx: 52, y: 84,  rx: 11,  ry: 16 },
        { k: 'M6', dx: 44, y: 120, rx: 13,  ry: 10.5 }
      ];

      const drawRegions = (list, cx) => list.map(r => {
        const aff = has(r.k);
        const x = mx(cx, r.dx);
        return `
          <ellipse cx="${x}" cy="${r.y}" rx="${r.rx}" ry="${r.ry}"
            fill="${aff ? 'rgba(239,68,68,0.52)' : 'rgba(56,189,248,0.16)'}"
            stroke="${aff ? '#ef4444' : '#38bdf8'}" stroke-width="${aff ? 1.8 : 0.95}" stroke-dasharray="${aff ? 'none' : '2.2 1.5'}"/>
          <text x="${x}" y="${r.y + 2.6}" text-anchor="middle" fill="${aff ? '#fee2e2' : '#e0f2fe'}" font-size="7.2" font-family="monospace" font-weight="700">${r.k}</text>
        `;
      }).join('');

      const dualSvg = `<svg viewBox="0 0 460 186" xmlns="http://www.w3.org/2000/svg" class="pacs-realistic-svg pacs-dual-svg" data-prefix="aspPreview">
        <rect width="460" height="186" fill="#000000"/>
        <image href="${NEURO_IMG.aspects}" x="4" y="6" width="224" height="168" preserveAspectRatio="xMidYMid meet"/>
        <line x1="230" y1="6" x2="230" y2="180" stroke="#1e293b" stroke-width="1.5"/>
        <image href="${NEURO_IMG.aspectsSupra}" x="232" y="6" width="224" height="168" preserveAspectRatio="xMidYMid meet"/>

        <g class="pacs-overlay-layer">
          ${drawRegions(gangRegions, 116)}
          ${drawRegions(supraRegions, 344)}
          <text x="12" y="34" fill="#cbd5e1" font-size="8.5" font-family="monospace" font-weight="700">D</text>
          <text x="216" y="34" fill="#cbd5e1" font-size="8.5" font-family="monospace" font-weight="700">E</text>
          <text x="240" y="34" fill="#cbd5e1" font-size="8.5" font-family="monospace" font-weight="700">D</text>
          <text x="444" y="34" fill="#cbd5e1" font-size="8.5" font-family="monospace" font-weight="700">E</text>
        </g>

        <rect x="6" y="5" width="166" height="14" rx="3" fill="rgba(2,6,14,0.84)"/>
        <text x="11" y="14.5" fill="#94a3b8" font-size="7.2" font-family="monospace" font-weight="700">TC GANGLIONAR (C·L·IC·I·M1–M3)</text>

        <rect x="236" y="5" width="156" height="14" rx="3" fill="rgba(2,6,14,0.84)"/>
        <text x="241" y="14.5" fill="#94a3b8" font-size="7.2" font-family="monospace" font-weight="700">TC SUPRAGANGLIONAR (M4–M6)</text>

        <rect x="118" y="169" width="224" height="14" rx="3" fill="rgba(2,6,14,0.88)"/>
        <text x="230" y="178.5" text-anchor="middle" fill="${score >= 6 ? '#38bdf8' : '#ef4444'}" font-size="7.6" font-family="monospace" font-weight="700">
          ASPECTS ${score}/10 · HEMISFÉRIO ${isLeftHem ? 'ESQUERDO' : 'DIREITO'}
        </text>
      </svg>`;

      const svgBox = document.getElementById('aspPreviewSvg');
      const chipsBox = document.getElementById('aspPreviewChips');
      svgBox.innerHTML = dualSvg;
      svgBox.classList.add('pacs-zoomable', 'pacs-dual-plate');
      svgBox.title = 'Clique para ampliar os 2 cortes ASPECTS';

      const gangAff = ['C','L','IC','I','M1','M2','M3'].filter(has).length;
      const supraAff = ['M4','M5','M6'].filter(has).length;
      if (chipsBox) {
        chipsBox.innerHTML = [
          `ASPECTS: <b>${score}/10</b>`,
          `Ganglionar: <b>${gangAff}/7</b>`,
          `Supraganglionar: <b>${supraAff}/3</b>`
        ].map(c => `<span class="usg-chip">${c}</span>`).join('');
      }
      const wrap = svgBox.closest('.usg-preview-wrap');
      if (wrap) {
        wrap.classList.add('pacs-dual-wrap');
        const legend = wrap.querySelector('.usg-legend');
        if (legend) {
          let howto = legend.querySelector('.msk-howto');
          if (!howto) { howto = document.createElement('div'); howto.className = 'msk-howto'; legend.appendChild(howto); }
          howto.innerHTML = [
            '<div>• <strong>Corte Inferior (TC Ganglionar):</strong> núcleos da base (<b>C</b>, <b>L</b>), cápsula interna (<b>IC</b>), ínsula (<b>I</b>) e córtex <b>M1–M3</b>.</div>',
            '<div>• <strong>Corte Superior (TC Supraganglionar):</strong> acima dos núcleos da base (corpos dos ventrículos laterais), avalia <b>M4–M6</b>.</div>'
          ].join('');
          let ctrl = legend.querySelector('.pacs-mini-controls');
          if (!ctrl) {
            ctrl = document.createElement('div');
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

    // =======================================================================
    // 4. ÍNDICE DE EVANS — TC Crânio Axial (evFront / evBip)
    // =======================================================================
    if (document.getElementById('evPreviewSvg')) {
      const a = num('evFront'), b = num('evBip');
      const ratio = (Number.isFinite(a) && Number.isFinite(b) && b > 0) ? (a / b) : null;
      const abn = ratio !== null && ratio > 0.30;
      const col = ratio === null ? '#38bdf8' : (abn ? '#ef4444' : '#10b981');

      const ov = `
        <line x1="103" y1="54" x2="141" y2="54" stroke="#38bdf8" stroke-width="2"/>
        <line x1="103" y1="49" x2="103" y2="59" stroke="#38bdf8" stroke-width="1.6"/>
        <line x1="141" y1="49" x2="141" y2="59" stroke="#38bdf8" stroke-width="1.6"/>
        <rect x="115" y="38" width="14" height="11" rx="2" fill="rgba(2,6,14,0.85)"/>
        <text x="122" y="46" text-anchor="middle" fill="#38bdf8" font-size="7.5" font-family="monospace" font-weight="700">A</text>
        <line x1="69" y1="86" x2="175" y2="86" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="4 2"/>
        <line x1="69" y1="80" x2="69" y2="92" stroke="#fbbf24" stroke-width="1.6"/>
        <line x1="175" y1="80" x2="175" y2="92" stroke="#fbbf24" stroke-width="1.6"/>
        <rect x="115" y="90" width="14" height="11" rx="2" fill="rgba(2,6,14,0.85)"/>
        <text x="122" y="98" text-anchor="middle" fill="#fbbf24" font-size="7.5" font-family="monospace" font-weight="700">B</text>
        <rect x="52" y="150" width="140" height="13" rx="3" fill="rgba(2,6,14,0.82)"/>
        <text x="122" y="159" text-anchor="middle" fill="${col}" font-size="7.2" font-family="monospace" font-weight="700">
          ${ratio !== null ? `EVANS = ${fmt(ratio, 2)} (${abn ? '> 0,30' : '≤ 0,30'})` : 'EVANS = A / B (LIMITE > 0,30)'}
        </text>
      `;

      paintRealisticExam(
        'evPreview', NEURO_IMG.evans, 'TC AXIAL · ÍNDICE DE EVANS', ov,
        [`A (Cornos): <b>${Number.isFinite(a) ? fmt(a, 1) + ' mm' : '—'}</b>`, `B (Tábua int.): <b>${Number.isFinite(b) ? fmt(b, 1) + ' mm' : '—'}</b>`, `A/B: <b>${ratio !== null ? fmt(ratio, 2) : '—'}</b>`],
        [
          '<strong>A (azul):</strong> maior distância entre as bordas externas dos cornos frontais dos ventrículos laterais.',
          '<strong>B (âmbar):</strong> maior diâmetro interno da tábua óssea craniana no mesmo corte axial.'
        ]
      );
    }

    // =======================================================================
    // 5. ABC/2 HEMATOMA — TC Crânio Axial (abcA, abcB, abcC)
    // =======================================================================
    if (document.getElementById('abcPreviewSvg')) {
      const a = num('abcA'), b = num('abcB'), c = num('abcC');
      const vol = (Number.isFinite(a) && Number.isFinite(b) && Number.isFinite(c) && a > 0 && b > 0 && c > 0) ? (a * b * c) / 2 : null;
      const col = vol === null ? '#38bdf8' : (vol >= 30 ? '#ef4444' : '#f59e0b');

      const ov = `
        <line x1="141" y1="64" x2="149" y2="91" stroke="#38bdf8" stroke-width="2"/>
        <circle cx="141" cy="64" r="2" fill="#38bdf8"/><circle cx="149" cy="91" r="2" fill="#38bdf8"/>
        <rect x="152" y="61" width="13" height="10" rx="2" fill="rgba(2,6,14,0.85)"/>
        <text x="158.5" y="68.5" text-anchor="middle" fill="#38bdf8" font-size="7" font-family="monospace" font-weight="700">A</text>
        <line x1="135" y1="80" x2="155" y2="75" stroke="#fbbf24" stroke-width="2"/>
        <circle cx="135" cy="80" r="2" fill="#fbbf24"/><circle cx="155" cy="75" r="2" fill="#fbbf24"/>
        <rect x="158" y="75" width="13" height="10" rx="2" fill="rgba(2,6,14,0.85)"/>
        <text x="164.5" y="82.5" text-anchor="middle" fill="#fbbf24" font-size="7" font-family="monospace" font-weight="700">B</text>
        <rect x="44" y="150" width="156" height="13" rx="3" fill="rgba(2,6,14,0.82)"/>
        <text x="122" y="159" text-anchor="middle" fill="${col}" font-size="7.2" font-family="monospace" font-weight="700">
          ${vol !== null ? `VOLUME ≈ ${fmt(vol, 1)} mL (A×B×C / 2)` : 'A (MAIOR) × B (90°) × C (ALTURA) / 2'}
        </text>
      `;

      paintRealisticExam(
        'abcPreview', NEURO_IMG.abc2, 'TC AXIAL · HEMATOMA ABC/2', ov,
        [`A: <b>${Number.isFinite(a) ? fmt(a, 1) + ' cm' : '—'}</b>`, `B: <b>${Number.isFinite(b) ? fmt(b, 1) + ' cm' : '—'}</b>`, `Vol: <b>${vol !== null ? fmt(vol, 1) + ' mL' : '—'}</b>`],
        [
          '<strong>A (azul) e B (âmbar):</strong> maior diâmetro do hematoma no corte axial de maior área e maior diâmetro perpendicular a ele.',
          '<strong>C:</strong> altura craniocaudal (nº de cortes × espessura; cortes com 25–75% da área contam 0,5).'
        ]
      );
    }

    // =======================================================================
    // 6. NASCET — Angio-TC Carótida MIP Sagital (nasEst / nasDist)
    // =======================================================================
    if (document.getElementById('nasPreviewSvg')) {
      const res = num('nasEst'), dist = num('nasDist');
      const pct = (Number.isFinite(res) && Number.isFinite(dist) && dist > 0) ? Math.max(0, Math.min(100, (1 - res / dist) * 100)) : null;
      const col = pct === null ? '#38bdf8' : (pct >= 70 ? '#ef4444' : (pct >= 50 ? '#f59e0b' : '#10b981'));

      const ov = `
        <line x1="117" y1="34" x2="129" y2="34" stroke="#38bdf8" stroke-width="2"/>
        <line x1="117" y1="30" x2="117" y2="38" stroke="#38bdf8" stroke-width="1.4"/>
        <line x1="129" y1="30" x2="129" y2="38" stroke="#38bdf8" stroke-width="1.4"/>
        <rect x="134" y="28" width="66" height="12" rx="2" fill="rgba(2,6,14,0.85)"/>
        <text x="138" y="36.5" fill="#38bdf8" font-size="6.8" font-family="monospace" font-weight="700">B: ACI distal</text>
        <line x1="118" y1="62" x2="124" y2="62" stroke="#ef4444" stroke-width="2.2"/>
        <circle cx="121" cy="62" r="9" fill="none" stroke="#ef4444" stroke-width="1.2" stroke-dasharray="2 2"/>
        <rect x="134" y="56" width="66" height="12" rx="2" fill="rgba(2,6,14,0.85)"/>
        <text x="138" y="64.5" fill="#fca5a5" font-size="6.8" font-family="monospace" font-weight="700">A: Estenose</text>
        <rect x="64" y="68" width="26" height="11" rx="2" fill="rgba(2,6,14,0.82)"/>
        <text x="77" y="76" text-anchor="middle" fill="#94a3b8" font-size="6.6" font-family="monospace">ACE</text>
        <rect x="40" y="150" width="164" height="13" rx="3" fill="rgba(2,6,14,0.82)"/>
        <text x="122" y="159" text-anchor="middle" fill="${col}" font-size="7.2" font-family="monospace" font-weight="700">
          ${pct !== null ? `NASCET = ${fmt(pct, 0)}% · (1 − A/B) × 100` : 'NASCET = (1 − A / B) × 100'}
        </text>
      `;

      paintRealisticExam(
        'nasPreview', NEURO_IMG.nascet, 'ANGIO-TC · NASCET CARÓTIDA', ov,
        [`Estenose (A): <b>${Number.isFinite(res) ? fmt(res, 1) + ' mm' : '—'}</b>`, `Distal (B): <b>${Number.isFinite(dist) ? fmt(dist, 1) + ' mm' : '—'}</b>`, `NASCET: <b>${pct !== null ? fmt(pct, 0) + '%' : '—'}</b>`],
        [
          '<strong>A (vermelho):</strong> menor diâmetro luminal residual no ponto de maior estenose da ACI.',
          '<strong>B (azul):</strong> diâmetro da ACI normal distal, bem acima do bulbo carotídeo (paredes paralelas).'
        ]
      );
    }

    // =======================================================================
    // 7. FISHER MODIFICADA — TC Crânio Cisternas da Base (Placas reais fisher_0..4)
    // =======================================================================
    if (document.getElementById('fisPreviewSvg')) {
      const hsa = document.getElementById('fisHsa')?.value || 'thin';
      const hiv = document.getElementById('fisHiv')?.value === 'yes';

      let g = 0;
      let plateKey = '0';
      if (hsa === 'none' && !hiv)      { g = 0; plateKey = '0'; }
      else if (hsa === 'thin' && !hiv) { g = 1; plateKey = '1'; }
      else if (hsa === 'none' && hiv)  { g = 2; plateKey = '2_no_hsa'; }
      else if (hsa === 'thin' && hiv)  { g = 2; plateKey = '2'; }
      else if (hsa === 'thick' && !hiv){ g = 3; plateKey = '3'; }
      else if (hsa === 'thick' && hiv) { g = 4; plateKey = '4'; }

      const col = g === 0 ? '#10b981' : (g <= 2 ? '#f59e0b' : '#ef4444');

      // Apenas ponteiros PACS discretos (sem triangulos vetoriais!)
      const callouts = `
        ${hsa !== 'none' ? `
          <path d="M52,48 L113,70" stroke="${hsa === 'thick' ? '#ef4444' : '#f59e0b'}" stroke-width="0.9" fill="none"/>
          <circle cx="114" cy="70.5" r="1.4" fill="${hsa === 'thick' ? '#ef4444' : '#f59e0b'}"/>
          <rect x="6" y="41" width="52" height="10" rx="2" fill="rgba(2,6,14,0.84)"/>
          <text x="32" y="48" text-anchor="middle" fill="${hsa === 'thick' ? '#fca5a5' : '#fde68a'}" font-size="5.6" font-family="monospace" font-weight="700">${hsa === 'thick' ? 'HSA ≥ 1mm' : 'HSA < 1mm'}</text>
        ` : ''}
        ${hiv ? `
          <path d="M196,108 L151,95" stroke="#ef4444" stroke-width="0.9" fill="none"/>
          <circle cx="149.5" cy="94.5" r="1.4" fill="#ef4444"/>
          <rect x="186" y="103" width="52" height="10" rx="2" fill="rgba(2,6,14,0.84)"/>
          <text x="212" y="110" text-anchor="middle" fill="#fca5a5" font-size="5.6" font-family="monospace" font-weight="700">HIV bilateral</text>
        ` : ''}
      `;

      const ov = `
        ${callouts}
        <text x="16" y="34" fill="#cbd5e1" font-size="8.5" font-family="monospace" font-weight="700">D</text>
        <text x="222" y="34" fill="#cbd5e1" font-size="8.5" font-family="monospace" font-weight="700">E</text>
        <rect x="34" y="150" width="176" height="13" rx="3" fill="rgba(2,6,14,0.84)"/>
        <text x="122" y="159" text-anchor="middle" fill="${col}" font-size="6.9" font-family="monospace" font-weight="700">
          FISHER MOD. ${g} · ${hsa === 'none' ? 'SEM HSA' : (hsa === 'thick' ? 'HSA ESPESSA (≥1mm)' : 'HSA FINA (<1mm)')}${hiv ? ' + HIV' : ''}
        </text>
      `;

      paintRealisticExam(
        'fisPreview', NEURO_IMG.fisher(plateKey), `TC AXIAL · FISHER MOD. ${g}`, ov,
        [
          `Grau: <b>Fisher Mod. ${g}</b>`,
          `HSA: <b>${hsa === 'none' ? 'Ausente' : (hsa === 'thick' ? 'Espessa (≥1 mm)' : 'Fina (<1 mm)')}</b>`,
          `HIV bilateral: <b>${hiv ? 'Presente' : 'Ausente'}</b>`
        ],
        [
          '<strong>Cisternas da base:</strong> sangue agudo aparece hiperdenso (branco-acinzentado na TC) moldando a estrela suprasselar, fissuras sylvianas e cisternas perimesencefálicas.',
          '<strong>HIV bilateral:</strong> hiperdensidade intraventricular eleva o grau (0/1 → <b>2</b>; 3 → <b>4</b>) e aumenta o risco de vasoespasmo.'
        ]
      );
    }

    // =======================================================================
    // 8. NI-RADS — TC Pescoço com Contraste (niPrim / niNode)
    // =======================================================================
    if (document.getElementById('niradsPreviewSvg')) {
      const pVal = document.getElementById('niPrim')?.value || '1';
      const nVal = document.getElementById('niNode')?.value || '1';
      const colFor = (v) => (v === '1' ? '#10b981' : (v.startsWith('2') ? '#f59e0b' : '#ef4444'));
      const pCol = colFor(pVal);
      const nCol = colFor(nVal);

      const ov = `
        <ellipse cx="122" cy="68" rx="18" ry="12" fill="none" stroke="${pCol}" stroke-width="1.5" stroke-dasharray="3 2"/>
        <rect x="86" y="42" width="72" height="11" rx="2" fill="rgba(2,6,14,0.85)"/>
        <text x="122" y="50" text-anchor="middle" fill="${pCol}" font-size="6.8" font-family="monospace" font-weight="700">PRIMÁRIO: ${pVal}</text>
        <circle cx="157" cy="96" r="10" fill="rgba(239,68,68,${nVal >= '3' ? '0.28' : '0.08'})" stroke="${nCol}" stroke-width="1.6"/>
        <rect x="169" y="90" width="60" height="11" rx="2" fill="rgba(2,6,14,0.85)"/>
        <text x="199" y="98" text-anchor="middle" fill="${nCol}" font-size="6.6" font-family="monospace" font-weight="700">NÍVEL II: ${nVal}</text>
        <rect x="44" y="150" width="156" height="13" rx="3" fill="rgba(2,6,14,0.82)"/>
        <text x="122" y="159" text-anchor="middle" fill="#cbd5e1" font-size="7" font-family="monospace" font-weight="700">
          NI-RADS · PRIMÁRIO ${pVal} / LINFONODO ${nVal}
        </text>
      `;

      paintRealisticExam(
        'niradsPreview', NEURO_IMG.nirads, `TC PESCOÇO C/C · NI-RADS`, ov,
        [`Primário: <b>NI-RADS ${pVal}</b>`, `Linfonodo: <b>NI-RADS ${nVal}</b>`],
        [
          '<strong>Avaliação pós-tratamento:</strong> diferenciar alterações cicatriciais/pós-RT esperadas (<b>1</b>) de realce focal/massa discreta ou linfonodo necrótico/FDG+ (<b>3</b>).'
        ]
      );
    }

    // =======================================================================
    // 9. SINAIS CRÍTICOS NEURO — Linha Média (reutiliza TC axial)
    // =======================================================================
    if (document.getElementById('neuroCritPreviewSvg')) {
      const ov = `
        <line x1="122" y1="16" x2="122" y2="152" stroke="#38bdf8" stroke-width="1.3" stroke-dasharray="4 2"/>
        <line x1="122" y1="62" x2="133" y2="62" stroke="#ef4444" stroke-width="2.2"/>
        <circle cx="133" cy="62" r="2.5" fill="#ef4444"/>
        <rect x="137" y="55" width="76" height="12" rx="2" fill="rgba(2,6,14,0.85)"/>
        <text x="175" y="63.5" text-anchor="middle" fill="#fca5a5" font-size="6.6" font-family="monospace" font-weight="700">DLM ≥ 5 mm</text>
        <rect x="40" y="150" width="164" height="13" rx="3" fill="rgba(2,6,14,0.82)"/>
        <text x="122" y="159" text-anchor="middle" fill="#38bdf8" font-size="6.8" font-family="monospace" font-weight="700">
          LINHA MÉDIA (SEPTO PELÚCIDO · FORAME MONRO)
        </text>
      `;

      paintRealisticExam(
        'neuroCritPreview', NEURO_IMG.evans, 'TC AXIAL · LINHA MÉDIA', ov,
        ['Referência: <b>Septo pelúcido</b>', 'Alerta crítico: <b>DLM ≥ 5 mm</b>'],
        [
          '<strong>Como medir DLM:</strong> traçar linha reta entre a inserção anterior e posterior da foice e medir perpendicularmente até o septo pelúcido no nível do forame de Monro.'
        ]
      );
    }
  }

  // =========================================================================
  // CONTROLES DE TOGGLE DE MARCAÇÕES & LIGHTBOX DE ZOOM PACS
  // =========================================================================
  function openPacsLightbox(svgEl) {
    if (!svgEl) return;
    let modal = document.getElementById('pacsLightbox');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'pacsLightbox';
      modal.className = 'pacs-lightbox';
      modal.innerHTML = `
        <div class="pacs-lightbox-dialog" role="dialog" aria-modal="true" aria-label="Visualização ampliada do exame">
          <div class="pacs-lightbox-bar">
            <span class="pacs-lightbox-title" id="pacsLbTitle">Visualização PACS</span>
            <div class="pacs-lightbox-actions">
              <button type="button" class="pacs-mini-btn" id="pacsLbToggle">🎯 Ocultar marcações</button>
              <button type="button" class="pacs-mini-btn pacs-lb-close" id="pacsLbClose">✕ Fechar</button>
            </div>
          </div>
          <div class="pacs-lightbox-stage" id="pacsLbStage"></div>
        </div>
      `;
      document.body.appendChild(modal);

      modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target.id === 'pacsLbClose') modal.classList.remove('open');
      });
      document.getElementById('pacsLbToggle').addEventListener('click', (e) => {
        const stage = document.getElementById('pacsLbStage');
        const hidden = stage.classList.toggle('hide-overlays');
        e.currentTarget.textContent = hidden ? '🎯 Mostrar marcações' : '🎯 Ocultar marcações';
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) modal.classList.remove('open');
      });
    }

    const wrap = svgEl.closest('.usg-preview-wrap');
    const title = wrap?.querySelector('.usg-legend-title')?.textContent?.trim() || 'Visualização PACS';
    document.getElementById('pacsLbTitle').textContent = title;
    const stage = document.getElementById('pacsLbStage');
    stage.classList.remove('hide-overlays');
    stage.innerHTML = svgEl.outerHTML;
    document.getElementById('pacsLbToggle').textContent = '🎯 Ocultar marcações';
    modal.classList.add('open');
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.pacs-mini-btn');
    if (btn && btn.dataset.action) {
      const wrap = btn.closest('.usg-preview-wrap');
      const screen = wrap?.querySelector('.usg-screen');
      if (btn.dataset.action === 'toggle-overlay' && screen) {
        const hidden = screen.classList.toggle('hide-overlays');
        btn.textContent = hidden ? '🎯 Mostrar marcações' : '🎯 Ocultar marcações';
      } else if (btn.dataset.action === 'zoom-exam' && screen) {
        openPacsLightbox(screen.querySelector('svg'));
      }
      return;
    }

    const screen = e.target.closest('.usg-screen.pacs-zoomable');
    if (screen) {
      openPacsLightbox(screen.querySelector('svg'));
    }
  });

  window.renderRealisticNeuroExams = renderRealisticNeuroExams;
})();
