/* ==========================================================================

   RADREF — CALCULADORAS: USG, DOPPLER, OBSTETRÍCIA & PEDIATRIA

   ========================================================================== */

    /* ==========================================================================
       USG & DOPPLER (TI-RADS, IR/RAR, CARÓTIDA, OBSTÉTRICO)
       ========================================================================== */
    function toggleTrFocoNone() {
      if (document.getElementById('trFoco0').checked) {
        ['trFoco1', 'trFoco2', 'trFoco3'].forEach(id => document.getElementById(id).checked = false);
      }
      calcTirads();
    }

    function toggleTrFocoItem() {
      const any = ['trFoco1', 'trFoco2', 'trFoco3'].some(id => document.getElementById(id).checked);
      document.getElementById('trFoco0').checked = !any;
      calcTirads();
    }


    function calcTirads() {
      const [compRaw, compTxt] = document.getElementById('trComp').value.split('|');
      const [ecoRaw, ecoTxt] = document.getElementById('trEco').value.split('|');
      const [formaRaw, formaTxt] = document.getElementById('trForma').value.split('|');
      const [margRaw, margTxt] = document.getElementById('trMarg').value.split('|');
      const diam = num('trDiam');
      const loc = document.getElementById('trLoc').value.trim();

      const isSpongiform = compRaw === '0s';
      let pts = 0;
      const focosTxt = [];

      if (!isSpongiform) {
        pts += parseInt(compRaw, 10) + parseInt(ecoRaw, 10) + parseInt(formaRaw, 10) + parseInt(margRaw, 10);
        if (document.getElementById('trFoco1').checked) { pts += 1; focosTxt.push('macrocalcificações'); }
        if (document.getElementById('trFoco2').checked) { pts += 2; focosTxt.push('calcificações periféricas'); }
        if (document.getElementById('trFoco3').checked) { pts += 3; focosTxt.push('focos ecogênicos puntiformes'); }
      }

      let cat, label, status, condutaRegra, condutaAtual;
      if (isSpongiform || pts === 0) {
        cat = 'TR1'; label = 'Benigno'; status = 'ok';
        condutaRegra = 'Sem necessidade de PAAF ou seguimento.'; condutaAtual = condutaRegra;
      } else if (pts === 1 || pts === 2) {
        cat = 'TR2'; label = 'Não suspeito'; status = 'ok';
        condutaRegra = 'Sem necessidade de PAAF ou seguimento.'; condutaAtual = condutaRegra;
      } else if (pts === 3) {
        cat = 'TR3'; label = 'Levemente suspeito'; status = 'warn';
        condutaRegra = 'Seguimento se ≥ 1,5 cm | PAAF se ≥ 2,5 cm.';
        if (Number.isFinite(diam) && diam > 0) {
          if (diam >= 2.5) condutaAtual = 'Indicação de PAAF (≥ 2,5 cm).';
          else if (diam >= 1.5) condutaAtual = 'Indicação de seguimento ultrassonográfico (1, 3 e 5 anos).';
          else condutaAtual = 'Abaixo do limiar de seguimento (< 1,5 cm).';
        } else condutaAtual = condutaRegra;
      } else if (pts >= 4 && pts <= 6) {
        cat = 'TR4'; label = 'Moderadamente suspeito'; status = 'warn';
        condutaRegra = 'Seguimento se ≥ 1,0 cm | PAAF se ≥ 1,5 cm.';
        if (Number.isFinite(diam) && diam > 0) {
          if (diam >= 1.5) condutaAtual = 'Indicação de PAAF (≥ 1,5 cm).';
          else if (diam >= 1.0) condutaAtual = 'Indicação de seguimento ultrassonográfico (1, 2, 3 e 5 anos).';
          else condutaAtual = 'Abaixo do limiar de seguimento (< 1,0 cm).';
        } else condutaAtual = condutaRegra;
      } else {
        cat = 'TR5'; label = 'Altamente suspeito'; status = 'danger';
        condutaRegra = 'Seguimento se ≥ 0,5 cm | PAAF se ≥ 1,0 cm.';
        if (Number.isFinite(diam) && diam > 0) {
          if (diam >= 1.0) condutaAtual = 'Indicação de PAAF (≥ 1,0 cm).';
          else if (diam >= 0.5) condutaAtual = 'Indicação de seguimento ultrassonográfico anual por até 5 anos.';
          else condutaAtual = 'Abaixo do limiar de seguimento (< 0,5 cm).';
        } else condutaAtual = condutaRegra;
      }

      document.getElementById('trVal').textContent = `${cat} — ${pts} ${pts === 1 ? 'ponto' : 'pontos'}`;
      document.getElementById('trTag').textContent = label;
      document.getElementById('trDesc').textContent = `${condutaAtual} (Critério ${cat}: ${condutaRegra})`;
      setBoxStatus('trRes', status);

      const locStr = loc ? ` localizado no ${loc}` : '';
      const diamStr = (Number.isFinite(diam) && diam > 0) ? `, medindo ${fmt(diam, 1)} cm no maior eixo` : '';
      const focosStr = focosTxt.length ? `, apresentando ${focosTxt.join(' e ')}` : ', sem focos ecogênicos suspeitos';
      const descNod = isSpongiform
        ? `Nódulo tireoidiano${locStr}, de aspecto espongiforme${diamStr}`
        : `Nódulo tireoidiano${locStr}, ${compTxt}, ${ecoTxt}, ${formaTxt}, de margens ${margTxt}${focosStr}${diamStr}`;

      renderTiradsPreview(compRaw, ecoRaw, formaRaw, margRaw, document.getElementById('trFoco1').checked, document.getElementById('trFoco2').checked, document.getElementById('trFoco3').checked);
      if (typeof window.renderRealisticUsgExams === 'function') window.renderRealisticUsgExams();
      document.getElementById('trReport').textContent =
        `${descNod}. Classificação ACR TI-RADS (2017): ${cat} (${pts} pontos — ${label.toLowerCase()}). ${condutaAtual}`;
    }

    function resetTirads() {
      document.getElementById('trComp').selectedIndex = 3;
      document.getElementById('trEco').selectedIndex = 1;
      document.getElementById('trForma').selectedIndex = 0;
      document.getElementById('trMarg').selectedIndex = 0;
      document.getElementById('trDiam').value = '';
      document.getElementById('trLoc').value = '';
      document.getElementById('trFoco0').checked = true;
      ['trFoco1', 'trFoco2', 'trFoco3'].forEach(id => document.getElementById(id).checked = false);
      calcTirads();
    }

    function calcDoppler() {
      const phrases = [];

      const vps = num('irVps'), vdf = num('irVdf');
      if (Number.isFinite(vps) && Number.isFinite(vdf) && vps > 0 && vdf >= 0) {
        const ir = (vps - vdf) / vps;
        let cls, st;
        if (ir > 0.70) { cls = 'Elevado (> 0,70)'; st = 'warn'; }
        else if (ir < 0.50) { cls = 'Reduzido (< 0,50)'; st = 'warn'; }
        else { cls = 'Normal (0,50–0,70)'; st = 'ok'; }
        document.getElementById('irVal').textContent = fmt(ir, 2);
        document.getElementById('irTag').textContent = cls;
        setBoxStatus('irRes', st);
        phrases.push(`Índice de resistividade (IR) calculado em ${fmt(ir, 2)} (${cls.toLowerCase()}).`);
      } else {
        document.getElementById('irVal').textContent = '—';
        document.getElementById('irTag').textContent = 'Renal normal: 0,50–0,70';
        setBoxStatus('irRes', null);
      }

      const ren = num('rarRen'), ao = num('rarAo');
      if (Number.isFinite(ren) && Number.isFinite(ao) && ren > 0 && ao > 0) {
        const rar = ren / ao;
        const sig = rar >= 3.5 || ren >= 200;
        const cls = sig ? 'Suspeita de estenose ≥ 60%' : 'Sem critério de estenose ≥ 60%';
        document.getElementById('rarVal').textContent = fmt(rar, 2);
        document.getElementById('rarTag').textContent = cls;
        setBoxStatus('rarRes', sig ? 'danger' : 'ok');
        phrases.push(`Relação reno-aórtica (RAR) de ${fmt(rar, 2)} (VPS artéria renal: ${fmt(ren, 0)} cm/s; VPS aorta: ${fmt(ao, 0)} cm/s — ${cls.toLowerCase()}).`);
      } else {
        document.getElementById('rarVal').textContent = '—';
        document.getElementById('rarTag').textContent = 'Estenose ≥ 60% se RAR ≥ 3,5';
        setBoxStatus('rarRes', null);
      }

      document.getElementById('dopplerReport').textContent = phrases.length
        ? phrases.join(' ')
        : 'Insira os valores de VPS/VDF para gerar o texto Doppler.';
      renderAllScorePreviews();
    }

    function resetDoppler() {
      ['irVps', 'irVdf', 'rarRen', 'rarAo'].forEach(id => document.getElementById(id).value = '');
      calcDoppler();
    }

    function calcCarotida() {
      const side = document.getElementById('carSide').value;
      const placa = document.getElementById('carPlaca').value === 'sim';
      const vpsIca = num('carVpsIca'), vdfIca = num('carVdfIca'), vpsCca = num('carVpsCca');

      if (!Number.isFinite(vpsIca) || vpsIca < 0) {
        document.getElementById('carVal').textContent = '—';
        document.getElementById('carTag').textContent = 'Aguardando velocidades';
        document.getElementById('carReport').textContent = 'Informe as velocidades espectrais da carótida.';
        setBoxStatus('carRes', null);
        renderAllScorePreviews();
        return;
      }

      const ratio = (Number.isFinite(vpsCca) && vpsCca > 0) ? (vpsIca / vpsCca) : NaN;
      let grau, st;

      if (vpsIca === 0) {
        grau = 'Oclusão total (ausência de fluxo detectável)'; st = 'danger';
      } else if (vpsIca > 230 || (Number.isFinite(ratio) && ratio > 4.0) || (Number.isFinite(vdfIca) && vdfIca > 100)) {
        grau = 'Estenose ≥ 70% (não suboclusiva)'; st = 'danger';
      } else if (vpsIca >= 125 || (Number.isFinite(ratio) && ratio >= 2.0) || (Number.isFinite(vdfIca) && vdfIca >= 40)) {
        grau = 'Estenose de 50–69%'; st = 'warn';
      } else {
        grau = placa ? 'Estenose < 50% (com placa)' : 'Normal (sem estenose significativa)'; st = 'ok';
      }

      document.getElementById('carVal').textContent = Number.isFinite(ratio)
        ? `VPS: ${fmt(vpsIca, 0)} cm/s | Razão: ${fmt(ratio, 2)}`
        : `VPS: ${fmt(vpsIca, 0)} cm/s`;
      document.getElementById('carTag').textContent = grau;
      document.getElementById('carDesc').textContent = 'Critérios SRU 2003: < 125 cm/s (< 50%); 125–230 cm/s (50–69%); > 230 cm/s (≥ 70%).';
      setBoxStatus('carRes', st);

      const vdfTxt = Number.isFinite(vdfIca) ? `, VDF de ${fmt(vdfIca, 0)} cm/s` : '';
      const ratTxt = Number.isFinite(ratio) ? ` e relação VPS ACI/ACC de ${fmt(ratio, 2)}` : '';
      const sideName = side === 'direita' ? 'Artéria carótida interna direita' : 'Artéria carótida interna esquerda';

      document.getElementById('carReport').textContent =
        `${sideName} apresentando VPS de ${fmt(vpsIca, 0)} cm/s${vdfTxt}${ratTxt} — compatível com ${grau.toLowerCase()} pelos critérios do Consenso SRU.`;
      renderAllScorePreviews();
    }

    function resetCarotida() {
      ['carVpsIca', 'carVdfIca', 'carVpsCca'].forEach(id => document.getElementById(id).value = '');
      calcCarotida();
    }

    function calcObsDoppler() {
      const phrases = [];
      const vps = num('obsVps'), vdf = num('obsVdf'), vm = num('obsVm');
      if (Number.isFinite(vps) && Number.isFinite(vdf) && Number.isFinite(vm) && vm > 0) {
        const ip = (vps - vdf) / vm;
        document.getElementById('obsIpVal').textContent = `IP: ${fmt(ip, 2)}`;
        phrases.push(`Índice de pulsatilidade (IP) calculado em ${fmt(ip, 2)}.`);
      } else {
        document.getElementById('obsIpVal').textContent = 'IP: —';
      }

      const acm = num('obsIpAcm'), au = num('obsIpAu');
      if (Number.isFinite(acm) && Number.isFinite(au) && acm > 0 && au > 0) {
        const rcp = acm / au;
        const low = rcp < 1.0;
        document.getElementById('obsRcpVal').textContent = `RCP: ${fmt(rcp, 2)}`;
        document.getElementById('obsRcpTag').textContent = low ? 'Alterada (< 1,0 — centralização)' : 'Preservada (≥ 1,0)';
        setBoxStatus('obsRcpRes', low ? 'danger' : 'ok');
        phrases.push(`Relação cérebro-placentária (RCP) de ${fmt(rcp, 2)} (IP ACM: ${fmt(acm, 2)} / IP Artéria Umbilical: ${fmt(au, 2)} — ${low ? 'reduzida, sugerindo centralização hemodinâmica fetal' : 'preservada'}).`);
      } else {
        document.getElementById('obsRcpVal').textContent = 'RCP: —';
        document.getElementById('obsRcpTag').textContent = 'Normal > 1,0–1,08';
        setBoxStatus('obsRcpRes', null);
      }

      document.getElementById('obsReport').textContent = phrases.length
        ? phrases.join(' ')
        : 'Informe os valores espectrais ou os IPs da ACM e Artéria Umbilical.';
      renderAllScorePreviews();
    }

    function resetObsDoppler() {
      ['obsVps', 'obsVdf', 'obsVm', 'obsIpAcm', 'obsIpAu'].forEach(id => document.getElementById(id).value = '');
      calcObsDoppler();
    }

    /* ==========================================================================
       PEDIATRIA
       ========================================================================== */
    const pedRefData = {
      rn:   { label: 'Recém-nascido (0–1 mês)', figMax: 7.0,  bacoMax: 5.0,  rimMin: 4.0, rimMax: 5.0 },
      '3m': { label: '3 meses (1–4 meses)',     figMax: 7.5,  bacoMax: 5.8,  rimMin: 4.8, rimMax: 5.8 },
      '6m': { label: '6 meses (5–9 meses)',     figMax: 8.0,  bacoMax: 6.2,  rimMin: 5.2, rimMax: 6.2 },
      '1a': { label: '1 ano (10–18 meses)',     figMax: 9.0,  bacoMax: 7.0,  rimMin: 5.5, rimMax: 6.8 },
      '2a': { label: '2 anos (1,5–2,5 anos)',   figMax: 9.5,  bacoMax: 7.5,  rimMin: 6.0, rimMax: 7.4 },
      '4a': { label: '4 anos (3–5 anos)',       figMax: 10.5, bacoMax: 8.0,  rimMin: 6.8, rimMax: 8.0 },
      '6a': { label: '6 anos (5–7 anos)',       figMax: 11.5, bacoMax: 9.0,  rimMin: 7.3, rimMax: 8.6 },
      '8a': { label: '8 anos (7–9 anos)',       figMax: 12.0, bacoMax: 9.5,  rimMin: 7.8, rimMax: 9.2 },
      '10a':{ label: '10 anos (9–11 anos)',     figMax: 13.0, bacoMax: 10.5, rimMin: 8.3, rimMax: 9.8 },
      '12a':{ label: '12 anos (11–13 anos)',    figMax: 13.5, bacoMax: 11.0, rimMin: 8.8, rimMax: 10.4},
      '15a':{ label: '15 anos (14–17 anos)',    figMax: 15.0, bacoMax: 12.0, rimMin: 9.5, rimMax: 11.2}
    };

    function calcPedBio() {
      const key = document.getElementById('pedAgeGroup').value;
      const ref = pedRefData[key];
      const rd = num('pedRimD'), re = num('pedRimE'), bc = num('pedBaco'), fg = num('pedFigado');

      document.getElementById('pedBioVal').textContent = `Ref. (${ref.label})`;
      document.getElementById('pedBioTag').textContent = `Fígado ≤ ${fmt(ref.figMax, 1)} cm | Baço ≤ ${fmt(ref.bacoMax, 1)} cm | Rins ${fmt(ref.rimMin, 1)}–${fmt(ref.rimMax, 1)} cm`;
      document.getElementById('pedBioDesc').textContent =
        `Para ${ref.label}: Fígado (LHD) até ${fmt(ref.figMax, 1)} cm; Baço até ${fmt(ref.bacoMax, 1)} cm; Rins entre ${fmt(ref.rimMin, 1)} e ${fmt(ref.rimMax, 1)} cm.`;

      let anyAbnormal = false;
      const phrases = [];

      if (Number.isFinite(fg) && fg > 0) {
        const abn = fg > ref.figMax;
        if (abn) anyAbnormal = true;
        phrases.push(`Fígado medindo ${fmt(fg, 1)} cm no plano longitudinal (LHD), ${abn ? 'discretamente aumentado para a faixa etária (ref: ≤ ' + fmt(ref.figMax, 1) + ' cm)' : 'de dimensões normais para a faixa etária'}.`);
      }
      if (Number.isFinite(bc) && bc > 0) {
        const abn = bc > ref.bacoMax;
        if (abn) anyAbnormal = true;
        phrases.push(`Baço medindo ${fmt(bc, 1)} cm no maior eixo, ${abn ? 'aumentado para a faixa etária (ref: ≤ ' + fmt(ref.bacoMax, 1) + ' cm)' : 'de dimensões normais para a faixa etária'}.`);
      }
      if (Number.isFinite(rd) && rd > 0) {
        const abn = rd < ref.rimMin || rd > ref.rimMax;
        if (abn) anyAbnormal = true;
        phrases.push(`Rim direito medindo ${fmt(rd, 1)} cm (${abn ? 'fora da faixa esperada de ' + fmt(ref.rimMin, 1) + '–' + fmt(ref.rimMax, 1) + ' cm para a idade' : 'dimensões normais para a idade'}).`);
      }
      if (Number.isFinite(re) && re > 0) {
        const abn = re < ref.rimMin || re > ref.rimMax;
        if (abn) anyAbnormal = true;
        phrases.push(`Rim esquerdo medindo ${fmt(re, 1)} cm (${abn ? 'fora da faixa esperada de ' + fmt(ref.rimMin, 1) + '–' + fmt(ref.rimMax, 1) + ' cm para a idade' : 'dimensões normais para a idade'}).`);
      }

      setBoxStatus('pedBioRes', phrases.length ? (anyAbnormal ? 'warn' : 'ok') : 'ok');
      document.getElementById('pedBioReport').textContent = phrases.length
        ? phrases.join(' ')
        : `Valores de referência para ${ref.label}: Fígado ≤ ${fmt(ref.figMax, 1)} cm; Baço ≤ ${fmt(ref.bacoMax, 1)} cm; Rins ${fmt(ref.rimMin, 1)}–${fmt(ref.rimMax, 1)} cm.`;
    }

    function resetPedBio() {
      ['pedRimD', 'pedRimE', 'pedBaco', 'pedFigado'].forEach(id => document.getElementById(id).value = '');
      calcPedBio();
    }

    function calcPiloro() {
      const m = num('pilMusc'), c = num('pilComp'), d = num('pilDiam');
      if (!Number.isFinite(m) && !Number.isFinite(c)) {
        document.getElementById('pilVal').textContent = '—';
        document.getElementById('pilTag').textContent = 'Normal: Músculo < 3 mm | Canal < 15 mm';
        document.getElementById('pilReport').textContent = 'Informe a espessura muscular e/ou comprimento do canal pilórico.';
        setBoxStatus('pilRes', null);
        renderAllScorePreviews();
        return;
      }

      const posM = Number.isFinite(m) && m >= 3.0;
      const posC = Number.isFinite(c) && c >= 15.0;
      const borderM = Number.isFinite(m) && m >= 2.5 && m < 3.0;

      let resTxt = '', tag = '', st = 'ok', concl = '';
      if (posM && (posC || !Number.isFinite(c))) {
        resTxt = 'Positivo para EHP'; tag = 'Critérios atingidos (Músculo ≥ 3 mm)'; st = 'danger';
        concl = 'achados ultrassonográficos compatíveis com estenose hipertrófica do piloro (correlacionar com ausência de abertura do canal e passagem do conteúdo gástrico)';
      } else if (posM || posC || borderM) {
        resTxt = 'Limítrofe / Suspeito'; tag = 'Correlacionar com dinâmica e idade/peso'; st = 'warn';
        concl = 'achados limítrofes para estenose hipertrófica do piloro (avaliar passagem gástrica em tempo real e considerar reavaliação ultrassonográfica se persistência clínica)';
      } else {
        resTxt = 'Normal (Sem critérios de EHP)'; tag = 'Músculo < 3 mm e Canal < 15 mm'; st = 'ok';
        concl = 'canal pilórico de dimensões normais para a faixa etária, sem critérios ultrassonográficos de estenose hipertrófica do piloro';
      }

      document.getElementById('pilVal').textContent = resTxt;
      document.getElementById('pilTag').textContent = tag;
      setBoxStatus('pilRes', st);

      const parts = [];
      if (Number.isFinite(m)) parts.push(`espessura da camada muscular de ${fmt(m, 1)} mm`);
      if (Number.isFinite(c)) parts.push(`comprimento do canal pilórico de ${fmt(c, 1)} mm`);
      if (Number.isFinite(d)) parts.push(`diâmetro transverso de ${fmt(d, 1)} mm`);

      document.getElementById('pilReport').textContent =
        `Região antro-pilórica avaliada à ultrassonografia apresentando ${parts.join(', ')} — ${concl}.`;
      renderAllScorePreviews();
    }

    function resetPiloro() {
      ['pilMusc', 'pilComp', 'pilDiam'].forEach(id => document.getElementById(id).value = '');
      calcPiloro();
    }

    function calcGraf() {
      const side = document.getElementById('grafSide').value;
      const age = document.getElementById('grafAge').value;
      const alfa = num('grafAlfa');
      const beta = num('grafBeta');

      if (!Number.isFinite(alfa) || alfa <= 0) {
        document.getElementById('grafVal').textContent = '—';
        document.getElementById('grafTag').textContent = 'Normal: α ≥ 60° (Tipo I)';
        document.getElementById('grafReport').textContent = 'Informe ao menos o ângulo Alfa (α) para classificar segundo Graf.';
        setBoxStatus('grafRes', null);
        renderAllScorePreviews();
        return;
      }

      let tipo = '', desc = '', st = 'ok';
      if (alfa >= 60) {
        const sub = Number.isFinite(beta) ? (beta <= 55 ? 'Ia' : 'Ib') : 'I';
        tipo = `Tipo ${sub} (Quadril Maduro / Normal)`;
        desc = 'Teto ósseo bem formado (α ≥ 60°) e cobertura cartilaginosa adequada. Quadril normal.';
        st = 'ok';
      } else if (alfa >= 50) {
        if (age === 'lt3') {
          tipo = 'Tipo IIa (Imaturidade Fisiológica)';
          desc = 'α entre 50° e 59° em lactente < 3 meses: imaturidade acetabular fisiológica. Recomenda-se reavaliação ultrassonográfica antes dos 3 meses de vida.';
          st = 'warn';
        } else {
          tipo = 'Tipo IIb (Displasia Acetabular)';
          desc = 'α entre 50° e 59° em lactente ≥ 3 meses: atraso na ossificação / displasia acetabular. Indicada avaliação ortopédica pediátrica.';
          st = 'danger';
        }
      } else if (alfa >= 43) {
        const sub = (Number.isFinite(beta) && beta > 77) ? 'D (Descentrando)' : 'IIc (Crítico / Instável)';
        tipo = `Tipo ${sub}`;
        desc = 'α entre 43° e 49°: teto ósseo deficiente com quadril crítico ou em descentração (β > 77°). Avaliação ortopédica urgente.';
        st = 'danger';
      } else {
        tipo = 'Tipo III / IV (Quadril Descentrado / Luxado)';
        desc = 'α < 43°: teto ósseo gravemente deficiente com deslocamento superolateral da cabeça femoral (Tipo III: lábio evertido para cima; Tipo IV: lábio interposto/invertido).';
        st = 'danger';
      }

      document.getElementById('grafVal').textContent = tipo;
      document.getElementById('grafTag').textContent = Number.isFinite(beta) ? `α = ${fmt(alfa, 0)}° | β = ${fmt(beta, 0)}°` : `α = ${fmt(alfa, 0)}°`;
      document.getElementById('grafDesc').textContent = desc;
      setBoxStatus('grafRes', st);

      const betaTxt = Number.isFinite(beta) ? ` e ângulo beta (β) de ${fmt(beta, 0)}°` : '';
      document.getElementById('grafReport').textContent =
        `Ultrassonografia do quadril ${side} pelo método de Graf: ângulo alfa (α) medindo ${fmt(alfa, 0)}°${betaTxt}, compatível com ${tipo}. ${desc}`;
      renderAllScorePreviews();
    }

    function resetGraf() {
      ['grafAlfa', 'grafBeta'].forEach(id => document.getElementById(id).value = '');
      calcGraf();
    }


    const pedUrgData = {
      sh1: ['Salter-Harris Tipo I', 'Bom prognóstico', 'ok', 'Fratura restrita à placa fisária (fise), sem extensão metafisária ou epifisária (S — Straight across).'],
      sh2: ['Salter-Harris Tipo II', 'Mais comum (~75%)', 'warn', 'Traço através da fise estendendo-se para a metáfise (fragmento de Thurston-Holland; A — Above).'],
      sh3: ['Salter-Harris Tipo III', 'Intra-articular', 'danger', 'Traço da fise estendendo-se para a epífise até a superfície articular (L — Lower).'],
      sh4: ['Salter-Harris Tipo IV', 'Intra-articular + metáfise', 'danger', 'Traço atravessa metáfise, fise e epífise (T — Through everything); risco de barra fisária.'],
      sh5: ['Salter-Harris Tipo V', 'Alto risco de fechamento', 'danger', 'Compressão/esmagamento axial da fise (R — Rammed); alto risco de parada de crescimento.'],
      invag_col: ['Invaginação Ileocólica', 'Urgência pediátrica', 'danger', 'Sinal do "alvo" (transverso) e "pseudo-rim" (longitudinal), tipicamente no QSD, com diâmetro > 2,5–3,0 cm.'],
      invag_ile: ['Invaginação Ileoileal Transitória', 'Provável resolução espontânea', 'ok', 'Alça invaginada de pequeno calibre (< 2,0–2,5 cm), curta, sem ponto de liderança ou obstrução; reavaliar evolução.'],
      torcao: ['Escroto Agudo — Torção Testicular', 'EMERGÊNCIA CIRÚRGICA', 'danger', 'Ausência/redução acentuada de fluxo intratesticular ao Doppler, aumento volumétrico testicular e sinal do "redemoinho" no cordão.'],
      derrame: ['Derrame Articular do Quadril', 'Sinovite vs Artrite Séptica', 'warn', 'Espaço capsular anterior > 5 mm ou assimetria > 2 mm em relação ao contralateral (correlacionar com clínica/laboratório).'],
      scfe: ['Epifisiólise (SCFE)', 'Sinal de Trethowan', 'danger', 'Deslizamento da epífise femoral proximal: a linha de Klein (borda superior do colo) não intercepta adequadamente a epífise.']
    };
    function calcPedUrg() {
      const t = document.getElementById('pedUrgType').value;
      const loc = document.getElementById('pedUrgLoc').value.trim();
      const [val, tag, st, desc] = pedUrgData[t];
      document.getElementById('pedUrgVal').textContent = val;
      document.getElementById('pedUrgTag').textContent = tag;
      document.getElementById('pedUrgDesc').textContent = desc;
      setBoxStatus('pedUrgRes', st);
      const locTxt = loc ? ` em ${loc}` : '';
      document.getElementById('pedUrgReport').textContent =
        `Achados compatíveis com ${val}${locTxt}: ${desc.toLowerCase()}`;
      renderAllScorePreviews();
    }
    function resetPedUrg() { document.getElementById('pedUrgType').value = 'sh2'; document.getElementById('pedUrgLoc').value = ''; }

    /* ==========================================================================
       SALTER-HARRIS INDEPENDENTE + LIMPEZA DOM-SAFE + ESQUEMAS PACS REALISTAS
       ========================================================================== */
    function calcSalter() {
      const el = document.getElementById('shType');
      if (!el) return;
      const t = el.value;
      const loc = (document.getElementById('shLoc')?.value || '').trim();
      const map = {
        I:   ['Salter-Harris Tipo I (S)', 'Bom prognóstico (~5–7%)', 'ok', 'Traço de fratura atravessando exclusivamente a placa fisária (Straight across), sem acometimento ósseo metafisário ou epifisário.'],
        II:  ['Salter-Harris Tipo II (A)', 'Mais comum (~75%)', 'warn', 'Traço através da fise estendendo-se para a metáfise (Above), formando o fragmento triangular de Thurston-Holland.'],
        III: ['Salter-Harris Tipo III (L)', 'Intra-articular (~10%)', 'danger', 'Traço através da fise estendendo-se para a epífise até a superfície articular (Lower) — requer redução anatômica.'],
        IV:  ['Salter-Harris Tipo IV (T)', 'Intra-articular (~10%)', 'danger', 'Traço atravessando metáfise, fise e epífise até a articulação (Through everything) — maior risco de barra fisária.'],
        V:   ['Salter-Harris Tipo V (R)', 'Raro / Alto risco (~1%)', 'danger', 'Lesão por esmagamento/compressão axial da placa fisária (Rammed) — alto risco de fechamento fisário precoce.']
      };
      const [val, tag, st, desc] = map[t];
      document.getElementById('shCardVal').textContent = val;
      document.getElementById('shCardTag').textContent = tag;
      document.getElementById('shCardDesc').textContent = desc;
      setBoxStatus('shCardRes', st);
      const locTxt = loc ? ` em ${loc}` : '';
      document.getElementById('shCardReport').textContent = `Fratura fisária${locTxt} classificada como ${val}: ${desc}`;
      if (typeof renderRealisticPacsPreviews === 'function') renderRealisticPacsPreviews();
    }

    function resetSalter() {
      const el = document.getElementById('shType');
      if (!el) return;
      el.value = 'II';
      document.getElementById('shLoc').value = '';
      calcSalter();
    }


    function calcObsIg() {
      const dumStr = document.getElementById('igDum')?.value;
      const refStr = document.getElementById('igRefDate')?.value;
      const ccn = num('igCcn');
      const refDate = refStr ? new Date(refStr + 'T12:00:00') : new Date();
      const fmtDateBr = d => `${String(d.getDate()).padStart(2,'0')}/${String(d.getMonth()+1).padStart(2,'0')}/${d.getFullYear()}`;
      const phrases = [];
      let mainTxt = '—', pill = 'Aguardando DUM ou CCN', st = null;

      if (dumStr) {
        const dumDate = new Date(dumStr + 'T12:00:00');
        const diffDays = Math.round((refDate - dumDate) / 86400000);
        if (diffDays >= 0 && diffDays <= 315) {
          const w = Math.floor(diffDays / 7), d = diffDays % 7;
          const dpp = new Date(dumDate.getTime() + 280 * 86400000);
          mainTxt = `${w}s ${d}d (DUM)`;
          pill = `DPP: ${fmtDateBr(dpp)}`;
          st = 'ok';
          phrases.push(`Idade gestacional estimada pela DUM (${fmtDateBr(dumDate)}) em ${w} semanas e ${d} dias (DPP: ${fmtDateBr(dpp)}).`);
        }
      }
      if (Number.isFinite(ccn) && ccn >= 2 && ccn <= 84) {
        const gaDays = Math.round(8.052 * Math.sqrt(ccn * 1.037) + 23.73);
        const w = Math.floor(gaDays / 7), d = gaDays % 7;
        const dpp = new Date(refDate.getTime() + (280 - gaDays) * 86400000);
        mainTxt = mainTxt === '—' ? `${w}s ${d}d (CCN)` : `${mainTxt} | ${w}s ${d}d (CCN)`;
        pill = `DPP (CCN): ${fmtDateBr(dpp)}`;
        st = 'ok';
        phrases.push(`Comprimento cabeça-nádega (CCN) medindo ${fmt(ccn, 1)} mm, compatível com idade gestacional de ${w} semanas e ${d} dias (DPP estimada: ${fmtDateBr(dpp)}).`);
      }
      document.getElementById('igVal').textContent = mainTxt;
      document.getElementById('igTag').textContent = pill;
      document.getElementById('igDesc').textContent = phrases.length ? phrases.join(' ') : 'Informe a DUM e/ou o CCN (2 a 84 mm) para estimar a idade gestacional e a DPP.';
      setBoxStatus('igRes', st);
      document.getElementById('igReport').textContent = phrases.length ? phrases.join(' ') : 'Informe a DUM ou o CCN para gerar a frase.';
    }

    function resetObsIg() {
      ['igDum', 'igRefDate', 'igCcn'].forEach(id => { const e = document.getElementById(id); if (e) e.value = ''; });
      calcObsIg();
    }

    function calcObsIla() {
      const q1 = num('ilaQ1'), q2 = num('ilaQ2'), q3 = num('ilaQ3'), q4 = num('ilaQ4');
      const mbv = num('ilaMbv');
      const hasIla = [q1, q2, q3, q4].every(v => Number.isFinite(v) && v >= 0);
      const hasMbv = Number.isFinite(mbv) && mbv >= 0;
      if (!hasIla && !hasMbv) {
        document.getElementById('ilaVal').textContent = '—';
        document.getElementById('ilaTag').textContent = 'Normal: ILA 5–24 | MBV 2–8 cm';
        document.getElementById('ilaReport').textContent = 'Informe os quatro quadrantes (ILA) ou o MBV para gerar o texto.';
        setBoxStatus('ilaRes', null);
        return;
      }
      const parts = [];
      let st = 'ok', valParts = [], tag = 'Volume normal';
      if (hasIla) {
        const ila = q1 + q2 + q3 + q4;
        const cls = ila < 5 ? 'oligoâmnio (< 5,0 cm)' : (ila > 24 ? 'polidrâmnio (> 24,0 cm)' : 'volume normal (5,0–24,0 cm)');
        if (ila < 5 || ila > 24) { st = 'danger'; tag = ila < 5 ? 'Oligoâmnio' : 'Polidrâmnio'; }
        valParts.push(`ILA: ${fmt(ila, 1)} cm`);
        parts.push(`Índice de líquido amniótico (ILA) estimado em ${fmt(ila, 1)} cm (${cls}).`);
      }
      if (hasMbv) {
        const cls = mbv < 2 ? 'oligoâmnio (< 2,0 cm)' : (mbv > 8 ? 'polidrâmnio (> 8,0 cm)' : 'volume normal (2,0–8,0 cm)');
        if (mbv < 2 || mbv > 8) { st = 'danger'; tag = mbv < 2 ? 'Oligoâmnio' : 'Polidrâmnio'; }
        valParts.push(`MBV: ${fmt(mbv, 1)} cm`);
        parts.push(`Maior bolsão vertical (MBV) medindo ${fmt(mbv, 1)} cm (${cls}).`);
      }
      document.getElementById('ilaVal').textContent = valParts.join(' | ');
      document.getElementById('ilaTag').textContent = tag;
      document.getElementById('ilaDesc').textContent = parts.join(' ');
      setBoxStatus('ilaRes', st);
      document.getElementById('ilaReport').textContent = parts.join(' ');
    }

    function resetObsIla() {
      ['ilaQ1', 'ilaQ2', 'ilaQ3', 'ilaQ4', 'ilaMbv'].forEach(id => document.getElementById(id).value = '');
      calcObsIla();
    }

    window.calcObsDoppler = function() {
      const ig = num('obsIgWeeks');
      const auDiast = document.getElementById('obsAuDiast')?.value || 'normal';
      const ipAu = num('obsIpAu'), ipAcm = num('obsIpAcm'), pvsAcm = num('obsPvsAcm');
      const utD = num('obsUtD'), utE = num('obsUtE');
      const utNotch = document.getElementById('obsUtNotch')?.value || 'ausente';
      const dvOnda = document.getElementById('obsDvOnda')?.value || 'positiva';
      const dvIp = num('obsDvIp');

      const phrases = [], consequences = [];
      let severity = 0;

      const vps = num('obsVps'), vdf = num('obsVdf'), vm = num('obsVm');
      if (Number.isFinite(vps) && Number.isFinite(vdf) && Number.isFinite(vm) && vm > 0) {
        const ip = (vps - vdf) / vm;
        document.getElementById('obsIpVal').textContent = `IP: ${fmt(ip, 2)}`;
        phrases.push(`Índice de pulsatilidade (IP) calculado em ${fmt(ip, 2)}.`);
      } else if (document.getElementById('obsIpVal')) {
        document.getElementById('obsIpVal').textContent = 'IP: —';
      }

      if ((Number.isFinite(ipAu) && ipAu > 0) || auDiast !== 'normal') {
        const ipTxt = (Number.isFinite(ipAu) && ipAu > 0) ? ` (IP = ${fmt(ipAu, 2)})` : '';
        if (auDiast === 'reversa') {
          severity = 2;
          phrases.push(`Artéria umbilical com fluxo diastólico reverso${ipTxt}.`);
          consequences.push('Diástole reversa na AU: insuficiência placentária muito grave com alto risco de acidemia fetal — requer internação, avaliação imediata do Ducto Venoso e discussão de resolução conforme IG.');
        } else if (auDiast === 'zero') {
          severity = 2;
          phrases.push(`Artéria umbilical com diástole zero${ipTxt}.`);
          consequences.push('Diástole zero na AU: insuficiência placentária grave (perda > 50–70% do leito viloso) — indica vigilância intensiva seriada (DV/PBF) e planejamento de parto conforme IG.');
        } else if (auDiast === 'elevado') {
          severity = Math.max(severity, 1);
          phrases.push(`Artéria umbilical com fluxo diastólico positivo e resistência aumentada${ipTxt}.`);
          consequences.push('Aumento de resistência na AU: sugere insuficiência placentária inicial — intensificar seguimento de crescimento fetal e Doppler.');
        } else {
          phrases.push(`Artéria umbilical com fluxo diastólico positivo preservado${ipTxt}.`);
        }
      }

      let rcpTxt = 'RCP: —', momTxt = 'PVS MoM: —', rcpStatus = null;
      const rcpTags = [];
      if (Number.isFinite(ipAcm) && ipAcm > 0 && Number.isFinite(ipAu) && ipAu > 0) {
        const rcp = ipAcm / ipAu;
        const low = rcp < 1.0;
        rcpTxt = `RCP: ${fmt(rcp, 2)}`;
        if (low) {
          severity = 2; rcpStatus = 'danger'; rcpTags.push('Centralização (< 1,0)');
          consequences.push('RCP < 1,0 (centralização hemodinâmica fetal): vasodilatação cerebral compensatória à hipoxemia crônica — maior risco de desfecho perinatal adverso.');
        } else { rcpStatus = 'ok'; rcpTags.push('RCP preservada'); }
        phrases.push(`Artéria cerebral média com IP de ${fmt(ipAcm, 2)} e relação cérebro-placentária (RCP) de ${fmt(rcp, 2)} (${low ? 'reduzida, indicando centralização hemodinâmica fetal' : 'preservada'}).`);
      } else if (Number.isFinite(ipAcm) && ipAcm > 0) {
        phrases.push(`Artéria cerebral média com IP de ${fmt(ipAcm, 2)}.`);
      }

      if (Number.isFinite(pvsAcm) && pvsAcm > 0) {
        if (Number.isFinite(ig) && ig >= 18 && ig <= 40) {
          const med = Math.exp(2.31 + 0.0464 * ig);
          const mom = pvsAcm / med;
          momTxt = `PVS: ${fmt(mom, 2)} MoM`;
          const highMom = mom > 1.5;
          if (highMom) {
            severity = 2; rcpStatus = 'danger'; rcpTags.push('Suspeita anemia (> 1,5 MoM)');
            consequences.push(`PVS da ACM elevada (${fmt(mom, 2)} MoM > 1,5 para ${fmt(ig, 0)} sem): sugere anemia fetal moderada a grave — avaliar medicina fetal.`);
          } else { if (!rcpStatus) rcpStatus = 'ok'; rcpTags.push('PVS normal'); }
          phrases.push(`PVS na ACM de ${fmt(pvsAcm, 1)} cm/s (${fmt(mom, 2)} MoM para ${fmt(ig, 0)} semanas — ${highMom ? 'elevada, suspeita de anemia fetal' : 'dentro da normalidade'}).`);
        } else {
          momTxt = `PVS: ${fmt(pvsAcm, 0)} cm/s (inf. IG)`;
          phrases.push(`PVS na ACM medindo ${fmt(pvsAcm, 1)} cm/s.`);
        }
      }

      if (document.getElementById('obsRcpVal')) {
        document.getElementById('obsRcpVal').textContent = `${rcpTxt} | ${momTxt}`;
        document.getElementById('obsRcpTag').textContent = rcpTags.length ? rcpTags.join(' · ') : 'RCP > 1,0 | PVS ≤ 1,5 MoM';
        setBoxStatus('obsRcpRes', rcpStatus);
      }

      const hasUtD = Number.isFinite(utD) && utD > 0, hasUtE = Number.isFinite(utE) && utE > 0;
      if (hasUtD || hasUtE || utNotch !== 'ausente') {
        const utMean = (hasUtD && hasUtE) ? (utD + utE) / 2 : NaN;
        if ((Number.isFinite(utMean) && utMean > 1.45 && (!Number.isFinite(ig) || ig >= 20)) || utNotch === 'bilateral') {
          severity = Math.max(severity, 1);
          consequences.push('Artérias uterinas alteradas (IP médio elevado e/ou incisura bilateral): maior risco de pré-eclâmpsia e RCIU.');
        }
        const utParts = [];
        if (hasUtD) utParts.push(`direita ${fmt(utD, 2)}`);
        if (hasUtE) utParts.push(`esquerda ${fmt(utE, 2)}`);
        if (Number.isFinite(utMean)) utParts.push(`médio ${fmt(utMean, 2)}`);
        const notchTxt = utNotch === 'ausente' ? 'sem incisuras protodiastólicas' : `com incisura protodiastólica ${utNotch}`;
        phrases.push(`Artérias uterinas${utParts.length ? ' com IP ' + utParts.join(', ') : ''}, ${notchTxt}.`);
      }

      const hasDvIp = Number.isFinite(dvIp) && dvIp > 0;
      if (dvOnda !== 'positiva' || hasDvIp) {
        const dvIpTxt = hasDvIp ? ` (IP = ${fmt(dvIp, 2)})` : '';
        if (dvOnda === 'reversa' || dvOnda === 'ausente') {
          severity = 2;
          phrases.push(`Ducto venoso exibindo onda A ${dvOnda}${dvIpTxt}.`);
          consequences.push(`Onda A ${dvOnda} no Ducto Venoso: sinal de sobrecarga cardíaca direita e risco iminente de acidemia/descompensação fetal — conduta obstétrica de urgência.`);
        } else {
          phrases.push(`Ducto venoso com onda A positiva preservada${dvIpTxt}.`);
        }
      }

      const cVal = document.getElementById('obsConseqVal');
      const cTag = document.getElementById('obsConseqTag');
      const cDesc = document.getElementById('obsConseqDesc');
      if (cVal && cTag && cDesc) {
        if (consequences.length === 0) {
          cVal.textContent = phrases.length ? 'Perfil Doppler preservado' : 'Doppler sem alterações críticas selecionadas';
          cTag.textContent = phrases.length ? 'Sem sinais de centralização/descompensação' : 'Vigilância de rotina';
          cDesc.textContent = phrases.length
            ? 'Os parâmetros informados não evidenciam insuficiência placentária grave, centralização hemodinâmica ou anemia fetal no momento.'
            : 'Preencha os parâmetros acima para receber automaticamente a interpretação hemodinâmica e a consequência clínica prática.';
          setBoxStatus('obsConseqRes', 'ok');
        } else if (severity === 2) {
          cVal.textContent = 'Alerta Hemodinâmico Fetal (Alto Risco)';
          cTag.textContent = 'Avaliação obstétrica prioritária';
          cDesc.textContent = consequences.join(' ');
          setBoxStatus('obsConseqRes', 'danger');
        } else {
          cVal.textContent = 'Resistência Aumentada / Risco Placentário';
          cTag.textContent = 'Intensificar seguimento';
          cDesc.textContent = consequences.join(' ');
          setBoxStatus('obsConseqRes', 'warn');
        }
      }
      document.getElementById('obsReport').textContent = phrases.length
        ? phrases.join(' ')
        : 'Informe os parâmetros do Doppler obstétrico para gerar o laudo.';
    };

    window.resetObsDoppler = function() {
      ['obsIgWeeks','obsIpAu','obsIpAcm','obsPvsAcm','obsUtD','obsUtE','obsDvIp','obsVps','obsVdf','obsVm'].forEach(id => {
        const el = document.getElementById(id); if (el) el.value = '';
      });
      ['obsAuDiast','obsUtNotch','obsDvOnda'].forEach(id => {
        const el = document.getElementById(id); if (el) el.selectedIndex = 0;
      });
      calcObsDoppler();
    };

