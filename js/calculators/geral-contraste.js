/* ==========================================================================

   RADREF — CALCULADORAS: CONTRASTE & GERAL

   ========================================================================== */

    /* ==========================================================================
       CONTRASTE & REAÇÕES
       ========================================================================== */
    function calcReacao() {
      const type = document.getElementById('rxType').value;
      const group = document.getElementById('rxGroup').value;
      const w = num('rxWeight');
      const isPed = group === 'ped';
      const hasW = Number.isFinite(w) && w > 0;

      let title = '', pill = '', status = 'warn', desc = '', note = '', report = '';

      if (type === 'urticaria_leve') {
        title = 'Urticária / Prurido Leve';
        pill = 'Grau Leve — Observação';
        status = 'ok';
        const difDose = isPed
          ? (hasW ? `${fmt(Math.min(w * 1.0, 50), 1)} a ${fmt(Math.min(w * 1.25, 50), 1)} mg VO/IV lento (1–1,25 mg/kg, máx. 50 mg)` : '1–1,25 mg/kg VO/IV lento (máx. 50 mg) — informe o peso')
          : '25 a 50 mg VO ou IV lento (opcional se sintomático)';
        desc = `Conduta: suspender infusão, manter acesso venoso e observar sinais vitais por 20–30 min. Se desconforto importante: Difenidramina ${difDose}.`;
        note = 'Atenção: anti-histamínicos podem causar sonolência (orientar acompanhante ao dirigir) e não tratam broncoespasmo ou hipotensão.';
        report = `Paciente apresentou urticária/prurido leve após administração de meio de contraste. Infusão interrompida, mantido acesso venoso e monitorização hemodinâmica/respiratória com evolução estável.`;
      } else if (type === 'urticaria_mod') {
        title = 'Urticária Moderada / Difusa';
        pill = 'Grau Moderado';
        status = 'warn';
        const difDose = isPed
          ? (hasW ? `${fmt(Math.min(w * 1.0, 50), 1)} a ${fmt(Math.min(w * 1.25, 50), 1)} mg IV lento (1–1,25 mg/kg, máx. 50 mg)` : '1–1,25 mg/kg IV lento (máx. 50 mg)')
          : '25 a 50 mg IV lento (em 1–2 min)';
        const cortDose = isPed
          ? (hasW ? `Hidrocortisona ${fmt(Math.min(w * 2, 100), 0)}–${fmt(Math.min(w * 4, 100), 0)} mg IV (ou Metilprednisolona ${fmt(Math.min(w * 1, 60), 0)} mg IV)` : 'Hidrocortisona 2–4 mg/kg IV (máx. 100 mg)')
          : 'Hidrocortisona 100–200 mg IV (ou Metilprednisolona 40 mg IV)';
        desc = `1) Monitorizar PA, FC e SpO₂; 2) Difenidramina ${difDose}; 3) Considerar ${cortDose} para prevenção de recorrência tardia.`;
        note = 'Se houver qualquer sinal de estridor, rouquidão, dispneia ou queda pressórica, tratar imediatamente como anafilaxia com Adrenalina IM.';
        report = `Reação de hipersensibilidade aguda moderada (urticária difusa) ao contraste, sem comprometimento respiratório ou hemodinâmico. Administrada difenidramina (${difDose}) e corticosteroide IV, com melhora progressiva do quadro cutâneo.`;
      } else if (type === 'broncoespasmo') {
        title = 'Broncoespasmo (PA Normal)';
        pill = 'Grau Moderado a Grave';
        status = 'danger';
        const salbDose = isPed
          ? (hasW ? `2–4 jatos (espaçador) OU nebulização com ${fmt(Math.min(Math.max(w * 0.15, 2.5), 5), 1)} mg em 3 mL SF 0,9%` : '2–4 jatos (espaçador) OU nebulização 0,15 mg/kg (mín. 2,5 mg; máx. 5 mg)')
          : '2–4 jatos (200–400 mcg) com espaçador (repetir até 3× a cada 20 min) OU nebulização 2,5–5 mg em 3 mL SF 0,9%';
        const epiDose = isPed
          ? (hasW ? `${fmt(Math.min(w * 0.01, 0.3), 2)} mg IM (${fmt(Math.min(w * 0.01, 0.3), 2)} mL da sol. 1:1.000, máx. 0,3 mg)` : '0,01 mg/kg IM (máx. 0,3 mg)')
          : '0,3 a 0,5 mg IM (face anterolateral da coxa)';
        desc = `1) O₂ 6–10 L/min sob máscara; 2) Salbutamol inalatório: ${salbDose}; 3) Se moderado/grave ou refratário ao beta-2 agonista: Adrenalina ${epiDose}.`;
        note = 'Associar corticosteroide IV (Hidrocortisona/Metilprednisolona) e acionar equipe de emergência/suporte avançado se refratário.';
        report = `Broncoespasmo agudo após infusão de contraste. Instituído oxigênio suplementar, monitorização contínua e broncodilatador inalatório (salbutamol), com estabilização ventilatória.`;
      } else if (type === 'edema_laringe') {
        title = 'Edema de Laringe / Estridor / Angioedema Grave';
        pill = 'EMERGÊNCIA — Adrenalina IM';
        status = 'danger';
        const epiDose = isPed
          ? (hasW ? `${fmt(Math.min(w * 0.01, 0.3), 2)} mg IM (${fmt(Math.min(w * 0.01, 0.3), 2)} mL da sol. 1:1.000, máx. 0,3 mg)` : '0,01 mg/kg IM (0,01 mL/kg da sol. 1:1.000, máx. 0,3 mg)')
          : '0,3 a 0,5 mg IM na face anterolateral da coxa (repetir a cada 5–15 min se necessário)';
        desc = `1) Acionar emergência / via aérea avançada; 2) O₂ 10–15 L/min; 3) ADRENALINA (1:1.000): ${epiDose}; 4) Associar Difenidramina IV + Hidrocortisona/Metilprednisolona IV como adjuvantes.`;
        note = 'Não atrasar a Adrenalina IM aguardando anti-histamínico ou corticoide. Preparar material de intubação / cricotireoidostomia se obstrução progressiva.';
        report = `Edema laríngeo / estridor agudo pós-contraste. Acionada equipe de emergência, ofertado O₂ em alto fluxo e administrada adrenalina intramuscular (${epiDose}), além de corticoide e anti-histamínico intravenosos.`;
      } else if (type === 'hipotensao_bradi') {
        title = 'Hipotensão + Bradicardia (Reação Vasovagal)';
        pill = 'Vasovagal';
        status = 'warn';
        const volDose = isPed
          ? (hasW ? `${fmt(w * 20, 0)} mL IV rápido (20 mL/kg SF 0,9% ou RL)` : '20 mL/kg IV rápido (SF 0,9% ou RL)')
          : '500 a 1.000 mL IV rápido (SF 0,9% ou Ringer Lactato)';
        const atrDose = isPed
          ? (hasW ? `${fmt(Math.min(Math.max(w * 0.02, 0.1), 0.5), 2)} mg IV rápido (0,02 mg/kg, mín. 0,1 mg, máx. 0,5 mg)` : '0,02 mg/kg IV rápido (mín. 0,1 mg; máx. 0,5 mg)')
          : '0,5 a 1,0 mg IV rápido (repetir a cada 3–5 min até máx. 3 mg)';
        desc = `1) Decúbito dorsal com elevação dos membros inferiores (Trendelenburg); 2) Expansão volêmica: ${volDose}; 3) Se bradicardia sintomática/hipotensão persistente: Atropina ${atrDose}.`;
        note = 'Diferencial crítico: na reação vasovagal há bradicardia e palidez/sudorese; na anafilaxia geralmente há taquicardia e sinais cutâneos/respiratórios.';
        report = `Episódio vasovagal após contraste (hipotensão associada a bradicardia). Realizado posicionamento com elevação de membros inferiores e expansão volêmica com cristaloide (${volDose}), com recuperação pressórica e da frequência cardíaca.`;
      } else if (type === 'anafilaxia') {
        title = 'Hipotensão + Taquicardia / Choque Anafilático';
        pill = 'EMERGÊNCIA MÁXIMA — Anafilaxia';
        status = 'danger';
        const epiDose = isPed
          ? (hasW ? `${fmt(Math.min(w * 0.01, 0.3), 2)} mg IM (${fmt(Math.min(w * 0.01, 0.3), 2)} mL da sol. 1:1.000, máx. 0,3 mg)` : '0,01 mg/kg IM (0,01 mL/kg da sol. 1:1.000, máx. 0,3 mg)')
          : '0,3 a 0,5 mg IM na face anterolateral da coxa (repetir a cada 5–15 min se necessário)';
        const volDose = isPed
          ? (hasW ? `${fmt(w * 20, 0)} mL IV em bolus rápido (20 mL/kg SF 0,9%)` : '20 mL/kg IV em bolus rápido (SF 0,9%)')
          : '1.000 mL IV em bolus rápido (SF 0,9% ou Ringer Lactato)';
        desc = `1) Acionar código azul / emergência; 2) Decúbito dorsal + elevação de MMII + O₂ 10–15 L/min; 3) ADRENALINA IM imediata: ${epiDose}; 4) Expansão volêmica agressiva: ${volDose}; 5) Adjuvantes IV após estabilização inicial: Difenidramina + Hidrocortisona/Metilprednisolona.`;
        note = 'A adrenalina IM no vasto lateral é a droga de primeira escolha e salva-vidas. Evitar adrenalina IV em bolus sem diluição/monitorização de UTI pelo risco de arritmia fatal.';
        report = `Reação anafilática grave (choque anafilático) após administração de contraste. Acionado suporte avançado de vida, administrada adrenalina IM (${epiDose}), oxigenoterapia em alto fluxo e expansão volêmica rápida (${volDose}), seguida de terapia adjuvante IV.`;
      }

      document.getElementById('rxVal').textContent = title;
      document.getElementById('rxTag').textContent = pill;
      document.getElementById('rxDesc').textContent = desc;
      document.getElementById('rxNote').textContent = note;
      setBoxStatus('rxRes', status);
      document.getElementById('rxReport').textContent = report;
      renderAllScorePreviews();
    }

    function resetReacao() {
      document.getElementById('rxType').value = 'urticaria_leve';
      document.getElementById('rxGroup').value = 'adulto';
      document.getElementById('rxWeight').value = '';
      calcReacao();
    }

    function calcExtrav() {
      const agent = document.getElementById('extAgent').value;
      const vol = num('extVol');
      const temp = document.getElementById('extTemp').value;
      const bolhas = document.getElementById('extBolhas').checked;
      const neuro = document.getElementById('extNeuro').checked;
      const perf = document.getElementById('extPerf').checked;
      const dorso = document.getElementById('extDorso').checked;

      const hasVol = Number.isFinite(vol) && vol > 0;
      const highVol = hasVol && ((agent === 'iodo_baixa' && vol >= 100) || (agent === 'gadolinio' && vol >= 20));
      const alarm = bolhas || neuro || perf || highVol;

      const agentLabel = agent === 'iodo_baixa' ? 'contraste iodado (baixa/iso-osmolar)' : 'gadolínio';
      const tempLabel = temp === 'fria' ? 'compressa fria' : (temp === 'morna' ? 'compressa morna' : 'compressa fria ou morna');

      let title = '', pill = '', status = 'ok', desc = '', note = '';
      if (alarm) {
        title = 'Sinal de Alarme — Avaliar Cirurgia / Suporte';
        pill = 'Atenção / Parecer Cirúrgico';
        status = 'danger';
        const reasons = [];
        if (bolhas) reasons.push('bolhas/alteração cutânea');
        if (neuro) reasons.push('sintomas neurológicos/dor importante');
        if (perf) reasons.push('alteração de perfusão/tensão local');
        if (highVol) reasons.push(`volume estimado elevado (${fmt(vol, 0)} mL)`);
        desc = `Critério de alerta presente (${reasons.join(', ')}): manter elevação do membro, aplicar ${tempLabel}, registrar fotos/demarcação se protocolo institucional e acionar avaliação cirúrgica para afastar síndrome compartimental ou necrose tecidual.`;
        note = 'ACR Manual on Contrast Media: a decisão de avaliação cirúrgica é guiada primariamente por SINAIS CLÍNICOS (dor progressiva, parestesia, perfusão distal, bolhas/tensão) — volumes elevados atuam como alerta institucional prático para monitorização rigorosa.';
      } else if (dorso || (hasVol && vol >= 30)) {
        title = 'Extravasamento Moderado — Observação Atenta';
        pill = 'Monitorização Local';
        status = 'warn';
        desc = `Conduta: manter membro elevado, aplicar ${tempLabel} por 15–20 min e reavaliar o local em 30–60 min${dorso ? ' (atenção redobrada por acometer região de dorso de mão/punho/pé)' : ''}.`;
        note = 'Orientar sinais de retorno imediato (dor crescente, dormência, bolhas, endurecimento ou vermelhidão progressiva).';
      } else {
        title = 'Manejo Conservador Local';
        pill = 'Sem sinal de alarme imediato';
        status = 'ok';
        desc = `Conduta: manter membro elevado acima do nível do coração, aplicar ${tempLabel} e observar evolução clínica local até a alta do setor.`;
        note = 'A maioria dos extravasamentos de contraste não-iônico de baixa osmolaridade em pequenos volumes evolui favoravelmente com medidas conservadoras.';
      }

      const volTxt = hasVol ? ` (volume estimado de ${fmt(vol, 0)} mL)` : '';
      const alarmsTxt = [];
      if (bolhas) alarmsTxt.push('bolhas/lesão cutânea');
      if (neuro) alarmsTxt.push('queixa neurológica/dor');
      if (perf) alarmsTxt.push('alteração de perfusão/tensão');
      if (dorso) alarmsTxt.push('localização em dorso de mão/punho/pé');

      const report = `Ocorreu extravasamento de ${agentLabel}${volTxt} durante o exame${alarmsTxt.length ? ', observando-se ' + alarmsTxt.join(', ') : ', sem sinais imediatos de comprometimento neurovascular ou síndrome compartimental'}. Infusão interrompida de imediato, membro elevado e aplicada ${tempLabel}, com avaliação médica e orientação de sinais de alarme.`;

      document.getElementById('extVal').textContent = title;
      document.getElementById('extTag').textContent = pill;
      document.getElementById('extDesc').textContent = desc;
      document.getElementById('extNote').textContent = note;
      setBoxStatus('extRes', status);
      document.getElementById('extReport').textContent = report;
      renderAllScorePreviews();
    }

    function resetExtrav() {
      document.getElementById('extAgent').value = 'iodo_baixa';
      document.getElementById('extVol').value = '';
      document.getElementById('extTemp').value = 'fria_ou_morna';
      ['extBolhas', 'extNeuro', 'extPerf', 'extDorso'].forEach(id => document.getElementById(id).checked = false);
      calcExtrav();
    }

    /* ==========================================================================
       GERAL: ELIPSOIDE, PSAD, VDT, RECIST, CKD-EPI
       ========================================================================== */
    function setElipUnit(u) {
      elipUnit = u;
      document.getElementById('elipUnitCm').classList.toggle('active', u === 'cm');
      document.getElementById('elipUnitMm').classList.toggle('active', u === 'mm');
      document.querySelectorAll('.elip-u').forEach(el => el.textContent = u);
      calcElipsoide();
    }

    function calcElipsoide() {
      const orgao = document.getElementById('elipOrgao').value;
      const L = num('elipL'), A = num('elipA'), P = num('elipP');
      const factor = elipUnit === 'mm' ? 0.1 : 1;

      if (!Number.isFinite(L) || !Number.isFinite(A) || !Number.isFinite(P) || L <= 0 || A <= 0 || P <= 0) {
        const preFactors = {
          'Próstata': [0.52, 'elipsoide prostático (PI-RADS)'],
          'Bexiga (resíduo pós-miccional)': [0.625, 'fator ultrassonográfico para bexiga'],
          'Lobo Tireoidiano': [0.479, 'Brunn / WHO por lobo'],
          'Útero': [Math.PI / 6, 'elipsoide geométrico (π/6)'],
          'Ovário': [Math.PI / 6, 'elipsoide geométrico (π/6)'],
          'Coleção / Lesão': [Math.PI / 6, 'elipsoide geométrico (π/6)']
        };
        const pf = preFactors[orgao] || [Math.PI / 6, 'elipsoide geométrico (π/6)'];
        const formulaLabel = document.getElementById('elipFormulaLabel');
        if (formulaLabel) formulaLabel.textContent = `V = L × A × P × ${fmt(pf[0], 3)} · ${pf[1]}`;
        lastElipVol = null;
        document.getElementById('elipVal').textContent = '— cm³';
        document.getElementById('elipRef').textContent = 'Aguardando medidas';
        document.getElementById('elipHint').textContent = 'Insira as três dimensões ortogonais para cálculo automático.';
        document.getElementById('elipReport').textContent = 'Preencha as três dimensões para gerar a frase.';
        setBoxStatus('elipRes', null);
        renderAllScorePreviews();
        return;
      }

      const lCm = L * factor, aCm = A * factor, pCm = P * factor;
      const organFactors = {
        'Próstata': { k: 0.52, method: 'elipsoide prostático (PI-RADS)' },
        'Bexiga (resíduo pós-miccional)': { k: 0.625, method: 'fator ultrassonográfico para bexiga' },
        'Lobo Tireoidiano': { k: 0.479, method: 'Brunn / WHO por lobo' },
        'Útero': { k: Math.PI / 6, method: 'elipsoide geométrico (π/6)' },
        'Ovário': { k: Math.PI / 6, method: 'elipsoide geométrico (π/6)' },
        'Coleção / Lesão': { k: Math.PI / 6, method: 'elipsoide geométrico (π/6)' }
      };
      const formula = organFactors[orgao] || { k: Math.PI / 6, method: 'elipsoide geométrico (π/6)' };
      const vol = lCm * aCm * pCm * formula.k;
      lastElipVol = vol;
      const formulaLabel = document.getElementById('elipFormulaLabel');
      if (formulaLabel) formulaLabel.textContent = `V = L × A × P × ${fmt(formula.k, 3)} · ${formula.method}`;

      let refTxt = 'Volume estimado', status = null;
      if (orgao === 'Próstata') {
        refTxt = vol <= 30 ? 'Dimensões normais (≤ 30 cm³)' : 'Volume aumentado (> 30 cm³)';
        status = vol <= 30 ? 'ok' : 'warn';
      } else if (orgao.includes('Bexiga')) {
        refTxt = vol < 50 ? 'Resíduo baixo (< 50 mL)' : (vol <= 100 ? 'Resíduo moderado' : 'Resíduo elevado (> 100 mL)');
        status = vol < 50 ? 'ok' : (vol <= 100 ? 'warn' : 'danger');
      } else if (orgao === 'Ovário') {
        refTxt = vol <= 10 ? 'Habitual na menacme (≤ 10 cm³)' : 'Aumentado (> 10 cm³)';
        status = vol <= 10 ? 'ok' : 'warn';
      } else if (orgao === 'Útero') {
        refTxt = 'Ref: 30–90 cm³ (nulíp.) / até 150 cm³ (multíp.)';
      } else if (orgao.includes('Tireoide')) {
        refTxt = 'Volume total normal (2 lobos): 6–15 mL';
      }

      document.getElementById('elipVal').textContent = `${fmt(vol, 1)} cm³ (mL)`;
      document.getElementById('elipRef').textContent = refTxt;
      document.getElementById('elipHint').textContent = `Dimensões convertidas: ${fmt(lCm, 1)} × ${fmt(aCm, 1)} × ${fmt(pCm, 1)} cm · fator ${fmt(formula.k, 3)} (${formula.method}).`;
      setBoxStatus('elipRes', status);
      document.getElementById('elipReport').textContent =
        `${orgao} medindo ${fmt(lCm, 1)} × ${fmt(aCm, 1)} × ${fmt(pCm, 1)} cm, com volume estimado em ${fmt(vol, 1)} cm³ pelo método ${formula.method} (fator ${fmt(formula.k, 3)}).`;
      renderAllScorePreviews();
    }

    function resetElipsoide() {
      ['elipL', 'elipA', 'elipP'].forEach(id => document.getElementById(id).value = '');
      calcElipsoide();
    }

    function sendVolToPsad() {
      if (document.getElementById('elipOrgao').value !== 'Próstata') { showToast('Selecione Próstata para enviar o volume ao PSAD.'); return; }
      if (lastElipVol === null) { showToast('Calcule um volume antes de enviar.'); return; }
      document.getElementById('psadVol').value = lastElipVol.toFixed(1);
      calcPsad();
      showToast('Volume enviado para a calculadora de PSAD!');
    }

    function importVolFromElipsoide() {
      if (document.getElementById('elipOrgao').value !== 'Próstata') { showToast('O último volume do Elipsoide não é prostático.'); return; }
      if (lastElipVol === null) { showToast('Nenhum volume calculado no Elipsoide ainda.'); return; }
      document.getElementById('psadVol').value = lastElipVol.toFixed(1);
      calcPsad();
      showToast('Volume importado do Elipsoide!');
    }

    function calcPsadFromDims() {
      const l = num('psadL'), a = num('psadA'), p = num('psadP');
      if (l > 0 && a > 0 && p > 0) {
        document.getElementById('psadVol').value = (l * a * p * 0.52).toFixed(1);
        calcPsad();
      }
    }

    function calcPsad() {
      const psa = num('psadPsa'), vol = num('psadVol');
      if (!Number.isFinite(psa) || !Number.isFinite(vol) || psa < 0 || vol <= 0) {
        document.getElementById('psadVal').textContent = '— ng/mL/cm³';
        document.getElementById('psadTag').textContent = 'Aguardando dados';
        document.getElementById('psadReport').textContent = 'Informe o PSA e o volume prostático para gerar o texto.';
        setBoxStatus('psadRes', null);
        return;
      }
      const psad = psa / vol;
      const high = psad >= 0.15;
      document.getElementById('psadVal').textContent = `${fmt(psad, 2)} ng/mL/cm³`;
      document.getElementById('psadTag').textContent = high ? 'Elevada (≥ 0,15)' : 'Baixo risco (< 0,15)';
      document.getElementById('psadDesc').textContent = high
        ? 'Densidade de PSA elevada (≥ 0,15 ng/mL/cm³): associada a maior risco de neoplasia clinicamente significativa; considerar biópsia em lesões PI-RADS 3.'
        : 'Densidade de PSA abaixo do limiar de 0,15 ng/mL/cm³ (menor probabilidade de neoplasia clinicamente significativa).';
      setBoxStatus('psadRes', high ? 'warn' : 'ok');
      document.getElementById('psadReport').textContent =
        `Próstata com volume estimado em ${fmt(vol, 1)} cm³. Considerando o PSA informado de ${fmt(psa, 2)} ng/mL, a densidade de PSA (PSAD) é calculada em ${fmt(psad, 2)} ng/mL/cm³ (${high ? 'elevada, ≥ 0,15' : 'dentro dos limites de baixo risco, < 0,15'}).`;
      if (typeof window.renderRealisticGeralContraste === 'function') window.renderRealisticGeralContraste();
    }

    function resetPsad() {
      ['psadPsa', 'psadVol', 'psadL', 'psadA', 'psadP'].forEach(id => document.getElementById(id).value = '');
      calcPsad();
    }

    function setVdtMode(mode) {
      vdtMode = mode;
      document.getElementById('vdtModeDiam').classList.toggle('active', mode === 'diam');
      document.getElementById('vdtModeVol').classList.toggle('active', mode === 'vol');
      const u = mode === 'diam' ? 'mm' : 'mm³/mL';
      document.getElementById('vdtU1').textContent = u;
      document.getElementById('vdtU2').textContent = u;
      calcVdt();
    }

    function setVdtTimeMode(tm) {
      vdtTimeMode = tm;
      document.getElementById('vdtTimeDays').classList.toggle('active', tm === 'days');
      document.getElementById('vdtTimeDates').classList.toggle('active', tm === 'dates');
      document.getElementById('vdtDaysWrap').classList.toggle('hidden', tm === 'dates');
      document.getElementById('vdtDatesWrap').classList.toggle('hidden', tm === 'days');
      calcVdt();
    }

    function calcVdt() {
      const m1 = num('vdtM1'), m2 = num('vdtM2');
      let dt = NaN;
      if (vdtTimeMode === 'days') dt = num('vdtDays');
      else {
        const d1 = document.getElementById('vdtDate1').value;
        const d2 = document.getElementById('vdtDate2').value;
        if (d1 && d2) dt = Math.round((new Date(d2) - new Date(d1)) / 86400000);
      }

      if (!Number.isFinite(m1) || !Number.isFinite(m2) || !Number.isFinite(dt) || m1 <= 0 || m2 <= 0 || dt <= 0) {
        document.getElementById('vdtVal').textContent = '— dias';
        document.getElementById('vdtTag').textContent = 'Aguardando dados';
        document.getElementById('vdtReport').textContent = 'Insira as medidas e o intervalo para calcular o VDT.';
        setBoxStatus('vdtRes', null);
        return;
      }

      const u = vdtMode === 'diam' ? 'mm' : 'mm³';
      if (m2 <= m1) {
        const txt = m2 === m1 ? 'Lesão estável (sem crescimento)' : 'Redução dimensional';
        document.getElementById('vdtVal').textContent = txt;
        document.getElementById('vdtTag').textContent = `Intervalo: ${dt} dias`;
        setBoxStatus('vdtRes', 'ok');
        document.getElementById('vdtReport').textContent =
          `No intervalo de ${dt} dias, a lesão apresentou variação de ${fmt(m1, 1)} ${u} para ${fmt(m2, 1)} ${u} (${txt.toLowerCase()}).`;
        return;
      }

      const vdt = vdtMode === 'diam'
        ? (dt * Math.LN2) / (3 * Math.log(m2 / m1))
        : (dt * Math.LN2) / Math.log(m2 / m1);

      let tag, status, desc;
      if (vdt < 30) {
        tag = 'Muito rápido (< 30 dias — favorece infecção/inflamação)'; status = 'warn';
        desc = 'Tempo de duplicação volumétrica muito curto (< 20–30 dias): mais sugestivo de processo infeccioso, inflamatório ou hemorrágico agudo do que de neoplasia maligna típica (correlacionar clinicamente e reavaliar em curto prazo).';
      } else if (vdt < 400) {
        tag = 'Suspeito (30–399 dias)'; status = 'danger';
        desc = 'Tempo de duplicação volumétrica entre 30 e 399 dias: taxa de crescimento compatível com lesão maligna (BTS / NELSON).';
      } else if (vdt <= 600) {
        tag = 'Indeterminado (400–600 dias)'; status = 'warn';
        desc = 'Crescimento lento/indeterminado (pode ocorrer em adenocarcinomas indolentes ou lesões benignas).';
      } else {
        tag = 'Indolente / Provável benigno (> 600 dias)'; status = 'ok';
        desc = 'Tempo de duplicação prolongado (> 600 dias), favorecendo etiologia benigna ou neoplasia muito indolente.';
      }

      document.getElementById('vdtVal').textContent = `${Math.round(vdt)} dias`;
      document.getElementById('vdtTag').textContent = tag;
      document.getElementById('vdtDesc').textContent = desc;
      setBoxStatus('vdtRes', status);
      document.getElementById('vdtReport').textContent =
        `Houve aumento dimensional de ${fmt(m1, 1)} ${u} para ${fmt(m2, 1)} ${u} em intervalo de ${dt} dias, com tempo de duplicação volumétrica (VDT) estimado em ${Math.round(vdt)} dias (${tag.toLowerCase()}).`;
      if (typeof window.renderRealisticGeralContraste === 'function') window.renderRealisticGeralContraste();
    }

    function resetVdt() {
      ['vdtM1', 'vdtM2', 'vdtDays', 'vdtDate1', 'vdtDate2'].forEach(id => document.getElementById(id).value = '');
      calcVdt();
    }

    function calcRecist() {
      const base = num('recBase'), nadir = num('recNadir'), curr = num('recCurr');
      const newLesion = document.getElementById('recNewLesion')?.checked;
      const nonTargetPD = document.getElementById('recNonTargetPD')?.checked;
      const crNodes = document.getElementById('recCrNodes')?.checked;
      if (!Number.isFinite(base) || !Number.isFinite(nadir) || !Number.isFinite(curr) || base <= 0 || nadir < 0 || curr < 0) {
        document.getElementById('recVal').textContent = '—';
        document.getElementById('recTag').textContent = 'Aguardando somas';
        document.getElementById('recReport').textContent = 'Informe as somas das lesões-alvo (em mm) para classificar segundo RECIST 1.1.';
        setBoxStatus('recRes', null);
        return;
      }

      const nadirWarn = nadir > base ? ' ⚠️ Atenção: Nadir informado > Baseline (revisar soma mínima histórica).' : '';
      const varBase = ((curr - base) / base) * 100;
      const diffNadir = curr - nadir;
      const varNadir = nadir > 0 ? ((curr - nadir) / nadir) * 100 : (curr > 0 ? 100 : 0);

      let cat, status, desc;
      if (newLesion || nonTargetPD) {
        cat = 'Progressão de Doença (PD)'; status = 'danger';
        desc = (newLesion ? 'Nova lesão inequívoca: progressão segundo RECIST 1.1.' : 'Progressão inequívoca de doença não-alvo: progressão segundo RECIST 1.1.') + nadirWarn;
      } else if (curr === 0 || crNodes) {
        cat = 'Resposta Completa (RC)'; status = 'ok';
        desc = (crNodes && curr > 0
          ? 'Desaparecimento de todas as lesões não-nodais e redução de todos os linfonodos-alvo para eixo curto < 10 mm (RECIST 1.1 permite soma > 0 mm nestes casos).'
          : 'Desaparecimento de todas as lesões-alvo (linfonodos alvo devem ter eixo curto < 10 mm).') + nadirWarn;
      } else if ((nadir > 0 && varNadir >= 20 && diffNadir >= 5) || (nadir === 0 && curr >= 5)) {
        cat = 'Progressão de Doença (PD)'; status = 'danger';
        desc = `Aumento de ${fmt(varNadir, 1)}% (+${fmt(diffNadir, 1)} mm) em relação ao nadir (critério ≥ 20% e ≥ 5 mm atingido).` + nadirWarn;
      } else if (varBase <= -30) {
        cat = 'Resposta Parcial (RP)'; status = 'ok';
        desc = `Redução de ${fmt(Math.abs(varBase), 1)}% em relação ao exame baseline (critério ≥ 30% atingido).` + nadirWarn;
      } else {
        cat = 'Doença Estável (DE)'; status = 'warn';
        desc = `Variação de ${varBase >= 0 ? '+' : ''}${fmt(varBase, 1)}% vs baseline e ${varNadir >= 0 ? '+' : ''}${fmt(varNadir, 1)}% (${diffNadir >= 0 ? '+' : ''}${fmt(diffNadir, 1)} mm) vs nadir.` + nadirWarn;
      }

      document.getElementById('recVal').textContent = cat;
      document.getElementById('recTag').textContent = `vs Base: ${varBase >= 0 ? '+' : ''}${fmt(varBase, 1)}% | vs Nadir: ${varNadir >= 0 ? '+' : ''}${fmt(varNadir, 1)}%`;
      document.getElementById('recDesc').textContent = desc;
      setBoxStatus('recRes', status);
      document.getElementById('recReport').textContent =
        `Avaliação das lesões-alvo (RECIST 1.1): soma atual de ${fmt(curr, 1)} mm (baseline: ${fmt(base, 1)} mm; nadir: ${fmt(nadir, 1)} mm), representando variação de ${varBase >= 0 ? '+' : ''}${fmt(varBase, 1)}% em relação ao baseline e ${varNadir >= 0 ? '+' : ''}${fmt(varNadir, 1)}% (${diffNadir >= 0 ? '+' : ''}${fmt(diffNadir, 1)} mm) em relação ao nadir — compatível com ${cat}.`;
      if (typeof window.renderRealisticGeralContraste === 'function') window.renderRealisticGeralContraste();
    }

    function resetRecist() {
      ['recBase', 'recNadir', 'recCurr'].forEach(id => document.getElementById(id).value = '');
      ['recNewLesion','recNonTargetPD','recCrNodes'].forEach(id=>{const e=document.getElementById(id);if(e)e.checked=false;});
      calcRecist();
    }

    function calcCkd() {
      const cr = num('ckdCr'), age = num('ckdAge'), sex = document.getElementById('ckdSex').value;
      if (!Number.isFinite(cr) || !Number.isFinite(age) || cr <= 0 || age < 18) {
        document.getElementById('ckdVal').textContent = '— mL/min/1,73m²';
        document.getElementById('ckdTag').textContent = 'Aguardando dados';
        document.getElementById('ckdReport').textContent = 'Informe creatinina, idade e sexo para calcular a TFGe (CKD-EPI 2021).';
        setBoxStatus('ckdRes', null);
        renderAllScorePreviews();
        return;
      }

      const kappa = sex === 'F' ? 0.7 : 0.9;
      const alpha = sex === 'F' ? -0.241 : -0.302;
      const mult = sex === 'F' ? 1.012 : 1.0;
      const ratio = cr / kappa;
      const egfr = 142 * Math.pow(Math.min(ratio, 1), alpha) * Math.pow(Math.max(ratio, 1), -1.200) * Math.pow(0.9938, age) * mult;

      let tag, st, cond;
      if (egfr >= 45) {
        tag = 'Baixo risco (TFGe ≥ 45)'; st = 'ok';
        cond = 'Sem necessidade de hidratação profilática ou suspensão de metformina para contraste iodado IV (ESUR 2025 / ACR).';
      } else if (egfr > 30) {
        tag = 'Atenção (TFGe 31–44)'; st = 'warn';
        cond = 'Seguro para contraste iodado IV de rotina (manter metformina se TFGe > 30 e sem IRA); considerar hidratação se exposição intra-arterial com 1ª passagem renal ou múltiplos fatores de risco.';
      } else {
        tag = 'Alto risco renal (TFGe ≤ 30)'; st = 'danger';
        cond = 'Risco aumentado de LRA pós-contraste iodado (ESUR 2025): avaliar método alternativo, hidratar antes/após, usar menor volume de agente hipo/isosmolar e suspender metformina por 48h com reavaliação renal.';
      }

      document.getElementById('ckdVal').textContent = `${fmt(egfr, 1)} mL/min/1,73m²`;
      document.getElementById('ckdTag').textContent = tag;
      document.getElementById('ckdDesc').textContent = cond;
      setBoxStatus('ckdRes', st);
      document.getElementById('ckdReport').textContent =
        `Função renal estimada (CKD-EPI 2021): TFGe = ${fmt(egfr, 1)} mL/min/1,73m² (creatinina: ${fmt(cr, 2)} mg/dL). ${cond}`;
      renderAllScorePreviews();
    }

    function resetCkd() {
      ['ckdCr', 'ckdAge'].forEach(id => document.getElementById(id).value = '');
      calcCkd();
    }


    function calcPremed() {
      const sc = document.getElementById('pmScenario').value;
      const ag = document.getElementById('pmAgent').value;
      const map = {
        eletiva:  ['Protocolo Eletivo (13h)', 'ACR / ESUR 2025 / CBR', 'warn', 'Priorizar a TROCA do agente culpado por outro contraste de cadeia lateral diferente (medida isolada mais eficaz). Pré-medicação ACR: Prednisona 50 mg VO 13h, 7h e 1h antes + Difenidramina 50 mg VO/IV 1h antes.', `Indicado preparo antialérgico eletivo para administração de ${ag}: priorizar troca do agente de contraste, associado a prednisona 50 mg VO (13h, 7h e 1h antes) e difenidramina 50 mg VO/IV (1h antes).`],
        urgencia: ['Protocolo Urgência (4–5h)', 'ACR / ESUR 2025', 'danger', 'Trocar o agente culpado se conhecido. Esquema ACR IV: Hidrocortisona 200 mg IV imediatamente e a cada 4h até o exame (ou 5h e 1h antes; alternativa Metilprednisolona 40 mg IV) + Difenidramina 50 mg IV 1h antes. Manter suporte de emergência.', `Para exame de urgência com ${ag}: troca do agente culpado (se conhecido), hidrocortisona 200 mg IV (imediatamente e q4h / 5h e 1h antes) associada a difenidramina 50 mg IV (1h antes), sob monitorização.`],
        met_ok:   ['Manter Metformina', 'ESUR 2025 — TFGe > 30', 'ok', 'Com TFGe > 30 mL/min/1,73m² e sem injúria renal aguda (IRA), manter metformina normalmente sem necessidade de suspensão ou coleta pós-exame.', 'Paciente com TFGe > 30 mL/min/1,73m² e sem IRA: não há necessidade de suspender a metformina para contraste iodado intravenoso (ESUR 2025 / ACR).'],
        met_low:  ['Suspender Metformina (48h)', 'ESUR 2025 — TFGe ≤ 30 / IRA', 'danger', 'Suspender metformina no momento do exame (ou antes) e reavaliar função renal (creatinina/TFGe) após 48h antes de reintroduzir.', 'Paciente com TFGe ≤ 30 mL/min/1,73m², IRA ou exposição intra-arterial com 1ª passagem renal: recomendada suspensão da metformina no exame e reavaliação renal em 48h antes do retorno (ESUR 2025).']
      };
      const [val, tag, st, desc, rep] = map[sc];
      document.getElementById('pmVal').textContent = val;
      document.getElementById('pmTag').textContent = tag;
      document.getElementById('pmDesc').textContent = desc;
      setBoxStatus('pmRes', st);
      document.getElementById('pmReport').textContent = rep;
      renderAllScorePreviews();
    }
    function resetPremed() { document.getElementById('pmScenario').selectedIndex = 0; document.getElementById('pmAgent').selectedIndex = 0; calcPremed(); }

    /* ==========================================================================
       TNM ONCOLÓGICO (AJCC) & ccLS v2.0 (RM RENAL)
       ========================================================================== */
    const tnmCatalog = {
      pulmao: {
        label: 'Pulmão (CPNPC — AJCC / IASLC 9ª Ed.)',
        T: [
          ['T1a', 'T1a — ≤ 1 cm'],
          ['T1b', 'T1b — > 1 a ≤ 2 cm'],
          ['T1c', 'T1c — > 2 a ≤ 3 cm'],
          ['T2a', 'T2a — > 3 a ≤ 4 cm ou brônquio principal / pleura visceral'],
          ['T2b', 'T2b — > 4 a ≤ 5 cm'],
          ['T3',  'T3 — > 5 a ≤ 7 cm, parede torácica, nervo frênico ou nódulo satélite mesmo lobo'],
          ['T4',  'T4 — > 7 cm, mediastino, coração, grandes vasos, carina ou nódulo em lobo ipsilateral diferente']
        ],
        N: [
          ['N0',  'N0 — Sem metástase linfonodal regional'],
          ['N1',  'N1 — Peribrônquico e/ou hilar ipsilateral'],
          ['N2a', 'N2a — Mediastinal ipsilateral e/ou subcarinal (estação única — 9ª Ed.)'],
          ['N2b', 'N2b — Mediastinal ipsilateral e/ou subcarinal (múltiplas estações — 9ª Ed.)'],
          ['N3',  'N3 — Mediastinal/hilar contralateral ou supraclavicular']
        ],
        M: [
          ['M0',   'M0 — Sem metástase à distância'],
          ['M1a',  'M1a — Nódulo contralateral, derrame pleural/pericárdico maligno'],
          ['M1b',  'M1b — Metástase extratorácica única em órgão único'],
          ['M1c1', 'M1c1 — Múltiplas metástases extratorácicas em 1 sistema orgânico (9ª Ed.)'],
          ['M1c2', 'M1c2 — Múltiplas metástases extratorácicas em múltiplos sistemas orgânicos (9ª Ed.)']
        ],
        stage: (t, n, m) => {
          if (m === 'M1a' || m === 'M1b') return ['Estádio IVA', 'danger'];
          if (m === 'M1c1' || m === 'M1c2') return ['Estádio IVB', 'danger'];
          const isT1 = t === 'T1a' || t === 'T1b' || t === 'T1c';
          const isT2 = t === 'T2a' || t === 'T2b';
          if (n === 'N3') return (t === 'T3' || t === 'T4') ? ['Estádio IIIC', 'danger'] : ['Estádio IIIB', 'danger'];
          if (n === 'N2b') return isT1 ? ['Estádio IIIA', 'danger'] : ['Estádio IIIB', 'danger'];
          if (n === 'N2a') {
            if (isT1) return ['Estádio IIB (9ª Ed.)', 'warn'];
            if (t === 'T4') return ['Estádio IIIB', 'danger'];
            return ['Estádio IIIA', 'danger'];
          }
          if (n === 'N1') {
            if (isT1) return ['Estádio IIA (9ª Ed.)', 'warn'];
            if (isT2) return ['Estádio IIB', 'warn'];
            return ['Estádio IIIA', 'danger'];
          }
          // N0
          if (t === 'T4') return ['Estádio IIIA', 'danger'];
          if (t === 'T3') return ['Estádio IIB', 'warn'];
          if (t === 'T2b') return ['Estádio IIA', 'warn'];
          if (t === 'T2a') return ['Estádio IB', 'ok'];
          if (t === 'T1c') return ['Estádio IA3', 'ok'];
          if (t === 'T1b') return ['Estádio IA2', 'ok'];
          return ['Estádio IA1', 'ok'];
        }
      },
      colorretal: {
        label: 'Colorretal (AJCC 8ª)',
        T: [
          ['T1',  'T1 — Invade submucosa'],
          ['T2',  'T2 — Invade muscular própria'],
          ['T3',  'T3 — Atravessa muscular própria até gordura pericólica/mesorretal'],
          ['T4a', 'T4a — Penetra superfície do peritônio visceral'],
          ['T4b', 'T4b — Invade diretamente outros órgãos/estruturas adjacentes']
        ],
        N: [
          ['N0',  'N0 — Sem metástase linfonodal regional'],
          ['N1a', 'N1a — 1 linfonodo regional'],
          ['N1b', 'N1b — 2 a 3 linfonodos regionais'],
          ['N1c', 'N1c — Depósitos tumorais sem linfonodo positivo'],
          ['N2a', 'N2a — 4 a 6 linfonodos regionais'],
          ['N2b', 'N2b — ≥ 7 linfonodos regionais']
        ],
        M: [
          ['M0',  'M0 — Sem metástase à distância'],
          ['M1a', 'M1a — Metástase confinada a 1 órgão/sítio (sem peritônio)'],
          ['M1b', 'M1b — Metástase em ≥ 2 órgãos/sítios (sem peritônio)'],
          ['M1c', 'M1c — Carcinomatose peritoneal (isolada ou associada)']
        ],
        stage: (t, n, m) => {
          if (m !== 'M0') return ['Estádio IV', 'danger'];
          if (n !== 'N0') return ['Estádio III', 'danger'];
          if (t === 'T3' || t === 'T4a' || t === 'T4b') return ['Estádio II', 'warn'];
          return ['Estádio I', 'ok'];
        }
      },
      reto: {
        label: 'Reto — RM Estadiamento (AJCC 8ª / ESGAR)',
        T: [
          ['T1',  'T1 — Invade submucosa'],
          ['T2',  'T2 — Invade muscular própria (sem ultrapassá-la)'],
          ['T3a', 'T3a — Extensão extramural ≤ 1 mm na gordura mesorretal'],
          ['T3b', 'T3b — Extensão extramural > 1 a ≤ 5 mm'],
          ['T3c', 'T3c — Extensão extramural > 5 a ≤ 15 mm (risco aumentado CRM/EMVI)'],
          ['T3d', 'T3d — Extensão extramural > 15 mm (alto risco de CRM+ / EMVI+)'],
          ['T4a', 'T4a — Invade a reflexão peritoneal anterior'],
          ['T4b', 'T4b — Invade órgãos adjacentes ou complexo esfincteriano externo / elevador do ânus']
        ],
        N: [
          ['N0',  'N0 — Sem linfonodos mesorretais suspeitos (critérios ESGAR)'],
          ['N1a', 'N1a — 1 linfonodo regional suspeito'],
          ['N1b', 'N1b — 2 a 3 linfonodos regionais suspeitos'],
          ['N1c', 'N1c — Depósito(s) tumoral(is) mesorretal(is) sem linfonodo positivo'],
          ['N2a', 'N2a — 4 a 6 linfonodos regionais suspeitos'],
          ['N2b', 'N2b — ≥ 7 linfonodos regionais suspeitos']
        ],
        M: [
          ['M0',  'M0 — Sem metástase à distância'],
          ['M1a', 'M1a — Metástase em 1 órgão (ex: fígado ou pulmão)'],
          ['M1b', 'M1b — Metástase em ≥ 2 órgãos'],
          ['M1c', 'M1c — Carcinomatose peritoneal']
        ],
        stage: (t, n, m) => {
          if (m !== 'M0') return ['Estádio IV', 'danger'];
          if (n !== 'N0') return ['Estádio III (N+)', 'danger'];
          if (t.startsWith('T3') || t.startsWith('T4')) return ['Estádio II (Avaliar CRM / EMVI)', 'warn'];
          return ['Estádio I', 'ok'];
        }
      },
      rim: {
        label: 'Rim — CCR (AJCC 8ª)',
        T: [
          ['T1a', 'T1a — ≤ 4 cm, limitado ao rim'],
          ['T1b', 'T1b — > 4 a ≤ 7 cm, limitado ao rim'],
          ['T2a', 'T2a — > 7 a ≤ 10 cm, limitado ao rim'],
          ['T2b', 'T2b — > 10 cm, limitado ao rim'],
          ['T3a', 'T3a — Veia renal/ramos, gordura perirrenal ou seio renal (sem ultrapassar Gerota)'],
          ['T3b', 'T3b — Trombo na VCI abaixo do diafragma'],
          ['T3c', 'T3c — Trombo na VCI acima do diafragma ou invasão da parede da VCI'],
          ['T4',  'T4 — Ultrapassa fáscia de Gerota ou invade adrenal ipsilateral por contiguidade']
        ],
        N: [
          ['N0', 'N0 — Sem metástase linfonodal regional'],
          ['N1', 'N1 — Metástase em linfonodo(s) regional(is)']
        ],
        M: [
          ['M0', 'M0 — Sem metástase à distância'],
          ['M1', 'M1 — Metástase à distância']
        ],
        stage: (t, n, m) => {
          if (m === 'M1' || t === 'T4') return ['Estádio IV', 'danger'];
          if (n === 'N1' || t.startsWith('T3')) return ['Estádio III', 'danger'];
          if (t.startsWith('T2')) return ['Estádio II', 'warn'];
          return ['Estádio I', 'ok'];
        }
      },
      prostata: {
        label: 'Próstata (AJCC 8ª — Estadiamento por Imagem)',
        T: [
          ['T2a', 'T2a — Envolve ≤ 50% de um lobo (confinado)'],
          ['T2b', 'T2b — Envolve > 50% de um lobo (confinado)'],
          ['T2c', 'T2c — Envolve ambos os lobos (confinado)'],
          ['T3a', 'T3a — Extensão extraprostática (uni ou bilateral)'],
          ['T3b', 'T3b — Invasão de vesícula(s) seminal(is)'],
          ['T4',  'T4 — Invasão de estruturas adjacentes (esfíncter, reto, bexiga, parede pélvica)']
        ],
        N: [
          ['N0', 'N0 — Sem linfonodos pélvicos regionais suspeitos'],
          ['N1', 'N1 — Metástase em linfonodo(s) pélvico(s) regional(is)']
        ],
        M: [
          ['M0',  'M0 — Sem metástase à distância'],
          ['M1a', 'M1a — Linfonodo(s) não regional(is) (ex: retroperitoneal)'],
          ['M1b', 'M1b — Metástase(s) óssea(s)'],
          ['M1c', 'M1c — Outros sítios viscerais (com ou sem doença óssea)']
        ],
        stage: (t, n, m) => {
          if (m !== 'M0') return ['Estádio IVB (Metastático)', 'danger'];
          if (n === 'N1') return ['Estádio IVA (Nodal)', 'danger'];
          if (t === 'T3a' || t === 'T3b' || t === 'T4') return ['Localmente Avançado (T3–T4)', 'warn'];
          return ['Doença Localizada (T2)', 'ok'];
        }
      },
      mama: {
        label: 'Mama (AJCC 8ª — Anatômico)',
        T: [
          ['T1',  'T1 — ≤ 2 cm (T1a ≤ 0,5 | T1b > 0,5–1 | T1c > 1–2 cm)'],
          ['T2',  'T2 — > 2 a ≤ 5 cm'],
          ['T3',  'T3 — > 5 cm'],
          ['T4a', 'T4a — Extensão à parede torácica'],
          ['T4b', 'T4b — Ulceração, nódulos satélites cutâneos ou edema (peau d\'orange)'],
          ['T4d', 'T4d — Carcinoma inflamatório']
        ],
        N: [
          ['N0', 'N0 — Sem metástase linfonodal regional'],
          ['N1', 'N1 — Axilar ipsilateral nível I–II móvel'],
          ['N2', 'N2 — Axilar I–II fixo/coalescente OU mamária interna isolada'],
          ['N3', 'N3 — Infraclavicular (nível III), supraclavicular ou axilar + mamária interna']
        ],
        M: [
          ['M0', 'M0 — Sem metástase à distância'],
          ['M1', 'M1 — Metástase à distância']
        ],
        stage: (t, n, m) => {
          if (m === 'M1') return ['Estádio IV', 'danger'];
          if (n === 'N2' || n === 'N3' || t.startsWith('T4') || (t === 'T3' && n === 'N1')) return ['Estádio III', 'danger'];
          if (n === 'N1' || t === 'T2' || t === 'T3') return ['Estádio II', 'warn'];
          return ['Estádio I', 'ok'];
        }
      },
      figado: {
        label: 'Fígado — CHC (AJCC 8ª)',
        T: [
          ['T1a', 'T1a — Tumor solitário ≤ 2 cm'],
          ['T1b', 'T1b — Tumor solitário > 2 cm sem invasão vascular'],
          ['T2',  'T2 — Solitário > 2 cm COM invasão vascular OU múltiplos tumores (nenhum > 5 cm)'],
          ['T3',  'T3 — Múltiplos tumores com pelo menos um > 5 cm'],
          ['T4',  'T4 — Invasão de ramo principal da veia porta/hepática ou invasão direta de órgãos adjacentes']
        ],
        N: [
          ['N0', 'N0 — Sem metástase linfonodal regional'],
          ['N1', 'N1 — Metástase em linfonodo(s) regional(is)']
        ],
        M: [
          ['M0', 'M0 — Sem metástase à distância'],
          ['M1', 'M1 — Metástase à distância']
        ],
        stage: (t, n, m) => {
          if (m === 'M1') return ['Estádio IVB', 'danger'];
          if (n === 'N1') return ['Estádio IVA', 'danger'];
          if (t === 'T3' || t === 'T4') return ['Estádio III', 'danger'];
          if (t === 'T2') return ['Estádio II', 'warn'];
          return ['Estádio I', 'ok'];
        }
      },
      pancreas: {
        label: 'Pâncreas Exócrino (AJCC 8ª)',
        T: [
          ['T1', 'T1 — ≤ 2 cm'],
          ['T2', 'T2 — > 2 a ≤ 4 cm'],
          ['T3', 'T3 — > 4 cm'],
          ['T4', 'T4 — Envolvimento do tronco celíaco, AMS ou artéria hepática comum (independente do tamanho)']
        ],
        N: [
          ['N0', 'N0 — Sem metástase linfonodal regional'],
          ['N1', 'N1 — 1 a 3 linfonodos regionais'],
          ['N2', 'N2 — ≥ 4 linfonodos regionais']
        ],
        M: [
          ['M0', 'M0 — Sem metástase à distância'],
          ['M1', 'M1 — Metástase à distância']
        ],
        stage: (t, n, m) => {
          if (m === 'M1') return ['Estádio IV', 'danger'];
          if (t === 'T4' || n === 'N2') return ['Estádio III', 'danger'];
          if (n === 'N1' || t === 'T3') return ['Estádio II', 'warn'];
          return ['Estádio I', 'ok'];
        }
      }
    };

    function initTnmOrgan() {
      const orgEl = document.getElementById('tnmOrgan');
      if (!orgEl) return;
      const cfg = tnmCatalog[orgEl.value];
      const fillSel = (id, arr) => {
        const s = document.getElementById(id);
        s.innerHTML = arr.map(([v, txt]) => `<option value="${v}">${txt}</option>`).join('');
      };
      fillSel('tnmT', cfg.T);
      fillSel('tnmN', cfg.N);
      fillSel('tnmM', cfg.M);
      calcTnm();
    }

    function calcTnm() {
      const orgEl = document.getElementById('tnmOrgan');
      if (!orgEl) return;
      const cfg = tnmCatalog[orgEl.value];
      const t = document.getElementById('tnmT').value;
      const n = document.getElementById('tnmN').value;
      const m = document.getElementById('tnmM').value;
      const [est, st] = cfg.stage(t, n, m);

      const tTxt = document.getElementById('tnmT').selectedOptions[0].text;
      const nTxt = document.getElementById('tnmN').selectedOptions[0].text;
      const mTxt = document.getElementById('tnmM').selectedOptions[0].text;

      document.getElementById('tnmVal').textContent = `c${t} ${n} ${m}`;
      document.getElementById('tnmTag').textContent = est;
      document.getElementById('tnmDesc').textContent = `${cfg.label}: ${tTxt} | ${nTxt} | ${mTxt}.`;
      setBoxStatus('tnmRes', st);
      document.getElementById('tnmReport').textContent =
        `Estadiamento por imagem (${cfg.label}): c${t} ${n} ${m} — compatível com ${est} (${tTxt.split(' — ')[1]}; ${nTxt.split(' — ')[1].toLowerCase()}; ${mTxt.split(' — ')[1].toLowerCase()}).`;
    }

    function resetTnm() {
      const orgEl = document.getElementById('tnmOrgan');
      if (!orgEl) return;
      orgEl.value = 'pulmao';
      initTnmOrgan();
    }


    /* ==========================================================================
       DOSAGEM DE CONTRASTE POR PESO & DOSE MÁXIMA DIÁRIA (ACR / ESUR / CBR)
       ========================================================================== */
    function calcContrastDose() {
      const agentEl = document.getElementById('cdAgent');
      if (!agentEl) return;

      const agent = agentEl.value;
      const group = document.getElementById('cdGroup').value;
      const w = num('cdWeight');
      const egfr = num('cdEgfr');
      const isIodo = agent.startsWith('iodo_');
      const isPed = group === 'ped';

      document.getElementById('cdIodoScenarioWrap').classList.toggle('hidden', !isIodo);

      if (!Number.isFinite(w) || w <= 0) {
        document.getElementById('cdVal').textContent = '— mL';
        document.getElementById('cdTag').textContent = 'Informe o peso';
        document.getElementById('cdDesc').textContent = 'Informe o peso para calcular a dose recomendada por exame e o limite máximo diário (24h).';
        document.getElementById('cdReport').textContent = 'Informe o peso do paciente para gerar a prescrição de contraste.';
        setBoxStatus('cdRes', null);
        return;
      }

      let recVol = 0, maxExam = 0, maxDay = 0, unitDetail = '', desc = '', note = '', st = 'ok', tag = '';

      if (isIodo) {
        const conc = parseInt(agent.split('_')[1], 10); // mgI/mL
        const scen = document.getElementById('cdIodoScenario').value;
        const mlKg = isPed
          ? (scen === 'cranio' ? 1.5 : 2.0)
          : (scen === 'cranio' ? 1.0 : (scen === 'angio' ? 1.8 : 1.5));

        const rawVol = w * mlKg;
        const examCap = isPed ? Math.min(120, w * 2.0) : (scen === 'cranio' ? 100 : 150);
        recVol = Math.min(rawVol, examCap);
        maxDay = isPed ? Math.min(150, w * 3.0) : Math.min(250, Math.max(150, w * 3.0));

        const gI = (recVol * conc) / 1000;
        const maxDayGI = (maxDay * conc) / 1000;
        unitDetail = `${fmt(gI, 1)} g de iodo (${conc} mgI/mL)`;

        tag = `Máx. 24h: ${fmt(maxDay, 0)} mL (${fmt(maxDayGI, 0)} gI)`;
        desc = `Dose sugerida (${fmt(mlKg, 1)} mL/kg): ${fmt(recVol, 0)} mL (${unitDetail}). Limite prático diário (24h): até ${fmt(maxDay, 0)} mL${w >= 100 && !isPed ? ' — em pacientes ≥ 100 kg, considerar teto prático de 150 mL/exame ou cálculo por peso magro/corrigido' : ''}.`;

        const alerts = [];
        if (Number.isFinite(egfr) && egfr > 0) {
          const giRatio = gI / egfr;
          if (egfr < 30) {
            st = 'danger';
            alerts.push(`ALERTA RENAL (TFGe ${fmt(egfr, 0)}): usar a menor dose diagnóstica possível, hidratar e respeitar intervalo ≥ 48h entre injeções.`);
          } else if (giRatio > 1.0) {
            st = 'warn';
            alerts.push(`Atenção: relação gI/TFGe = ${fmt(giRatio, 2)} (> 1,0). Considerar reduzir o volume ou otimizar kVp para diminuir carga de iodo.`);
          } else {
            alerts.push(`Relação gI/TFGe = ${fmt(giRatio, 2)} (≤ 1,0 — faixa de menor risco renal). Intervalo mínimo entre 2 injeções: ≥ 4h.`);
          }
        } else {
          alerts.push('Intervalo CBR/ESUR entre 2 injeções de iodo: ≥ 4h (se TFGe > 30) ou ≥ 48h (se TFGe < 30).');
        }
        note = alerts.join(' ');
      } else {
        // Gadolinio
        if (agent === 'gd_eob') {
          recVol = w * 0.1; // 0,025 mmol/kg a 0,25 mmol/mL = 0,1 mL/kg
          const mmol = w * 0.025;
          maxDay = recVol; // dose unica diaria
          unitDetail = `${fmt(mmol, 2)} mmol (0,025 mmol/kg)`;
          tag = `Dose única/24h: ${fmt(maxDay, 1)} mL`;
          desc = `Ácido Gadoxético (0,25 mmol/mL): ${fmt(recVol, 1)} mL (${unitDetail}). Não repetir no mesmo dia (dose máxima diária = 0,1 mL/kg).`;
        } else if (agent === 'gd_pico') {
          recVol = w * 0.1; // 0,05 mmol/kg a 0,5 mmol/mL = 0,1 mL/kg (alta relaxividade)
          const mmol = w * 0.05;
          maxDay = recVol; // dose unica padrao de bula (0,05 mmol/kg)
          unitDetail = `${fmt(mmol, 2)} mmol (0,05 mmol/kg — alta relaxividade)`;
          tag = `Dose padrão/24h (0,05 mmol/kg): ${fmt(maxDay, 1)} mL`;
          desc = `Gadopiclenol (0,5 mmol/mL — macrocíclico Grupo II / menor risco FSN): ${fmt(recVol, 1)} mL (${unitDetail}). Metade da carga de gadolínio dos macrocíclicos convencionais com eficácia diagnóstica equivalente.`;
        } else {
          const is1M = agent === 'gd_10';
          const mlKg = is1M ? 0.1 : 0.2; // 0,1 mmol/kg
          recVol = w * mlKg;
          const mmol = w * 0.1;
          maxDay = recVol * 3; // 0,3 mmol/kg maximo de bula
          unitDetail = `${fmt(mmol, 1)} mmol (0,1 mmol/kg)`;
          tag = `Máx. 24h (0,3 mmol/kg): ${fmt(maxDay, 1)} mL`;
          desc = `Dose padrão (0,1 mmol/kg = ${fmt(mlKg, 1)} mL/kg): ${fmt(recVol, 1)} mL (${unitDetail}). Dose máxima diária de bula: até ${fmt(maxDay, 1)} mL (0,3 mmol/kg — usar apenas em indicações específicas e evitar > 0,1 mmol/kg em DRC).`;
        }

        if (Number.isFinite(egfr) && egfr > 0 && egfr <= 30) {
          st = 'warn';
          note = `TFGe ${fmt(egfr, 0)} (≤ 30): utilizar exclusivamente agente macrocíclico (Grupo II ACR / menor risco FSN ESUR 2025) na menor dose diagnóstica (${fmt(recVol, 1)} mL); intervalo mínimo de 7 dias se nova injeção.`;
        } else {
          note = 'Preferir agentes macrocíclicos (Grupo II ACR / ESUR 2025). Intervalo entre 2 injeções de gadolínio: ≥ 4h (TFGe > 30) ou ≥ 7 dias (TFGe ≤ 30).';
        }
      }

      document.getElementById('cdVal').textContent = `${fmt(recVol, isIodo ? 0 : 1)} mL`;
      document.getElementById('cdTag').textContent = tag;
      document.getElementById('cdDesc').textContent = desc;
      document.getElementById('cdNote').textContent = note;
      setBoxStatus('cdRes', st);

      const agentLabel = agentEl.selectedOptions[0].text;
      document.getElementById('cdReport').textContent =
        `Prescrição de contraste (${isPed ? 'pediátrico' : 'adulto'}, ${fmt(w, 1)} kg): ${agentLabel} — volume calculado de ${fmt(recVol, isIodo ? 0 : 1)} mL (${unitDetail}). ${tag}.`;
      if (typeof window.renderRealisticGeralContraste === 'function') window.renderRealisticGeralContraste();
    }

    function resetContrastDose() {
      document.getElementById('cdAgent').value = 'iodo_300';
      document.getElementById('cdGroup').value = 'adulto';
      document.getElementById('cdWeight').value = '';
      document.getElementById('cdEgfr').value = '';
      document.getElementById('cdIodoScenario').value = 'rotina';
      calcContrastDose();
    }

    /* ==========================================================================
       DOSE EFETIVA DE RADIAÇÃO EM TC (DLP -> mSv — AAPM / ICRP 103)
       ========================================================================== */
    function calcRadDose() {
      const regEl = document.getElementById('radRegion');
      if (!regEl) return;
      const [kStr, regName] = (regEl.value || '0.014|Tórax (Adulto)').split('|');
      const k = parseFloat(kStr) || 0.014;
      const dlp = num('radDlp');

      if (!Number.isFinite(dlp) || dlp <= 0) {
        document.getElementById('radVal').textContent = '— mSv';
        document.getElementById('radTag').textContent = 'Fundo natural: ~3 mSv/ano';
        document.getElementById('radDesc').textContent = 'Informe o DLP total (mGy·cm) do relatório de dose do tomógrafo para estimar a dose efetiva em mSv.';
        document.getElementById('radReport').textContent = 'Informe o DLP (mGy·cm) e a região anatômica para calcular a dose efetiva estimada.';
        setBoxStatus('radRes', null);
        if (typeof window.renderRealisticGeralContraste === 'function') window.renderRealisticGeralContraste();
        return;
      }

      const msv = dlp * k;
      const rxEq = Math.round(msv / 0.02);
      const bgMonths = (msv / 3.0) * 12;
      const bgTxt = bgMonths >= 12 ? `${fmt(bgMonths / 12, 1)} ano(s)` : `${fmt(bgMonths, 1)} mês(es)`;

      let st = 'ok', tag = `≈ ${rxEq.toLocaleString('pt-BR')} RX Tórax PA`;
      if (msv > 20) st = 'danger';
      else if (msv > 10) st = 'warn';

      document.getElementById('radVal').textContent = `${fmt(msv, 2)} mSv`;
      document.getElementById('radTag').textContent = `${tag} · ${bgTxt} fundo natural`;
      document.getElementById('radDesc').textContent =
        `Região ${regName} (fator k = ${fmt(k, 4)} mSv/mGy·cm): DLP de ${fmt(dlp, 0)} mGy·cm corresponde a ~${fmt(msv, 2)} mSv (equivalente a cerca de ${rxEq.toLocaleString('pt-BR')} radiografias de tórax PA ou ${bgTxt} de radiação natural ambiental de ~3 mSv/ano).`;
      setBoxStatus('radRes', st);
      document.getElementById('radReport').textContent =
        `Dose efetiva estimada da TC de ${regName} (DLP = ${fmt(dlp, 0)} mGy·cm; k = ${fmt(k, 4)}): ${fmt(msv, 2)} mSv (equivalente aproximado a ${bgTxt} de radiação natural de fundo).`;
      if (typeof window.renderRealisticGeralContraste === 'function') window.renderRealisticGeralContraste();
    }

    function resetRadDose() {
      const d = document.getElementById('radDlp'); if (d) d.value = '';
      calcRadDose();
    }

