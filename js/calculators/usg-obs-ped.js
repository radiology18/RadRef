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
      const isCystic = compRaw === '0';
      const isAutoTr1 = isSpongiform || isCystic;
      ['trEco', 'trForma', 'trMarg', 'trFoco0', 'trFoco1', 'trFoco2', 'trFoco3'].forEach(id => {
        if (typeof setControlDisabled === 'function') setControlDisabled(id, isAutoTr1);
        else { const el = document.getElementById(id); if (el) el.disabled = isAutoTr1; }
      });
      let pts = 0;
      const focosTxt = [];

      if (!isAutoTr1) {
        pts += parseInt(compRaw, 10) + parseInt(ecoRaw, 10) + parseInt(formaRaw, 10) + parseInt(margRaw, 10);
        if (document.getElementById('trFoco1').checked) { pts += 1; focosTxt.push('macrocalcificações'); }
        if (document.getElementById('trFoco2').checked) { pts += 2; focosTxt.push('calcificações periféricas'); }
        if (document.getElementById('trFoco3').checked) { pts += 3; focosTxt.push('focos ecogênicos puntiformes'); }
      }

      let cat, label, status, condutaRegra, condutaAtual;
      if (isAutoTr1 || pts <= 1) {
        cat = 'TR1'; label = 'Benigno'; status = 'ok';
        condutaRegra = 'Sem necessidade de PAAF ou seguimento (0 ou 1 ponto = TR1).'; condutaAtual = 'Sem necessidade de PAAF ou seguimento.';
      } else if (pts === 2) {
        cat = 'TR2'; label = 'Não suspeito'; status = 'ok';
        condutaRegra = 'Sem necessidade de PAAF ou seguimento (2 pontos = TR2).'; condutaAtual = 'Sem necessidade de PAAF ou seguimento.';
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
        : (isCystic
          ? `Formação nodular tireoidiana${locStr}, cística ou quase completamente cística${diamStr}`
          : `Nódulo tireoidiano${locStr}, ${compTxt}, ${ecoTxt}, ${formaTxt}, de margens ${margTxt}${focosStr}${diamStr}`);

      if (typeof window.renderRealisticUsgExams === 'function') window.renderRealisticUsgExams();
      else if (typeof renderTiradsPreview === 'function') renderTiradsPreview(compRaw, ecoRaw, formaRaw, margRaw, document.getElementById('trFoco1').checked, document.getElementById('trFoco2').checked, document.getElementById('trFoco3').checked);
      document.getElementById('trReport').textContent =
        `${descNod}. Classificação ACR TI-RADS (2017): ${cat} (${pts} ${pts === 1 ? 'ponto' : 'pontos'} — ${label.toLowerCase()}). ${condutaAtual}`;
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
      const addHigh = (Number.isFinite(ratio) && ratio > 4.0) || (Number.isFinite(vdfIca) && vdfIca > 100);
      const addMod = (Number.isFinite(ratio) && ratio >= 2.0) || (Number.isFinite(vdfIca) && vdfIca >= 40);
      let grau, st, caveat = '';

      if (vpsIca === 0) {
        grau = 'Oclusão total (ausência de fluxo detectável)'; st = 'danger';
      } else if (!placa) {
        if (vpsIca >= 125 || addMod) {
          grau = 'Sem placa visível — Velocidades/parâmetros discordantes'; st = 'warn';
          caveat = ' Atenção SRU: sem placa aterosclerótica identificável, velocidades elevadas ou razão alta podem refletir hiperfluxo compensatório (oclusão contralateral), tortuosidade, débito aumentado ou erro de ângulo (não graduar estenose sem placa).';
        } else {
          grau = 'Normal (sem placa ou estenose significativa)'; st = 'ok';
        }
      } else if (vpsIca > 230) {
        grau = 'Estenose ≥ 70% (não suboclusiva)'; st = 'danger';
        if ((Number.isFinite(ratio) && ratio <= 4.0) || (Number.isFinite(vdfIca) && vdfIca <= 100)) {
          caveat = ' Parâmetros adicionais (razão ACI/ACC ou VDF) abaixo do corte de 70% — confirmar ângulo Doppler (45°–60°) e avaliar hiperfluxo/oclusão contralateral.';
        }
      } else if (vpsIca >= 125) {
        if (Number.isFinite(ratio) && ratio > 4.0 && Number.isFinite(vdfIca) && vdfIca > 100) {
          grau = 'Estenose 50–69% (parâmetros adicionais sugerem ≥ 70%)'; st = 'danger';
          caveat = ' VPS primária na faixa de 50–69%, mas razão > 4,0 e VDF > 100 cm/s elevam suspeita para ≥ 70% (avaliar baixo débito cardíaco / estenose em tandem).';
        } else {
          grau = 'Estenose de 50–69%'; st = 'warn';
        }
      } else {
        grau = 'Estenose < 50% (com placa)'; st = addHigh || addMod ? 'warn' : 'ok';
        if (addHigh || addMod) {
          caveat = ' Atenção: VPS ACI < 125 cm/s (critério primário < 50%), mas razão ACI/ACC e/ou VDF estão elevadas — descartar suboclusão ("string sign"), baixo débito cardíaco ou erro de amostragem na ACC.';
        }
      }

      document.getElementById('carVal').textContent = Number.isFinite(ratio)
        ? `VPS: ${fmt(vpsIca, 0)} cm/s | Razão: ${fmt(ratio, 2)}`
        : `VPS: ${fmt(vpsIca, 0)} cm/s`;
      document.getElementById('carTag').textContent = grau;
      document.getElementById('carDesc').textContent =
        `Critérios primários SRU 2003 (VPS ACI + placa): < 125 cm/s (< 50%); 125–230 cm/s (50–69%); > 230 cm/s (≥ 70%). Razão ACI/ACC e VDF são parâmetros adicionais. (Nota IAC 2021: serviços opcionais usam corte de 180 cm/s para 50–69%.)${caveat}`;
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
      if (typeof window.renderRealisticPedExams === 'function') window.renderRealisticPedExams();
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


    /* ==========================================================================
       HEMORRAGIA DA MATRIZ GERMINATIVA / HPIV — PAPILE / VOLPE (USTF NEONATAL)
       ========================================================================== */
    const PAPILE_DATA = {
      I: [
        'Papile Grau I (HMG isolada)',
        'Restrita ao sulco caudotalâmico',
        'ok',
        'Hemorragia limitada à matriz germinativa (região do sulco caudotalâmico), sem extensão para a luz ventricular. Melhor prognóstico neurológico; acompanhar com USTF seriada.'
      ],
      II: [
        'Papile Grau II (HIV sem dilatação)',
        'Intraventricular ≤ 50% · sem dilatação',
        'warn',
        'Hemorragia estendendo-se para o interior do sistema ventricular lateral (ocupando ≤ 50% da luz), sem dilatação ventricular aguda. Indicar controle evolutivo por USTF para rastrear hidrocefalia pós-hemorrágica.'
      ],
      III: [
        'Papile Grau III (HIV com dilatação)',
        'Intraventricular > 50% · dilatação aguda',
        'danger',
        'Hemorragia intraventricular volumosa (> 50% da área ventricular) associada a dilatação ventricular aguda. Alto risco de hidrocefalia pós-hemorrágica progressiva — monitorar índice ventricular (Levene) e largura do corno anterior.'
      ],
      IV: [
        'Papile Grau IV (Infarto Venoso Periventricular)',
        'Extensão parenquimatosa · alto risco',
        'danger',
        'Hemorragia da matriz germinativa/intraventricular associada a área hiperecogênica em leque na substância branca periventricular, representando infarto hemorrágico venoso (congestão de veias medulares terminais — Volpe). Elevado risco de sequela motora e porencefalia.'
      ]
    };

    function calcPapile() {
      const el = document.getElementById('papileGrade');
      if (!el) return;
      const g = el.value || 'II';
      const side = (document.getElementById('papileSide')?.value || '').trim();
      const [val, tag, st, desc] = PAPILE_DATA[g] || PAPILE_DATA.II;
      document.getElementById('papileVal').textContent = val;
      document.getElementById('papileTag').textContent = tag;
      document.getElementById('papileDesc').textContent = desc;
      setBoxStatus('papileRes', st);
      const sideTxt = side ? ` (${side})` : '';
      document.getElementById('papileReport').textContent =
        `Ultrassonografia transfontanelar (USTF) demonstrando achados compatíveis com hemorragia da matriz germinativa / intraventricular classificada como ${val}${sideTxt}: ${desc}`;
      if (typeof window.renderRealisticPedExams === 'function') window.renderRealisticPedExams();
    }

    function resetPapile() {
      const el = document.getElementById('papileGrade');
      if (el) el.value = 'II';
      const s = document.getElementById('papileSide');
      if (s) s.value = '';
      calcPapile();
    }

    /* ==========================================================================
       HIDRONEFROSE PEDIÁTRICA — CLASSIFICAÇÃO UTD PÓS-NATAL (P1–P3) + SFU
       ========================================================================== */
    function calcUtd() {
      const calyxEl = document.getElementById('utdCalyx');
      if (!calyxEl) return;
      const aprpd = num('utdAprpd');
      const calyx = calyxEl.value || 'central';
      const parench = document.getElementById('utdParench')?.value || 'normal';
      const ureter = document.getElementById('utdUreter')?.value || 'normal';

      const hasAprpd = Number.isFinite(aprpd) && aprpd >= 0;
      let grade = 'Normal', risk = 'Sem dilatação significativa', sfu = 'SFU Grau 0', st = 'ok';
      let desc = 'Diâmetro anteroposterior da pelve renal < 10 mm, sem dilatação calicial, ureteral ou alterações parenquimatosas/vesicais.';
      let conduta = 'Sem necessidade de seguimento nefrourológico adicional na ausência de clínica.';

      if (parench === 'abnormal') {
        grade = 'UTD P3 (Alto risco)';
        risk = 'Alteração parenquimatosa ou vesical';
        sfu = 'Equiv. SFU Grau 4';
        st = 'danger';
        desc = 'Dilatação do trato urinário associada a afinamento/hiperecogenicidade cortical, perda da diferenciação corticomedular, cistos corticais ou anormalidade vesical (ureterocele/espessamento).';
        conduta = 'Conduta UTD: USG em 1 mês, UCM (uretrocistografia miccional), antibiótico profilático conforme protocolo e avaliação nefrourológica pediátrica prioritária.';
      } else if ((hasAprpd && aprpd >= 15) || calyx === 'peripheral' || ureter === 'dilated') {
        grade = 'UTD P2 (Risco intermediário)';
        risk = 'APRPD ≥ 15 mm, cálices periféricos ou ureter dilatado';
        sfu = calyx === 'peripheral' ? 'Equiv. SFU Grau 3' : 'Equiv. SFU Grau 2–3';
        st = 'warn';
        desc = 'Dilatação moderada do trato urinário caracterizada por APRPD ≥ 15 mm, dilatação de cálices periféricos e/ou dilatação ureteral, com parênquima renal e bexiga preservados.';
        conduta = 'Conduta UTD: USG de controle em 1–3 meses, considerar UCM e cintilografia/estudo funcional conforme critério do nefrourologista pediátrico.';
      } else if ((hasAprpd && aprpd >= 10) || calyx === 'central') {
        grade = 'UTD P1 (Baixo risco)';
        risk = 'APRPD 10–14,9 mm e/ou cálices centrais';
        sfu = calyx === 'central' ? 'Equiv. SFU Grau 2' : 'Equiv. SFU Grau 1';
        st = 'warn';
        desc = 'Dilatação leve do trato urinário pós-natal (APRPD entre 10 e 14,9 mm e/ou dilatação restrita aos cálices centrais), sem dilatação de cálices periféricos, ureter ou alteração parenquimatosa.';
        conduta = 'Conduta UTD: USG renal de controle em 1–6 meses; UCM e profilaxia antibiótica geralmente não indicadas de rotina.';
      }

      document.getElementById('utdVal').textContent = grade;
      document.getElementById('utdTag').textContent = `${sfu} · ${hasAprpd ? 'APRPD ' + fmt(aprpd, 1) + ' mm' : 'APRPD não inf.'}`;
      document.getElementById('utdDesc').textContent = `${desc} ${conduta}`;
      setBoxStatus('utdRes', st);

      const parts = [];
      if (hasAprpd) parts.push(`diâmetro anteroposterior da pelve renal (APRPD) medindo ${fmt(aprpd, 1)} mm`);
      parts.push(calyx === 'peripheral' ? 'dilatação de cálices centrais e periféricos' : (calyx === 'central' ? 'dilatação restrita aos cálices centrais' : 'sem dilatação calicial'));
      parts.push(ureter === 'dilated' ? 'dilatação ureteral associada' : 'ureter não dilatado');
      parts.push(parench === 'abnormal' ? 'sinais de comprometimento parenquimatoso cortical e/ou alteração vesical' : 'parênquima renal e bexiga de aspecto preservado');

      document.getElementById('utdReport').textContent =
        `Ultrassonografia renal pediátrica evidenciando ${parts.join(', ')}, classificada pelo consenso UTD pós-natal como ${grade} (${sfu}). ${conduta}`;
      if (typeof window.renderRealisticPedExams === 'function') window.renderRealisticPedExams();
    }

    function resetUtd() {
      const a = document.getElementById('utdAprpd'); if (a) a.value = '';
      const c = document.getElementById('utdCalyx'); if (c) c.value = 'central';
      const p = document.getElementById('utdParench'); if (p) p.value = 'normal';
      const u = document.getElementById('utdUreter'); if (u) u.value = 'normal';
      calcUtd();
    }

    /* ==========================================================================
       URGÊNCIAS PEDIÁTRICAS — 3 SUB-ABAS INDEPENDENTES
       1. Invaginação Intestinal  2. Escroto Agudo  3. Quadril (SCFE & Derrame)
       ========================================================================== */
    function calcPedInvag() {
      const el = document.getElementById('invagType');
      if (!el) return;
      const t = el.value || 'ileocolic';
      const diam = num('invagDiam');
      const loc = (document.getElementById('invagLoc')?.value || '').trim();
      const hasD = Number.isFinite(diam) && diam > 0;
      const isColic = t === 'ileocolic' || (hasD && diam >= 2.5);

      let val, tag, st, desc;
      if (isColic) {
        val = 'Invaginação Ileocólica';
        tag = hasD ? `Ø ${fmt(diam, 1)} cm · Urgência pediátrica` : 'Ø > 2,5 cm · Urgência pediátrica';
        st = 'danger';
        desc = 'Imagem concêntrica em "alvo/donut" no plano transverso e aspecto em "pseudo-rim" no plano longitudinal, tipicamente no QSD, com diâmetro > 2,5–3,0 cm e linfonodos mesentéricos invaginados. Pesquisar líquido livre aprisionado e ausência de fluxo ao Doppler (sinais de maior risco de isquemia/falha na redução pneumática ou hidrostática).';
      } else {
        val = 'Invaginação Ileoileal Transitória';
        tag = hasD ? `Ø ${fmt(diam, 1)} cm · Provável resolução espontânea` : 'Ø < 2,0–2,5 cm · Benigna / Transitória';
        st = 'ok';
        desc = 'Alça de delgado invaginada de pequeno calibre (< 2,0–2,5 cm) e curta extensão (< 3,5 cm), frequentemente paraumbilical/QIE, sem ponto de liderança ou obstrução intestinal significativa. Recomenda-se reavaliação dinâmica durante o exame para confirmar redução espontânea.';
      }

      document.getElementById('invagVal').textContent = val;
      document.getElementById('invagTag').textContent = tag;
      document.getElementById('invagDesc').textContent = desc;
      setBoxStatus('invagRes', st);

      const locTxt = loc ? ` localizada em ${loc}` : (isColic ? ' localizada no quadrante superior direito' : ' em região mesogástrica/paraumbilical');
      const diamTxt = hasD ? `, medindo cerca de ${fmt(diam, 1)} cm de diâmetro transverso` : '';
      document.getElementById('invagReport').textContent =
        `Alça intestinal exibindo sinal do "alvo" ao plano transverso${locTxt}${diamTxt}, compatível com ${val.toLowerCase()}. ${isColic ? 'Achado de urgência — sugerida avaliação imediata pela cirurgia pediátrica para redução.' : 'Aspecto compatível com invaginação transitória de delgado; correlacionar clinicamente e reavaliar resolução espontânea.'}`;
      if (typeof window.renderRealisticPedExams === 'function') window.renderRealisticPedExams();
    }

    function resetPedInvag() {
      const t = document.getElementById('invagType'); if (t) t.value = 'ileocolic';
      const d = document.getElementById('invagDiam'); if (d) d.value = '';
      const l = document.getElementById('invagLoc'); if (l) l.value = '';
      calcPedInvag();
    }

    function calcPedScrotum() {
      const el = document.getElementById('scrotType');
      if (!el) return;
      const t = el.value || 'torsion';
      const side = document.getElementById('scrotSide')?.value || 'esquerdo';
      const map = {
        torsion: [
          'Torção Testicular Aguda',
          'EMERGÊNCIA CIRÚRGICA (< 6h)',
          'danger',
          `Ausência ou redução acentuada do fluxo vascular intratesticular no testículo ${side} ao estudo Doppler colorido e espectral comparativo ("buddy view"), associada a aumento volumétrico, heterogeneidade parenquimatosa e sinal do "redemoinho" (whirlpool sign) no cordão espermático. Comunicar imediatamente a equipe cirúrgica — taxa de salvamento > 90% se destorção em < 6 horas.`
        ],
        appendix: [
          'Torção de Apêndice Testicular',
          'Tratamento conservador',
          'warn',
          `Nódulo hiperecogênico/heterogêneo avascular adjacente ao polo superior do testículo ${side} / cabeça do epidídimo (> 5 mm), associado a hiperemia reacional perilesional e discreta hidrocele, com fluxo intratesticular preservado. Manejo habitualmente conservador (analgesia/repouso).`
        ],
        epidid: [
          'Orquiepididimite Aguda',
          'Hiperemia difusa ao Doppler',
          'warn',
          `Espessamento e hipoecogenicidade do epidídimo ${side} associados a hiperemia difusa ao estudo Color Doppler, fluxo intratesticular preservado ou aumentado, espessamento cutâneo escrotal e hidrocele reacional. Correlacionar com quadro infeccioso/urinário.`
        ]
      };
      const [val, tag, st, desc] = map[t] || map.torsion;
      document.getElementById('scrotVal').textContent = val;
      document.getElementById('scrotTag').textContent = tag;
      document.getElementById('scrotDesc').textContent = desc;
      setBoxStatus('scrotRes', st);
      document.getElementById('scrotReport').textContent =
        `Ultrassonografia de bolsa escrotal com Doppler colorido comparativo bilateral ("buddy view") demonstrando achados compatíveis com ${val.toLowerCase()} à ${side === 'esquerdo' ? 'esquerda' : 'direita'}: ${desc}`;
      if (typeof window.renderRealisticPedExams === 'function') window.renderRealisticPedExams();
    }

    function resetPedScrotum() {
      const t = document.getElementById('scrotType'); if (t) t.value = 'torsion';
      const s = document.getElementById('scrotSide'); if (s) s.value = 'esquerdo';
      calcPedScrotum();
    }

    function calcPedHipUrg() {
      const el = document.getElementById('hipUrgType');
      if (!el) return;
      const t = el.value || 'scfe';
      const side = (document.getElementById('hipUrgSide')?.value || '').trim();
      const map = {
        scfe: [
          'Epifisiólise Femoral Proximal (SCFE)',
          'Sinal de Trethowan + (Linha de Klein)',
          'danger',
          'Deslizamento posteromedial da epífise femoral proximal em relação à metáfise: a Linha de Klein (tangente à cortical superior do colo femoral no RX AP) não intercepta adequadamente o terço lateral da epífise (sinal de Trethowan). Complementar sempre com incidência em rã (Lauenstein) e avaliar bilateralidade (~20–40%). Descarga imediata e avaliação ortopédica urgente.'
        ],
        effusion: [
          'Derrame Articular do Quadril (USG)',
          'Cápsula–colo > 5 mm ou Δ > 2 mm',
          'warn',
          'Distensão líquida do recesso capsular anterior do quadril com distância cápsula–colo > 5 mm ou diferença > 2 mm em relação ao lado contralateral. A ultrassonografia não diferencia de forma definitiva sinovite transitória de artrite séptica — correlacionar com critérios de Kocher (febre, recusa à marcha, leucocitose, VHS/PCR) para decidir punção articular.'
        ],
        perthes: [
          'Doença de Legg-Calvé-Perthes',
          'Osteonecrose epifisária (4–8 anos)',
          'warn',
          'Necrose avascular idiopática da epífise femoral proximal em crianças (pico 4–8 anos): inicialmente observa-se núcleo epifisário menor/esclerótico e fratura subcondral ("sinal do crescente" na incidência em rã), evoluindo com fragmentação, achatamento e alargamento do colo (coxa plana/magna). Classificar envolvimento do pilar lateral (Herring).'
        ]
      };
      const [val, tag, st, desc] = map[t] || map.scfe;
      document.getElementById('hipUrgVal').textContent = val;
      document.getElementById('hipUrgTag').textContent = tag;
      document.getElementById('hipUrgDesc').textContent = desc;
      setBoxStatus('hipUrgRes', st);
      const sideTxt = side ? ` (${side})` : '';
      document.getElementById('hipUrgReport').textContent =
        `Avaliação de quadril pediátrico${sideTxt} com achados compatíveis com ${val}: ${desc}`;
      if (typeof window.renderRealisticPedExams === 'function') window.renderRealisticPedExams();
    }

    function resetPedHipUrg() {
      const t = document.getElementById('hipUrgType'); if (t) t.value = 'scfe';
      const s = document.getElementById('hipUrgSide'); if (s) s.value = '';
      calcPedHipUrg();
    }

    function calcPedUrg() {
      calcPedInvag();
      calcPedScrotum();
      calcPedHipUrg();
    }
    function resetPedUrg() {
      resetPedInvag();
      resetPedScrotum();
      resetPedHipUrg();
    }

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
      if (typeof window.renderRealisticPedExams === 'function') window.renderRealisticPedExams();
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
      const tn = num('igTn');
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
      if (Number.isFinite(tn) && tn > 0) {
        const tnCls = tn >= 3.5 ? 'aumentada (≥ 3,5 mm — alto risco para aneuploidias e cardiopatias)' : (tn >= 2.5 ? 'limítrofe (correlacionar com percentil 95 para o CCN e risco combinado FMF)' : 'dentro dos limites da normalidade');
        if (tn >= 3.5) { st = 'danger'; pill = `${pill} · TN ↑ (${fmt(tn, 1)} mm)`; }
        else if (tn >= 2.5 && st !== 'danger') { st = 'warn'; pill = `${pill} · TN ${fmt(tn, 1)} mm`; }
        else if (!st) { st = 'ok'; mainTxt = `TN: ${fmt(tn, 1)} mm`; pill = 'Translucência nucal normal'; }
        phrases.push(`Translucência nucal (TN) medindo ${fmt(tn, 1)} mm (${tnCls}).`);
      }
      document.getElementById('igVal').textContent = mainTxt;
      document.getElementById('igTag').textContent = pill;
      document.getElementById('igDesc').textContent = phrases.length ? phrases.join(' ') : 'Informe a DUM e/ou o CCN (2 a 84 mm) para estimar a idade gestacional e a DPP.';
      setBoxStatus('igRes', st);
      document.getElementById('igReport').textContent = phrases.length ? phrases.join(' ') : 'Informe a DUM ou o CCN para gerar a frase.';
      if (typeof window.renderRealisticObsExams === 'function') window.renderRealisticObsExams();
    }

    function resetObsIg() {
      ['igDum', 'igRefDate', 'igCcn', 'igTn'].forEach(id => { const e = document.getElementById(id); if (e) e.value = ''; });
      calcObsIg();
    }

    function calcObsIla() {
      const q1 = num('ilaQ1'), q2 = num('ilaQ2'), q3 = num('ilaQ3'), q4 = num('ilaQ4');
      const mbv = num('ilaMbv');
      const hasIla = [q1, q2, q3, q4].every(v => Number.isFinite(v) && v >= 0);
      const hasMbv = Number.isFinite(mbv) && mbv >= 0;
      if (!hasIla && !hasMbv) {
        document.getElementById('ilaVal').textContent = '—';
        document.getElementById('ilaTag').textContent = 'Normal: ILA 5–23,9 | MBV 2–7,9 cm';
        document.getElementById('ilaDesc').textContent = 'Oligoâmnio: ILA < 5,0 cm ou MBV < 2,0 cm | Polidrâmnio (ACOG/ISUOG): ILA ≥ 24,0 cm ou MBV ≥ 8,0 cm.';
        document.getElementById('ilaReport').textContent = 'Informe os quatro quadrantes (ILA) ou o MBV para gerar o texto.';
        setBoxStatus('ilaRes', null);
        if (typeof window.renderRealisticObsExams === 'function') window.renderRealisticObsExams();
        return;
      }
      const parts = [];
      let st = 'ok', valParts = [], tag = 'Volume normal';
      if (hasIla) {
        const ila = q1 + q2 + q3 + q4;
        const cls = ila < 5 ? 'oligoâmnio (< 5,0 cm)' : (ila >= 24 ? 'polidrâmnio (≥ 24,0 cm)' : 'volume normal (5,0–23,9 cm)');
        if (ila < 5 || ila >= 24) { st = 'danger'; tag = ila < 5 ? 'Oligoâmnio' : 'Polidrâmnio'; }
        valParts.push(`ILA: ${fmt(ila, 1)} cm`);
        parts.push(`Índice de líquido amniótico (ILA) estimado em ${fmt(ila, 1)} cm (${cls}).`);
      }
      if (hasMbv) {
        const cls = mbv < 2 ? 'oligoâmnio (< 2,0 cm)' : (mbv >= 8 ? 'polidrâmnio (≥ 8,0 cm)' : 'volume normal (2,0–7,9 cm)');
        if (mbv < 2 || mbv >= 8) { st = 'danger'; tag = mbv < 2 ? 'Oligoâmnio' : 'Polidrâmnio'; }
        valParts.push(`MBV: ${fmt(mbv, 1)} cm`);
        parts.push(`Maior bolsão vertical (MBV) medindo ${fmt(mbv, 1)} cm (${cls}).`);
      }
      document.getElementById('ilaVal').textContent = valParts.join(' | ');
      document.getElementById('ilaTag').textContent = tag;
      document.getElementById('ilaDesc').textContent = parts.join(' ');
      setBoxStatus('ilaRes', st);
      document.getElementById('ilaReport').textContent = parts.join(' ');
      if (typeof window.renderRealisticObsExams === 'function') window.renderRealisticObsExams();
    }

    function resetObsIla() {
      ['ilaQ1', 'ilaQ2', 'ilaQ3', 'ilaQ4', 'ilaMbv'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
      calcObsIla();
    }

    window.__obsDopplerVessel = 'au';
    window.setObsDopplerFocus = function(vessel) {
      if (['au', 'acm', 'aut', 'dv'].includes(vessel)) {
        window.__obsDopplerVessel = vessel;
        if (typeof window.renderRealisticObsExams === 'function') window.renderRealisticObsExams();
      }
    };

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
          consequences.push('RCP < 1,0 (centralização hemodinâmica fetal; idealmente correlacionar com < p5 para a IG segundo ISUOG/Delphi): vasodilatação cerebral compensatória à hipoxemia crônica — maior risco de desfecho perinatal adverso.');
        } else { rcpStatus = 'ok'; rcpTags.push('RCP ≥ 1,0 (checar p5 IG)'); }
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
        const utCut = (Number.isFinite(ig) && ig >= 28) ? 1.20 : 1.45;
        const utPeriodTxt = (Number.isFinite(ig) && ig >= 28) ? '3º trimestre (ref. aproximada > 1,20)' : '2º trimestre 20–24s (ref. > 1,45)';
        if ((Number.isFinite(utMean) && utMean > utCut && (!Number.isFinite(ig) || ig >= 20)) || utNotch === 'bilateral') {
          severity = Math.max(severity, 1);
          consequences.push(`Artérias uterinas alteradas (IP médio elevado para ${utPeriodTxt} e/ou incisura bilateral): maior risco de pré-eclâmpsia e RCIU (confirmar sempre no percentil 95 específico para a IG).`);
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
      if (typeof window.renderRealisticObsExams === 'function') window.renderRealisticObsExams();
    };

    window.resetObsDoppler = function() {
      ['obsIgWeeks','obsIpAu','obsIpAcm','obsPvsAcm','obsUtD','obsUtE','obsDvIp','obsVps','obsVdf','obsVm'].forEach(id => {
        const el = document.getElementById(id); if (el) el.value = '';
      });
      ['obsAuDiast','obsUtNotch','obsDvOnda'].forEach(id => {
        const el = document.getElementById(id); if (el) el.selectedIndex = 0;
      });
      window.__obsDopplerVessel = 'au';
      calcObsDoppler();
    };

    /* ==========================================================================
       COLO UTERINO (USTV) & INSERÇÃO PLACENTÁRIA (OBSTETRÍCIA)
       ========================================================================== */
    function calcObsCervix() {
      const el = document.getElementById('cervixLen');
      if (!el) return;
      const len = num('cervixLen');
      const funnel = document.getElementById('cervixFunnel')?.value || 'none';
      const plac = num('placDist');
      const prevCs = document.getElementById('placPrevCsec')?.value === 'yes';

      const hasLen = Number.isFinite(len) && len >= 0;
      const hasPlac = Number.isFinite(plac) && plac >= 0;
      if (!hasLen && !hasPlac && funnel === 'none') {
        document.getElementById('cervixVal').textContent = '—';
        document.getElementById('cervixTag').textContent = 'Colo > 25 mm | Placenta ≥ 20 mm OI';
        document.getElementById('cervixDesc').textContent = 'Informe o comprimento cervical (mm) e/ou a distância da borda placentária ao orifício interno do colo (0 mm = placenta prévia).';
        document.getElementById('cervixReport').textContent = 'Informe o comprimento do colo e/ou a distância placentária ao orifício interno.';
        setBoxStatus('cervixRes', null);
        if (typeof window.renderRealisticObsExams === 'function') window.renderRealisticObsExams();
        return;
      }

      let st = 'ok';
      const vals = [], tags = [], descs = [], reps = [];

      if (hasLen) {
        vals.push(`Colo: ${fmt(len, 0)} mm`);
        if (len <= 15) {
          st = 'danger'; tags.push('Colo muito curto (≤ 15 mm)');
          descs.push('Colo muito curto (≤ 15 mm): risco muito elevado de parto prematuro espontâneo — avaliar progesterona vaginal, cerclagem/pessário e conduta obstétrica prioritária.');
          reps.push(`Colo uterino avaliado por via transvaginal medindo ${fmt(len, 0)} mm de comprimento (acentuadamente encurtado).`);
        } else if (len <= 25) {
          st = st === 'danger' ? 'danger' : 'warn'; tags.push('Colo curto (≤ 25 mm)');
          descs.push('Colo curto (≤ 25 mm antes de 24s): risco aumentado de prematuridade espontânea — considerar progesterona vaginal e seguimento obstétrico.');
          reps.push(`Colo uterino avaliado por via transvaginal medindo ${fmt(len, 0)} mm de comprimento (encurtado; referência > 25 mm).`);
        } else {
          tags.push('Colo preservado (> 25 mm)');
          reps.push(`Colo uterino avaliado por via transvaginal com comprimento preservado, medindo ${fmt(len, 0)} mm.`);
        }
      }
      if (funnel !== 'none') {
        if (funnel === 'U') st = 'danger';
        else if (st === 'ok') st = 'warn';
        tags.push(`Afunilamento em ${funnel}`);
        descs.push(`Presença de afunilamento do orifício interno em "${funnel}" (relatar sempre o comprimento funcional residual fechado).`);
        reps.push(`Observa-se afunilamento do orifício interno de aspecto em "${funnel}".`);
      } else if (hasLen) {
        reps.push('Orifício interno fechado, sem afunilamento.');
      }

      if (hasPlac) {
        vals.push(plac === 0 ? 'Placenta Prévia' : `Placenta: ${fmt(plac, 0)} mm OI`);
        if (plac === 0) {
          st = 'danger'; tags.push('Placenta Prévia (recobre OI)');
          descs.push('Placenta prévia (recobre o orifício interno do colo) — reavaliar com ~32 semanas e contraindicar toque vaginal.');
          reps.push('Borda placentária inferior recobrindo o orifício interno do colo uterino (placenta prévia).');
        } else if (plac < 20) {
          if (st === 'ok') st = 'warn';
          tags.push('Inserção baixa (< 20 mm)');
          descs.push(`Placenta de inserção baixa (distando ${fmt(plac, 0)} mm do OI; < 20 mm) — reavaliar migração placentária em torno de 32 semanas.`);
          reps.push(`Borda placentária inferior distando ${fmt(plac, 0)} mm do orifício interno do colo (placenta de inserção baixa; referência ≥ 20 mm).`);
        } else {
          tags.push('Inserção normal (≥ 20 mm)');
          reps.push(`Borda placentária inferior normoinserida, distando ${fmt(plac, 0)} mm do orifício interno do colo.`);
        }
        if (plac < 20 && prevCs) {
          st = 'danger';
          tags.push('Alerta PAS (cesárea prévia)');
          descs.push('ALERTA PAS: placenta prévia/baixa associada a cesárea anterior exige pesquisa ativa de sinais de espectro da placenta acreta (lacunas vasculares, perda da zona hipoecoica retroplacentária, afinamento miometrial e hipervascularização vesicouterina).');
          reps.push('Considerando o antecedente de cesárea, recomenda-se avaliação dirigida para pesquisa de sinais do espectro da placenta acreta (PAS).');
        }
      }

      document.getElementById('cervixVal').textContent = vals.join(' | ') || `Afunilamento em ${funnel}`;
      document.getElementById('cervixTag').textContent = tags.join(' · ');
      document.getElementById('cervixDesc').textContent = descs.length ? descs.join(' ') : 'Comprimento cervical e/ou inserção placentária dentro dos limites esperados.';
      setBoxStatus('cervixRes', st);
      document.getElementById('cervixReport').textContent = reps.join(' ');
      if (typeof window.renderRealisticObsExams === 'function') window.renderRealisticObsExams();
    }

    function resetObsCervix() {
      ['cervixLen', 'placDist'].forEach(id => { const e = document.getElementById(id); if (e) e.value = ''; });
      const f = document.getElementById('cervixFunnel'); if (f) f.value = 'none';
      const c = document.getElementById('placPrevCsec'); if (c) c.value = 'no';
      calcObsCervix();
    }

    /* ==========================================================================
       PESO FETAL ESTIMADO (PFE — HADLOCK IV / III) & PERCENTIL HADLOCK 1991
       ========================================================================== */
    function normCdfApprox(z) {
      const t = 1 / (1 + 0.2316419 * Math.abs(z));
      const d = 0.3989423 * Math.exp(-z * z / 2);
      const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
      return z > 0 ? 1 - p : p;
    }

    function calcObsPfe() {
      const ccEl = document.getElementById('pfeCc');
      if (!ccEl) return;
      const ig = num('pfeIg');
      const dbpMm = num('pfeDbp'), ccMm = num('pfeCc'), caMm = num('pfeCa'), cfMm = num('pfeCf');
      const hasCc = Number.isFinite(ccMm) && ccMm > 0;
      const hasCa = Number.isFinite(caMm) && caMm > 0;
      const hasCf = Number.isFinite(cfMm) && cfMm > 0;
      const hasDbp = Number.isFinite(dbpMm) && dbpMm > 0;

      if (!hasCc || !hasCa || !hasCf) {
        document.getElementById('pfeVal').textContent = '—';
        document.getElementById('pfeTag').textContent = 'AIG: p10–p90 | PIG/RCIU: < p10';
        document.getElementById('pfeDesc').textContent = 'Informe CC, CA e CF (em mm) — e DBP opcionalmente — para calcular o Peso Fetal Estimado por Hadlock e o percentil aproximado pela IG.';
        document.getElementById('pfeReport').textContent = 'Informe as medidas biométricas fetais (CC, CA e CF em mm) para calcular o PFE.';
        setBoxStatus('pfeRes', null);
        if (typeof window.renderRealisticObsExams === 'function') window.renderRealisticObsExams();
        return;
      }

      const cc = ccMm / 10, ca = caMm / 10, cf = cfMm / 10, dbp = hasDbp ? dbpMm / 10 : NaN;
      let log10Efw, formulaName;
      if (hasDbp) {
        log10Efw = 1.3596 + 0.0064 * cc + 0.0424 * ca + 0.174 * cf + 0.00061 * dbp * ca - 0.00386 * ca * cf;
        formulaName = 'Hadlock IV (DBP, CC, CA, CF)';
      } else {
        log10Efw = 1.326 - 0.00326 * ca * cf + 0.0107 * cc + 0.0438 * ca + 0.158 * cf;
        formulaName = 'Hadlock III (CC, CA, CF)';
      }
      const pfe = Math.round(Math.pow(10, log10Efw));
      const ccCaRatio = ccMm / caMm;

      let st = 'ok', tag = formulaName, pctTxt = '', pctRep = '';
      if (Number.isFinite(ig) && ig >= 20 && ig <= 40) {
        const median = Math.exp(0.578 + 0.332 * ig - 0.00354 * ig * ig);
        const z = (pfe - median) / (0.12 * median);
        const pct = Math.max(1, Math.min(99, Math.round(normCdfApprox(z) * 100)));
        if (pct < 3) {
          st = 'danger'; tag = `~p${pct} (< p3 · RCIU grave)`;
          pctTxt = `Percentil aproximado ~p${pct} para ${fmt(ig, 1)} semanas (mediana Hadlock: ${Math.round(median)} g) — abaixo do p3 (critério isolado de RCIU; associar Doppler completo).`;
          pctRep = `, situando-se abaixo do percentil 3 (~p${pct}) para ${fmt(ig, 1)} semanas (critério biométrico de restrição de crescimento fetal)`;
        } else if (pct < 10) {
          st = 'warn'; tag = `~p${pct} (p3–p10 · PIG / RCIU)`;
          pctTxt = `Percentil aproximado ~p${pct} para ${fmt(ig, 1)} semanas (mediana Hadlock: ${Math.round(median)} g) — entre p3 e p10 (PIG; correlacionar com Doppler AU/ACM/RCP e curva evolutiva para diferenciar RCIU).`;
          pctRep = `, situando-se no percentil aproximado ${pct} (entre p3 e p10 — pequeno para a idade gestacional; correlacionar com Doppler)`;
        } else if (pct > 90) {
          st = 'warn'; tag = `~p${pct} (> p90 · GIG)`;
          pctTxt = `Percentil aproximado ~p${pct} para ${fmt(ig, 1)} semanas (mediana Hadlock: ${Math.round(median)} g) — acima do p90 (GIG; correlacionar com rastreamento de diabetes gestacional e líquido amniótico).`;
          pctRep = `, situando-se acima do percentil 90 (~p${pct} — grande para a idade gestacional)`;
        } else {
          st = 'ok'; tag = `~p${pct} (AIG · p10–p90)`;
          pctTxt = `Percentil aproximado ~p${pct} para ${fmt(ig, 1)} semanas (mediana Hadlock: ${Math.round(median)} g) — crescimento fetal adequado para a idade gestacional (AIG).`;
          pctRep = `, adequado para a idade gestacional (~p${pct} pela curva de Hadlock)`;
        }
      } else {
        pctTxt = `Calculado pela fórmula de ${formulaName}. Informe a IG (20–40 sem) para estimar o percentil na curva de Hadlock.`;
      }

      const ratioTxt = `Relação CC/CA = ${fmt(ccCaRatio, 2)}${(Number.isFinite(ig) && ig >= 32 && ccCaRatio > 1.15) ? ' (elevada — padrão assimétrico)' : ''}.`;
      document.getElementById('pfeVal').textContent = `${pfe.toLocaleString('pt-BR')} g`;
      document.getElementById('pfeTag').textContent = tag;
      document.getElementById('pfeDesc').textContent = `${pctTxt} ${ratioTxt}`;
      setBoxStatus('pfeRes', st);

      const bioParts = [];
      if (hasDbp) bioParts.push(`DBP ${fmt(dbpMm, 0)} mm`);
      bioParts.push(`CC ${fmt(ccMm, 0)} mm`, `CA ${fmt(caMm, 0)} mm`, `CF ${fmt(cfMm, 0)} mm`);
      document.getElementById('pfeReport').textContent =
        `Biometria fetal (${bioParts.join(', ')}) com peso fetal estimado (PFE — ${formulaName}) em ${pfe.toLocaleString('pt-BR')} g (± 10–15%)${pctRep}. ${ratioTxt}`;
      if (typeof window.renderRealisticObsExams === 'function') window.renderRealisticObsExams();
    }

    function resetObsPfe() {
      ['pfeIg', 'pfeDbp', 'pfeCc', 'pfeCa', 'pfeCf'].forEach(id => { const e = document.getElementById(id); if (e) e.value = ''; });
      calcObsPfe();
    }

    /* ==========================================================================
       1º TRIMESTRE — PERDA GESTACIONAL PRECOCE (LÉXICO SRU 2024) & GEMELARIDADE
       ========================================================================== */
    function calcObsSru() {
      const sgEl = document.getElementById('sruSg');
      if (!sgEl) return;
      const sg = num('sruSg');
      const ccn = num('sruCcn');
      const bcf = document.getElementById('sruBcf')?.value || 'ausente';
      const vv = document.getElementById('sruVv')?.value || 'presente';

      const hasSg = Number.isFinite(sg) && sg > 0;
      const hasCcn = Number.isFinite(ccn) && ccn > 0;

      if (!hasSg && !hasCcn && bcf !== 'presente') {
        document.getElementById('sruObsVal').textContent = '—';
        document.getElementById('sruObsTag').textContent = 'Diagnóstico EPL: CCN ≥ 7 mm s/ atv. cardíaca ou SG ≥ 25 mm s/ embrião';
        document.getElementById('sruObsDesc').textContent = 'Informe o diâmetro médio do saco gestacional (SG) e/ou o CCN do embrião para aplicar os critérios e o léxico SRU 2024 (Rodgers et al.).';
        document.getElementById('sruObsReport').textContent = 'Informe SG médio e/ou CCN para gerar a interpretação padronizada pelo léxico SRU 2024.';
        setBoxStatus('sruObsRes', null);
        if (typeof window.renderRealisticObsExams === 'function') window.renderRealisticObsExams();
        return;
      }

      let val, tag, st, desc, rep;
      const vvNote = vv === 'aumentada' ? ' Nota: vesícula vitelínica aumentada (> 6 mm) constitui achado preocupante para perda gestacional precoce.' : '';

      if (bcf === 'presente') {
        val = 'Gestação Intrauterina com Atividade Cardíaca';
        tag = vv === 'aumentada' ? 'Atividade cardíaca presente · Atenção VV > 6 mm' : 'Atividade cardíaca presente';
        st = vv === 'aumentada' ? 'warn' : 'ok';
        desc = `Embrião intrauterino com atividade cardíaca presente (léxico SRU 2024: preferir "atividade cardíaca presente" em vez de "viável/vivo" no 1º trimestre).${vvNote}`;
        rep = `Gestação intrauterina com embrião apresentando atividade cardíaca presente${hasCcn ? ', CCN medindo ' + fmt(ccn, 1) + ' mm' : ''}${hasSg ? ' e saco gestacional com diâmetro médio de ' + fmt(sg, 1) + ' mm' : ''}.${vvNote}`;
      } else if (hasCcn && ccn >= 7) {
        val = 'Perda Gestacional Precoce (EPL — Diagnóstico SRU)';
        tag = `CCN ${fmt(ccn, 1)} mm (≥ 7 mm) sem atividade cardíaca`;
        st = 'danger';
        desc = 'Critério diagnóstico definitivo SRU de perda gestacional precoce (EPL): embrião com CCN ≥ 7 mm sem atividade cardíaca detectável por via transvaginal.';
        rep = `Embrião intrauterino medindo ${fmt(ccn, 1)} mm de CCN sem atividade cardíaca detectável — achado diagnóstico de perda gestacional precoce (critérios e léxico SRU 2024).`;
      } else if (hasSg && sg >= 25 && !hasCcn) {
        val = 'Perda Gestacional Precoce — Anembrionada (SRU)';
        tag = `SG ${fmt(sg, 1)} mm (≥ 25 mm) sem embrião`;
        st = 'danger';
        desc = 'Critério diagnóstico definitivo SRU de perda gestacional precoce (gestação anembrionada): saco gestacional com diâmetro médio ≥ 25 mm sem embrião.';
        rep = `Saco gestacional intrauterino com diâmetro médio de ${fmt(sg, 1)} mm sem polo embrionário identificável — achado diagnóstico de perda gestacional precoce / gestação anembrionada (critérios e léxico SRU 2024).`;
      } else if ((hasCcn && ccn < 7) || (hasSg && sg >= 16 && sg < 25)) {
        val = 'Suspeita de Perda Gestacional Precoce (SRU 2024)';
        tag = 'NÃO diagnóstico · Repetir USTV em 7–14 dias';
        st = 'warn';
        desc = `Achado preocupante/suspeito para perda gestacional precoce (concerning for EPL), porém ainda não diagnóstico pelos critérios SRU (${hasCcn ? 'CCN < 7 mm sem atividade cardíaca' : 'SG médio 16–24 mm sem embrião'}). Repetir USTV em 7–14 dias antes de definir diagnóstico.${vvNote}`;
        rep = `Gestação intrauterina de prognóstico incerto / suspeita de perda gestacional precoce (${hasSg ? 'SG médio ' + fmt(sg, 1) + ' mm' : ''}${hasSg && hasCcn ? ', ' : ''}${hasCcn ? 'CCN ' + fmt(ccn, 1) + ' mm sem atividade cardíaca' : 'sem embrião caracterizado'}) — não preenche critérios diagnósticos definitivos SRU; recomenda-se controle evolutivo por USTV em 7–14 dias.${vvNote}`;
      } else {
        val = 'Gestação Intrauterina Precoce (Prognóstico Incerto)';
        tag = 'SG < 16 mm · Controle em 11–14 dias';
        st = 'ok';
        desc = `Saco gestacional pequeno (< 16 mm) compatível com gestação intrauterina muito inicial. Reavaliar em ≥ 14 dias (se sem VV) ou ≥ 11 dias (se com VV) para documentar embrião com atividade cardíaca.${vvNote}`;
        rep = `Saco gestacional intrauterino precoce medindo ${fmt(sg, 1)} mm${vv === 'presente' ? ', contendo vesícula vitelínica' : ''}, ainda sem polo embrionário caracterizado (compatível com gestação muito inicial; sugere-se controle evolutivo por USTV em 11–14 dias).${vvNote}`;
      }

      document.getElementById('sruObsVal').textContent = val;
      document.getElementById('sruObsTag').textContent = tag;
      document.getElementById('sruObsDesc').textContent = desc;
      setBoxStatus('sruObsRes', st);
      document.getElementById('sruObsReport').textContent = rep;
      if (typeof window.renderRealisticObsExams === 'function') window.renderRealisticObsExams();
    }

    function resetObsSru() {
      ['sruSg', 'sruCcn'].forEach(id => { const e = document.getElementById(id); if (e) e.value = ''; });
      const b = document.getElementById('sruBcf'); if (b) b.value = 'ausente';
      const v = document.getElementById('sruVv'); if (v) v.value = 'presente';
      calcObsSru();
    }

    function calcObsTwins() {
      const el = document.getElementById('twinsType');
      if (!el) return;
      const t = el.value || 'dcda';
      const obs = (document.getElementById('twinsObs')?.value || '').trim();
      const map = {
        dcda: [
          'Gestação Dicoriônica Diamniótica (DCDA)',
          'Sinal do Lambda (λ / Twin Peak)',
          'ok',
          'Membrana intergemelar espessa (> 2 mm) com projeção triangular de tecido coriônico na base placentária (Sinal do Lambda / Twin Peak). Menor risco vascular (sem anastomoses placentárias); seguimento ultrassonográfico mensal de crescimento.'
        ],
        mcda: [
          'Gestação Monocoriônica Diamniótica (MCDA)',
          'Sinal do T · USG a cada 2 sem (≥ 16s)',
          'warn',
          'Membrana intergemelar fina (< 2 mm) inserindo-se perpendicularmente em ângulo reto na placenta única (Sinal do T). Alto risco de síndrome de transfusão feto-fetal (STFF), TAPS e RCIU seletivo — exige vigilância ultrassonográfica a cada 2 semanas a partir de 16 semanas (MBV, bexigas e Doppler ACM/AU).'
        ],
        mcma: [
          'Gestação Monocoriônica Monoamniótica (MCMA)',
          'Alto risco · Sem membrana divisória',
          'danger',
          'Ausência de membrana amniótica dividindo os fetos em cavidade amniótica única com placenta única (confirmar em 1º trimestre e pesquisar vesícula vitelínica única). Alto risco de entrelaçamento de cordões — seguimento em centro de medicina fetal.'
        ]
      };
      const [val, tag, st, desc] = map[t] || map.dcda;
      document.getElementById('twinsVal').textContent = val;
      document.getElementById('twinsTag').textContent = tag;
      document.getElementById('twinsDesc').textContent = desc;
      setBoxStatus('twinsRes', st);
      const obsTxt = obs ? ` (${obs})` : '';
      document.getElementById('twinsReport').textContent =
        `Gestação gemelar${obsTxt} compatível com ${val.toLowerCase()}: ${desc}`;
      if (typeof window.renderRealisticObsExams === 'function') window.renderRealisticObsExams();
    }

    function resetObsTwins() {
      const t = document.getElementById('twinsType'); if (t) t.value = 'dcda';
      const o = document.getElementById('twinsObs'); if (o) o.value = '';
      calcObsTwins();
    }

