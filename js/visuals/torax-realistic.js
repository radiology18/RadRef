/* ==========================================================================
   RADREF — PLACAS RADIOLÓGICAS REALISTAS (TÓRAX & MAMA / ATLAS BI-RADS)
   RX Tórax PA, TC Pulmonar, AngioTC AP & 4C + Atlas Detalhado BI-RADS 5ª Ed.
   (Mamografia, USG 14 MHz e RM 3T) + toggle de marcações e Lightbox zoom.
   ========================================================================== */
(function initRealisticToraxModule() {
  const V = '?v=21';
  const TX_IMG = {
    chestPa:     'assets/exams/torax/chest_pa_rx.jpg' + V,
    ctLung:      'assets/exams/torax/chest_ct_lung.jpg' + V,
    ctPa:        'assets/exams/torax/chest_ct_pa.jpg' + V,
    ct4c:        'assets/exams/torax/chest_ct_4c.jpg' + V,
    mammoSpic:   'assets/exams/torax/mammo_spiculated.jpg' + V,
    mammoCalcS:  'assets/exams/torax/mammo_microcalc_susp.jpg' + V,
    mammoVasc:   'assets/exams/torax/mammo_vascular_benign.jpg' + V,
    mammoDensA:  'assets/exams/torax/mammo_density_a.jpg' + V,
    mammoDensD:  'assets/exams/torax/mammo_density_d.jpg' + V,
    mammoParB:   'assets/exams/torax/mammo_parenchyma_b.jpg' + V,
    usgCyst:     'assets/exams/torax/breast_usg_cyst.jpg' + V,
    usgSusp:     'assets/exams/torax/breast_usg_susp.jpg' + V,
    mriDce:      'assets/exams/torax/breast_mri_dce.jpg' + V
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
    const howtoBox = document.getElementById(prefix + 'Howto');
    if (howtoBox && Array.isArray(steps)) {
      howtoBox.innerHTML = steps.map(s => `<div>• ${s}</div>`).join('');
    }
    const wrap = svgBox.closest('.usg-preview-wrap');
    if (wrap) {
      wrap.classList.toggle('pacs-dual-wrap', !!isDual);
      const legend = wrap.querySelector('.usg-legend');
      if (legend && !howtoBox && Array.isArray(steps) && steps.length) {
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
        <filter id="txSoft_${prefix}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.6"/></filter>
        <filter id="txMicro_${prefix}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="0.6"/></filter>
        ${defsExtra}
      </defs>
      <rect width="244" height="168" fill="#000000"/>
      <image href="${TX_IMG[imgKey]}" x="10" y="0" width="224" height="168" preserveAspectRatio="xMidYMid meet"/>
      ${tissueSvg || ''}
      <g class="pacs-overlay-layer">${overlaySvg || ''}</g>
      ${ruler}
      <rect x="4" y="4" width="${Math.min(208, modLabel.length * 4.65 + 12)}" height="14" rx="3" fill="rgba(2,6,14,0.84)"/>
      <text x="9" y="13.5" fill="#94a3b8" font-size="7.0" font-family="monospace" font-weight="700">${modLabel}</text>
    </svg>`;
    attachControls(svgBox, prefix, chips, steps, false);
  }

  function paintDual(prefix, leftImg, rightImg, leftLabel, rightLabel, tissueSvg, overlaySvg, chips, steps, defsExtra = '') {
    const svgBox = document.getElementById(prefix + 'Svg');
    if (!svgBox) return;
    svgBox.innerHTML = `<svg viewBox="0 0 460 186" xmlns="http://www.w3.org/2000/svg" class="pacs-realistic-svg pacs-dual-svg" data-prefix="${prefix}">
      <defs>
        <filter id="txSoft_${prefix}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.6"/></filter>
        <filter id="txMicro_${prefix}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="0.7"/></filter>
        ${defsExtra}
      </defs>
      <rect width="460" height="186" fill="#000000"/>
      ${leftImg ? `<image href="${TX_IMG[leftImg]}" x="4" y="6" width="224" height="168" preserveAspectRatio="xMidYMid meet"/>` : ''}
      <line x1="230" y1="6" x2="230" y2="180" stroke="#1e293b" stroke-width="1.5"/>
      ${rightImg ? `<image href="${TX_IMG[rightImg]}" x="232" y="6" width="224" height="168" preserveAspectRatio="xMidYMid meet"/>` : ''}
      ${tissueSvg || ''}
      <g class="pacs-overlay-layer">${overlaySvg || ''}</g>
      <rect x="6" y="6" width="${Math.min(216, leftLabel.length * 4.5 + 12)}" height="14" rx="3" fill="rgba(2,6,14,0.86)"/>
      <text x="11" y="15.5" fill="#94a3b8" font-size="6.9" font-family="monospace" font-weight="700">${leftLabel}</text>
      <rect x="234" y="6" width="${Math.min(218, rightLabel.length * 4.5 + 12)}" height="14" rx="3" fill="rgba(2,6,14,0.86)"/>
      <text x="239" y="15.5" fill="#94a3b8" font-size="6.9" font-family="monospace" font-weight="700">${rightLabel}</text>
    </svg>`;
    attachControls(svgBox, prefix, chips, steps, true);
  }

  // ===========================================================================
  // CALCULADORAS DOS 4 PAINÉIS DE DESCRITORES BI-RADS
  // ===========================================================================
  function calcBiradsMassDesc() {
    if (!document.getElementById('biMassShape')) return;
    const shape = document.getElementById('biMassShape').value;
    const margin = document.getElementById('biMassMargin').value;
    const dens = document.getElementById('biMassDensity').value;

    const sMap = { oval: 'oval', round: 'redondo', lobulated: 'lobulado', irregular: 'irregular' };
    const mMap = {
      circumscribed: 'circunscritas',
      obscured: 'obscurecidas pelo parênquima adjacente',
      indistinct: 'indistintas',
      spiculated: 'espiculadas'
    };
    const dMap = { high: 'hiperdenso', equal: 'isodenso', low: 'hipodenso', fat: 'com conteúdo adiposo' };

    let cat = 'BI-RADS 4B', vpp = 'VPP 10–50%', st = 'warn', note = 'Nódulo com descritores suspeitos — indicação de correlação ultrassonográfica e biópsia percutânea.';
    if (dens === 'fat') {
      cat = 'BI-RADS 2 (Benigno)'; vpp = 'VPP ~0%'; st = 'ok';
      note = 'Nódulo contendo gordura macroscópica (lipoma, hamartoma, cisto oleoso ou linfonodo intramamário) é tipicamente benigno.';
    } else if (margin === 'spiculated') {
      cat = 'BI-RADS 5 (Altamente suspeito)'; vpp = 'VPP > 80–95%'; st = 'danger';
      note = 'Margens espiculadas (especialmente em nódulo irregular hiperdenso) constituem o descritor de maior valor preditivo positivo para carcinoma invasivo.';
    } else if (margin === 'indistinct') {
      cat = 'BI-RADS 4B / 4C'; vpp = 'VPP 25–70%'; st = 'danger';
      note = 'Margens indistintas (mal definidas) exigem prosseguimento com biópsia histopatológica.';
    } else if (margin === 'obscured') {
      cat = 'BI-RADS 0 (Complementar)'; vpp = 'Avaliação incompleta'; st = 'warn';
      note = 'Quando > 25% das margens estão obscurecidas por tecido fibroglandular, complementar com USG dirigida ou compressão seletiva/tomossíntese.';
    } else {
      cat = shape === 'irregular' ? 'BI-RADS 4A' : 'BI-RADS 2 / 3';
      vpp = shape === 'irregular' ? 'VPP 2–10%' : 'VPP ≤ 2%';
      st = shape === 'irregular' ? 'warn' : 'ok';
      note = shape === 'irregular'
        ? 'Forma irregular mesmo com margens parcialmente circunscritas merece avaliação ultrassonográfica/biópsia.'
        : 'Nódulo oval, redondo ou lobulado (v2025) com margens circunscritas (> 75% nítidas): confirmar cisto simples (BI-RADS 2) ou fibroadenoma estável (BI-RADS 3) na USG.';
    }

    document.getElementById('biMassVal').textContent = cat;
    document.getElementById('biMassTag').textContent = vpp;
    document.getElementById('biMassDesc').textContent = note;
    setBoxStatus('biMassRes', st);
    document.getElementById('biMassReport').textContent =
      `Nódulo mamário de forma ${sMap[shape] || shape}, margens ${mMap[margin] || margin} e padrão ${dMap[dens]} (ACR BI-RADS v2025) — perfil morfológico compatível com ${cat.toLowerCase()} (${vpp.toLowerCase()}). ${note}`;
    renderRealisticToraxExams();
  }
  function resetBiradsMassDesc() {
    document.getElementById('biMassShape').value = 'irregular';
    document.getElementById('biMassMargin').value = 'spiculated';
    document.getElementById('biMassDensity').value = 'high';
    calcBiradsMassDesc();
  }

  function calcBiradsCalcDesc() {
    if (!document.getElementById('biCalcMorph')) return;
    const morph = document.getElementById('biCalcMorph').value;
    const dist = document.getElementById('biCalcDist').value;
    const benignSet = new Set(['vascular', 'popcorn', 'rim', 'rod', 'milk', 'round_benign']);
    const mLabels = {
      vascular: ['vasculares ("trilho de trem")', 'BI-RADS 2 (Benigno)', 'VPP ~0%', 'ok', 'Calcificações paralelas em paredes arteriais; achado tipicamente benigno.'],
      popcorn: ['grosseiras / em "pipoca" (v2025)', 'BI-RADS 2 (Benigno)', 'VPP ~0%', 'ok', 'Calcificações grosseiras (> 2–3 mm) coalescentes típicas de fibroadenoma involuído; na v2025, antigas "distróficas" foram agrupadas sob grosseiras.'],
      rim: ['anelares ("casca de ovo")', 'BI-RADS 2 (Benigno)', 'VPP ~0%', 'ok', 'Calcificações periféricas finas de centro radiotransparente (esteatonecrose / cisto oleoso).'],
      rod: ['em bastonete (secretórias)', 'BI-RADS 2 (Benigno)', 'VPP ~0%', 'ok', 'Calcificações lineares grossas (> 0,5 mm), contínuas e bilaterais típicas de ectasia ductal benigna.'],
      milk: ['em camadas / layering (v2025 — ex-"leite de cálcio")', 'BI-RADS 2 (Benigno)', 'VPP ~0%', 'ok', 'Amorfas na incidência CC e sedimentadas em crescente/menisco no perfil absoluto (microcistos benignos); termo padronizado como "layering" na v2025.'],
      round_benign: ['redondas (v2025 — inclui antigas "puntiformes")', 'BI-RADS 2 / 3', 'VPP ≤ 2%', 'ok', 'Calcificações redondas lisas (na v2025 as "puntiformes" foram incorporadas a "redondas"). Difusas = BI-RADS 2; agrupadas isoladas novas = avaliar BI-RADS 3/4A.'],
      amorphous: ['amorfas ("pó de giz")', 'BI-RADS 4B', 'VPP ~20%', 'warn', 'Microcalcificações muito pequenas/tênues sem forma definida; se agrupadas/lineares/segmentares, indicar biópsia (mamotomia).'],
      coarse_het: ['grosseiras heterogêneas', 'BI-RADS 4B', 'VPP ~15%', 'warn', 'Calcificações irregulares > 0,5 mm com tendência à coalescência (diferenciar fibroadenoma precoce vs. CDIS).'],
      pleomorphic: ['finas pleomórficas', 'BI-RADS 4B / 4C', 'VPP ~29%', 'danger', 'Microcalcificações < 0,5 mm de formas e tamanhos variados (mais suspeitas que amorfas; indicação formal de biópsia).'],
      linear_branch: ['lineares finas e ramificadas', 'BI-RADS 4C / 5', 'VPP ~70%', 'danger', 'Microcalcificações finas (< 0,5 mm), descontínuas e ramificadas em "molde ductal" — maior VPP para CDIS de alto grau / comedocarcinoma.']
    };
    const dLabels = {
      diffuse: 'difusa', regional: 'regional', grouped: 'agrupada', linear: 'linear (ductal)', segmental: 'segmentar'
    };
    const [mTxt, baseCat, baseVpp, baseSt, desc] = mLabels[morph] || mLabels.linear_branch;
    let cat = baseCat, st = baseSt;
    if (!benignSet.has(morph) && (dist === 'segmental' || dist === 'linear') && morph === 'pleomorphic') {
      cat = 'BI-RADS 4C';
    }
    if (morph === 'linear_branch' && (dist === 'segmental' || dist === 'linear')) {
      cat = 'BI-RADS 5 (Altamente suspeito)';
    }
    document.getElementById('biCalcVal').textContent = cat;
    document.getElementById('biCalcTag').textContent = baseVpp;
    document.getElementById('biCalcDesc').textContent = desc;
    setBoxStatus('biCalcRes', st);
    document.getElementById('biCalcReport').textContent =
      `Calcificações mamográficas de morfologia ${mTxt} com distribuição ${dLabels[dist]} — padrão compatível com ${cat.toLowerCase()} (${baseVpp.toLowerCase()}). ${desc}`;
    renderRealisticToraxExams();
  }
  function resetBiradsCalcDesc() {
    document.getElementById('biCalcMorph').value = 'linear_branch';
    document.getElementById('biCalcDist').value = 'segmental';
    calcBiradsCalcDesc();
  }

  function calcBiradsDensDesc() {
    if (!document.getElementById('biDensity')) return;
    const dens = document.getElementById('biDensity').value;
    const assoc = document.getElementById('biAssoc').value;
    const dMap = {
      A: 'mamas quase inteiramente adiposas (padrão ACR A)',
      B: 'áreas esparsas de densidade fibroglandular (padrão ACR B)',
      C: 'mamas heterogeneamente densas, o que pode obscurecer pequenos nódulos (padrão ACR C)',
      D: 'mamas extremamente densas, o que reduz a sensibilidade da mamografia (padrão ACR D)'
    };
    const aMap = {
      none: ['Sem achados associados', 'Rastreamento de rotina', 'ok', 'Nenhuma distorção arquitetural ou assimetria suspeita caracterizada.'],
      distortion: ['Distorção Arquitetural', 'BI-RADS 4B / 4C', 'danger', 'Linhas radiadas convergindo para um foco central sem massa definida — sem história cirúrgica/trauma prévio, requer investigação histopatológica (carcinoma lobular/ductal vs. cicatriz radial).'],
      focal: ['Assimetria Focal', 'BI-RADS 0 → 3/4', 'warn', 'Tecido fibroglandular assimétrico visível em duas incidências ocupando < 1 quadrante; complementar com compressão seletiva/tomossíntese e USG dirigida (comparar com exames anteriores).'],
      asymmetry_1v: ['Assimetria (1 Incidência)', 'BI-RADS 0 (Complementar)', 'warn', 'Achado visto em apenas uma incidência (frequentemente sobreposição de parênquima). Nota BI-RADS v2025: o termo "assimetria em desenvolvimento" foi removido do léxico; descrever mudança evolutiva de forma objetiva.'],
      global: ['Assimetria Global', 'Habitualmente variante', 'ok', 'Assimetria envolvendo > 1 quadrante sem massa, microcalcificações suspeitas ou distorção arquitetural; usualmente variante da normalidade (correlacionar com exame físico).']
    };
    const [aLbl, tag, st, desc] = aMap[assoc] || aMap.none;
    document.getElementById('biDensVal').textContent = `ACR ${dens}${assoc !== 'none' ? ' · ' + aLbl : ''}`;
    document.getElementById('biDensTag').textContent = tag;
    document.getElementById('biDensDesc').textContent = desc;
    setBoxStatus('biDensRes', st);
    document.getElementById('biDensReport').textContent =
      `Composição mamária: ${dMap[dens]}.${assoc !== 'none' ? ` Identifica-se ${aLbl.toLowerCase()} — ${desc.toLowerCase()}` : ''}`;
    renderRealisticToraxExams();
  }
  function resetBiradsDensDesc() {
    document.getElementById('biDensity').value = 'C';
    document.getElementById('biAssoc').value = 'distortion';
    calcBiradsDensDesc();
  }

  function calcBiradsUsgMriDesc() {
    if (!document.getElementById('biUsgPattern')) return;
    const usg = document.getElementById('biUsgPattern').value;
    const mri = document.getElementById('biMriCurve').value;
    const uMap = {
      cyst: ['USG Cisto Simples (BI-RADS 2)', 'ok', 'Imagem cística oval, paralela à pele, circunscrita, anecoica com reforço acústico posterior (cisto simples — BI-RADS 2).'],
      fibro: ['USG Prov. Benigno (BI-RADS 3)', 'warn', 'Nódulo sólido oval/lobulado (v2025), paralelo à pele, circunscrito e hipoecoico homogêneo, sem sombra acústica posterior (provavelmente benigno — BI-RADS 3).'],
      nml: ['USG Lesão Não-Massa — NML (BI-RADS 4)', 'danger', 'Novo descritor BI-RADS v2025: área hipoecoica indistinta sem contornos nodulares definidos em 2 planos (pesquisar calcificações associadas, distorção arquitetural e vascularização — correlacionar com MMG/RM e considerar biópsia).'],
      susp: ['USG Suspeito (BI-RADS 4C/5)', 'danger', 'Nódulo sólido irregular, orientação não paralela ("mais alto que largo"), hipoecoico com margens angulares/espiculadas, halo ecogênico (echogenic rind — v2025) e sombra acústica posterior (alta suspeita — BI-RADS 4C/5).']
    };
    const mMap = {
      type1: ['RM Curva Tipo I (Persistente)', 'ok', 'Curva cinética tipo I (fase precoce lenta/média + fase tardia persistente — nomenclatura v2025), frequentemente observada em lesões benignas (~6%).'],
      type2: ['RM Curva Tipo II (Platô)', 'warn', 'Curva cinética tipo II (fase precoce rápida + platô tardio — v2025), achado de suspeita intermediária (~64% malignidade).'],
      type3: ['RM Curva Tipo III (Washout)', 'danger', 'Nódulo irregular com realce heterogêneo/anelar e curva cinética tipo III (fase precoce rápida + washout tardio — v2025; termo "foco" removido), altamente suspeito (~87%).'],
      nme_seg: ['RM NME Segmentar / Clumped', 'danger', 'Realce não-massa (NME) de distribuição segmentar com padrão interno agrupado ("clumped" / em anéis agrupados), altamente suspeito para CDIS (BI-RADS 4B/4C).']
    };
    const [uLbl, uSt, uDesc] = uMap[usg] || uMap.susp;
    const [mLbl, mSt, mDesc] = mMap[mri] || mMap.type3;
    const st = (uSt === 'danger' || mSt === 'danger') ? 'danger' : ((uSt === 'warn' || mSt === 'warn') ? 'warn' : 'ok');
    document.getElementById('biUsgMriVal').textContent = `${uLbl.split(' (')[0]} · ${mLbl.split(' (')[0]}`;
    document.getElementById('biUsgMriTag').textContent = st === 'danger' ? 'Alta suspeita (BI-RADS 4C/5)' : (st === 'warn' ? 'Suspeita baixa/interm.' : 'Padrão benigno');
    document.getElementById('biUsgMriDesc').textContent = `${uDesc} ${mDesc}`;
    setBoxStatus('biUsgMriRes', st);
    document.getElementById('biUsgMriReport').textContent = `${uDesc} Na RM dinâmica: ${mDesc.charAt(0).toLowerCase() + mDesc.slice(1)}`;
    renderRealisticToraxExams();
  }
  function resetBiradsUsgMriDesc() {
    document.getElementById('biUsgPattern').value = 'susp';
    document.getElementById('biMriCurve').value = 'type3';
    calcBiradsUsgMriDesc();
  }

  window.calcBiradsMassDesc = calcBiradsMassDesc;
  window.resetBiradsMassDesc = resetBiradsMassDesc;
  window.calcBiradsCalcDesc = calcBiradsCalcDesc;
  window.resetBiradsCalcDesc = resetBiradsCalcDesc;
  window.calcBiradsDensDesc = calcBiradsDensDesc;
  window.resetBiradsDensDesc = resetBiradsDensDesc;
  window.calcBiradsUsgMriDesc = calcBiradsUsgMriDesc;
  window.resetBiradsUsgMriDesc = resetBiradsUsgMriDesc;

  // ===========================================================================
  // RENDERIZADOR PRINCIPAL DE TODAS AS PLACAS DE TÓRAX & MAMA (12 VIEWPORTS)
  // ===========================================================================
  function renderRealisticToraxExams() {
    if (window.__radrefBooting) return;
    // -------------------------------------------------------------------------
    // 1. ACR PE-RADS v2026 — Placa Dupla AngioTC Bifurcação AP + 4 Câmaras VD/VE
    // -------------------------------------------------------------------------
    if (document.getElementById('peRadsPreviewSvg')) {
      const prox = document.getElementById('peProx')?.value || '2';
      const rvD = getNum('peRvDiam'), lvD = getNum('peLvDiam');
      const ratio = (rvD > 0 && lvD > 0) ? (rvD / lvD) : NaN;
      const isRv = !!document.getElementById('peRvPlus')?.checked || (Number.isFinite(ratio) && ratio >= 1.0);
      const isT = !!document.getElementById('peTPlus')?.checked;
      const isE = !!document.getElementById('peEMod')?.checked || prox === 'E_only';

      // Left plate (chest_ct_pa.jpg at x=4,y=6): MPA (119,62), RPA (94,86), LPA (144,90)
      let clotTissue = '', clotOv = '';
      if (prox === '4') {
        clotTissue += `<path d="M98,82 Q120,73 144,88" stroke="#1e293b" stroke-width="7.5" stroke-linecap="round" fill="none" opacity="0.92" filter="url(#txSoft_peRadsPreview)"/>`;
        clotOv += `<circle cx="120" cy="76" r="14" fill="none" stroke="#ef4444" stroke-width="1.4" stroke-dasharray="3 2"/>${tagPill(118, 34, 'Êmbolo Central (PE-RADS 4)', '#ef4444', 'middle')}`;
      } else if (prox === '3') {
        clotTissue += `<ellipse cx="144" cy="90" rx="8" ry="4.5" transform="rotate(28 144 90)" fill="#1e293b" opacity="0.92" filter="url(#txSoft_peRadsPreview)"/>`;
        clotOv += `<circle cx="144" cy="90" r="10" fill="none" stroke="#ef4444" stroke-width="1.3" stroke-dasharray="3 2"/>${tagPill(162, 46, 'Êmbolo Lobar/Interlobar (3)', '#ef4444', 'middle')}`;
      } else if (prox === '2') {
        clotTissue += `<circle cx="152" cy="95" r="4.8" fill="#1e293b" opacity="0.92" filter="url(#txMicro_peRadsPreview)"/>`;
        clotOv += `<circle cx="152" cy="95" r="8" fill="none" stroke="#f59e0b" stroke-width="1.3" stroke-dasharray="2.5 2"/>${tagPill(168, 52, 'Êmbolo Segmentar (2)', '#f59e0b', 'middle')}`;
      } else if (prox === '1') {
        clotTissue += `<circle cx="157" cy="100" r="3.2" fill="#1e293b" opacity="0.92"/>`;
        clotOv += `<circle cx="157" cy="100" r="6.5" fill="none" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="2 2"/>${tagPill(168, 56, 'Subsegmentar (1)', '#38bdf8', 'middle')}`;
      } else if (isE) {
        clotOv += `<path d="M136,84 Q146,88 152,94" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="2 1.5" fill="none"/>${tagPill(162, 48, 'Modificador E (Não agudo)', '#f59e0b', 'middle')}`;
      } else {
        clotOv += tagPill(118, 34, prox === 'N' ? 'Não diagnóstico (N)' : 'Sem TEP central/lobar', '#10b981', 'middle');
      }

      // Right plate (chest_ct_4c.jpg at x=232,y=6): RV mid-cavity (344,58)->(368,68), LV mid-cavity (370,69)->(394,79), RA (332,68)
      const rvCol = isRv ? '#ef4444' : '#38bdf8';
      const rightTissue = isT ? `<ellipse cx="332" cy="68" rx="5.5" ry="4" fill="#1e293b" opacity="0.9" filter="url(#txMicro_peRadsPreview)"/>` : '';
      const rightOv = `
        <!-- Caliper VD (perpendicular ao septo interventricular) -->
        <line x1="344" y1="56" x2="${isRv ? 371 : 366}" y2="66" stroke="${rvCol}" stroke-width="2.0"/>
        <circle cx="344" cy="56" r="2" fill="${rvCol}"/><circle cx="${isRv ? 371 : 366}" cy="66" r="2" fill="${rvCol}"/>
        <!-- Caliper VE -->
        <line x1="370" y1="68" x2="393" y2="79" stroke="#10b981" stroke-width="1.8"/>
        <circle cx="370" cy="68" r="2" fill="#10b981"/><circle cx="393" cy="79" r="2" fill="#10b981"/>
        ${isT ? `<circle cx="332" cy="68" r="8" fill="none" stroke="#ef4444" stroke-width="1.4"/>${tagPill(290, 56, 'Trombo AD/VD (T+)', '#ef4444', 'middle')}` : ''}
        ${tagPill(352, 30, isRv ? `RV+ (VD/VE ${Number.isFinite(ratio) ? fnum(ratio, 2) : '≥ 1,0'})` : `VD/VE ${Number.isFinite(ratio) ? fnum(ratio, 2) : '< 1,0 (Normal)'}`, rvCol, 'middle')}
        ${tagPill(330, 48, 'VD', rvCol, 'middle')}
        ${tagPill(408, 72, 'VE', '#34d399', 'middle')}
      `;

      paintDual('peRadsPreview', 'ctPa', 'ct4c', 'ANGIOTC · ÁRVORE PULMONAR', '4 CÂMARAS · VD/VE & T+',
        clotTissue + rightTissue, clotOv + rightOv,
        [`Nível: <b>${prox === 'E_only' ? 'Modificador E' : 'PE-RADS ' + prox}</b>`, `VD/VE: <b>${Number.isFinite(ratio) ? fnum(ratio, 2) : (isRv ? '≥ 1,0 (RV+)' : '< 1,0')}</b>`, `AD/VD: <b>${isT ? 'Trombo (T+)' : 'Livre'}</b>`],
        [
          '<strong>Classificar pelo êmbolo agudo mais proximal:</strong> 1 subsegmentar · 2 segmentar · 3 lobar/interlobar · 4 central.',
          '<strong>RV+ (VD/VE ≥ 1,0)</strong> e <strong>T+ (trombo em trânsito AD/VD)</strong> sinalizam maior gravidade hemodinâmica.'
        ]
      );
    }

    // -------------------------------------------------------------------------
    // 2. DIRETRIZ FLEISCHNER 2017 — TC Tórax Janela Pulmonar
    // -------------------------------------------------------------------------
    if (document.getElementById('flPreviewSvg')) {
      const tp = document.getElementById('flTipo')?.value || 'solido_unico';
      const dm = document.getElementById('flDiam')?.value || 'lt6';
      const risk = document.getElementById('flRisco')?.value || 'baixo';
      const flSp = document.getElementById('flSolidPart')?.value || 'lt6';
      const r = dm === 'lt6' ? 3.8 : (dm === '6_8' ? 6.0 : 9.2);
      const col = (dm === 'gt8' || (tp === 'part_solid' && dm !== 'lt6' && flSp === 'ge6')) ? '#ef4444' : (dm === '6_8' || tp === 'subsolido_mult' ? '#f59e0b' : '#10b981');
      let nod = '';
      if (tp === 'solido_unico') {
        nod = `<circle cx="74" cy="74" r="${r}" fill="#e2e8f0" opacity="0.95" filter="url(#txMicro_flPreview)"/>`;
      } else if (tp === 'solido_mult') {
        nod = `<circle cx="74" cy="74" r="${r}" fill="#e2e8f0" opacity="0.95" filter="url(#txMicro_flPreview)"/>
          <circle cx="170" cy="64" r="${Math.max(2.6, r * 0.58)}" fill="#cbd5e1" opacity="0.9" filter="url(#txMicro_flPreview)"/>
          <circle cx="88" cy="108" r="${Math.max(2.4, r * 0.48)}" fill="#cbd5e1" opacity="0.88" filter="url(#txMicro_flPreview)"/>`;
      } else if (tp === 'ggn') {
        nod = `<circle cx="74" cy="74" r="${r + 2.5}" fill="#94a3b8" opacity="0.48" filter="url(#txSoft_flPreview)"/>`;
      } else if (tp === 'subsolido_mult') {
        nod = `<circle cx="74" cy="74" r="${r + 2.5}" fill="#94a3b8" opacity="0.46" filter="url(#txSoft_flPreview)"/>
          <circle cx="74" cy="74" r="${Math.max(2.4, r * 0.45)}" fill="#f8fafc" opacity="0.85" filter="url(#txMicro_flPreview)"/>
          <circle cx="170" cy="68" r="${Math.max(4.5, r * 0.72)}" fill="#94a3b8" opacity="0.46" filter="url(#txSoft_flPreview)"/>
          <circle cx="92" cy="112" r="${Math.max(4.0, r * 0.62)}" fill="#94a3b8" opacity="0.42" filter="url(#txSoft_flPreview)"/>`;
      } else {
        const coreR = (dm !== 'lt6' && flSp === 'ge6') ? Math.max(4.6, r * 0.74) : Math.max(2.8, r * 0.52);
        nod = `<circle cx="74" cy="74" r="${r + 2.8}" fill="#94a3b8" opacity="0.46" filter="url(#txSoft_flPreview)"/>
          <circle cx="74" cy="74" r="${coreR}" fill="#f8fafc" opacity="0.95" filter="url(#txMicro_flPreview)"/>`;
      }
      const dmLbl = dm === 'lt6' ? '< 6 mm' : (dm === '6_8' ? '6–8 mm' : '> 8 mm');
      const tpLbl = { solido_unico: 'Sólido único', solido_mult: 'Sólidos múltiplos', ggn: 'Vidro fosco puro', part_solid: 'Semissólido', subsolido_mult: 'Subsólidos múltiplos' }[tp] || tp;
      const ov = `
        <circle cx="74" cy="74" r="${r + 6}" fill="none" stroke="${col}" stroke-width="1.2" stroke-dasharray="2.5 2"/>
        <line x1="${(74 - r).toFixed(1)}" y1="${(74 + r + 10).toFixed(1)}" x2="${(74 + r).toFixed(1)}" y2="${(74 + r + 10).toFixed(1)}" stroke="${col}" stroke-width="1.5"/>
        ${tagPill(74, 48, `${tpLbl} (${dmLbl})`, col, 'middle')}
        ${tagPill(178, 146, risk === 'alto' ? 'Alto Risco' : 'Baixo Risco', risk === 'alto' ? '#f59e0b' : '#38bdf8', 'middle')}
      `;
      paintSingle('flPreview', 'ctLung', 'TC PULMÃO · FLEISCHNER 2017', nod, ov,
        [`Tipo: <b>${tpLbl}</b>`, `Diâmetro: <b>${dmLbl}</b>`, `Risco: <b>${risk === 'alto' ? 'Alto' : 'Baixo'}</b>`],
        [
          'Medir na <strong>janela pulmonar</strong> (média dos eixos longo e curto perpendiculares em corte fino ≤ 1,5 mm).',
          '<strong>Cortes-chave:</strong> sólido &lt; 6 mm (baixo risco) sem seguimento; subsólidos múltiplos = TC 3–6m; semissólido com parte sólida ≥ 6 mm = alta suspeita.'
        ]
      );
    }

    // -------------------------------------------------------------------------
    // 3. ACR LUNG-RADS v2026 — TC Tórax Baixa Dose (mm inteiros, ≥2mm, 4X, Cisto Atípico)
    // -------------------------------------------------------------------------
    if (document.getElementById('lrPulmPreviewSvg')) {
      const tp = document.getElementById('lrPulmType')?.value || 'solid';
      const st = document.getElementById('lrPulmStatus')?.value || 'base';
      const is4X = !!document.getElementById('lrPulm4X')?.checked;
      const rawSz = getNum('lrPulmSize');
      const rawSp = getNum('lrPulmSolidPart');
      const sz = Number.isFinite(rawSz) && rawSz > 0 ? Math.round(rawSz) : NaN;
      const sp = Number.isFinite(rawSp) && rawSp >= 0 ? Math.round(rawSp) : NaN;
      const r = Number.isFinite(sz) ? clamp(sz * 0.65, 3, 13) : 5.5;
      const col = is4X ? '#ef4444' : (tp === 'none' || (tp === 'ggn' && Number.isFinite(sz) && sz < 6) || (tp === 'juxtapleural' && Number.isFinite(sz) && sz < 10 && st !== 'grow')
        ? '#10b981'
        : (st === 'grow' || tp === 'atypical_cyst' || (Number.isFinite(sz) && sz >= 8 && tp !== 'ggn') ? '#ef4444' : (Number.isFinite(sz) && sz >= 6 ? '#f59e0b' : '#38bdf8')));

      let nod = '';
      if (tp === 'solid') {
        nod = `<circle cx="168" cy="76" r="${r}" fill="#e2e8f0" opacity="0.95" filter="url(#txMicro_lrPulmPreview)"/>`;
      } else if (tp === 'juxtapleural') {
        // Smooth triangular/oval perifissural or juxtapleural nodule abutting chest wall pleura
        nod = `<polygon points="196,68 182,76 196,84" fill="#e2e8f0" opacity="0.95" filter="url(#txMicro_lrPulmPreview)"/>`;
      } else if (tp === 'ggn') {
        nod = `<circle cx="168" cy="76" r="${r + 2.5}" fill="#94a3b8" opacity="0.48" filter="url(#txSoft_lrPulmPreview)"/>`;
      } else if (tp === 'part_solid') {
        const rs = Number.isFinite(sp) ? clamp(sp * 0.65, 2.2, r) : r * 0.52;
        nod = `<circle cx="168" cy="76" r="${r + 2}" fill="#94a3b8" opacity="0.46" filter="url(#txSoft_lrPulmPreview)"/>
          <circle cx="168" cy="76" r="${rs}" fill="#f8fafc" opacity="0.95" filter="url(#txMicro_lrPulmPreview)"/>`;
      } else if (tp === 'atypical_cyst') {
        nod = `<circle cx="168" cy="76" r="11" fill="#060a12" stroke="#e2e8f0" stroke-width="${st === 'grow' ? 3.2 : 2.2}" opacity="0.95"/>
          <path d="M161,76 L175,72" stroke="#cbd5e1" stroke-width="1.2"/>`;
      }
      const ncx = tp === 'juxtapleural' ? 190 : 168;
      const stBadge = st === 'grow' ? ' (↑ ≥2mm)' : (st === 'slow_grow' ? ' (Lento)' : (st === 'new' ? ' (Novo)' : ''));
      const tpName = { none: 'Negativo', solid: 'Sólido', juxtapleural: 'Justapleural', ggn: 'GGN', part_solid: 'Semissólido', atypical_cyst: 'Cisto Atípico' }[tp] || tp;
      const ov = tp === 'none'
        ? tagPill(122, 146, 'Sem nódulo suspeito (Lung-RADS 1)', '#10b981', 'middle')
        : `
          <circle cx="${ncx}" cy="76" r="${r + 5.5}" fill="none" stroke="${col}" stroke-width="1.2" stroke-dasharray="2.5 2"/>
          ${st === 'grow' ? `<circle cx="${ncx}" cy="76" r="${r + 9.5}" fill="none" stroke="#ef4444" stroke-width="1.0" stroke-dasharray="2 2"/>` : ''}
          ${is4X ? `<g stroke="#ef4444" stroke-width="1.1">${[[0,-14],[11,-10],[14,0],[10,11],[0,14],[-11,10],[-14,0],[-10,-11]].map(([dx,dy])=>`<line x1="${ncx}" y1="76" x2="${ncx+dx}" y2="${76+dy}"/>`).join('')}</g>` : ''}
          ${tagPill(162, 44, `${Number.isFinite(sz) ? sz + ' mm' : tpName}${stBadge}${is4X ? ' · 4X' : ''}`, col, 'middle')}
          ${tp === 'part_solid' && Number.isFinite(sp) ? tagPill(168, 112, `Parte sólida ${sp} mm`, '#fbbf24', 'middle') : ''}
        `;
      paintSingle('lrPulmPreview', 'ctLung', 'TCBD · ACR LUNG-RADS v2026', nod, ov,
        [`Tipo: <b>${tpName}</b>`, `Status: <b>${st === 'base' ? 'Baseline' : (st === 'slow_grow' ? 'Lento' : (st === 'new' ? 'Novo' : '↑ ≥ 2 mm'))}</b>`, `Diâm.: <b>${Number.isFinite(sz) ? sz + ' mm' : '—'}</b>`],
        [
          '<strong>Padrão v2026:</strong> arredondar para <strong>mm inteiros</strong>; crescimento = aumento <strong>≥ 2 mm</strong> em 12 meses; GGN &lt; 6 mm = Cat. 1.',
          '<strong>Conduta v2026:</strong> PET-TC removido da Cat. 4A (mantido na 4B/4X se parte sólida ≥ 8 mm); justapleural liso &lt; 10 mm = Cat. 2.'
        ]
      );
    }

    // -------------------------------------------------------------------------
    // 4. RELAÇÃO AP/Ao (TC Mediastino) & ICT (RX Tórax PA) — PLACA DUPLA!
    // -------------------------------------------------------------------------
    if (document.getElementById('toraxIdxPreviewSvg')) {
      const ap = getNum('apDiam'), ao = getNum('aoDiam');
      const rApAo = (ap > 0 && ao > 0) ? (ap / ao) : NaN;
      const apHigh = (Number.isFinite(rApAo) && rApAo > 1.0) || (Number.isFinite(ap) && ap > 29);
      const apCol = !Number.isFinite(rApAo) ? '#38bdf8' : (apHigh ? '#f59e0b' : '#10b981');

      const card = getNum('ictCard'), tor = getNum('ictTor');
      const ict = (card > 0 && tor > 0) ? (card / tor) : NaN;
      const ictHigh = Number.isFinite(ict) && ict > 0.50;
      const ictCol = !Number.isFinite(ict) ? '#38bdf8' : (ictHigh ? '#f59e0b' : '#10b981');

      // Left plate (chest_ct_pa.jpg at x=4,y=6): Aorta Asc (94..114, y=62), MPA trunk perpendicular (122,64)->(138,48)
      // Right plate (chest_pa_rx.jpg at x=232,y=6): Cardiac width x=318..381 y=118; Thoracic inner width x=278..406 y=126
      const ov = `
        <!-- TC: Aorta Ascendente (verde) & Tronco AP perpendicular ao eixo (azul/ambar) -->
        <line x1="94" y1="62" x2="114" y2="62" stroke="#10b981" stroke-width="2.0"/>
        <circle cx="94" cy="62" r="2" fill="#10b981"/><circle cx="114" cy="62" r="2" fill="#10b981"/>
        <line x1="121" y1="65" x2="138" y2="48" stroke="${apCol}" stroke-width="2.1"/>
        <circle cx="121" cy="65" r="2" fill="${apCol}"/><circle cx="138" cy="48" r="2" fill="${apCol}"/>
        ${tagPill(64, 42, Number.isFinite(ao) ? `Ao ${fnum(ao, 0)}mm` : 'Aorta Asc.', '#34d399', 'middle')}
        ${tagPill(168, 40, Number.isFinite(ap) ? `AP ${fnum(ap, 0)}mm` : 'Tronco AP', apCol, 'middle')}
        ${Number.isFinite(rApAo) ? tagPill(116, 166, `AP/Ao = ${fnum(rApAo, 2)}`, apCol, 'middle') : ''}

        <!-- RX PA: Diametro Cardiaco (C) / Diametro Toracico Interno (T) -->
        <line x1="342" y1="36" x2="342" y2="152" stroke="#64748b" stroke-width="0.9" stroke-dasharray="3 2"/>
        <line x1="318" y1="116" x2="381" y2="116" stroke="${ictCol}" stroke-width="2.1"/>
        <line x1="318" y1="111" x2="318" y2="121" stroke="${ictCol}" stroke-width="1.2"/>
        <line x1="381" y1="111" x2="381" y2="121" stroke="${ictCol}" stroke-width="1.2"/>
        <line x1="278" y1="130" x2="406" y2="130" stroke="#10b981" stroke-width="1.8"/>
        <line x1="278" y1="125" x2="278" y2="135" stroke="#10b981" stroke-width="1.2"/>
        <line x1="406" y1="125" x2="406" y2="135" stroke="#10b981" stroke-width="1.2"/>
        ${tagPill(344, 104, Number.isFinite(card) ? `C: ${fnum(card, 1)}` : 'Diâm. Cardíaco', ictCol, 'middle')}
        ${tagPill(344, 146, Number.isFinite(tor) ? `T: ${fnum(tor, 1)}` : 'Diâm. Torácico', '#34d399', 'middle')}
        ${Number.isFinite(ict) ? tagPill(344, 166, `ICT = ${fnum(ict, 2)}`, ictCol, 'middle') : ''}
      `;
      paintDual('toraxIdxPreview', 'ctPa', 'chestPa', 'TC MEDIASTINO · AP / AORTA', 'RX TÓRAX PA · ICT',
        '', ov,
        [`AP/Ao: <b>${Number.isFinite(rApAo) ? fnum(rApAo, 2) : '≤ 1,0'}</b>`, `ICT: <b>${Number.isFinite(ict) ? fnum(ict, 2) : '≤ 0,50'}</b>`],
        [
          '<strong>AP/Ao (TC):</strong> medir tronco da artéria pulmonar e aorta ascendente no mesmo corte da bifurcação (normal ≤ 1,0; AP ≤ 29 mm H / ≤ 27 mm M).',
          '<strong>ICT (RX PA em ortostase):</strong> maior largura cardíaca ÷ maior diâmetro torácico interno (normal ≤ 0,50 no adulto).'
        ]
      );
    }

    // -------------------------------------------------------------------------
    // 5. ÍNDICE DE QANADLI — AngioTC Carga Embólica
    // -------------------------------------------------------------------------
    if (document.getElementById('qanPreviewSvg')) {
      const p = getNum('qanParcial') || 0;
      const t = getNum('qanTotal') || 0;
      const pts = clamp(p * 1 + t * 2, 0, 40);
      const pct = (pts / 40) * 100;
      const col = pct >= 40 ? '#ef4444' : (pct > 0 ? '#f59e0b' : '#10b981');
      const barW = clamp((pct / 100) * 164, 0, 164);
      const ov = `
        <path d="M100,82 Q122,72 148,88" fill="none" stroke="${col}" stroke-width="2.2" stroke-dasharray="${pct > 0 ? '4 2' : 'none'}" opacity="0.88"/>
        <!-- Barra de carga embolica no rodape com fundo escuro nitido -->
        <rect x="34" y="120" width="176" height="36" rx="4" fill="rgba(2,6,14,0.88)" stroke="#1e293b" stroke-width="0.8"/>
        <rect x="40" y="138" width="164" height="10" rx="3" fill="#0f172a" stroke="#334155" stroke-width="0.9"/>
        <rect x="40" y="138" width="${barW.toFixed(1)}" height="10" rx="3" fill="${col}" opacity="0.88"/>
        <line x1="${(40 + 164 * 0.4).toFixed(1)}" y1="134" x2="${(40 + 164 * 0.4).toFixed(1)}" y2="152" stroke="#f8fafc" stroke-width="1.1" stroke-dasharray="2 1.5"/>
        <text x="${(40 + 164 * 0.4).toFixed(1)}" y="131" text-anchor="middle" fill="#e2e8f0" font-size="6.3" font-family="monospace" font-weight="700">40% (16 pts)</text>
        ${tagPill(122, 34, `${pts}/40 pts (${fnum(pct, 0)}%)`, col, 'middle')}
      `;
      paintSingle('qanPreview', 'ctPa', 'ANGIOTC · CARGA EMBÓLICA (QANADLI)', '', ov,
        [`Pontuação: <b>${pts} / 40</b>`, `Obstrução: <b>${fnum(pct, 0)}%</b>`, `Corte VD: <b>≥ 40%</b>`],
        [
          '<strong>20 artérias segmentares</strong> (10 por pulmão): 1 pt por obstrução parcial, 2 pts por obstrução total.',
          'Carga embólica <strong>≥ 40% (≥ 16 pts)</strong> associa-se a maior risco de disfunção do ventrículo direito.'
        ]
      );
    }

    // -------------------------------------------------------------------------
    // 6. ÍNDICE DE HALLER — TC Tórax Axial (Pectus Excavatum)
    // -------------------------------------------------------------------------
    if (document.getElementById('hallerPreviewSvg')) {
      const tr = getNum('halTrans'), ap = getNum('halAp');
      const idx = (tr > 0 && ap > 0) ? (tr / ap) : NaN;
      const high = Number.isFinite(idx) && idx > 3.25;
      const col = !Number.isFinite(idx) ? '#38bdf8' : (high ? '#ef4444' : (idx >= 2.5 ? '#f59e0b' : '#10b981'));
      // In chest_ct_4c.jpg: inner transverse width x=44..200 at y=84; sternum posterior y=26 to anterior vertebra y=102 at x=124
      const ov = `
        <!-- Diametro transverso interno maximo (A) -->
        <line x1="44" y1="84" x2="200" y2="84" stroke="#38bdf8" stroke-width="2.0"/>
        <line x1="44" y1="78" x2="44" y2="90" stroke="#38bdf8" stroke-width="1.3"/>
        <line x1="200" y1="78" x2="200" y2="90" stroke="#38bdf8" stroke-width="1.3"/>
        <!-- Menor diametro AP esterno-vertebra (B) -->
        <line x1="124" y1="26" x2="124" y2="102" stroke="${col}" stroke-width="2.1"/>
        <line x1="118" y1="26" x2="130" y2="26" stroke="${col}" stroke-width="1.3"/>
        <line x1="118" y1="102" x2="130" y2="102" stroke="${col}" stroke-width="1.3"/>
        ${tagPill(76, 76, Number.isFinite(tr) ? `Transv. ${fnum(tr, 1)}cm` : 'Transverso (A)', '#38bdf8', 'middle')}
        ${tagPill(162, 46, Number.isFinite(ap) ? `AP ${fnum(ap, 1)}cm` : 'AP Esterno-Vért. (B)', col, 'middle')}
        ${Number.isFinite(idx) ? tagPill(124, 154, `Haller = ${fnum(idx, 2)} ${high ? '(> 3,25 CIRÚRGICO)' : ''}`, col, 'middle') : ''}
      `;
      paintSingle('hallerPreview', 'ct4c', 'TC AXIAL TÓRAX · ÍNDICE DE HALLER', '', ov,
        [`Haller (A÷B): <b>${Number.isFinite(idx) ? fnum(idx, 2) : '~2,5'}</b>`, `Corte cirúrgico: <b>&gt; 3,25</b>`],
        [
          '<strong>A (azul):</strong> maior diâmetro transverso interno da caixa torácica (face interna dos arcos costais).',
          '<strong>B (vertical):</strong> menor distância AP entre a face posterior do esterno e a face anterior do corpo vertebral.'
        ]
      );
    }

    // -------------------------------------------------------------------------
    // 7. TABELA DE REFERÊNCIA TÓRAX — TC Mediastino Calibrada
    // -------------------------------------------------------------------------
    if (document.getElementById('toraxRefPreviewSvg')) {
      const ov = `
        <!-- Aorta ascendente -->
        <line x1="91" y1="56" x2="115" y2="56" stroke="#10b981" stroke-width="1.9"/>
        ${tagPill(60, 44, 'Ao Asc ≤3,8cm', '#34d399', 'middle')}
        <!-- Tronco AP -->
        <line x1="117" y1="54" x2="139" y2="54" stroke="#38bdf8" stroke-width="1.9"/>
        ${tagPill(178, 44, 'AP ≤29/27mm', '#38bdf8', 'middle')}
        <!-- Aorta descendente -->
        <line x1="133" y1="114" x2="148" y2="114" stroke="#f59e0b" stroke-width="1.9"/>
        ${tagPill(186, 118, 'Ao Desc ≤3cm', '#fbbf24', 'middle')}
        <!-- Estacao subcarinal (7) -->
        <circle cx="124" cy="88" r="5" fill="none" stroke="#c084fc" stroke-width="1.2" stroke-dasharray="2 1.5"/>
        ${tagPill(64, 96, 'Subcarinal <12mm', '#d8b4fe', 'middle')}
      `;
      paintSingle('toraxRefPreview', 'ctPa', 'TC MEDIASTINO · MEDIDAS DE REFERÊNCIA', '', ov,
        ['Ao Asc: <b>≤ 3,8 cm</b>', 'Tronco AP: <b>≤ 29/27 mm</b>', 'Pericárdio: <b>≤ 2 mm</b>'],
        [
          'Medir grandes vasos perpendicularmente ao eixo longitudinal (aorta ascendente, descendente e tronco da AP na bifurcação).',
          'Linfonodos mediastinais: eixo curto <strong>&lt; 10 mm</strong> (estação subcarinal 7 até 12 mm).'
        ]
      );
    }

    // -------------------------------------------------------------------------
    // 8. ACR BI-RADS (Aba 1: Categoria 0-6 reativa à Modalidade MMG / USG / RM)
    // -------------------------------------------------------------------------
    if (document.getElementById('biPreviewSvg')) {
      const mod = document.getElementById('biMod')?.value || 'Mamografia';
      const achRaw = document.getElementById('biAchado')?.value || '3|...';
      const cat = achRaw.split('|')[0] || '3';
      const isHigh = ['4B', '4C', '5', '6'].includes(cat);
      const isBenign = ['1', '2', '3'].includes(cat);
      const col = isHigh ? '#ef4444' : (cat === '4A' || cat === '0' ? '#f59e0b' : '#10b981');

      if (mod.includes('Ultrassonografia')) {
        const key = isBenign ? 'usgCyst' : 'usgSusp';
        const ov = isBenign
          ? `<ellipse cx="150" cy="60" rx="28" ry="18" fill="none" stroke="${col}" stroke-width="1.3" stroke-dasharray="3 2"/>${tagPill(72, 48, `BI-RADS ${cat} (USG)`, col, 'middle')}${tagPill(72, 64, 'Oval · Paralelo · Reforço +', '#38bdf8', 'middle')}`
          : `<rect x="98" y="34" width="48" height="44" rx="4" fill="none" stroke="${col}" stroke-width="1.3" stroke-dasharray="3 2"/>${tagPill(192, 42, `BI-RADS ${cat} (USG)`, col, 'middle')}${tagPill(192, 58, 'Não-paralelo · Sombra +', '#fca5a5', 'middle')}`;
        paintSingle('biPreview', key, `USG MAMÁRIA · BI-RADS ${cat}`, '', ov,
          [`Modalidade: <b>USG Mama</b>`, `Categoria: <b>BI-RADS ${cat}</b>`],
          ['<strong>BI-RADS 2/3:</strong> oval, paralelo à pele, circunscrito (cisto anecoico com reforço posterior ou sólido homogêneo).', '<strong>BI-RADS 4C/5:</strong> irregular, mais alto que largo, margens angulares/espiculadas e sombra posterior.']
        );
      } else if (mod.includes('RM')) {
        const ov = isBenign
          ? `<circle cx="68" cy="112" r="14" fill="none" stroke="${col}" stroke-width="1.2" stroke-dasharray="3 2"/>${tagPill(68, 86, `BI-RADS ${cat} (RM)`, col, 'middle')}`
          : `<circle cx="167" cy="114" r="17" fill="none" stroke="${col}" stroke-width="1.4" stroke-dasharray="3 2"/>${tagPill(168, 86, `BI-RADS ${cat} (Realce Irreg.)`, col, 'middle')}`;
        paintSingle('biPreview', 'mriDce', `RM MAMAS 3T DCE · BI-RADS ${cat}`, '', ov,
          [`Modalidade: <b>RM Mamas</b>`, `Categoria: <b>BI-RADS ${cat}</b>`],
          ['Avaliar morfologia (nódulo vs. realce não-massa), padrão interno (homogêneo, heterogêneo, anelar) e curva cinética (I, II ou III).']
        );
      } else {
        const key = isHigh ? 'mammoSpic' : 'mammoParB';
        const defsBi = `<radialGradient id="biOvalGrad" cx="46%" cy="44%" r="58%">
          <stop offset="0%" stop-color="#f1f5f9" stop-opacity="0.58"/>
          <stop offset="72%" stop-color="#cbd5e1" stop-opacity="0.44"/>
          <stop offset="100%" stop-color="#94a3b8" stop-opacity="0.06"/>
        </radialGradient>`;
        const tissue = (!isHigh && (cat === '2' || cat === '3'))
          ? `<ellipse cx="118" cy="84" rx="18" ry="13" fill="url(#biOvalGrad)" filter="url(#txSoft_biPreview)"/>`
          : '';
        const ov = isHigh
          ? `<circle cx="118" cy="78" r="26" fill="none" stroke="${col}" stroke-width="1.3" stroke-dasharray="3 2"/>${tagPill(186, 44, `BI-RADS ${cat} (Espiculado)`, col, 'middle')}`
          : (cat === '1'
            ? tagPill(122, 84, 'Parênquima sem lesões (BI-RADS 1)', '#10b981', 'middle')
            : `<ellipse cx="118" cy="84" rx="20" ry="15" fill="none" stroke="${col}" stroke-width="1.2" stroke-dasharray="3 2"/>${tagPill(184, 54, `BI-RADS ${cat} (${cat === '0' ? 'Incompleto' : 'Circunscrito'})`, col, 'middle')}`);
        paintSingle('biPreview', key, `MAMOGRAFIA · BI-RADS ${cat}`, tissue, ov,
          [`Modalidade: <b>Mamografia</b>`, `Categoria: <b>BI-RADS ${cat}</b>`],
          ['Explore as abas ao lado (<strong>Nódulos</strong>, <strong>Calcificações</strong>, <strong>Densidade/Distorção</strong> e <strong>USG/RM</strong>) para o atlas visual detalhado de cada descritor.'],
          defsBi
        );
      }
    }

    // -------------------------------------------------------------------------
    // 9. BI-RADS ATLAS — NÓDULOS: FORMA & MARGENS (Placa Dupla MMG + Zoom Margem)
    // -------------------------------------------------------------------------
    if (document.getElementById('biMassDescSvg')) {
      const shape = document.getElementById('biMassShape')?.value || 'irregular';
      const margin = document.getElementById('biMassMargin')?.value || 'spiculated';
      const dens = document.getElementById('biMassDensity')?.value || 'high';
      const col = margin === 'spiculated' || margin === 'indistinct' ? '#ef4444' : (margin === 'microlobulated' || margin === 'obscured' ? '#f59e0b' : '#10b981');

      const fillTone = dens === 'high' ? '#f1f5f9' : (dens === 'equal' ? '#cbd5e1' : (dens === 'low' ? '#94a3b8' : '#334155'));
      const leftImg = margin === 'spiculated' ? 'mammoSpic' : 'mammoParB';

      // Build crisp mammographic lesion on left plate (if not using real spiculated plate)
      let leftTissue = '';
      if (margin !== 'spiculated') {
        const cx = 116, cy = 92;
        if (margin === 'circumscribed') {
          const path = shape === 'oval'
            ? `<ellipse cx="${cx}" cy="${cy}" rx="22" ry="15" fill="${fillTone}" opacity="0.88" stroke="#1e293b" stroke-width="1.2" filter="url(#txMicro_biMassDesc)"/>`
            : (shape === 'round'
              ? `<circle cx="${cx}" cy="${cy}" r="18" fill="${fillTone}" opacity="0.88" stroke="#1e293b" stroke-width="1.2" filter="url(#txMicro_biMassDesc)"/>`
              : (shape === 'lobulated'
                ? `<path d="M98,92 C98,78 112,72 120,80 C128,72 138,82 136,94 C138,106 124,112 116,105 C106,112 96,104 98,92 Z" fill="${fillTone}" opacity="0.88" stroke="#1e293b" stroke-width="1.2" filter="url(#txMicro_biMassDesc)"/>`
                : `<path d="M98,84 Q112,72 130,78 Q138,94 126,106 Q106,110 96,98 Z" fill="${fillTone}" opacity="0.86" filter="url(#txMicro_biMassDesc)"/>`));
          leftTissue = path;
          if (dens === 'fat') leftTissue += `<ellipse cx="${cx}" cy="${cy}" rx="12" ry="8" fill="#1e293b" opacity="0.72" filter="url(#txSoft_biMassDesc)"/>`;
        } else if (margin === 'obscured') {
          leftTissue = `<ellipse cx="${cx}" cy="${cy}" rx="20" ry="15" fill="${fillTone}" opacity="0.82" filter="url(#txMicro_biMassDesc)"/>
            <path d="M112,68 Q144,74 148,108 Q126,116 112,98 Z" fill="#cbd5e1" opacity="0.62" filter="url(#txSoft_biMassDesc)"/>`;
        } else if (margin === 'microlobulated') {
          leftTissue = `<path d="M100,88 C98,80 106,75 112,78 C116,72 126,74 128,80 C135,82 137,91 132,96 C135,103 127,109 120,106 C115,112 105,109 103,103 C96,100 95,92 100,88 Z" fill="${fillTone}" opacity="0.88" filter="url(#txMicro_biMassDesc)"/>`;
        } else {
          // indistinct
          leftTissue = `<path d="M98,86 Q116,70 134,84 Q138,102 118,110 Q96,104 98,86 Z" fill="${fillTone}" opacity="0.82" filter="url(#txSoft_biMassDesc)"/>
            <ellipse cx="${cx}" cy="${cy}" rx="22" ry="17" fill="${fillTone}" opacity="0.45" filter="url(#txSoft_biMassDesc)"/>`;
        }
      }

      // Right panel: High-magnification BI-RADS margin contour detail (classic radiology atlas comparison!)
      const mZoomMap = {
        circumscribed: `<ellipse cx="344" cy="96" rx="44" ry="30" fill="#cbd5e1" fill-opacity="0.22" stroke="#10b981" stroke-width="2.4"/>
          <text x="344" y="144" text-anchor="middle" fill="#34d399" font-size="7.2" font-family="monospace" font-weight="700">&gt; 75% BORDA NÍTIDA E LISA</text>`,
        obscured: `<ellipse cx="344" cy="96" rx="40" ry="28" fill="#cbd5e1" fill-opacity="0.20" stroke="#38bdf8" stroke-width="2.0" stroke-dasharray="140 80"/>
          <path d="M350,62 Q396,72 396,118 Q364,132 346,114 Z" fill="#94a3b8" opacity="0.45" filter="url(#txSoft_biMassDesc)"/>
          <text x="344" y="144" text-anchor="middle" fill="#fbbf24" font-size="7.2" font-family="monospace" font-weight="700">&gt; 25% OCULTA POR PARÊNQUIMA</text>`,
        microlobulated: `<path d="M306,96 C304,80 318,70 328,76 C334,64 352,64 358,76 C370,70 384,82 380,96 C386,108 374,122 362,118 C354,130 334,130 326,118 C312,122 300,108 306,96 Z" fill="#cbd5e1" fill-opacity="0.24" stroke="#f59e0b" stroke-width="2.3"/>
          <text x="344" y="144" text-anchor="middle" fill="#fbbf24" font-size="7.2" font-family="monospace" font-weight="700">ONDULAÇÕES CURTAS (MICROLÓBULOS)</text>`,
        indistinct: `<ellipse cx="344" cy="96" rx="42" ry="30" fill="#cbd5e1" fill-opacity="0.34" filter="url(#txSoft_biMassDesc)"/>
          <ellipse cx="344" cy="96" rx="34" ry="24" fill="none" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="4 4"/>
          <text x="344" y="144" text-anchor="middle" fill="#fca5a5" font-size="7.2" font-family="monospace" font-weight="700">SEM DEMARCAÇÃO NÍTIDA (INFILTRATIVA)</text>`,
        spiculated: `<g stroke="#ef4444" stroke-width="1.7" stroke-linecap="round">
            <line x1="344" y1="96" x2="344" y2="50"/><line x1="344" y1="96" x2="386" y2="64"/><line x1="344" y1="96" x2="394" y2="96"/>
            <line x1="344" y1="96" x2="384" y2="128"/><line x1="344" y1="96" x2="344" y2="140"/><line x1="344" y1="96" x2="304" y2="128"/>
            <line x1="344" y1="96" x2="294" y2="96"/><line x1="344" y1="96" x2="304" y2="62"/>
            <line x1="344" y1="96" x2="366" y2="54"/><line x1="344" y1="96" x2="322" y2="54"/>
            <line x1="344" y1="96" x2="390" y2="80"/><line x1="344" y1="96" x2="298" y2="112"/>
          </g>
          <path d="M322,86 Q344,72 366,86 Q370,108 344,118 Q318,108 322,86 Z" fill="#f1f5f9" fill-opacity="0.52" stroke="#ef4444" stroke-width="1.8"/>
          <text x="344" y="156" text-anchor="middle" fill="#fca5a5" font-size="7.2" font-family="monospace" font-weight="700">ESPÍCULAS RADIADAS · VPP &gt; 80–95%</text>`
      };

      const ov = `
        <circle cx="${margin === 'spiculated' ? 112 : 116}" cy="${margin === 'spiculated' ? 84 : 92}" r="26" fill="none" stroke="${col}" stroke-width="1.3" stroke-dasharray="3 2"/>
        <!-- Painel direito: detalhe ampliado do contorno de margem -->
        <rect x="236" y="24" width="218" height="154" rx="6" fill="#070c14" stroke="#1e293b" stroke-width="1"/>
        ${mZoomMap[margin] || mZoomMap.spiculated}
        ${tagPill(344, 38, `Forma: ${shape.toUpperCase()} · Margem: ${margin.toUpperCase()}`, col, 'middle')}
      `;
      paintDual('biMassDesc', leftImg, null,
        `MMG · ${margin === 'spiculated' ? 'NÓDULO ESPICULADO' : 'PARÊNQUIMA + NÓDULO'}`,
        'ZOOM MORFOLÓGICO · MARGENS BI-RADS v2025',
        leftTissue, ov,
        [`Forma: <b>${shape}</b>`, `Margem: <b>${margin}</b>`, `Densidade: <b>${dens}</b>`],
        [
          '<strong>BI-RADS v2025:</strong> forma <em>lobulada</em> reintroduzida; margem <em>microlobulada</em> removida. Preditor mais forte: <strong>espiculada (&gt; 80–95%)</strong>.',
          'Nódulos com <strong>gordura macroscópica</strong> (lipoma, hamartoma, linfonodo, cisto oleoso) são BI-RADS 2.'
        ]
      );
    }

    // -------------------------------------------------------------------------
    // 10. BI-RADS ATLAS — CALCIFICAÇÕES (Placa Dupla Ampliação + Morfologia/Distribuição)
    // -------------------------------------------------------------------------
    if (document.getElementById('biCalcDescSvg')) {
      const morph = document.getElementById('biCalcMorph')?.value || 'linear_branch';
      const dist = document.getElementById('biCalcDist')?.value || 'segmental';
      const isBenign = ['vascular', 'popcorn', 'rim', 'rod', 'milk', 'round_benign'].includes(morph);
      const col = isBenign ? '#10b981' : (morph === 'linear_branch' || morph === 'pleomorphic' ? '#ef4444' : '#f59e0b');
      const leftImg = morph === 'vascular' ? 'mammoVasc' : ((morph === 'linear_branch' || morph === 'pleomorphic') ? 'mammoCalcS' : 'mammoParB');

      // Realistic calcifications on left mammogram when using mammoParB
      let leftTissue = '';
      if (leftImg === 'mammoParB') {
        if (morph === 'popcorn') {
          leftTissue = `<g fill="#f8fafc" opacity="0.95" filter="url(#txMicro_biCalcDesc)">
            <circle cx="110" cy="84" r="7"/><circle cx="121" cy="80" r="6"/><circle cx="116" cy="92" r="7.5"/>
            <circle cx="105" cy="94" r="5"/><circle cx="126" cy="90" r="5.5"/>
          </g>`;
        } else if (morph === 'rim') {
          leftTissue = `<circle cx="116" cy="88" r="14" fill="rgba(15,23,42,0.45)" stroke="#f8fafc" stroke-width="2.2" filter="url(#txMicro_biCalcDesc)"/>`;
        } else if (morph === 'rod') {
          leftTissue = `<g stroke="#f8fafc" stroke-width="2.6" stroke-linecap="round" opacity="0.94">
            <line x1="92" y1="68" x2="112" y2="82"/><line x1="118" y1="86" x2="138" y2="100"/>
            <line x1="96" y1="104" x2="118" y2="96"/><line x1="126" y1="70" x2="144" y2="84"/>
          </g>`;
        } else if (morph === 'milk') {
          leftTissue = `<g fill="none" stroke="#f8fafc" stroke-width="2.2" stroke-linecap="round" opacity="0.92">
            <path d="M98,82 Q106,90 114,82"/><path d="M118,96 Q126,104 134,96"/><path d="M104,104 Q112,111 120,104"/>
          </g>`;
        } else if (morph === 'round_benign') {
          leftTissue = `<g fill="#f8fafc" opacity="0.95">
            <circle cx="104" cy="84" r="2.2"/><circle cx="116" cy="80" r="2.0"/><circle cx="122" cy="92" r="2.1"/>
            <circle cx="108" cy="96" r="1.9"/><circle cx="114" cy="90" r="2.0"/>
          </g>`;
        } else if (morph === 'amorphous') {
          leftTissue = `<g fill="#e2e8f0" opacity="0.65" filter="url(#txSoft_biCalcDesc)">
            <circle cx="104" cy="84" r="2.2"/><circle cx="112" cy="80" r="2.0"/><circle cx="118" cy="88" r="2.4"/>
            <circle cx="109" cy="93" r="1.9"/><circle cx="124" cy="84" r="2.1"/><circle cx="115" cy="98" r="2.0"/>
            <circle cx="102" cy="92" r="1.8"/><circle cx="122" cy="95" r="2.2"/>
          </g>`;
        } else {
          // coarse_het
          leftTissue = `<g fill="#f8fafc" opacity="0.92">
            <polygon points="104,80 110,77 112,84 105,86"/><polygon points="116,86 123,83 125,91 118,92"/>
            <polygon points="108,94 115,91 117,98 110,99"/><polygon points="124,78 130,76 131,82 125,83"/>
          </g>`;
        }
      }

      // Right panel: High-res distribution map (Diffuse / Regional / Grouped / Linear / Segmental toward nipple)
      let distSvg = '';
      if (dist === 'diffuse') {
        distSvg = `<g fill="${col}">${[[274,64],[312,56],[362,68],[402,60],[290,98],[344,90],[392,102],[280,130],[332,126],[384,134],[418,90]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2"/>`).join('')}</g>`;
      } else if (dist === 'regional') {
        distSvg = `<ellipse cx="348" cy="96" rx="46" ry="30" fill="rgba(245,158,11,0.12)" stroke="${col}" stroke-width="1.2" stroke-dasharray="3 2"/>
          <g fill="${col}">${[[318,86],[336,78],[356,84],[376,92],[326,104],[348,100],[368,108],[340,114]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2"/>`).join('')}</g>`;
      } else if (dist === 'grouped') {
        distSvg = `<circle cx="346" cy="96" r="18" fill="rgba(245,158,11,0.16)" stroke="${col}" stroke-width="1.4" stroke-dasharray="2.5 2"/>
          <g fill="${col}">${[[338,90],[346,87],[353,93],[342,99],[350,102],[345,94]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2"/>`).join('')}</g>
          <text x="346" y="126" text-anchor="middle" fill="#cbd5e1" font-size="6.8" font-family="monospace">≥ 5 calcif. em ≤ 2 cm</text>`;
      } else if (dist === 'linear') {
        distSvg = `<line x1="278" y1="98" x2="410" y2="92" stroke="${col}" stroke-width="1.0" stroke-dasharray="3 2"/>
          <g fill="${col}">${[[292,97],[310,96],[328,96],[346,95],[364,94],[382,93],[398,92]].map(([x, y]) => `<rect x="${x}" y="${y - 1.5}" width="6" height="3" rx="1"/>`).join('')}</g>
          <text x="346" y="126" text-anchor="middle" fill="#fca5a5" font-size="6.8" font-family="monospace">TRAJETO DUCTAL · VPP ~60%</text>`;
      } else {
        // segmental wedge pointing to nipple at right (x=420, y=96)
        distSvg = `<polygon points="414,96 276,56 276,136" fill="rgba(239,68,68,0.14)" stroke="${col}" stroke-width="1.3" stroke-dasharray="3 2"/>
          <g fill="${col}">${[[392,96],[372,92],[374,102],[352,84],[354,96],[350,108],[326,76],[330,90],[328,104],[322,116],[298,70],[302,88],[300,106],[296,122]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2"/>`).join('')}</g>
          <text x="418" y="88" text-anchor="end" fill="#94a3b8" font-size="6.4" font-family="monospace">PAPILA</text>
          <text x="344" y="152" text-anchor="middle" fill="#fca5a5" font-size="7.0" font-family="monospace" font-weight="700">SEGMENTAR (LOBO DUCTAL) · VPP ~62%</text>`;
      }

      const ov = `
        <rect x="236" y="24" width="218" height="154" rx="6" fill="#070c14" stroke="#1e293b" stroke-width="1"/>
        ${distSvg}
        ${tagPill(344, 38, `Distribuição: ${dist.toUpperCase()}`, col, 'middle')}
      `;
      paintDual('biCalcDesc', leftImg, null,
        `AMPLIAÇÃO MMG · ${isBenign ? 'BENIGNA' : 'SUSPEITA'}`,
        'MAPA DE DISTRIBUIÇÃO BI-RADS',
        leftTissue, ov,
        [`Morfologia: <b>${morph}</b>`, `Distribuição: <b>${dist}</b>`],
        [
          '<strong>Suspeita crescente (morfologia):</strong> amorfas (~20%) &lt; grosseiras heterogêneas (~15%) &lt; finas pleomórficas (~29%) &lt; <strong>lineares finas ramificadas (~70%)</strong>.',
          '<strong>Distribuição suspeita:</strong> agrupada &lt; linear (~60%) &lt; <strong>segmentar (~62%, território ductal)</strong>.'
        ]
      );
    }

    // -------------------------------------------------------------------------
    // 11. BI-RADS ATLAS — DENSIDADE ACR (A–D) & DISTORÇÃO ARQUITETURAL (Placa Dupla)
    // -------------------------------------------------------------------------
    if (document.getElementById('biDensDescSvg')) {
      const dens = document.getElementById('biDensity')?.value || 'C';
      const assoc = document.getElementById('biAssoc')?.value || 'distortion';
      const leftImg = dens === 'A' ? 'mammoDensA' : (dens === 'D' ? 'mammoDensD' : 'mammoParB');
      const col = assoc === 'distortion' || assoc === 'developing' ? '#ef4444' : (assoc === 'focal' ? '#f59e0b' : '#10b981');

      // Right plate: architectural distortion or asymmetry on real mammogram parenchyma (x=232..456)
      let rightTissue = '', rightOv = '';
      if (assoc === 'distortion') {
        rightTissue = `<g stroke="#cbd5e1" stroke-width="0.9" opacity="0.45" filter="url(#txSoft_biDensDesc)">
          <line x1="344" y1="92" x2="344" y2="54"/><line x1="344" y1="92" x2="378" y2="66"/>
          <line x1="344" y1="92" x2="386" y2="96"/><line x1="344" y1="92" x2="374" y2="126"/>
          <line x1="344" y1="92" x2="342" y2="132"/><line x1="344" y1="92" x2="312" y2="122"/>
          <line x1="344" y1="92" x2="304" y2="90"/><line x1="344" y1="92" x2="314" y2="62"/>
        </g>
        <circle cx="344" cy="92" r="4" fill="#0f172a" opacity="0.45" filter="url(#txSoft_biDensDesc)"/>`;
        rightOv = `<circle cx="344" cy="92" r="24" fill="none" stroke="#ef4444" stroke-width="1.3" stroke-dasharray="3 2"/>
          ${tagPill(344, 148, 'Raios convergentes SEM massa central', '#fca5a5', 'middle')}`;
      } else if (assoc === 'focal' || assoc === 'asymmetry_1v') {
        rightTissue = `<ellipse cx="346" cy="92" rx="28" ry="18" fill="#e2e8f0" opacity="0.46" filter="url(#txSoft_biDensDesc)"/>`;
        rightOv = `<ellipse cx="346" cy="92" rx="30" ry="20" fill="none" stroke="${col}" stroke-width="1.3" stroke-dasharray="3 2"/>
          ${tagPill(344, 148, assoc === 'asymmetry_1v' ? '1 incidência (v2025 — avaliar DBT/comp.)' : 'Vista em 2 incidências (< 1 quadrante)', col, 'middle')}`;
      } else if (assoc === 'global') {
        rightTissue = `<ellipse cx="346" cy="92" rx="52" ry="44" fill="#cbd5e1" opacity="0.32" filter="url(#txSoft_biDensDesc)"/>`;
        rightOv = tagPill(344, 148, '> 1 quadrante sem massa/distorção', '#34d399', 'middle');
      } else {
        rightOv = tagPill(344, 148, 'Sem distorção ou assimetria', '#34d399', 'middle');
      }

      const densTint = dens === 'C'
        ? `<ellipse cx="116" cy="92" rx="52" ry="48" fill="#e2e8f0" opacity="0.22" filter="url(#txSoft_biDensDesc)"/>`
        : '';
      const leftOv = tagPill(116, 156, `Padrão ACR ${dens} (${dens === 'A' ? 'Adiposa' : (dens === 'B' ? 'Esparsa' : (dens === 'C' ? 'Heterog. Densa' : 'Extrem. Densa'))})`, dens === 'C' || dens === 'D' ? '#fbbf24' : '#34d399', 'middle');

      paintDual('biDensDesc', leftImg, 'mammoParB',
        `COMPOSIÇÃO MAMÁRIA · ACR ${dens}`,
        `ACHADO · ${assoc === 'distortion' ? 'DISTORÇÃO ARQUITETURAL' : (assoc === 'none' ? 'SEM DISTORÇÃO' : 'ASSIMETRIA')}`,
        densTint + rightTissue, leftOv + rightOv,
        [`Densidade: <b>ACR ${dens}</b>`, `Achado: <b>${assoc}</b>`],
        [
          '<strong>ACR C e D:</strong> reduzem a sensibilidade da mamografia para nódulos isodensos — considerar rastreamento suplementar (USG/RM) conforme risco.',
          '<strong>Distorção arquitetural:</strong> linhas retas convergindo para um ponto sem massa central (pesquisar cicatriz cirúrgica prévia; se ausente → biópsia).'
        ]
      );
    }

    // -------------------------------------------------------------------------
    // 12. BI-RADS ATLAS — USG 14 MHz + RM 3T DCE & CURVA CINÉTICA (Placa Dupla)
    // -------------------------------------------------------------------------
    if (document.getElementById('biUsgMriDescSvg')) {
      const usg = document.getElementById('biUsgPattern')?.value || 'susp';
      const mri = document.getElementById('biMriCurve')?.value || 'type3';
      const leftImg = (usg === 'susp' || usg === 'nml') ? 'usgSusp' : 'usgCyst';
      const uCol = (usg === 'susp' || usg === 'nml') ? '#ef4444' : (usg === 'fibro' ? '#f59e0b' : '#10b981');
      const mCol = mri === 'type1' ? '#10b981' : (mri === 'type2' ? '#f59e0b' : '#ef4444');

      // For fibroadenoma on usgCyst or NML indistinct zone
      const leftTissue = usg === 'fibro'
        ? `<ellipse cx="144" cy="66" rx="23" ry="15" fill="#475569" opacity="0.68" filter="url(#txSoft_biUsgMriDesc)"/>`
        : (usg === 'nml' ? `<ellipse cx="116" cy="72" rx="34" ry="18" fill="#1e293b" opacity="0.45" filter="url(#txSoft_biUsgMriDesc)"/>` : '');

      const leftOv = usg === 'nml'
        ? `<ellipse cx="116" cy="72" rx="36" ry="20" fill="none" stroke="#ef4444" stroke-width="1.4" stroke-dasharray="4 3"/>
           ${tagPill(116, 42, 'Lesão Não-Massa (NML · v2025)', '#fca5a5', 'middle')}
           ${tagPill(116, 134, 'Sem contorno nodular definido', '#fbbf24', 'middle')}`
        : (usg === 'susp'
        ? `<!-- Calipers: Altura > Largura (Nao paralelo) + Sombra posterior -->
           <line x1="115" y1="50" x2="115" y2="92" stroke="#ef4444" stroke-width="1.8"/>
           <line x1="101" y1="71" x2="129" y2="71" stroke="#38bdf8" stroke-width="1.5"/>
           ${tagPill(64, 52, 'Não paralelo (A > L)', '#ef4444', 'middle')}
           ${tagPill(178, 134, 'Halo Ecogênico + Sombra', '#fca5a5', 'middle')}`
        : `<!-- Calipers: Largura > Altura (Paralelo) + Reforco posterior -->
           <line x1="120" y1="66" x2="168" y2="66" stroke="#10b981" stroke-width="1.8"/>
           <line x1="144" y1="51" x2="144" y2="81" stroke="#38bdf8" stroke-width="1.5"/>
           ${tagPill(62, 54, 'Paralelo (L > A)', '#34d399', 'middle')}
           ${tagPill(144, 126, usg === 'cyst' ? 'Reforço Acústico +' : 'Hipoecoico Homog.', '#38bdf8', 'middle')}`);

      // Right plate (breast_mri_dce.jpg at x=232,y=6): lesion at (389,120) + clean Kinetic Curve Inset at top-right!
      const curvePath = mri === 'type1'
        ? 'M370,74 L388,58 Q412,48 444,38'
        : (mri === 'type2'
          ? 'M370,74 L386,44 L444,44'
          : 'M370,74 L384,38 Q412,52 444,68');
      const rightTissue = mri === 'nme_seg'
        ? `<path d="M376,98 L398,136 L378,136 Z" fill="#f8fafc" opacity="0.35" filter="url(#txSoft_biUsgMriDesc)"/>`
        : '';
      const rightOv = `
        <circle cx="389" cy="120" r="17" fill="none" stroke="${mCol}" stroke-width="1.4" stroke-dasharray="3 2"/>
        <!-- Inset da Curva Cinetica DCE (Sinal x Tempo) -->
        <rect x="364" y="26" width="88" height="58" rx="4" fill="rgba(2,6,14,0.9)" stroke="${mCol}" stroke-width="1"/>
        <text x="408" y="35" text-anchor="middle" fill="#cbd5e1" font-size="6.1" font-family="monospace" font-weight="700">${mri === 'nme_seg' ? 'NME SEGMENTAR' : (mri === 'type1' ? 'TIPO I (PERSIST.)' : (mri === 'type2' ? 'TIPO II (PLATÔ)' : 'TIPO III (WASHOUT)'))}</text>
        <line x1="370" y1="74" x2="446" y2="74" stroke="#475569" stroke-width="0.9"/>
        <line x1="370" y1="38" x2="370" y2="74" stroke="#475569" stroke-width="0.9"/>
        <path d="${curvePath}" fill="none" stroke="${mCol}" stroke-width="2.0" stroke-linecap="round"/>
        <text x="444" y="81" text-anchor="end" fill="#64748b" font-size="5.6" font-family="monospace">Tempo (min)</text>
      `;

      paintDual('biUsgMriDesc', leftImg, 'mriDce',
        `USG 14 MHz · ${usg === 'nml' ? 'LESÃO NÃO-MASSA (v2025)' : (usg === 'susp' ? 'SUSPEITO (4C/5)' : (usg === 'cyst' ? 'CISTO SIMPLES (2)' : 'PROV. BENIGNO (3)'))}`,
        `RM 3T DCE (v2025) · ${mri === 'nme_seg' ? 'NME CLUMPED' : mri.toUpperCase()}`,
        leftTissue + rightTissue, leftOv + rightOv,
        [`USG: <b>${usg === 'nml' ? 'NML Indistinta (v2025)' : (usg === 'susp' ? 'Não paralelo + Halo/Sombra' : (usg === 'cyst' ? 'Anecoico + Reforço' : 'Oval + Paralelo'))}</b>`, `RM: <b>${mri === 'type1' ? 'Tipo I' : (mri === 'type2' ? 'Tipo II' : (mri === 'type3' ? 'Tipo III Washout' : 'NME Segmentar'))}</b>`],
        [
          '<strong>USG v2025:</strong> inclui <strong>lesão não-massa (NML)</strong> e <strong>halo ecogênico (echogenic rind)</strong>; orientação não paralela e sombra posterior mantêm alto VPP.',
          '<strong>RM DCE v2025:</strong> termo <em>"foco"</em> removido (usar massa ou NME) e fase inicial renomeada para <strong>fase precoce</strong>; Curva Tipo III e NME clumped = alto VPP.'
        ]
      );
    }
  }

  window.renderRealisticToraxExams = renderRealisticToraxExams;
})();
