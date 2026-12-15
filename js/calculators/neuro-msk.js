/* ==========================================================================

   RADREF — CALCULADORAS: NEURO & MUSCULOESQUELÉTICO (MSK)

   ========================================================================== */

    /* ==========================================================================
       NEURO & CABEÇA/PESCOÇO
       ========================================================================== */
    function calcAspects() {
      const side = document.getElementById('aspSide').value;
      const checked = Array.from(document.querySelectorAll('.asp-chk:checked')).map(el => el.value);
      const score = 10 - checked.length;

      let tag, status;
      if (score === 10) { tag = 'Sem sinais precoces (10/10)'; status = 'ok'; }
      else if (score >= 7) { tag = 'Acometimento limitado (≥ 7)'; status = 'warn'; }
      else { tag = 'Extenso acometimento (< 7)'; status = 'danger'; }

      document.getElementById('aspVal').textContent = `ASPECTS ${score} / 10`;
      document.getElementById('aspTag').textContent = tag;
      setBoxStatus('aspRes', status);
      document.getElementById('aspReport').textContent = checked.length === 0
        ? `Ausência de sinais tomográficos precoces de isquemia aguda no território da artéria cerebral média ${side === 'esquerdo' ? 'esquerda' : 'direita'} (ASPECTS = 10/10).`
        : `Sinais precoces de isquemia aguda no território da artéria cerebral média ${side === 'esquerdo' ? 'esquerda' : 'direita'} comprometendo ${checked.join(', ')} — escore ASPECTS = ${score}/10.`;
      renderAllScorePreviews();
    }

    function resetAspects() {
      document.querySelectorAll('.asp-chk').forEach(el => el.checked = false);
      calcAspects();
    }

    function calcNascet() {
      const est = num('nasEst'), dist = num('nasDist');
      if (!Number.isFinite(est) || !Number.isFinite(dist) || est < 0 || dist <= 0) {
        document.getElementById('nasVal').textContent = '— %';
        document.getElementById('nasTag').textContent = 'Aguardando medidas';
        document.getElementById('nasReport').textContent = 'Informe os diâmetros da ACI para cálculo pelo critério NASCET.';
        setBoxStatus('nasRes', null);
        renderAllScorePreviews();
        return;
      }

      if (est > dist) {
        document.getElementById('nasVal').textContent = '0,0%';
        document.getElementById('nasTag').textContent = 'Estenose > Distal (revisar)';
        setBoxStatus('nasRes', 'warn');
        renderAllScorePreviews();
        return;
      }

      const pct = (1 - est / dist) * 100;
      let grau, status;
      if (pct >= 100) { grau = 'Oclusão (100%)'; status = 'danger'; }
      else if (pct >= 70) { grau = 'Estenose Grave (70–99%)'; status = 'danger'; }
      else if (pct >= 50) { grau = 'Estenose Moderada (50–69%)'; status = 'warn'; }
      else { grau = 'Estenose Leve (< 50%)'; status = 'ok'; }

      document.getElementById('nasVal').textContent = `${fmt(pct, 1)}%`;
      document.getElementById('nasTag').textContent = grau;
      document.getElementById('nasDesc').textContent = `Diâmetro residual: ${fmt(est, 1)} mm | Diâmetro distal normal da ACI: ${fmt(dist, 1)} mm.`;
      setBoxStatus('nasRes', status);
      document.getElementById('nasReport').textContent =
        `Redução luminal na artéria carótida interna estimada em ${fmt(pct, 0)}% pelo critério NASCET (diâmetro residual de ${fmt(est, 1)} mm vs distal de ${fmt(dist, 1)} mm), configurando ${grau.toLowerCase()}.`;
      renderAllScorePreviews();
    }

    function resetNascet() {
      ['nasEst', 'nasDist'].forEach(id => document.getElementById(id).value = '');
      calcNascet();
    }

    function calcEvans() {
      const f = num('evFront'), b = num('evBip');
      if (!Number.isFinite(f) || !Number.isFinite(b) || f <= 0 || b <= 0) {
        document.getElementById('evVal').textContent = '—';
        document.getElementById('evTag').textContent = 'Normal ≤ 0,30';
        document.getElementById('evReport').textContent = 'Informe a largura dos cornos frontais e o diâmetro biparietal interno.';
        setBoxStatus('evRes', null);
        renderAllScorePreviews();
        return;
      }
      const ev = f / b;
      const high = ev > 0.30;
      document.getElementById('evVal').textContent = fmt(ev, 2);
      document.getElementById('evTag').textContent = high ? 'Ventriculomegalia (> 0,30)' : 'Normal (≤ 0,30)';
      setBoxStatus('evRes', high ? 'warn' : 'ok');
      document.getElementById('evReport').textContent =
        `Índice de Evans calculado em ${fmt(ev, 2)} (cornos frontais: ${fmt(f, 1)} mm / biparietal interno: ${fmt(b, 1)} mm), ${high ? 'indicando ventriculomegalia (> 0,30)' : 'dentro dos limites normais (≤ 0,30)'}.`;
      renderAllScorePreviews();
    }

    function resetEvans() {
      ['evFront', 'evBip'].forEach(id => document.getElementById(id).value = '');
      calcEvans();
    }

    function calcAbc2() {
      const a = num('abcA'), b = num('abcB'), c = num('abcC');
      if (!Number.isFinite(a) || !Number.isFinite(b) || !Number.isFinite(c) || a <= 0 || b <= 0 || c <= 0) {
        document.getElementById('abcVal').textContent = '— mL';
        document.getElementById('abcTag').textContent = 'Aguardando medidas';
        document.getElementById('abcReport').textContent = 'Informe A, B e C em centímetros para calcular o volume estimado.';
        setBoxStatus('abcRes', null);
        return;
      }
      const vol = (a * b * c) / 2;
      const high = vol >= 30;
      document.getElementById('abcVal').textContent = `${fmt(vol, 1)} mL`;
      document.getElementById('abcTag').textContent = high ? 'Volume ≥ 30 mL (Alto risco)' : 'Volume < 30 mL';
      setBoxStatus('abcRes', high ? 'danger' : 'warn');
      document.getElementById('abcReport').textContent =
        `Hematoma intraparenquimatoso medindo ${fmt(a, 1)} × ${fmt(b, 1)} × ${fmt(c, 1)} cm, com volume estimado em ${fmt(vol, 1)} mL pelo método ABC/2 (Kothari).`;
    }

    function resetAbc2() {
      ['abcA', 'abcB', 'abcC'].forEach(id => document.getElementById(id).value = '');
      calcAbc2();
    }

    function calcNirads() {
      const mod = document.getElementById('niMod').value;
      const loc = document.getElementById('niLoc').value.trim();
      const prim = document.getElementById('niPrim').value;
      const node = document.getElementById('niNode').value;

      const rank = { '0': 0, '1': 1, '2a': 2, '2': 2, '2b': 3, '3': 4, '4': 5 };
      let overall = rank[prim] >= rank[node] ? prim : node;
      if ((prim === '0' || node === '0') && Math.max(rank[prim], rank[node]) < 4) overall = '0';

      const info = {
        '0':  ['Incompleto', 'warn', 'Obter exames prévios para comparação antes da categorização definitiva.'],
        '1':  ['Sem evidência de recidiva', 'ok', 'Alterações pós-terapêuticas esperadas. Manter vigilância de rotina conforme protocolo oncológico.'],
        '2a': ['Baixa suspeita — mucoso superficial', 'warn', 'Indicada inspeção clínica direta / nasofibroscopia para avaliação da mucosa.'],
        '2':  ['Baixa suspeita — linfonodal', 'warn', 'Seguimento precoce por imagem (3 meses) ou correlação com PET-TC / clínico.'],
        '2b': ['Baixa/intermediária suspeita — profundo', 'warn', 'Seguimento precoce por imagem (3 meses) ou PET-TC para esclarecimento.'],
        '3':  ['Alta suspeita de recidiva', 'danger', 'Alta suspeita de doença residual/recidivada — indicada biópsia do sítio suspeito.'],
        '4':  ['Recidiva / progressão definitiva', 'danger', 'Recidiva comprovada ou progressão inequívoca — manejo oncológico / terapêutico definitivo.']
      };

      const [tag, st, cond] = info[overall];
      document.getElementById('niVal').textContent = `NI-RADS ${overall}`;
      document.getElementById('niTag').textContent = tag;
      document.getElementById('niDesc').textContent = `Sítio primário: ${prim} | Linfonodos cervicais: ${node}. ${cond}`;
      setBoxStatus('niRes', st);

      const locTxt = loc ? ` (${loc})` : '';
      document.getElementById('niReport').textContent =
        `Vigilância pós-tratamento em cabeça e pescoço por ${mod}${locTxt}: sítio primário NI-RADS ${prim}; linfonodos cervicais NI-RADS ${node} — categoria geral ACR NI-RADS ${overall} (${tag.toLowerCase()}). Conduta: ${cond}`;
      renderAllScorePreviews();
    }

    function resetNirads() {
      document.getElementById('niMod').selectedIndex = 0;
      document.getElementById('niLoc').value = '';
      document.getElementById('niPrim').value = '1';
      document.getElementById('niNode').value = '1';
      calcNirads();
    }

    function calcFazekas() {
      const peri = parseInt(document.getElementById('fazPeri').value, 10);
      const deep = parseInt(document.getElementById('fazDeep').value, 10);

      const map = {
        0: ['Ausente', 'ok', 'Sem focos de alteração de sinal na substância branca profunda.'],
        1: ['Microangiopatia leve (focos isolados)', 'ok', 'Focos puntiformes isolados na substância branca profunda (achado frequentemente relacionado à idade).'],
        2: ['Microangiopatia moderada (início de confluência)', 'warn', 'Focos com início de confluência na substância branca profunda, compatível com doença de pequenos vasos moderada.'],
        3: ['Microangiopatia acentuada (confluente)', 'danger', 'Extensas áreas confluentes na substância branca profunda, indicando leucoaraiose / microangiopatia acentuada.']
      };
      const periTxt = ['ausente', 'caps/halos finos (< 5 mm)', 'halo liso periventricular', 'halo irregular estendendo-se à substância branca profunda'][peri];

      const [tag, st, desc] = map[deep];
      document.getElementById('fazVal').textContent = `Fazekas ${deep} (DWM) | PV ${peri}`;
      document.getElementById('fazTag').textContent = tag;
      document.getElementById('fazDesc').textContent = `${desc} Componente periventricular: grau ${peri} (${periTxt}).`;
      setBoxStatus('fazRes', st);

      document.getElementById('fazReport').textContent =
        `Alterações de sinal na substância branca compatíveis com microangiopatia / gliose, classificadas na escala de Fazekas como grau ${deep} na substância branca profunda (${tag.toLowerCase()}) e grau ${peri} periventricular (${periTxt}).`;
      renderAllScorePreviews();
    }

    function resetFazekas() {
      document.getElementById('fazPeri').value = '1';
      document.getElementById('fazDeep').value = '1';
      calcFazekas();
    }

    function calcMta() {
      const g = parseInt(document.getElementById('mtaGrade').value, 10);
      const age = document.getElementById('mtaAge').value;
      const side = document.getElementById('mtaSide').value;

      const abnormal = (age === 'lt75' && g >= 2) || (age === 'ge75' && g >= 3);
      const st = abnormal ? 'danger' : ((g === 1 || (age === 'ge75' && g === 2)) ? 'warn' : 'ok');
      const tag = abnormal ? 'Anormal para a faixa etária' : 'Dentro do esperado para a idade';

      const descMap = [
        'Sem alargamento da fissura coroideia ou do corno temporal; altura hipocampal preservada.',
        'Alargamento discreto apenas da fissura coroideia, com altura hipocampal preservada.',
        'Alargamento da fissura coroideia e do corno temporal, com discreta redução da altura hipocampal.',
        'Redução moderada da altura/volume hipocampal com alargamento evidente da fissura coroideia e corno temporal.',
        'Redução acentuada do volume hipocampal e acentuado alargamento do corno temporal e fissura coroideia.'
      ];
      const ageTxt = age === 'lt75' ? '< 75 anos (corte anormal ≥ 2)' : '≥ 75 anos (corte anormal ≥ 3)';

      document.getElementById('mtaVal').textContent = `MTA ${g} / 4`;
      document.getElementById('mtaTag').textContent = tag;
      document.getElementById('mtaDesc').textContent = `${descMap[g]} Referência etária: ${ageTxt}.`;
      setBoxStatus('mtaRes', st);

      document.getElementById('mtaReport').textContent =
        `Avaliação dos lobos temporais mediais pela escala MTA de Scheltens (${side}): grau ${g} (${descMap[g].toLowerCase().replace(/\.$/, '')}), considerado ${tag.toLowerCase()} (${ageTxt}).`;
      renderAllScorePreviews();
    }

    function resetMta() {
      document.getElementById('mtaGrade').value = '1';
      document.getElementById('mtaAge').value = 'lt75';
      document.getElementById('mtaSide').selectedIndex = 0;
      calcMta();
    }

    function calcFisher() {
      const hsa = document.getElementById('fisHsa').value;
      const hiv = document.getElementById('fisHiv').value === 'yes';

      let g = 0, risk = '~0%', st = 'ok', crit = 'Ausência de hemorragia subaracnoidea e sem hemorragia intraventricular bilateral.';
      if (hsa === 'none' && hiv) {
        g = 2; risk = '~21–33%'; st = 'warn';
        crit = 'Ausência de HSA cisternal espessa, com hemorragia intraventricular (HIV) bilateral.';
      } else if (hsa === 'thin' && !hiv) {
        g = 1; risk = '~24%'; st = 'warn';
        crit = 'HSA fina (< 1 mm), focal ou difusa, sem HIV bilateral.';
      } else if (hsa === 'thin' && hiv) {
        g = 2; risk = '~33%'; st = 'warn';
        crit = 'HSA fina (< 1 mm), focal ou difusa, associada a HIV bilateral.';
      } else if (hsa === 'thick' && !hiv) {
        g = 3; risk = '~33%'; st = 'danger';
        crit = 'HSA espessa (≥ 1 mm) preenchendo cisterna/fissura, sem HIV bilateral.';
      } else if (hsa === 'thick' && hiv) {
        g = 4; risk = '~40% (maior risco)'; st = 'danger';
        crit = 'HSA espessa (≥ 1 mm) associada a HIV bilateral (maior risco de vasoespasmo sintomático).';
      }

      document.getElementById('fisVal').textContent = `Fisher Modificada ${g}`;
      document.getElementById('fisTag').textContent = `Risco de vasoespasmo ${risk}`;
      document.getElementById('fisDesc').textContent = crit;
      setBoxStatus('fisRes', st);

      document.getElementById('fisReport').textContent =
        `Hemorragia intracraniana avaliada pela escala de Fisher Modificada: grau ${g} (${crit.toLowerCase().replace(/\.$/, '')}; risco estimado de vasoespasmo sintomático de ${risk}).`;
      renderAllScorePreviews();
    }

    function resetFisher() {
      document.getElementById('fisHsa').value = 'thin';
      document.getElementById('fisHiv').value = 'no';
      calcFisher();
    }

    /* ==========================================================================
       MUSCULOESQUELÉTICO (MSK)
       ========================================================================== */
    function calcMsk() {
      const phrases = [];

      const lt = num('isLt'), lp = num('isLp');
      if (Number.isFinite(lt) && Number.isFinite(lp) && lt > 0 && lp > 0) {
        const idx = lt / lp;
        const cls = idx > 1.2 ? 'Patela alta (> 1,2)' : (idx < 0.8 ? 'Patela baixa (< 0,8)' : 'Normal (0,8–1,2)');
        document.getElementById('isVal').textContent = fmt(idx, 2);
        document.getElementById('isTag').textContent = cls;
        setBoxStatus('isRes', (idx >= 0.8 && idx <= 1.2) ? 'ok' : 'warn');
        phrases.push(`Índice de Insall-Salvati de ${fmt(idx, 2)} (${cls.toLowerCase()}).`);
      } else {
        document.getElementById('isVal').textContent = '—';
        document.getElementById('isTag').textContent = 'Normal: 0,8 – 1,2';
        setBoxStatus('isRes', null);
      }

      const at = num('cdAt'), ap = num('cdAp');
      if (Number.isFinite(at) && Number.isFinite(ap) && at > 0 && ap > 0) {
        const idx = at / ap;
        const cls = idx > 1.2 ? 'Patela alta (> 1,2)' : (idx < 0.6 ? 'Patela baixa (< 0,6)' : 'Normal (0,6–1,2)');
        document.getElementById('catonVal').textContent = fmt(idx, 2);
        document.getElementById('catonTag').textContent = cls;
        setBoxStatus('catonRes', (idx >= 0.6 && idx <= 1.2) ? 'ok' : 'warn');
        phrases.push(`Índice de Caton-Deschamps de ${fmt(idx, 2)} (${cls.toLowerCase()}).`);
      } else {
        document.getElementById('catonVal').textContent = '—';
        document.getElementById('catonTag').textContent = 'Normal: 0,6 – 1,2';
        setBoxStatus('catonRes', null);
      }

      const tttg = num('mskTttg');
      if (Number.isFinite(tttg) && tttg > 0) {
        let cls, st;
        if (tttg < 15) { cls = 'Normal (< 15 mm)'; st = 'ok'; }
        else if (tttg <= 20) { cls = 'Borderline (15–20 mm)'; st = 'warn'; }
        else { cls = 'Patológico (> 20 mm)'; st = 'danger'; }
        document.getElementById('tttgVal').textContent = `${fmt(tttg, 1)} mm`;
        document.getElementById('tttgTag').textContent = cls;
        setBoxStatus('tttgRes', st);
        phrases.push(`Distância TT-TG medindo ${fmt(tttg, 1)} mm (${cls.toLowerCase()}).`);
      } else {
        document.getElementById('tttgVal').textContent = '— mm';
        document.getElementById('tttgTag').textContent = '< 15 normal | 15–20 borderline | > 20 patológico';
        setBoxStatus('tttgRes', null);
      }

      const boh = num('mskBohler');
      if (Number.isFinite(boh)) {
        let cls, st;
        if (boh < 20) { cls = 'Reduzido / Afundamento (< 20°)'; st = 'danger'; }
        else if (boh <= 40) { cls = 'Normal (20°–40°)'; st = 'ok'; }
        else { cls = 'Aumentado (> 40°)'; st = 'warn'; }
        document.getElementById('bohlerVal').textContent = `${fmt(boh, 1)}°`;
        document.getElementById('bohlerTag').textContent = cls;
        setBoxStatus('bohlerRes', st);
        phrases.push(`Ângulo de Böhler medindo ${fmt(boh, 1)}° (${cls.toLowerCase()}).`);
      } else {
        document.getElementById('bohlerVal').textContent = '— °';
        document.getElementById('bohlerTag').textContent = 'Normal: 20° – 40°';
        setBoxStatus('bohlerRes', null);
      }

      document.getElementById('mskReport').textContent = phrases.length
        ? phrases.join(' ')
        : 'Preencha um ou mais índices MSK acima para gerar as frases de laudo.';
      renderAllScorePreviews();
    }

    function resetMsk() {
      ['isLt', 'isLp', 'cdAt', 'cdAp', 'mskTttg', 'mskBohler'].forEach(id => document.getElementById(id).value = '');
      calcMsk();
    }

    function calcMskHip() {
      const phrases = [];

      const alfa = num('hipAlfa');
      if (Number.isFinite(alfa) && alfa > 0) {
        let cls, stAlfa;
        if (alfa > 60) { cls = 'Aumentado (> 60° — morfologia CAM, Consenso de Lisboa)'; stAlfa = 'danger'; }
        else if (alfa >= 55) { cls = 'Limítrofe (55°–60° — correlacionar clinicamente para CAM)'; stAlfa = 'warn'; }
        else { cls = 'Normal (< 55°)'; stAlfa = 'ok'; }
        document.getElementById('alfaVal').textContent = `${fmt(alfa, 1)}°`;
        document.getElementById('alfaTag').textContent = cls;
        setBoxStatus('alfaRes', stAlfa);
        phrases.push(`Ângulo alfa medindo ${fmt(alfa, 1)}° (${cls.toLowerCase()}).`);
      } else {
        document.getElementById('alfaVal').textContent = '— °';
        document.getElementById('alfaTag').textContent = 'Normal < 55° | Limítrofe 55–60° | CAM > 60°';
        setBoxStatus('alfaRes', null);
      }

      const wib = num('hipWib');
      if (Number.isFinite(wib)) {
        let cls, st;
        if (wib < 20) { cls = 'Displasia acetabular (< 20°)'; st = 'danger'; }
        else if (wib < 25) { cls = 'Cobertura limítrofe (20°–25°)'; st = 'warn'; }
        else if (wib <= 40) { cls = 'Normal (25°–40°)'; st = 'ok'; }
        else { cls = 'Sobrecobertura / Pincer (> 40°)'; st = 'warn'; }
        document.getElementById('wibVal').textContent = `${fmt(wib, 1)}°`;
        document.getElementById('wibTag').textContent = cls;
        setBoxStatus('wibRes', st);
        phrases.push(`Ângulo centro-borda lateral de Wiberg de ${fmt(wib, 1)}° (${cls.toLowerCase()}).`);
      } else {
        document.getElementById('wibVal').textContent = '— °';
        document.getElementById('wibTag').textContent = 'Normal: 25° – 40°';
        setBoxStatus('wibRes', null);
      }

      const c = num('tpCanal'), b = num('tpCorpo');
      if (Number.isFinite(c) && Number.isFinite(b) && c > 0 && b > 0) {
        const r = c / b;
        const low = r < 0.80;
        const cls = low ? 'Estenose constitucional (< 0,80)' : 'Normal (≥ 0,80)';
        document.getElementById('tpVal').textContent = fmt(r, 2);
        document.getElementById('tpTag').textContent = cls;
        setBoxStatus('tpRes', low ? 'warn' : 'ok');
        phrases.push(`Índice de Torg-Pavlov de ${fmt(r, 2)} (${cls.toLowerCase()}).`);
      } else {
        document.getElementById('tpVal').textContent = '—';
        document.getElementById('tpTag').textContent = 'Normal ≥ 0,80';
        setBoxStatus('tpRes', null);
      }

      document.getElementById('mskHipReport').textContent = phrases.length
        ? phrases.join(' ')
        : 'Preencha os ângulos do quadril ou medidas cervicais para gerar o texto.';
      renderAllScorePreviews();
    }

    function resetMskHip() {
      ['hipAlfa', 'hipWib', 'tpCanal', 'tpCorpo'].forEach(id => document.getElementById(id).value = '');
      calcMskHip();
    }


    const ortData = {
      neer: {
        name: 'Neer (Úmero Proximal)',
        opts: [
          ['1 parte', 'Mínimo desvio (nenhum fragmento > 1 cm ou > 45°)', 'ok', 'Lesão sem desvio significativo dos segmentos (cabeça, tubérculos maior/menor ou diáfise).'],
          ['2 partes', '1 fragmento desviado (> 1 cm ou > 45°)', 'warn', 'Desvio significativo de um segmento (ex: colo cirúrgico ou tubérculo maior).'],
          ['3 partes', '2 fragmentos desviados (> 1 cm ou > 45°)', 'danger', 'Desvio de dois segmentos, habitualmente colo cirúrgico + tubérculo maior ou menor.'],
          ['4 partes', '3 ou 4 fragmentos desviados (> 1 cm ou > 45°)', 'danger', 'Cominuição grave com alto risco de necrose avascular da cabeça umeral.']
        ]
      },
      schatzker: {
        name: 'Schatzker (Platô Tibial)',
        opts: [
          ['Tipo I', 'Cisalhamento lateral puro', 'warn', 'Fratura em cunha do côndilo tibial lateral sem depressão articular associada.'],
          ['Tipo II', 'Cisalhamento + depressão lateral', 'warn', 'Fratura lateral associada à depressão da superfície articular (mais comum).'],
          ['Tipo III', 'Depressão lateral pura', 'warn', 'Afundamento central/lateral da superfície articular sem traço de cisalhamento cortical.'],
          ['Tipo IV', 'Côndilo tibial medial', 'danger', 'Fratura envolvendo o platô medial (pior prognóstico; atenção a lesão neurovascular).'],
          ['Tipo V', 'Bicondilar', 'danger', 'Acometimento dos côndilos medial e lateral preservando continuidade metafisária-diafisária.'],
          ['Tipo VI', 'Dissociação metafisária-diafisária', 'danger', 'Fratura bicondilar/complexa com traço transverso separando a metáfise da diáfise tibial.']
        ]
      },
      weber: {
        name: 'Danis-Weber (Tornozelo)',
        opts: [
          ['Tipo A', 'Infrassindesmal', 'ok', 'Traço fibular distal à sindesmose tibiofibular (sindesmose íntegra).'],
          ['Tipo B', 'Transsindesmal', 'warn', 'Traço oblíquo no nível da sindesmose (~50% de associação com lesão sindesmal).'],
          ['Tipo C', 'Suprassindesmal', 'danger', 'Traço fibular proximal à sindesmose — implica lesão da sindesmose e membrana interóssea.']
        ]
      },
      outerbridge: {
        name: 'Outerbridge (Cartilagem RM)',
        opts: [
          ['Grau I', 'Alteração de sinal / edema focal', 'ok', 'Edema/amolecimento cartilaginoso sem defeito de superfície.'],
          ['Grau II', 'Fissura < 50% da espessura', 'warn', 'Fibrilação ou fissura superficial envolvendo menos da metade da espessura condral.'],
          ['Grau III', 'Defeito > 50% sem expor osso', 'warn', 'Fissuração profunda/erosão > 50% da espessura, ainda com lâmina subcondral coberta.'],
          ['Grau IV', 'Exposição do osso subcondral', 'danger', 'Defeito condral de espessura total com exposição e alteração reacional subcondral.']
        ]
      },
      pfirrmann: {
        name: 'Pfirrmann (Disco T2)',
        opts: [
          ['Grau I', 'Homogêneo hiperintenso, altura normal', 'ok', 'Disco hidratado com sinal hiperintenso homogêneo em T2 e altura preservada.'],
          ['Grau II', 'Banda horizontal escura central', 'ok', 'Sinal hiperintenso preservado com fenda intranuclear hipointensa, altura normal.'],
          ['Grau III', 'Sinal intermediário (cinza), altura ↓ discreta', 'warn', 'Desidratação discal moderada com redução discreta da altura e limite núcleo-ânulo indistinto.'],
          ['Grau IV', 'Hipointenso, altura ↓ moderada', 'warn', 'Disco escuro (desidratado) com redução moderada do espaço intervertebral.'],
          ['Grau V', 'Hipointenso com colapso discal', 'danger', 'Desidratação acentuada e colapso completo do espaço discal intervertebral.']
        ]
      }
    };
    function initOrtClass() {
      const sysEl = document.getElementById('ortSys');
      const sel = document.getElementById('ortGrade');
      if (!sysEl || !sel) return;
      const sys = sysEl.value;
      sel.innerHTML = ortData[sys].opts.map((o, i) => `<option value="${i}">${o[0]} — ${o[1]}</option>`).join('');
      calcOrt();
    }
    function calcOrt() {
      const sysEl = document.getElementById('ortSys');
      if (!sysEl) return;
      const sys = sysEl.value;
      const idx = parseInt(document.getElementById('ortGrade').value, 10) || 0;
      const loc = document.getElementById('ortLoc').value.trim();
      const sObj = ortData[sys];
      const [gLbl, gSub, st, desc] = sObj.opts[idx] || sObj.opts[0];
      document.getElementById('ortVal').textContent = `${sObj.name.split(' (')[0]} ${gLbl}`;
      document.getElementById('ortTag').textContent = gSub;
      document.getElementById('ortDesc').textContent = desc;
      setBoxStatus('ortRes', st);
      const locTxt = loc ? ` (${loc})` : '';
      document.getElementById('ortReport').textContent =
        `Achados${locTxt} compatíveis com ${sObj.name}: ${gLbl} (${gSub.toLowerCase()}) — ${desc.toLowerCase()}`;
      renderAllScorePreviews();
    }
    function resetOrt() { document.getElementById('ortSys').selectedIndex = 0; document.getElementById('ortLoc').value = ''; initOrtClass(); }

    function calcMeyerding(){
      const d=num('meySlip'), p=num('meyPlate');
      if(!Number.isFinite(d)||!Number.isFinite(p)||d<0||p<=0){document.getElementById('meyVal').textContent='—%';document.getElementById('meyTag').textContent='Aguardando medidas';document.getElementById('meyReport').textContent='Informe as medidas.';setBoxStatus('meyRes',null);return;}
      const v=d/p*100; let g=v<25?'I':v<50?'II':v<75?'III':v<=100?'IV':'V';
      document.getElementById('meyVal').textContent=fmt(v,1)+'%';document.getElementById('meyTag').textContent='Meyerding '+g;setBoxStatus('meyRes',v>=50?'danger':v>=25?'warn':'ok');document.getElementById('meyReport').textContent=`Espondilolistese com deslizamento estimado em ${fmt(v,1)}%, correspondente ao grau ${g} de Meyerding.`;
      if (typeof window.renderRealisticMskExams === 'function') window.renderRealisticMskExams();
    }
    function resetMeyerding(){['meySlip','meyPlate'].forEach(id=>document.getElementById(id).value='');calcMeyerding();}

    /* ==========================================================================
       MSK EXPANDIDO + ORGANIZAÇÃO POR ARTICULAÇÃO
       ========================================================================== */
    function calcMskFoot() {
      if (typeof calcMskFootHallux === 'function') calcMskFootHallux();
      if (typeof calcMskFootArch === 'function') calcMskFootArch();
    }
    function resetMskFoot() {
      if (typeof resetMskFootHallux === 'function') resetMskFootHallux();
      if (typeof resetMskFootArch === 'function') resetMskFootArch();
    }

    function calcMskShoulder() {
      if (typeof calcMskShoulderGt === 'function') calcMskShoulderGt();
      if (typeof calcMskShoulderPatte === 'function') calcMskShoulderPatte();
    }
    function resetMskShoulder() {
      if (typeof resetMskShoulderGt === 'function') resetMskShoulderGt();
      if (typeof resetMskShoulderPatte === 'function') resetMskShoulderPatte();
    }

    function calcMskSpine() {
      const lvl = (document.getElementById('spLevel')?.value || '').trim();
      const [scG, scD, scSt] = document.getElementById('spSchizas').value.split('|');
      const [leG, leD, leStRaw] = document.getElementById('spLee').value.split('|');
      const leSt = leStRaw || (leG === '3' ? 'danger' : (leG === '2' ? 'warn' : 'ok'));
      const st = (scSt === 'danger' || leSt === 'danger') ? 'danger' : ((scSt === 'warn' || leSt === 'warn') ? 'warn' : 'ok');
      document.getElementById('spVal').textContent = `Schizas ${scG} | Lee ${leG}`;
      document.getElementById('spTag').textContent = st === 'danger' ? 'Estenose grave' : (st === 'warn' ? 'Estenose moderada' : 'Sem estenose grave');
      document.getElementById('spDesc').textContent = `Canal: ${scD}. Forame: ${leD}.`;
      setBoxStatus('spRes', st);
      const lvlTxt = lvl ? `No nível ${lvl}: ` : '';
      document.getElementById('spReport').textContent = `${lvlTxt}estenose do canal vertebral classificada como Schizas grau ${scG} (${scD.toLowerCase()}) e estenose foraminal Lee grau ${leG} (${leD.toLowerCase()}).`;
      if (typeof renderAllMskGuides === 'function') renderAllMskGuides();
    }
    function resetMskSpine() { document.getElementById('spLevel').value = ''; document.getElementById('spSchizas').selectedIndex = 0; document.getElementById('spLee').selectedIndex = 0; calcMskSpine(); }

    function calcMskKneeExtra() {
      const [klG, klD, klSt] = document.getElementById('knKl').value.split('|');
      const sulco = num('knSulco'), tilt = num('knTilt');
      const parts = [`Osteoartrite radiográfica classificada como Kellgren-Lawrence grau ${klG} (${klD.toLowerCase()}).`];
      let st = klSt;
      if (Number.isFinite(sulco)) {
        const abn = sulco >= 145;
        if (abn && st === 'ok') st = 'warn';
        parts.push(`Ângulo do sulco troclear de ${fmt(sulco, 0)}° (${abn ? 'aumentado / sugestivo de displasia troclear' : 'normal, < 145°'}).`);
      }
      if (Number.isFinite(tilt)) {
        const abn = tilt >= 20;
        if (abn && st === 'ok') st = 'warn';
        parts.push(`Inclinação patelar (patellar tilt) de ${fmt(tilt, 0)}° (${abn ? 'aumentada, ≥ 20°' : 'normal, < 20°'}).`);
      }
      document.getElementById('knVal').textContent = `KL ${klG}`;
      document.getElementById('knTag').textContent = klD.split(' (')[0];
      document.getElementById('knDesc').textContent = parts.join(' ');
      setBoxStatus('knRes', st);
      document.getElementById('knReport').textContent = parts.join(' ');
    }
    function resetMskKneeExtra() { document.getElementById('knKl').selectedIndex = 2; document.getElementById('knSulco').value = ''; document.getElementById('knTilt').value = ''; calcMskKneeExtra(); }

    function initMskJointFilter() {
      // Substituído por 1 card dedicado por articulação (Coluna, Cotovelo, Joelho, Mão e Punho, Ombro, Quadril, Tornozelo e Pé)
      return;
    }
    function _legacyInitMskJointFilterDisabled() {
      const sec = document.getElementById('sec-msk');
      if (!sec || sec.querySelector('.msk-joint-bar')) return;
      const cards = Array.from(sec.querySelectorAll('.searchable-card'));

      // Atribui articulacao aos cards antigos de MSK automaticamente
      cards.forEach(c => {
        if (c.dataset.mskJoint) return;
        const t = normText(c.querySelector('h3')?.textContent || '');
        if (t.includes('joelho') && t.includes('calcaneo')) c.dataset.mskJoint = 'joelho pe';
        else if (t.includes('quadril')) c.dataset.mskJoint = 'quadril coluna';
        else if (t.includes('meyerding')) c.dataset.mskJoint = 'coluna';
        else c.dataset.mskJoint = 'joelho pe quadril ombro coluna osseo';
      });

      const bar = document.createElement('div');
      bar.className = 'sec-filter-bar msk-joint-bar';
      const joints = [
        ['all', 'Todas as Articulações'],
        ['coluna', 'Coluna'],
        ['joelho', 'Joelho'],
        ['ombro', 'Ombro'],
        ['pe', 'Pé & Tornozelo'],
        ['osseo', 'Punho & Ósseo'],
        ['quadril', 'Quadril']
      ];
      joints.forEach(([key, label], idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'sec-filter-btn' + (idx === 0 ? ' active' : '');
        b.textContent = label;
        b.onclick = () => {
          bar.querySelectorAll('.sec-filter-btn').forEach(x => x.classList.remove('active'));
          b.classList.add('active');
          cards.forEach(c => {
            const show = key === 'all' || (c.dataset.mskJoint || '').split(' ').includes(key);
            c.classList.toggle('hidden', !show);
          });
        };
        bar.appendChild(b);
      });

      const anchor = sec.querySelector('.sec-filter-bar') || sec.querySelector('.jump-bar') || sec.querySelector('.section-header');
      if (anchor) anchor.insertAdjacentElement('afterend', bar);
    }


    function calcMskPatHeight() {
      const parts = [];
      const lt = num('isLt'), lp = num('isLp');
      if (Number.isFinite(lt) && Number.isFinite(lp) && lt > 0 && lp > 0) {
        const idx = lt / lp;
        const cls = idx > 1.2 ? 'Patela alta (> 1,2 RX / > 1,3 RM)' : (idx < 0.8 ? 'Patela baixa (< 0,8)' : 'Normal (0,8–1,2 RX · até 1,3 RM)');
        document.getElementById('isVal').textContent = fmt(idx, 2);
        document.getElementById('isTag').textContent = cls;
        setBoxStatus('isRes', (idx >= 0.8 && idx <= 1.2) ? 'ok' : 'warn');
        parts.push(`Índice de Insall-Salvati de ${fmt(idx, 2)} (LT ${fmt(lt, 1)} mm / LP ${fmt(lp, 1)} mm — ${cls.toLowerCase()}).`);
      } else {
        document.getElementById('isVal').textContent = '—';
        document.getElementById('isTag').textContent = 'Normal: 0,8–1,2 (RX) · até 1,3 (RM)';
        setBoxStatus('isRes', null);
      }
      const at = num('cdAt'), ap = num('cdAp');
      if (Number.isFinite(at) && Number.isFinite(ap) && at > 0 && ap > 0) {
        const idx = at / ap;
        const cls = idx > 1.2 ? 'Patela alta (> 1,2)' : (idx < 0.6 ? 'Patela baixa (< 0,6)' : 'Normal (0,6–1,2)');
        document.getElementById('catonVal').textContent = fmt(idx, 2);
        document.getElementById('catonTag').textContent = cls;
        setBoxStatus('catonRes', (idx >= 0.6 && idx <= 1.2) ? 'ok' : 'warn');
        parts.push(`Índice de Caton-Deschamps de ${fmt(idx, 2)} (AT ${fmt(at, 1)} mm / AP ${fmt(ap, 1)} mm — ${cls.toLowerCase()}).`);
      } else {
        document.getElementById('catonVal').textContent = '—';
        document.getElementById('catonTag').textContent = 'Normal: 0,6 – 1,2';
        setBoxStatus('catonRes', null);
      }
      document.getElementById('patHeightReport').textContent = parts.length ? parts.join(' ') : 'Preencha Insall-Salvati e/ou Caton-Deschamps para gerar o texto.';
      renderAllMskGuides();
    }
    function resetMskPatHeight() { ['isLt','isLp','cdAt','cdAp'].forEach(id => { const e = document.getElementById(id); if (e) e.value = ''; }); calcMskPatHeight(); }

    // --- 2. JOELHO: INSTABILIDADE PATELOFEMORAL ---
    function calcMskPatInstab() {
      const tttg = num('mskTttg'), sulco = num('knSulco'), tilt = num('knTilt');
      const parts = [], vals = [];
      let st = 'ok';
      if (Number.isFinite(tttg) && tttg > 0) {
        const cls = tttg < 15 ? 'normal (< 15 mm)' : (tttg <= 20 ? 'limítrofe (15–20 mm)' : 'patológica (> 20 mm)');
        if (tttg > 20) st = 'danger'; else if (tttg >= 15 && st === 'ok') st = 'warn';
        vals.push(`TT-TG ${fmt(tttg, 1)} mm`);
        parts.push(`Distância TT-TG medindo ${fmt(tttg, 1)} mm (${cls}).`);
      }
      if (Number.isFinite(sulco) && sulco > 0) {
        const abn = sulco >= 145;
        if (abn && st === 'ok') st = 'warn';
        vals.push(`Sulco ${fmt(sulco, 0)}°`);
        parts.push(`Ângulo do sulco troclear de ${fmt(sulco, 0)}° (${abn ? 'aumentado — tróclea rasa / displasia' : 'normal, < 145°'}).`);
      }
      if (Number.isFinite(tilt)) {
        const abn = tilt >= 20;
        if (abn && st === 'ok') st = 'warn';
        vals.push(`Tilt ${fmt(tilt, 0)}°`);
        parts.push(`Inclinação patelar (patellar tilt) de ${fmt(tilt, 0)}° (${abn ? 'lateralização aumentada, ≥ 20°' : 'normal, < 20°'}).`);
      }
      document.getElementById('patInstabVal').textContent = vals.length ? vals.join(' · ') : '—';
      document.getElementById('patInstabTag').textContent = vals.length ? (st === 'danger' ? 'Alterado (alto risco)' : (st === 'warn' ? 'Limítrofe / Alterado' : 'Normal')) : 'TT-TG <15 | Sulco <145° | Tilt <20°';
      document.getElementById('patInstabDesc').textContent = parts.length ? parts.join(' ') : 'Preencha um ou mais parâmetros axiais para classificação automática.';
      setBoxStatus('patInstabRes', vals.length ? st : null);
      document.getElementById('patInstabReport').textContent = parts.length ? parts.join(' ') : 'Preencha TT-TG, sulco troclear ou patellar tilt para gerar o texto.';
      renderAllMskGuides();
    }
    function resetMskPatInstab() { ['mskTttg','knSulco','knTilt'].forEach(id => { const e = document.getElementById(id); if (e) e.value = ''; }); calcMskPatInstab(); }

    // --- 3. JOELHO: KELLGREN-LAWRENCE ---
    function calcMskKl() {
      const el = document.getElementById('knKl'); if (!el) return;
      const [g, d, st] = el.value.split('|');
      const comp = (document.getElementById('knKlComp')?.value || '').trim();
      document.getElementById('knVal').textContent = `Kellgren-Lawrence ${g}`;
      document.getElementById('knTag').textContent = d.split(' (')[0];
      document.getElementById('knDesc').textContent = d + '.';
      setBoxStatus('knRes', st);
      const compTxt = comp ? ` no compartimento ${comp}` : '';
      document.getElementById('knReport').textContent = `Alterações degenerativas${compTxt} classificadas como Kellgren-Lawrence grau ${g} (${d.toLowerCase()}).`;
      renderAllMskGuides();
    }
    function resetMskKl() { document.getElementById('knKl').selectedIndex = 2; document.getElementById('knKlComp').value = ''; calcMskKl(); }

    // --- 4. QUADRIL: ALFA & WIBERG ---
    function calcMskHipOnly() {
      const alfa = num('hipAlfa'), wib = num('hipWib');
      const parts = [], vals = [];
      let st = 'ok';
      if (Number.isFinite(alfa) && alfa > 0) {
        let alfaCls = 'normal (< 55°)';
        if (alfa > 60) { alfaCls = 'aumentado (> 60° — morfologia CAM, Consenso de Lisboa)'; st = 'danger'; }
        else if (alfa >= 55) { alfaCls = 'limítrofe (55°–60° — correlacionar clinicamente para CAM)'; if (st === 'ok') st = 'warn'; }
        vals.push(`Alfa ${fmt(alfa, 0)}°`);
        parts.push(`Ângulo alfa de ${fmt(alfa, 0)}° (${alfaCls}).`);
      }
      if (Number.isFinite(wib)) {
        let cls = 'normal (25°–40°)';
        if (wib < 20) { cls = 'displasia acetabular (< 20°)'; st = 'danger'; }
        else if (wib < 25) { cls = 'cobertura limítrofe (20°–25°)'; if (st === 'ok') st = 'warn'; }
        else if (wib > 40) { cls = 'sobrecobertura / Pincer (> 40°)'; if (st === 'ok') st = 'warn'; }
        vals.push(`Wiberg ${fmt(wib, 0)}°`);
        parts.push(`Ângulo centro-borda lateral de Wiberg de ${fmt(wib, 0)}° (${cls}).`);
      }
      document.getElementById('hipOnlyVal').textContent = vals.length ? vals.join(' · ') : '—';
      document.getElementById('hipOnlyTag').textContent = vals.length ? (st === 'danger' ? 'Alterado (CAM >60° / Displasia)' : (st === 'warn' ? 'Limítrofe / Atenção' : 'Normal')) : 'Alfa <55° (55–60° lim.) | Wiberg 25–40°';
      document.getElementById('hipOnlyDesc').textContent = parts.length ? parts.join(' ') : 'Informe o ângulo alfa (Consenso de Lisboa: <55° normal · 55–60° limítrofe · >60° CAM) e/ou Wiberg (LCE) para classificação.';
      setBoxStatus('hipOnlyRes', vals.length ? st : null);
      const hipRep = document.getElementById('hipOnlyReport') || document.getElementById('mskHipReport');
      if (hipRep) hipRep.textContent = parts.length ? parts.join(' ') : 'Preencha os ângulos do quadril para gerar o texto.';
      renderAllMskGuides();
    }
    function resetMskHipOnly() { ['hipAlfa','hipWib'].forEach(id => { const e = document.getElementById(id); if (e) e.value = ''; }); calcMskHipOnly(); }

    // --- 5. CALCÂNEO: BÖHLER & GISSANE ---
    function calcMskCalc() {
      const boh = num('mskBohler'), gis = num('ftGissane');
      const parts = [], vals = [];
      let st = 'ok';
      if (Number.isFinite(boh)) {
        const cls = boh < 20 ? 'reduzido (< 20° — afundamento articular)' : (boh <= 40 ? 'normal (20°–40°)' : 'aumentado (> 40°)');
        if (boh < 20) st = 'danger'; else if (boh > 40 && st === 'ok') st = 'warn';
        vals.push(`Böhler ${fmt(boh, 0)}°`);
        parts.push(`Ângulo de Böhler medindo ${fmt(boh, 0)}° (${cls}).`);
      }
      if (Number.isFinite(gis)) {
        const abn = gis < 120 || gis > 145;
        if (abn) st = 'danger';
        vals.push(`Gissane ${fmt(gis, 0)}°`);
        parts.push(`Ângulo crucial de Gissane medindo ${fmt(gis, 0)}° (${abn ? 'alterado — avaliar fratura articular do calcâneo' : 'normal, 120°–145°'}).`);
      }
      document.getElementById('calcVal').textContent = vals.length ? vals.join(' · ') : '—';
      document.getElementById('calcTag').textContent = vals.length ? (st === 'danger' ? 'Afundamento / Alterado' : (st === 'warn' ? 'Atenção' : 'Normal')) : 'Böhler 20–40° | Gissane 120–145°';
      document.getElementById('calcDesc').textContent = parts.length ? parts.join(' ') : 'Böhler < 20° ou Gissane > 145° indicam perda de altura / colapso da faceta posterior do calcâneo.';
      setBoxStatus('calcRes', vals.length ? st : null);
      document.getElementById('calcReport').textContent = parts.length ? parts.join(' ') : 'Informe os ângulos de Böhler e/ou Gissane para gerar o texto.';
      renderAllMskGuides();
    }
    function resetMskCalc() { ['mskBohler','ftGissane'].forEach(id => { const e = document.getElementById(id); if (e) e.value = ''; }); calcMskCalc(); }

    // --- 6. COLUNA: TORG-PAVLOV & MEYERDING (delegados para painéis independentes) ---
    function calcMskSpineAlign() {
      if (typeof calcMskTorgPavlov === 'function') calcMskTorgPavlov();
      if (typeof calcMskMeyerdingOnly === 'function') calcMskMeyerdingOnly();
    }
    function resetMskSpineAlign() {
      if (typeof resetMskTorgPavlov === 'function') resetMskTorgPavlov();
      if (typeof resetMskMeyerdingOnly === 'function') resetMskMeyerdingOnly();
    }

    // Compatibilidade com funcoes antigas caso chamadas em algum ponto
    window.calcMsk = calcMskPatHeight;
    window.calcMskHip = calcMskHipOnly;
    window.calcMeyerding = calcMskSpineAlign;

    // --- MOTOR DE ESQUEMAS DETALHADOS "ONDE E COMO MEDIR" ---
