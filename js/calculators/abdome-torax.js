/* ==========================================================================

   RADREF — CALCULADORAS: ABDOME, PELVE, MAMA & TÓRAX

   ========================================================================== */

    /* ==========================================================================
       ABDOME, PELVE & MAMA
       ========================================================================== */
    function calcLirads() {
      const tiv = document.getElementById('lrTiv').value === 'yes';
      ['lrAphe', 'lrSize', 'lrWash', 'lrCap', 'lrGrow'].forEach(id => {
        if (typeof setControlDisabled === 'function') setControlDisabled(id, tiv);
        else { const el = document.getElementById(id); if (el) el.disabled = tiv; }
      });
      const aphe = document.getElementById('lrAphe').value === 'yes';
      const size = document.getElementById('lrSize').value;
      const wash = document.getElementById('lrWash').checked;
      const cap = document.getElementById('lrCap').checked;
      const grow = document.getElementById('lrGrow').checked;
      const majorCount = (wash ? 1 : 0) + (cap ? 1 : 0) + (grow ? 1 : 0);

      let cat, label, status, desc;
      if (tiv) {
        cat = 'LR-TIV'; label = 'Tumor em Veia'; status = 'danger';
        desc = 'Tecido com realce definitivo no interior da veia porta ou hepática (alta probabilidade de invasão vascular neoplásica).';
      } else if (!aphe) {
        if (majorCount <= 1) { cat = 'LR-3'; label = 'Probabilidade intermediária de CHC'; status = 'warn'; }
        else { cat = 'LR-4'; label = 'Provável CHC'; status = 'danger'; }
        desc = 'Sem hiperrealce arterial não-periférico (APHE), a observação não atinge LR-5 mesmo com outros critérios maiores.';
      } else {
        if (size === 'lt10') {
          if (majorCount === 0) { cat = 'LR-3'; label = 'Probabilidade intermediária de CHC'; status = 'warn'; }
          else { cat = 'LR-4'; label = 'Provável CHC'; status = 'danger'; }
          desc = 'Observações com APHE < 10 mm atingem no máximo LR-4 segundo a tabela diagnóstica LI-RADS v2018.';
        } else if (size === '10_19') {
          if (majorCount === 0) {
            cat = 'LR-3'; label = 'Probabilidade intermediária de CHC'; status = 'warn';
            desc = 'APHE isolado (10–19 mm) sem washout, cápsula ou crescimento limiar.';
          } else if (majorCount === 1 && wash && !cap && !grow) {
            cat = 'LR-5'; label = 'Definitivamente CHC'; status = 'danger';
            desc = 'Lesão 10–19 mm com APHE + washout não-periférico preenche critério diagnóstico de CHC (LR-5).';
          } else if (majorCount === 1 && grow && !wash && !cap) {
            cat = 'LR-5'; label = 'Definitivamente CHC'; status = 'danger';
            desc = 'Lesão 10–19 mm com APHE + crescimento limiar preenche critério diagnóstico de CHC (LR-5).';
          } else if (majorCount === 1 && cap) {
            cat = 'LR-4'; label = 'Provável CHC'; status = 'danger';
            desc = 'Lesão 10–19 mm com APHE + apenas cápsula (sem washout/crescimento) é classificada como LR-4.';
          } else {
            cat = 'LR-5'; label = 'Definitivamente CHC'; status = 'danger';
            desc = 'Lesão 10–19 mm com APHE e ≥ 2 critérios maiores adicionais (LR-5).';
          }
        } else {
          if (majorCount === 0) {
            cat = 'LR-4'; label = 'Provável CHC'; status = 'danger';
            desc = 'Lesão ≥ 20 mm com APHE isolado (sem washout/cápsula/crescimento) é classificada como LR-4.';
          } else {
            cat = 'LR-5'; label = 'Definitivamente CHC'; status = 'danger';
            desc = 'Lesão ≥ 20 mm com APHE e ≥ 1 critério maior adicional preenche critério diagnóstico de CHC (LR-5).';
          }
        }
      }

      const feats = [];
      if (aphe) feats.push('hiperrealce arterial não-periférico (APHE)');
      if (wash) feats.push('"washout" não-periférico');
      if (cap) feats.push('cápsula com realce');
      if (grow) feats.push('crescimento limiar');
      const sizeTxt = size === 'lt10' ? '< 10 mm' : (size === '10_19' ? '10–19 mm' : '≥ 20 mm');

      document.getElementById('lrVal').textContent = cat;
      document.getElementById('lrTag').textContent = label;
      document.getElementById('lrDesc').textContent = desc;
      setBoxStatus('lrRes', status);
      document.getElementById('lrReport').textContent = tiv
        ? `Observação hepática com invasão tumoral venosa definida — categoria ACR LI-RADS v2018: LR-TIV.`
        : `Observação hepática (${sizeTxt})${feats.length ? ', apresentando ' + feats.join(', ') : ', sem APHE ou critérios maiores adicionais'} — categoria ACR LI-RADS v2018: ${cat} (${label.toLowerCase()}).`;
      renderAllScorePreviews();
    }

    function resetLirads() {
      document.getElementById('lrTiv').value = 'no';
      document.getElementById('lrAphe').value = 'no';
      document.getElementById('lrSize').value = '10_19';
      ['lrWash', 'lrCap', 'lrGrow'].forEach(id => document.getElementById(id).checked = false);
      calcLirads();
    }

    function calcPirads() {
      const zone = document.getElementById('piZone').value;
      const t2 = parseInt(document.getElementById('piT2').value, 10);
      const dwi = parseInt(document.getElementById('piDwi').value, 10);
      const dce = document.getElementById('piDce').value;
      const isTz = zone === 'tz';
      if (typeof setControlDisabled === 'function') setControlDisabled('piDce', isTz);
      else { const dceEl = document.getElementById('piDce'); if (dceEl) dceEl.disabled = isTz; }
      const dceLbl = document.querySelector('label[for="piDce"]');
      if (dceLbl) {
        dceLbl.innerHTML = isTz
          ? 'Estudo Dinâmico (DCE) <span class="unit-hint">não pontua na ZT</span>'
          : 'Estudo Dinâmico (DCE)';
      }

      let finalScore = 3, domTxt = '';
      if (zone === 'pz') {
        domTxt = 'Zona Periférica (sequência dominante: DWI)';
        finalScore = (dwi === 3) ? (dce === 'pos' ? 4 : 3) : dwi;
      } else {
        domTxt = 'Zona de Transição (sequência dominante: T2W)';
        if (t2 === 2) finalScore = dwi >= 4 ? 3 : 2;
        else if (t2 === 3) finalScore = dwi === 5 ? 4 : 3;
        else finalScore = t2;
      }

      const map = {
        1: ['Muito baixa probabilidade', 'ok', 'Neoplasia clinicamente significativa altamente improvável.'],
        2: ['Baixa probabilidade', 'ok', 'Neoplasia clinicamente significativa improvável.'],
        3: ['Equívoco (indeterminado)', 'warn', 'Presença de neoplasia clinicamente significativa equívoca (correlacionar com PSAD ≥ 0,15 e clínica).'],
        4: ['Alta probabilidade', 'danger', 'Neoplasia clinicamente significativa provável (considerar biópsia direcionada).'],
        5: ['Muito alta probabilidade', 'danger', 'Neoplasia clinicamente significativa altamente provável (≥ 1,5 cm ou extensão extraprostática).']
      };

      const [label, status, desc] = map[finalScore];
      document.getElementById('piVal').textContent = `PI-RADS ${finalScore}`;
      document.getElementById('piTag').textContent = label;
      document.getElementById('piDesc').textContent = `${domTxt}. ${desc}`;
      setBoxStatus('piRes', status);

      const zoneName = zone === 'pz' ? 'zona periférica' : 'zona de transição';
      const seqDetail = isTz ? `T2W: ${t2}; DWI: ${dwi}` : `T2W: ${t2}; DWI: ${dwi}; DCE: ${dce === 'pos' ? 'positivo' : 'negativo'}`;
      document.getElementById('piReport').textContent =
        `Lesão focal na ${zoneName} (${seqDetail}) — categoria ACR PI-RADS v2.1: PI-RADS ${finalScore} (${label.toLowerCase()}).`;
      renderAllScorePreviews();
    }

    function resetPirads() {
      document.getElementById('piZone').value = 'pz';
      document.getElementById('piT2').value = '3';
      document.getElementById('piDwi').value = '3';
      document.getElementById('piDce').value = 'neg';
      calcPirads();
    }

    function calcOrads() {
      const meno = document.getElementById('orMeno').value;
      const type = document.getElementById('orType').value;
      const d = num('orDiam');
      const hasD = Number.isFinite(d) && d > 0;

      let cat = 'O-RADS 2', tag = 'Quase certamente benigno (< 1%)', st = 'ok', cond = '';

      if (type === 'fisiologico') {
        if (meno === 'pre' && (!hasD || d <= 3)) {
          cat = 'O-RADS 1'; tag = 'Ovário normal / Fisiológico (0%)'; st = 'ok';
          cond = 'Achado fisiológico na pré-menopausa (folículo ou corpo lúteo ≤ 3 cm). Não requer seguimento.';
        } else {
          cat = 'O-RADS 2'; tag = 'Quase certamente benigno (< 1%)'; st = 'ok';
          cond = 'Na pós-menopausa ou > 3 cm, tratar como cisto simples (avaliar diâmetro).';
        }
      } else if (type === 'simples') {
        if (meno === 'pre' && hasD && d <= 3) {
          cat = 'O-RADS 1'; tag = 'Folículo fisiológico (0%)'; st = 'ok';
          cond = 'Pré-menopausa, cisto simples ≤ 3 cm = folículo fisiológico (O-RADS 1). Não requer seguimento.';
        } else if (!hasD || d < 10) {
          cat = 'O-RADS 2'; tag = 'Quase certamente benigno (< 1%)'; st = 'ok';
          if (meno === 'pre') {
            cond = (!hasD || d <= 5)
              ? 'Pré-menopausa (> 3 a ≤ 5 cm): nenhum seguimento necessário. Se > 5 a < 10 cm: USG de controle em 8–12 semanas.'
              : 'Pré-menopausa (> 5 a < 10 cm): controle ultrassonográfico em 8–12 semanas.';
          } else {
            cond = (!hasD || d <= 3)
              ? 'Pós-menopausa ≤ 3 cm: nenhum seguimento necessário. Se > 3 a < 10 cm: USG de controle em 1 ano.'
              : 'Pós-menopausa (> 3 a < 10 cm): controle ultrassonográfico em 1 ano.';
          }
        } else {
          cat = 'O-RADS 3'; tag = 'Baixo risco de malignidade (1% a < 10%)'; st = 'warn';
          cond = 'Cisto unilocular simples ≥ 10 cm: manejo por ginecologista (considerar RM ou abordagem cirúrgica se persistente/sintomático).';
        }
      } else if (type === 'tipico') {
        if (!hasD || d < 10) {
          cat = 'O-RADS 2'; tag = 'Quase certamente benigno (< 1%)'; st = 'ok';
          cond = 'Lesão benigna clássica < 10 cm (teratoma, endometrioma ≤ 3 lóculos, cisto hemorrágico): seguimento conforme lesão (cisto hemorrágico > 5 cm pré-meno em 8–12 sem; demais controle anual / ginecologista).';
        } else {
          cat = 'O-RADS 3'; tag = 'Baixo risco de malignidade (1% a < 10%)'; st = 'warn';
          cond = 'Lesão típica ≥ 10 cm: avaliação ginecológica especializada / RM.';
        }
      } else if (type === 'uniloc_naosimples_liso') {
        if (!hasD || d < 10) {
          cat = 'O-RADS 2'; tag = 'Quase certamente benigno (< 1%)'; st = 'ok';
          if (meno === 'pre') {
            cond = (!hasD || d <= 3)
              ? 'Cisto unilocular não-simples de parede lisa ≤ 3 cm na pré-menopausa: nenhum seguimento necessário (O-RADS 2).'
              : 'Cisto unilocular não-simples de parede lisa (> 3 a < 10 cm) na pré-menopausa: USG de controle em 8–12 semanas (O-RADS 2).';
          } else {
            cond = 'Cisto unilocular não-simples de parede lisa < 10 cm na pós-menopausa: USG em 6–12 meses ou avaliação especializada / RM (O-RADS 2).';
          }
        } else {
          cat = 'O-RADS 3'; tag = 'Baixo risco de malignidade (1% a < 10%)'; st = 'warn';
          cond = 'Cisto unilocular não-simples liso ≥ 10 cm: manejo por ginecologista (considerar especialista em USG ou RM pélvica).';
        }
      } else if (type === 'biloc_liso') {
        if (!hasD || d < 10) {
          cat = 'O-RADS 2'; tag = 'Quase certamente benigno (< 1%)'; st = 'ok';
          cond = 'Cisto bilocular de parede lisa sem componente sólido < 10 cm (reclassificado para O-RADS 2 na v2022): controle em 6 meses (pós-meno) ou 8–12 semanas/anual conforme status menopausal.';
        } else {
          cat = 'O-RADS 3'; tag = 'Baixo risco de malignidade (1% a < 10%)'; st = 'warn';
          cond = 'Cisto bilocular liso ≥ 10 cm: manejo por ginecologista / RM pélvica.';
        }
      } else if (type === 'uniloc_irreg') {
        cat = 'O-RADS 3'; tag = 'Baixo risco de malignidade (1% a < 10%)'; st = 'warn';
        cond = 'Cisto unilocular de parede interna irregular (qualquer tamanho, sem componente sólido): manejo por ginecologista (considerar especialista em USG ou RM).';
      } else if (type === 'multiloc_liso') {
        if (!hasD || d < 10) {
          cat = 'O-RADS 3'; tag = 'Baixo risco (1% a < 10%)'; st = 'warn';
          cond = 'Cisto multilocular (≥ 3 lóculos) liso < 10 cm (CS 1–3): avaliação ginecológica / especialista em USG ou RM.';
        } else {
          cat = 'O-RADS 4'; tag = 'Risco intermediário (10% a < 50%)'; st = 'danger';
          cond = 'Cisto multilocular (≥ 3 lóculos) liso ≥ 10 cm: encaminhar para ginecologista com consultoria oncológica / RM.';
        }
      } else if (type === 'solido_liso_cs1') {
        cat = 'O-RADS 3'; tag = 'Baixo risco de malignidade (1% a < 10%)'; st = 'warn';
        cond = 'Lesão sólida de contorno liso avascular (CS 1) ou com sombra acústica (CS 2–3): manejo por ginecologista (considerar RM pélvica para caracterizar fibroma/tecoma).';
      } else if (type === 'papilar_1_3') {
        cat = 'O-RADS 4'; tag = 'Risco intermediário (10% a < 50%)'; st = 'danger';
        cond = 'Cisto unilocular com 1–3 projeções papilares (qualquer CS): encaminhamento ao ginecologista oncológico / RM.';
      } else if (type === 'solido_liso') {
        cat = 'O-RADS 4'; tag = 'Risco intermediário (10% a < 50%)'; st = 'danger';
        cond = 'Lesão sólida de contorno liso sem sombra acústica (CS 2–3): avaliação com ginecologista oncológico / RM.';
      } else {
        cat = 'O-RADS 5'; tag = 'Alto risco de malignidade (≥ 50%)'; st = 'danger';
        cond = 'Encaminhamento direto para ginecologista oncológico (estadiamento / conduta cirúrgica especializada).';
      }

      document.getElementById('orVal').textContent = cat;
      document.getElementById('orTag').textContent = tag;
      document.getElementById('orDesc').textContent = cond;
      setBoxStatus('orRes', st);

      const dTxt = hasD ? `, medindo ${fmt(d, 1)} cm` : '';
      const menoTxt = meno === 'pre' ? 'pré-menopausa' : 'pós-menopausa';
      document.getElementById('orReport').textContent =
        `Lesão anexial em paciente na ${menoTxt}${dTxt} — classificação ACR O-RADS USG v2022: ${cat} (${tag.toLowerCase()}). ${cond}`;
      renderAllScorePreviews();
    }

    function resetOrads() {
      document.getElementById('orMeno').value = 'pre';
      document.getElementById('orType').value = 'simples';
      document.getElementById('orDiam').value = '';
      calcOrads();
    }

    function calcWashout() {
      const pre = num('washPre'), ven = num('washVen'), del = num('washDel');

      if (Number.isFinite(pre) && pre <= 10) {
        document.getElementById('washVal').textContent = `Pré: ${fmt(pre, 1)} UH`;
        document.getElementById('washTag').textContent = 'Adenoma rico em lipídios';
        document.getElementById('washDesc').textContent = 'Atenuação pré-contraste ≤ 10 UH é diagnóstica de adenoma rico em lipídios (dispensa cálculo de washout).';
        setBoxStatus('washRes', 'ok');
        document.getElementById('washReport').textContent =
          `Nódulo adrenal com atenuação na fase sem contraste de ${fmt(pre, 1)} UH (≤ 10 UH), compatível com adenoma rico em lipídios.`;
        renderAllScorePreviews();
        return;
      }

      if (!Number.isFinite(ven) || !Number.isFinite(del) || ven === 0) {
        document.getElementById('washVal').textContent = '—';
        document.getElementById('washTag').textContent = 'Aguardando atenuações';
        document.getElementById('washReport').textContent = 'Insira os valores em UH para gerar a análise de washout adrenal.';
        setBoxStatus('washRes', null);
        renderAllScorePreviews();
        return;
      }

      const rpw = ((ven - del) / ven) * 100;
      let apw = NaN;
      if (Number.isFinite(pre) && (ven - pre) !== 0) apw = ((ven - del) / (ven - pre)) * 100;

      const isAdenoma = Number.isFinite(apw) ? (apw >= 60) : (rpw >= 40);
      document.getElementById('washVal').textContent = Number.isFinite(apw)
        ? `Abs: ${fmt(apw, 1)}% | Rel: ${fmt(rpw, 1)}%`
        : `Relativo: ${fmt(rpw, 1)}%`;
      document.getElementById('washTag').textContent = isAdenoma ? 'Sugere Adenoma' : 'Indeterminado (Washout baixo)';
      document.getElementById('washDesc').textContent = isAdenoma
        ? 'Critério de washout positivo para adenoma pobre em lipídios (APW ≥ 60% ou RPW ≥ 40%), na ausência de história de neoplasia hipervascular ou suspeita clínica de feocromocitoma.'
        : 'Washout abaixo dos limiares de adenoma (APW < 60% e RPW < 40%). Lesão indeterminada.';
      setBoxStatus('washRes', isAdenoma ? 'ok' : 'warn');

      const preTxt = Number.isFinite(pre) ? `pré-contraste de ${fmt(pre, 1)} UH, ` : '';
      const apwTxt = Number.isFinite(apw) ? `washout absoluto de ${fmt(apw, 1)}% e ` : '';
      document.getElementById('washReport').textContent =
        `Nódulo adrenal apresentando atenuação ${preTxt}fase portal de ${fmt(ven, 1)} UH e tardia (15 min) de ${fmt(del, 1)} UH, com ${apwTxt}washout relativo de ${fmt(rpw, 1)}%, ${isAdenoma ? 'favorecendo adenoma pobre em lipídios (ressalvadas lesões hipervasculares)' : 'com comportamento indeterminado'}.`;
      renderAllScorePreviews();
    }

    function resetWashout() {
      ['washPre', 'washVen', 'washDel'].forEach(id => document.getElementById(id).value = '');
      calcWashout();
    }

    function calcCs() {
      const aip = num('csAip'), aop = num('csAop'), bip = num('csBip'), bop = num('csBop');
      if (!Number.isFinite(aip) || !Number.isFinite(aop) || aip <= 0) {
        document.getElementById('csVal').textContent = 'SII: —';
        document.getElementById('csTag').textContent = 'Aguardando sinais';
        document.getElementById('csReport').textContent = 'Insira os sinais da lesão adrenal em fase e fora de fase.';
        setBoxStatus('csRes', null);
        return;
      }

      const sii = ((aip - aop) / aip) * 100;
      let asr = NaN;
      if (Number.isFinite(bip) && Number.isFinite(bop) && bip > 0 && bop > 0) asr = (aop / bop) / (aip / bip);

      const isAdenoma = sii > 16.5 || (Number.isFinite(asr) && asr < 0.71);
      document.getElementById('csVal').textContent = Number.isFinite(asr)
        ? `SII: ${fmt(sii, 1)}% | ASR: ${fmt(asr, 2)}`
        : `SII: ${fmt(sii, 1)}%`;
      document.getElementById('csTag').textContent = isAdenoma ? 'Sugere Adenoma' : 'Sem queda significativa';
      setBoxStatus('csRes', isAdenoma ? 'ok' : 'warn');

      const asrTxt = Number.isFinite(asr) ? ` e razão adrenal-baço (ASR) de ${fmt(asr, 2)}` : '';
      document.getElementById('csReport').textContent =
        `Nódulo adrenal avaliado por técnica de chemical shift, apresentando índice de queda de sinal (SII) de ${fmt(sii, 1)}%${asrTxt}, ${isAdenoma ? 'demonstrando presença de gordura intracelular, compatível com adenoma' : 'sem queda significativa de sinal na sequência fora de fase'}.`;
    }

    function resetCs() {
      ['csAip', 'csAop', 'csBip', 'csBop'].forEach(id => document.getElementById(id).value = '');
      calcCs();
    }

    function calcBosniak() {
      const prot = document.getElementById('bosProtrusao').value;
      const par = document.getElementById('bosParede').value;
      const sep = document.getElementById('bosSeptos').value;
      const aten = document.getElementById('bosAten').value;

      let classe = 'I', risk = '~0%', status = 'ok', desc = '', conduta = 'Não requer seguimento ou intervenção.';

      if (prot === 'agudo_4') {
        classe = 'IV'; risk = '~90%'; status = 'danger';
        desc = 'Presença de protrusão convexa com realce ≥ 4 mm (qualquer margem) ou de qualquer dimensão com margens agudas.';
        conduta = 'Alta probabilidade de malignidade; recomendada avaliação urológica.';
      } else if (prot === 'obtuso_3' || par === 'espessa') {
        classe = 'III'; risk = '~50%'; status = 'danger';
        desc = 'Parede ou septo(s) espessados (≥ 4 mm) ou irregulares com realce, ou protrusão convexa ≤ 3 mm com margem obtusa.';
        conduta = 'Lesão indeterminada com risco substancial de malignidade; considerar ressecção cirúrgica ou vigilância ativa.';
      } else if (par === 'minimamente' || sep === '4_plus' || aten === 'rm_t1_het') {
        classe = 'IIF'; risk = '~5–10%'; status = 'warn';
        desc = 'Parede/septos minimamente espessados (3 mm) lisos com realce, ou múltiplos septos finos (≥ 4), ou massa heterogênea hiperintensa em T1 sem realce na RM.';
        conduta = 'Recomendado seguimento por imagem (6 e 12 meses e depois anualmente por até 5 anos).';
      } else if (aten === 'ct_het_no_enh') {
        classe = 'Incompleto (Complementar RM)'; risk = 'Indeterminado na TC'; status = 'warn';
        desc = 'Massa renal heterogênea sem realce evidente na TC não preenche critério de Bosniak II (Bosniak 2019 — risco de carcinoma papilar hipovascular).';
        conduta = 'Complementar com RM renal com contraste e subtração para caracterização definitiva.';
      } else if (sep === '1_3' || aten === 'hiper_70' || aten === '21_30' || aten === '31_69_homog') {
        classe = 'II'; risk = '~0% (benigno)'; status = 'ok';
        desc = 'Cisto minimamente complexo benigno (1–3 septos finos ≤ 2 mm, ou hiperatenuante homogêneo ≥ 70 UH pré-contraste, ou homogêneo sem realce).';
        conduta = 'Lesão benigna. Não requer seguimento.';
      } else {
        classe = 'I'; risk = '~0% (benigno)'; status = 'ok';
        desc = 'Cisto simples com parede fina (≤ 2 mm), lisa, conteúdo líquido homogêneo (-9 a 20 UH), sem septos ou realce.';
        conduta = 'Lesão benigna. Não requer seguimento ou intervenção.';
      }

      document.getElementById('bosVal').textContent = classe.startsWith('Incompleto') ? 'Bosniak Incompleto' : `Bosniak ${classe}`;
      document.getElementById('bosRisk').textContent = classe.startsWith('Incompleto') ? 'Avaliar com RM' : `Malignidade: ${risk}`;
      document.getElementById('bosDesc').textContent = `${desc} ${conduta}`;
      setBoxStatus('bosRes', status);
      document.getElementById('bosReport').textContent = classe.startsWith('Incompleto')
        ? `Lesão renal heterogênea sem realce definido na TC (não classificável como Bosniak II na versão 2019). ${conduta}`
        : `Lesão cística renal classificada como Bosniak ${classe} (versão 2019). ${desc} ${conduta}`;
      renderAllScorePreviews();
    }

    function resetBosniak() {
      document.getElementById('bosProtrusao').value = 'none';
      document.getElementById('bosParede').value = 'fina';
      document.getElementById('bosSeptos').value = '0';
      document.getElementById('bosAten').value = 'agua';
      calcBosniak();
    }

    function calcCtsi() {
      const inf = parseInt(document.getElementById('ctsiInf').value, 10) || 0;
      const nec = parseInt(document.getElementById('ctsiNec').value, 10) || 0;
      const ext = document.getElementById('ctsiExtra').checked ? 2 : 0;
      const total = inf + nec + ext;

      let sev, status;
      if (total <= 2) { sev = 'Pancreatite Leve (0–2)'; status = 'ok'; }
      else if (total <= 6) { sev = 'Pancreatite Moderada (4–6)'; status = 'warn'; }
      else { sev = 'Pancreatite Grave (8–10)'; status = 'danger'; }

      document.getElementById('ctsiVal').textContent = `${total} / 10 pontos`;
      document.getElementById('ctsiTag').textContent = sev;
      document.getElementById('ctsiDesc').textContent = `Inflamação: ${inf} pts | Necrose: ${nec} pts | Complicações extrapancreáticas: ${ext} pts.`;
      setBoxStatus('ctsiRes', status);
      document.getElementById('ctsiReport').textContent =
        `Achados tomográficos compatíveis com pancreatite aguda, apresentando índice de gravidade tomográfico modificado (CTSI Modificado — Mortele) de ${total} pontos (${sev.toLowerCase()}; inflamação: ${inf}, necrose: ${nec}, complicações extrapancreáticas: ${ext}).`;
      renderAllScorePreviews();
    }

    function resetCtsi() {
      document.getElementById('ctsiInf').value = '0';
      document.getElementById('ctsiNec').value = '0';
      document.getElementById('ctsiExtra').checked = false;
      calcCtsi();
    }

    function calcBirads() {
      const mod = document.getElementById('biMod');
      if (!mod) return;
      const modTxt = mod.value;
      const [cat, label, vpp, cond] = document.getElementById('biAchado').value.split('|');
      const loc = document.getElementById('biLoc').value.trim();

      let st = 'ok';
      if (cat === '3' || cat === '0') st = 'warn';
      else if (cat.startsWith('4') || cat === '5' || cat === '6') st = 'danger';

      document.getElementById('biVal').textContent = `BI-RADS ${cat}`;
      document.getElementById('biTag').textContent = `${label} (${vpp})`;
      document.getElementById('biDesc').textContent = `Conduta: ${cond}`;
      setBoxStatus('biRes', st);

      const locStr = loc ? ` (${loc})` : '';
      document.getElementById('biReport').textContent =
        `${modTxt}${locStr}: achado classificado como ACR BI-RADS v2025 (6ª Ed.) — Categoria ${cat} (${label.toLowerCase()}; VPP: ${vpp}). Conduta: ${cond}`;
      renderAllScorePreviews();
    }

    function resetBirads() {
      if (!document.getElementById('biAchado')) return;
      document.getElementById('biMod').selectedIndex = 0;
      document.getElementById('biAchado').selectedIndex = 3;
      document.getElementById('biLoc').value = '';
      calcBirads();
    }

    /* ==========================================================================
       TÓRAX
       ========================================================================== */
    function calcFleischner() {
      const tipo = document.getElementById('flTipo').value;
      const diam = document.getElementById('flDiam').value;
      const risco = document.getElementById('flRisco').value;
      const isSubsolid = tipo === 'ggn' || tipo === 'part_solid' || tipo === 'subsolido_mult';
      if (typeof setControlDisabled === 'function') setControlDisabled('flRisco', isSubsolid);
      else { const rEl = document.getElementById('flRisco'); if (rEl) rEl.disabled = isSubsolid; }
      const flRiscoLbl = document.querySelector('label[for="flRisco"]');
      if (flRiscoLbl) {
        flRiscoLbl.innerHTML = isSubsolid
          ? 'Risco do Paciente <span class="unit-hint">N/A em subsólidos</span>'
          : 'Risco do Paciente';
      }
      const solidPartEl = document.getElementById('flSolidPart');
      const solidPartWrap = document.getElementById('flSolidPartWrap');
      if (solidPartWrap) solidPartWrap.classList.toggle('hidden', !(tipo === 'part_solid' && diam !== 'lt6'));
      const solidPart = solidPartEl ? solidPartEl.value : 'lt6';

      let conduta = '', detalhe = '', nota = '', status = 'ok';

      if (tipo === 'solido_unico') {
        if (diam === 'lt6') {
          conduta = risco === 'baixo' ? 'Sem seguimento rotineiro' : 'TC opcional em 12 meses';
          detalhe = risco === 'baixo' ? 'Nódulo sólido único < 6 mm em paciente de baixo risco não requer controle rotineiro.' : 'Considerar TC de controle em 12 meses especialmente se morfologia suspeita ou localização em lobo superior.';
          status = risco === 'baixo' ? 'ok' : 'warn';
        } else if (diam === '6_8') {
          conduta = risco === 'baixo' ? 'TC em 6–12 meses; considerar TC em 18–24 meses' : 'TC em 6–12 meses e novamente em 18–24 meses';
          detalhe = 'Controle tomográfico recomendado para avaliação de estabilidade.';
          status = 'warn';
        } else {
          conduta = 'Considerar TC em 3 meses, PET-TC ou biópsia';
          detalhe = 'Para nódulos sólidos únicos > 8 mm, considerar TC em 3 meses, PET-TC ou amostragem tecidual.';
          status = 'danger';
        }
      } else if (tipo === 'solido_mult') {
        nota = 'Em nódulos sólidos múltiplos, o manejo baseia-se no nódulo mais suspeito.';
        if (diam === 'lt6') {
          conduta = risco === 'baixo' ? 'Sem seguimento rotineiro' : 'TC opcional em 12 meses';
          detalhe = conduta;
          status = risco === 'baixo' ? 'ok' : 'warn';
        } else {
          conduta = risco === 'baixo' ? 'TC em 3–6 meses; considerar TC em 18–24 meses' : 'TC em 3–6 meses e novamente em 18–24 meses';
          detalhe = conduta;
          status = risco === 'baixo' ? 'warn' : 'danger';
        }
      } else if (tipo === 'ggn') {
        nota = 'Para nódulos subsólidos na diretriz Fleischner 2017, o ponto de corte principal é 6 mm.';
        if (diam === 'lt6') {
          conduta = 'Sem seguimento rotineiro';
          detalhe = 'Nódulo em vidro fosco puro < 6 mm não requer seguimento rotineiro.';
          status = 'ok';
        } else {
          conduta = 'TC em 6–12 meses para confirmar persistência; depois a cada 2 anos até 5 anos';
          detalhe = conduta;
          status = 'warn';
        }
      } else if (tipo === 'subsolido_mult') {
        nota = 'Em nódulos subsólidos múltiplos, o seguimento subsequente após 3–6 meses é guiado pelo nódulo mais suspeito.';
        if (diam === 'lt6') {
          conduta = 'TC em 3–6 meses; se estáveis, considerar TC em 2 e 4 anos';
          detalhe = 'Mesmo < 6 mm, múltiplos nódulos subsólidos requerem TC precoce (3–6m) para excluir causa infecciosa/inflamatória.';
          status = 'warn';
        } else {
          conduta = 'TC em 3–6 meses; seguimento posterior guiado pelo nódulo mais suspeito';
          detalhe = 'Se persistentes aos 3–6 meses, orientar conduta (vigilância vs. PET-TC/biópsia/ressecção) pelo nódulo dominante/mais suspeito.';
          status = 'danger';
        }
      } else {
        nota = 'Nódulos semissólidos persistentes com componente sólido ≥ 6 mm são altamente suspeitos.';
        if (diam === 'lt6') {
          conduta = 'Sem seguimento rotineiro';
          detalhe = 'Nódulo semissólido < 6 mm não requer seguimento rotineiro.';
          status = 'ok';
        } else if (solidPart === 'ge6') {
          conduta = 'TC em 3–6 meses para confirmar persistência; se persistente (parte sólida ≥ 6 mm), PET-TC, biópsia ou ressecção';
          detalhe = 'Componente sólido ≥ 6 mm após confirmação de persistência indica alta suspeita de adenocarcinoma invasivo.';
          status = 'danger';
        } else {
          conduta = 'TC em 3–6 meses para confirmar persistência; se estável e parte sólida < 6 mm, TC anual por 5 anos';
          detalhe = 'Se houver crescimento ou surgimento de componente sólido ≥ 6 mm, prosseguir com PET-TC, biópsia ou ressecção.';
          status = 'warn';
        }
      }

      const tipoLabel = document.getElementById('flTipo').selectedOptions[0].text;
      const diamLabel = document.getElementById('flDiam').selectedOptions[0].text;
      const riscoLabel = document.getElementById('flRisco').selectedOptions[0].text;

      document.getElementById('flVal').textContent = conduta;
      document.getElementById('flTag').textContent = isSubsolid ? 'Subsólido (risco não estratifica)' : riscoLabel;
      document.getElementById('flDesc').textContent = detalhe;
      document.getElementById('flNote').textContent = nota;
      setBoxStatus('flRes', status);
      const riscoRep = isSubsolid ? '' : `, em paciente de ${riscoLabel.toLowerCase()}`;
      document.getElementById('flReport').textContent =
        `Nódulo pulmonar incidental (${tipoLabel.toLowerCase()}, ${diamLabel})${riscoRep}: segundo as diretrizes da Fleischner Society (2017), recomenda-se ${conduta.toLowerCase()}.`;
      renderAllScorePreviews();
    }

    function resetFleischner() {
      document.getElementById('flTipo').value = 'solido_unico';
      document.getElementById('flDiam').value = 'lt6';
      document.getElementById('flRisco').value = 'baixo';
      const sp = document.getElementById('flSolidPart'); if (sp) sp.value = 'lt6';
      calcFleischner();
    }

    function calcLungrads() {
      const type = document.getElementById('lrPulmType').value;
      const status = document.getElementById('lrPulmStatus').value;
      const rawSize = num('lrPulmSize');
      const rawSolid = num('lrPulmSolidPart');
      const is4X = !!document.getElementById('lrPulm4X')?.checked;

      // Lung-RADS v2026: arredondamento para milímetros inteiros
      const size = Number.isFinite(rawSize) && rawSize > 0 ? Math.round(rawSize) : NaN;
      const solidPart = Number.isFinite(rawSolid) && rawSolid >= 0 ? Math.round(rawSolid) : NaN;

      const isNone = type === 'none';
      ['lrPulmStatus', 'lrPulmSize', 'lrPulm4X'].forEach(id => {
        if (typeof setControlDisabled === 'function') setControlDisabled(id, isNone);
        else { const el = document.getElementById(id); if (el) el.disabled = isNone; }
      });
      const sizeLbl = document.querySelector('label[for="lrPulmSize"]');
      if (sizeLbl) {
        sizeLbl.innerHTML = type === 'atypical_cyst'
          ? 'Espessura da Parede do Cisto <span class="unit-hint">mm inteiros</span>'
          : 'Diâmetro Médio do Nódulo <span class="unit-hint">mm inteiros</span>';
      }

      const spWrap = document.getElementById('lrPulmSolidPartWrap');
      if (spWrap) spWrap.classList.toggle('hidden', type !== 'part_solid');

      let cat = '2', tag = 'Provavelmente benigno / Indolente', boxSt = 'ok', cond = 'Continuar rastreamento anual com TC de baixa dose (12 meses).';

      if (type === 'none') {
        cat = '1'; tag = 'Negativo'; boxSt = 'ok';
        cond = 'Sem nódulos pulmonares ou nódulo com padrão benigno definitivo (calcificação benigna / gordura). Rastreamento anual (12 meses).';
      } else if (type === 'atypical_cyst') {
        if (status === 'grow' || status === 'new') {
          cat = '4B'; tag = 'Alta suspeita (cisto atípico em progressão)'; boxSt = 'danger';
          cond = 'Investigação diagnóstica (TC diagnóstica, PET-TC se parte sólida ≥ 8 mm, amostragem tecidual e/ou discussão multidisciplinar).';
        } else if (Number.isFinite(size) && size < 2) {
          cat = '2'; tag = 'Provavelmente benigno / Indolente (parede < 2 mm)'; boxSt = 'ok';
          cond = 'Cisto pulmonar de parede fina (< 2 mm) é tratado como benigno na Lung-RADS v2026. Rastreamento anual (12 meses).';
        } else {
          cat = '4A'; tag = 'Suspeita moderada (cisto atípico parede ≥ 2 mm / multilocular)'; boxSt = 'danger';
          cond = 'TC de baixa dose em 3 meses e/ou avaliação clínica especializada (PET-TC removido da conduta padrão da Cat. 4A na v2026).';
        }
      } else if (!Number.isFinite(size) || size <= 0) {
        cat = '—'; tag = 'Informe o diâmetro (mm inteiros)'; cond = 'Insira o diâmetro médio axial arredondado para o milímetro inteiro mais próximo (padrão Lung-RADS v2026).'; boxSt = null;
      } else if (type === 'juxtapleural') {
        if (size < 10 && status !== 'grow') {
          cat = '2'; tag = `Provavelmente benigno / Indolente (justapleural ${size} mm < 10 mm)`; boxSt = 'ok';
          cond = 'Nódulo justapleural sólido, liso, oval/triangular < 10 mm sem retração pleural (linfonodo intrapulmonar típico). Rastreamento anual (12 meses).';
        } else if (status === 'grow') {
          if (size < 8) { cat = '4A'; tag = `Suspeita moderada (crescimento ≥ 2 mm · ${size} mm)`; boxSt = 'danger'; cond = 'TC de baixa dose em 3 meses e/ou avaliação clínica (sem PET-TC rotineiro na 4A).'; }
          else { cat = '4B'; tag = `Alta suspeita (crescimento ≥ 2 mm · ${size} mm)`; boxSt = 'danger'; cond = 'Investigação diagnóstica: PET-TC (se sólido ≥ 8 mm), amostragem tecidual e/ou discussão multidisciplinar.'; }
        } else if (size < 15) {
          cat = '4A'; tag = `Suspeita moderada (justapleural ${size} mm: 10 a < 15 mm)`; boxSt = 'danger';
          cond = 'TC de baixa dose em 3 meses e/ou avaliação clínica (PET-TC removido da conduta padrão da Cat. 4A na v2026).';
        } else {
          cat = '4B'; tag = `Alta suspeita (justapleural ${size} mm ≥ 15 mm)`; boxSt = 'danger';
          cond = 'Investigação diagnóstica: TC diagnóstica, PET-TC, amostragem tecidual e/ou discussão multidisciplinar.';
        }
      } else if (type === 'solid') {
        if (status === 'base') {
          if (size < 6) { cat = '2'; tag = `Provavelmente benigno / Indolente (${size} mm < 6 mm)`; boxSt = 'ok'; cond = 'TC de baixa dose anual (12 meses).'; }
          else if (size < 8) { cat = '3'; tag = `Baixa suspeita (${size} mm: 6 a < 8 mm)`; boxSt = 'warn'; cond = 'TC de baixa dose em 6 meses.'; }
          else if (size < 15) { cat = '4A'; tag = `Suspeita moderada (${size} mm: 8 a < 15 mm)`; boxSt = 'danger'; cond = 'TC de baixa dose em 3 meses e/ou avaliação clínica (PET-TC não é mais opção padrão na 4A na v2026).'; }
          else { cat = '4B'; tag = `Alta suspeita (${size} mm ≥ 15 mm)`; boxSt = 'danger'; cond = 'Investigação diagnóstica: PET-TC, amostragem tecidual e/ou encaminhamento clínico / discussão multidisciplinar.'; }
        } else if (status === 'slow_grow') {
          if (size < 8) { cat = '2'; tag = `Provavelmente benigno / Indolente (crescimento lento ${size} mm < 8 mm)`; boxSt = 'ok'; cond = 'TC de baixa dose anual (12 meses) — crescimento lento sem aumento ≥ 2 mm em 12 meses.'; }
          else { cat = '4B'; tag = `Alta suspeita (crescimento lento ${size} mm ≥ 8 mm)`; boxSt = 'danger'; cond = 'Investigação diagnóstica: PET-TC, amostragem tecidual e/ou discussão multidisciplinar.'; }
        } else if (status === 'new') {
          if (size < 4) { cat = '2'; tag = `Provavelmente benigno / Indolente (novo ${size} mm < 4 mm)`; boxSt = 'ok'; cond = 'TC de baixa dose anual (12 meses).'; }
          else if (size < 6) { cat = '3'; tag = `Baixa suspeita (novo ${size} mm: 4 a < 6 mm)`; boxSt = 'warn'; cond = 'TC de baixa dose em 6 meses.'; }
          else if (size < 8) { cat = '4A'; tag = `Suspeita moderada (novo ${size} mm: 6 a < 8 mm)`; boxSt = 'danger'; cond = 'TC de baixa dose em 3 meses e/ou avaliação clínica.'; }
          else { cat = '4B'; tag = `Alta suspeita (novo ${size} mm ≥ 8 mm)`; boxSt = 'danger'; cond = 'Investigação diagnóstica: PET-TC, amostragem tecidual e/ou discussão multidisciplinar.'; }
        } else {
          // grow (>= 2 mm em 12 meses)
          if (size < 8) { cat = '4A'; tag = `Suspeita moderada (crescimento ≥ 2 mm · ${size} mm < 8 mm)`; boxSt = 'danger'; cond = 'TC de baixa dose em 3 meses e/ou avaliação clínica.'; }
          else { cat = '4B'; tag = `Alta suspeita (crescimento ≥ 2 mm · ${size} mm ≥ 8 mm)`; boxSt = 'danger'; cond = 'Investigação diagnóstica: PET-TC, amostragem tecidual e/ou discussão multidisciplinar.'; }
        }
      } else if (type === 'ggn') {
        if (size < 6) {
          cat = '1'; tag = `Negativo (GGN ${size} mm < 6 mm)`; boxSt = 'ok';
          cond = 'Na Lung-RADS v2026, nódulos não sólidos (GGN) < 6 mm são Categoria 1 (Negativo). Rastreamento anual (12 meses).';
        } else if (size < 30) {
          cat = '2'; tag = `Provavelmente benigno / Indolente (GGN ${size} mm: 6 a < 30 mm)`; boxSt = 'ok';
          cond = 'GGN entre 6 e < 30 mm (baseline, estável ou em crescimento) é Categoria 2 na Lung-RADS v2026. Rastreamento anual (12 meses).';
        } else if (status === 'grow') {
          cat = '4B'; tag = `Alta suspeita (GGN ${size} mm ≥ 30 mm em crescimento ≥ 2 mm)`; boxSt = 'danger';
          cond = 'Investigação diagnóstica: TC diagnóstica, amostragem tecidual e/ou discussão multidisciplinar.';
        } else if (status === 'slow_grow') {
          cat = '2'; tag = `Provavelmente benigno / Indolente (GGN ≥ 30 mm estável/lento)`; boxSt = 'ok';
          cond = 'GGN ≥ 30 mm estável ou de crescimento muito lento sem aumento ≥ 2 mm em 12 meses. Rastreamento anual (12 meses).';
        } else {
          cat = '3'; tag = `Baixa suspeita (GGN ${size} mm ≥ 30 mm baseline/novo)`; boxSt = 'warn';
          cond = 'TC de baixa dose em 6 meses.';
        }
      } else if (type === 'part_solid') {
        const sp = Number.isFinite(solidPart) ? solidPart : 0;
        if (status === 'base') {
          if (size < 6) { cat = '2'; tag = `Provavelmente benigno / Indolente (${size} mm < 6 mm)`; boxSt = 'ok'; cond = 'TC de baixa dose anual (12 meses).'; }
          else if (sp < 6) { cat = '3'; tag = `Baixa suspeita (total ${size} mm; sólido ${sp} mm < 6 mm)`; boxSt = 'warn'; cond = 'TC de baixa dose em 6 meses.'; }
          else if (sp < 8) { cat = '4A'; tag = `Suspeita moderada (sólido ${sp} mm: 6 a < 8 mm)`; boxSt = 'danger'; cond = 'TC de baixa dose em 3 meses e/ou avaliação clínica (sem PET-TC padrão na 4A na v2026).'; }
          else { cat = '4B'; tag = `Alta suspeita (sólido ${sp} mm ≥ 8 mm)`; boxSt = 'danger'; cond = 'Investigação diagnóstica: PET-TC (sólido ≥ 8 mm), amostragem tecidual e/ou discussão multidisciplinar.'; }
        } else if (status === 'new') {
          if (sp >= 4) { cat = '4B'; tag = `Alta suspeita (novo comp. sólido ${sp} mm ≥ 4 mm)`; boxSt = 'danger'; cond = 'Investigação diagnóstica: PET-TC (se sólido ≥ 8 mm), amostragem tecidual e/ou discussão multidisciplinar.'; }
          else if (sp > 0) { cat = '4A'; tag = `Suspeita moderada (novo comp. sólido ${sp} mm < 4 mm)`; boxSt = 'danger'; cond = 'TC de baixa dose em 3 meses e/ou avaliação clínica.'; }
          else if (size < 6) { cat = '3'; tag = `Baixa suspeita (novo semissólido ${size} mm < 6 mm)`; boxSt = 'warn'; cond = 'TC de baixa dose em 6 meses.'; }
          else { cat = '3'; tag = `Baixa suspeita (novo semissólido ${size} mm; sólido < 6 mm)`; boxSt = 'warn'; cond = 'TC de baixa dose em 6 meses.'; }
        } else {
          // grow ou slow_grow
          if (sp >= 4) { cat = '4B'; tag = `Alta suspeita (comp. sólido em crescimento ${sp} mm ≥ 4 mm)`; boxSt = 'danger'; cond = 'Investigação diagnóstica: PET-TC (se sólido ≥ 8 mm), amostragem tecidual e/ou discussão multidisciplinar.'; }
          else { cat = '4A'; tag = `Suspeita moderada (comp. sólido em crescimento ${sp} mm < 4 mm)`; boxSt = 'danger'; cond = 'TC de baixa dose em 3 meses e/ou avaliação clínica.'; }
        }
      }

      if (is4X && ['3', '4A', '4B'].includes(cat)) {
        cat = '4X';
        tag = 'Suspeita muito alta (achados adicionais suspeitos)';
        boxSt = 'danger';
        cond = 'Categoria 4X (v2026): achados suspeitos adicionais (espiculação, linfonodomegalia, retração pleural). Conduta diagnóstica equivalente a 4B: PET-TC (se sólido ≥ 8 mm), biópsia e discussão multidisciplinar.';
      }

      const roundNote = (Number.isFinite(rawSize) && rawSize > 0 && rawSize !== size)
        ? ` [Medida arredondada p/ inteiro: ${size} mm — padrão v2026]` : '';

      document.getElementById('lrPulmVal').textContent = `Lung-RADS ${cat}`;
      document.getElementById('lrPulmTag').textContent = tag;
      document.getElementById('lrPulmDesc').textContent = cond + roundNote;
      setBoxStatus('lrPulmRes', boxSt);
      document.getElementById('lrPulmReport').textContent = cat === '—'
        ? 'Informe o diâmetro do nódulo em milímetros inteiros para gerar a classificação ACR Lung-RADS v2026.'
        : `Avaliação de rastreamento pulmonar por TCBD (ACR Lung-RADS v2026): categoria ${cat} — ${tag.toLowerCase()}.${roundNote ? ` Diâmetro médio arredondado: ${size} mm.` : ''} Conduta: ${cond}`;
      renderAllScorePreviews();
    }

    function resetLungrads() {
      document.getElementById('lrPulmType').value = 'solid';
      document.getElementById('lrPulmStatus').value = 'base';
      document.getElementById('lrPulmSize').value = '';
      document.getElementById('lrPulmSolidPart').value = '';
      const c4x = document.getElementById('lrPulm4X'); if (c4x) c4x.checked = false;
      calcLungrads();
    }

    let apAoText = '', ictText = '';

    function updateToraxIdxReport() {
      const parts = [apAoText, ictText].filter(Boolean);
      document.getElementById('toraxIdxReport').textContent = parts.length
        ? parts.join(' ')
        : 'Preencha os campos de AP/Ao e/ou ICT para gerar o texto.';
    }

    function calcApAo() {
      const ap = num('apDiam'), ao = num('aoDiam');
      if (!Number.isFinite(ap) || !Number.isFinite(ao) || ap <= 0 || ao <= 0) {
        document.getElementById('apAoVal').textContent = '—';
        document.getElementById('apAoTag').textContent = 'Normal ≤ 1,0';
        setBoxStatus('apAoRes', null);
        apAoText = '';
        updateToraxIdxReport();
        renderAllScorePreviews();
        return;
      }
      const r = ap / ao;
      const high = r > 1.0 || ap > 29;
      document.getElementById('apAoVal').textContent = fmt(r, 2);
      document.getElementById('apAoTag').textContent = high ? 'Aumentada (> 1,0 ou AP > 29 mm)' : 'Normal (≤ 1,0)';
      setBoxStatus('apAoRes', high ? 'warn' : 'ok');
      apAoText = `Tronco da artéria pulmonar medindo ${fmt(ap, 1)} mm e aorta ascendente ${fmt(ao, 1)} mm (relação AP/Ao de ${fmt(r, 2)}, ${high ? 'sugerindo ectasia do tronco arterial pulmonar' : 'dentro dos limites da normalidade'}).`;
      updateToraxIdxReport();
      renderAllScorePreviews();
    }

    function calcIct() {
      const c = num('ictCard'), t = num('ictTor');
      if (!Number.isFinite(c) || !Number.isFinite(t) || c <= 0 || t <= 0) {
        document.getElementById('ictVal').textContent = '—';
        document.getElementById('ictTag').textContent = 'Normal ≤ 0,50';
        setBoxStatus('ictRes', null);
        ictText = '';
        updateToraxIdxReport();
        renderAllScorePreviews();
        return;
      }
      const ict = c / t;
      const high = ict > 0.50;
      document.getElementById('ictVal').textContent = fmt(ict, 2);
      document.getElementById('ictTag').textContent = high ? 'Cardiomegalia (> 0,50)' : 'Normal (≤ 0,50)';
      setBoxStatus('ictRes', high ? 'warn' : 'ok');
      ictText = `Índice cardiotorácico estimado em ${fmt(ict, 2)} (${high ? 'aumentado, sugerindo cardiomegalia' : 'dentro dos limites normais'}).`;
      updateToraxIdxReport();
      renderAllScorePreviews();
    }

    function resetToraxIndices() {
      ['apDiam', 'aoDiam', 'ictCard', 'ictTor'].forEach(id => document.getElementById(id).value = '');
      calcApAo();
      calcIct();
    }

    function calcQanadli() {
      const p = num('qanParcial') || 0;
      const t = num('qanTotal') || 0;
      const totalSeg = p + t;

      if (totalSeg === 0 && document.getElementById('qanParcial').value === '' && document.getElementById('qanTotal').value === '') {
        document.getElementById('qanVal').textContent = '0 / 40 pts (0%)';
        document.getElementById('qanTag').textContent = 'Sem obstrução';
        document.getElementById('qanReport').textContent = 'Informe o número de artérias segmentares acometidas (máximo 20 no total).';
        setBoxStatus('qanRes', null);
        return;
      }

      if (totalSeg > 20 || p < 0 || t < 0) {
        document.getElementById('qanVal').textContent = 'Erro (> 20 segmentos)';
        document.getElementById('qanTag').textContent = 'Revisar contagem';
        setBoxStatus('qanRes', 'warn');
        return;
      }

      const pts = p * 1 + t * 2;
      const pct = (pts / 40) * 100;
      const high = pct >= 40;

      document.getElementById('qanVal').textContent = `${pts} / 40 pts (${fmt(pct, 1)}%)`;
      document.getElementById('qanTag').textContent = high ? 'Carga embólica elevada (≥ 40%)' : 'Carga embólica < 40%';
      setBoxStatus('qanRes', high ? 'danger' : 'warn');
      document.getElementById('qanReport').textContent =
        `Índice de obstrução arterial pulmonar (Qanadli) estimado em ${pts}/40 pontos (${fmt(pct, 0)}%; ${t} segmento(s) com oclusão total e ${p} com oclusão parcial).`;
      renderAllScorePreviews();
    }

    function resetQanadli() {
      ['qanParcial', 'qanTotal'].forEach(id => document.getElementById(id).value = '');
      calcQanadli();
    }


    const aastData = {
      figado: {
        label: 'Fígado (AAST 2018)',
        ver: 'AAST 2018',
        1: ['Hematoma subcapsular < 10% da área ou laceração parenquimatosa < 1 cm de profundidade.', 'ok'],
        2: ['Hematoma subcapsular 10–50% da área (ou intraparenquimatoso < 10 cm) ou laceração 1–3 cm prof. e ≤ 10 cm comp.', 'warn'],
        3: ['Hematoma > 50% da área / expansivo / roto; laceração > 3 cm de profundidade; ou lesão vascular (pseudoaneurisma/FAV) / sangramento ativo confinado ao parênquima hepático.', 'danger'],
        4: ['Ruptura parenquimatosa envolvendo 25–75% do lobo hepático (1–3 segmentos de Couinaud) ou sangramento ativo rompendo o parênquima hepático para o peritônio.', 'danger'],
        5: ['Ruptura parenquimatosa > 75% do lobo hepático ou lesão venosa justa-hepática (veias hepáticas centrais / VCI retro-hepática).', 'danger']
      },
      baco: {
        label: 'Baço (AAST 2018)',
        ver: 'AAST 2018',
        1: ['Hematoma subcapsular < 10% da área ou laceração < 1 cm de profundidade.', 'ok'],
        2: ['Hematoma subcapsular 10–50% da área (ou intraparenquimatoso < 5 cm) ou laceração 1–3 cm de profundidade.', 'warn'],
        3: ['Hematoma > 50% da área / expansivo / roto ou laceração > 3 cm de profundidade (sem lesão vascular ou sangramento ativo).', 'danger'],
        4: ['Laceração envolvendo vasos segmentares/hilares com > 25% de desvascularização, ou qualquer lesão vascular esplênica (pseudoaneurisma/FAV) ou sangramento ativo confinado à cápsula.', 'danger'],
        5: ['Baço estilhaçado, lesão vascular hilar com desvascularização completa ou sangramento ativo estendendo-se além da cápsula para o peritônio.', 'danger']
      },
      rim: {
        label: 'Rim (AAST 2025)',
        ver: 'AAST 2025',
        1: ['Contusão renal ou hematoma subcapsular sem laceração parenquimatosa.', 'ok'],
        2: ['Hematoma perirrenal confinado à fáscia de Gerota (HRD < 3,5 cm) ou laceração parenquimatosa < 2,5 cm sem envolvimento do sistema coletor ou sangramento ativo.', 'warn'],
        3: ['Laceração parenquimatosa ≥ 2,5 cm, hematoma perirrenal com HRD ≥ 3,5 cm (sem sangramento ativo), infarto renal parcial, lesão vascular sem sangramento ativo ou laceração do sistema coletor / extravasamento urinário.', 'danger'],
        4: ['Sangramento ativo renal (extravasamento vascular de contraste), extensão pararrenal do hematoma (cruzando aorta/VCI ou bifurcação), infarto completo sem sangramento ativo, rim multifragmentado (≥ 3 segmentos) sem sangramento ativo ou ruptura completa/quase completa da JUP.', 'danger'],
        5: ['Laceração/transecção da artéria ou veia renal principal com sangramento ativo, infarto renal completo com sangramento ativo ou rim multifragmentado com sangramento ativo.', 'danger']
      }
    };
    const aastGradeLabels = {
      figado: [
        ['1', 'Grau I — Hematoma subcapsular < 10% ou laceração < 1 cm'],
        ['2', 'Grau II — Hematoma 10–50% (< 10 cm parenq.) ou laceração 1–3 cm'],
        ['3', 'Grau III — Hematoma > 50% / roto, laceração > 3 cm ou lesão vascular/sangramento contido'],
        ['4', 'Grau IV — Ruptura de 25–75% do lobo (1–3 seg.) ou sangramento ativo intraperitoneal'],
        ['5', 'Grau V — Ruptura > 75% do lobo ou lesão venosa justa-hepática (VCI / veias hepáticas)']
      ],
      baco: [
        ['1', 'Grau I — Hematoma subcapsular < 10% ou laceração < 1 cm'],
        ['2', 'Grau II — Hematoma 10–50% (< 5 cm parenq.) ou laceração 1–3 cm'],
        ['3', 'Grau III — Hematoma > 50% / roto ou laceração > 3 cm (sem lesão vascular)'],
        ['4', 'Grau IV — Desvascularização > 25% ou lesão vascular / sangramento contido à cápsula'],
        ['5', 'Grau V — Baço estilhaçado, lesão hilar completa ou sangramento livre intraperitoneal']
      ],
      rim: [
        ['1', 'Grau I — Contusão renal ou hematoma subcapsular sem laceração'],
        ['2', 'Grau II — Hematoma perirrenal (HRD < 3,5 cm) ou laceração < 2,5 cm sem coletor/sangramento'],
        ['3', 'Grau III — Laceração ≥ 2,5 cm, HRD ≥ 3,5 cm, infarto parcial ou extrav. urinário (2025)'],
        ['4', 'Grau IV — Sangramento ativo renal, hematoma pararrenal, rim multifragmentado ou ruptura JUP'],
        ['5', 'Grau V — Lesão artéria/veia renal principal, infarto completo ou estilhaçamento c/ sangramento ativo']
      ]
    };
    let _lastAastOrg = null;
    function syncAastGradeOptions(org) {
      const sel = document.getElementById('aastGrade');
      if (!sel || _lastAastOrg === org) return;
      const cur = sel.value || '2';
      const opts = aastGradeLabels[org] || aastGradeLabels.figado;
      sel.innerHTML = opts.map(([v, txt]) => `<option value="${v}">${txt}</option>`).join('');
      sel.value = cur;
      _lastAastOrg = org;
    }
    function calcAast() {
      const org = document.getElementById('aastOrg').value;
      syncAastGradeOptions(org);
      const g = document.getElementById('aastGrade').value;
      const ext = document.getElementById('aastExtra').value.trim();
      const info = aastData[org];
      const [desc, st] = info[g];
      const rom = ['', 'I', 'II', 'III', 'IV', 'V'][g];
      const orgShort = org === 'figado' ? 'fígado' : (org === 'baco' ? 'baço' : 'rim');
      document.getElementById('aastVal').textContent = `AAST Grau ${rom}`;
      document.getElementById('aastTag').textContent = info.label;
      document.getElementById('aastDesc').textContent = desc;
      setBoxStatus('aastRes', st);
      const extTxt = ext ? `, associado a ${ext}` : '';
      const descInline = desc.charAt(0).toLowerCase() + desc.slice(1).replace(/\.$/, '');
      document.getElementById('aastReport').textContent =
        `Lesão traumática em ${orgShort} caracterizada por ${descInline}${extTxt} — compatível com grau ${rom} da classificação ${info.ver}.`;
      renderAllScorePreviews();
    }
    function resetAast() { document.getElementById('aastOrg').value = 'figado'; document.getElementById('aastGrade').value = '2'; document.getElementById('aastExtra').value = ''; calcAast(); }

    function calcHaller(){
      const t=num('halTrans'), ap=num('halAp');
      if(!Number.isFinite(t)||!Number.isFinite(ap)||t<=0||ap<=0){document.getElementById('halVal').textContent='—';document.getElementById('halTag').textContent='Aguardando medidas';document.getElementById('halReport').textContent='Informe os diâmetros torácicos.';setBoxStatus('halRes',null);renderAllScorePreviews();return;}
      const v=t/ap; let tag=v>3.25?'Acima de 3,25':'Até 3,25'; let st=v>3.25?'warn':'ok';
      document.getElementById('halVal').textContent=fmt(v,2);document.getElementById('halTag').textContent=tag;setBoxStatus('halRes',st);document.getElementById('halReport').textContent=`Índice de Haller de ${fmt(v,2)} (diâmetro transverso interno ${fmt(t,1)} cm; menor diâmetro AP ${fmt(ap,1)} cm).`;
      renderAllScorePreviews();
    }
    function resetHaller(){['halTrans','halAp'].forEach(id=>document.getElementById(id).value='');calcHaller();}

    function calcCcls() {
      const t2El = document.getElementById('cclsT2');
      if (!t2El) return;
      const t2 = t2El.value;
      const enh = document.getElementById('cclsEnh').value;
      const micro = document.getElementById('cclsMicro').value === 'sim';
      const sei = document.getElementById('cclsSei').checked;
      const dwi = document.getElementById('cclsDwi').checked;
      const aderEl = document.getElementById('cclsAder');
      const ader = aderEl ? aderEl.value : 'na';
      const aderWrap = document.getElementById('cclsAderWrap');
      if (aderWrap) aderWrap.classList.toggle('hidden', !(t2 === 'hipo' && enh === 'intenso'));

      let score = 3, tag = 'Intermediário (~35–40%)', st = 'warn', desc = '';

      if (t2 === 'hipo' && enh === 'leve') {
        score = 1; tag = 'Muito improvável (< 10% — favorece papilar)'; st = 'ok';
        desc = 'Massa T2 hipointensa com realce corticomedular leve favorece fortemente carcinoma papilar de células renais.';
      } else if (t2 === 'hipo' && enh === 'moderado') {
        score = 2; tag = 'Improvável (~10–20%)'; st = 'ok';
        desc = 'Sinal T2 baixo com realce moderado: baixa probabilidade de células claras (considerar papilar, cromófobo ou AML pobre em gordura).';
      } else if (t2 === 'hipo' && enh === 'intenso') {
        if (dwi) {
          score = 2; tag = 'Improvável (favorece AML pobre em gordura)'; st = 'ok';
          desc = 'T2 hipointenso + realce intenso + restrição acentuada na DWI favorece angiomiolipoma pobre em gordura (ccLS 2).';
        } else if (ader === 'lt15') {
          score = 2; tag = 'Improvável (ADER < 1,5 — favorece não-ccRCC)'; st = 'ok';
          desc = 'T2 hipointenso com realce intenso e razão ADER < 1,5 (sem washout precoce marcado): baixa probabilidade de células claras (ccLS 2; considerar cromófobo/oncocitoma).';
        } else {
          score = 3; tag = ader === 'ge15' ? 'Intermediário (ADER ≥ 1,5)' : 'Intermediário'; st = 'warn';
          desc = ader === 'ge15'
            ? 'T2 hipointenso com realce intenso e ADER ≥ 1,5 (lavagem arterial-tardia acentuada): categoria intermediária (ccLS 3).'
            : 'T2 hipointenso com realce intenso: categoria intermediária (ccLS 3 — avaliar restrição DWI e ADER ≥ 1,5 vs. < 1,5).';
        }
      } else if (t2 === 'hiper' && enh === 'intenso') {
        if (micro) {
          score = 5; tag = 'Muito provável (~85–90% CCR células claras)'; st = 'danger';
          desc = 'T2 hiperintenso + realce corticomedular intenso + gordura microscópica: altíssima probabilidade de CCR de células claras.';
        } else if (sei) {
          score = 3; tag = 'Intermediário (SEI favorece oncocitoma)'; st = 'warn';
          desc = 'A inversão segmentar de realce (SEI) reduz a probabilidade de células claras para ccLS 3 (considerar oncocitoma).';
        } else {
          score = 4; tag = 'Provável (~75–80% CCR células claras)'; st = 'danger';
          desc = 'T2 hiperintenso com realce corticomedular intenso sem SEI: alta probabilidade de CCR de células claras.';
        }
      } else if ((t2 === 'hiper' && enh === 'moderado') || (t2 === 'iso' && enh === 'intenso')) {
        if (micro) {
          score = 4; tag = 'Provável (~75–80% CCR células claras)'; st = 'danger';
          desc = 'Presença de gordura microscópica eleva a probabilidade para ccLS 4.';
        } else {
          score = 3; tag = 'Intermediário (~35–40%)'; st = 'warn';
          desc = 'Achados intermediários (considerar células claras, cromófobo ou oncocitoma).';
        }
      } else {
        score = 2; tag = 'Improvável (~10–20%)'; st = 'ok';
        desc = 'Realce leve/moderado sem padrão típico de células claras (favorece subtipos não-células claras).';
      }

      document.getElementById('cclsVal').textContent = `ccLS ${score} / 5`;
      document.getElementById('cclsTag').textContent = tag;
      document.getElementById('cclsDesc').textContent = desc;
      setBoxStatus('cclsRes', st);

      const t2Txt = t2 === 'hiper' ? 'hiperintensa' : (t2 === 'iso' ? 'isointensa' : 'hipointensa');
      const aderTxt = (t2 === 'hipo' && enh === 'intenso' && ader !== 'na') ? `, ADER ${ader === 'ge15' ? '≥ 1,5' : '< 1,5'}` : '';
      document.getElementById('cclsReport').textContent =
        `Massa renal sólida (≥ 25% de componente com realce, sem gordura macroscópica) ${t2Txt} em T2, com realce corticomedular ${enh}${micro ? ' e queda de sinal fora de fase (gordura microscópica)' : ''}${aderTxt} — escore ccLS v2.0 = ${score} (${tag.toLowerCase()}).`;
      renderAllScorePreviews();
    }

    function resetCcls() {
      document.getElementById('cclsT2').value = 'hiper';
      document.getElementById('cclsEnh').value = 'intenso';
      document.getElementById('cclsMicro').value = 'nao';
      document.getElementById('cclsSei').checked = false;
      document.getElementById('cclsDwi').checked = false;
      const aderEl = document.getElementById('cclsAder'); if (aderEl) aderEl.value = 'na';
      calcCcls();
    }


    /* ==========================================================================
       RESTAURAÇÃO: O-RADS MRI & OBSTETRÍCIA COMPLETA (IG/DPP, ILA, DOPPLER)
       ========================================================================== */
    function calcOradsMri() {
      const typeEl = document.getElementById('ormType');
      if (!typeEl) return;
      const tp = typeEl.value;
      const curveEl = document.getElementById('ormCurve');
      const needsCurve = tp === 'solido';
      if (curveEl) {
        if (!needsCurve) curveEl.value = 'na';
        if (typeof setControlDisabled === 'function') setControlDisabled('ormCurve', !needsCurve);
        else curveEl.disabled = !needsCurve;
      }
      const curve = curveEl.value;
      const loc = (document.getElementById('ormLoc')?.value || '').trim();

      let cat = 'O-RADS MRI 2', tag = 'Quase certamente benigno (< 0,5%)', st = 'ok', desc = '';
      if (tp === 'fisiologico') {
        cat = 'O-RADS MRI 1'; tag = 'Ovário normal / Fisiológico (0%)'; st = 'ok';
        desc = 'Achado fisiológico (folículo, corpo lúteo ou cisto hemorrágico ≤ 3 cm na pré-menopausa). Não requer seguimento.';
      } else if (tp === 'simples') {
        cat = 'O-RADS MRI 2'; tag = 'Quase certamente benigno (< 0,5%)'; st = 'ok';
        desc = 'Cisto unilocular simples, endometrioma clássico, teratoma maduro ou hidrossalpinge sem tecido sólido com realce.';
      } else if (tp === 'dark_t2_dwi') {
        cat = 'O-RADS MRI 2'; tag = 'Quase certamente benigno (< 0,5%)'; st = 'ok';
        desc = 'Lesão sólida homogênea com baixo sinal em T2 e baixo sinal em DWI ("dark T2 / dark DWI"), típica de fibroma/tecoma.';
      } else if (tp === 'multiloc_sem_solido') {
        cat = 'O-RADS MRI 3'; tag = 'Baixo risco (~5%)'; st = 'warn';
        desc = 'Cisto multilocular liso ou cisto unilocular com conteúdo proteico/hemorrágico (não endometrioma clássico) e parede lisa com realce, sem tecido sólido.';
      } else if (tp === 'peritoneal') {
        cat = 'O-RADS MRI 5'; tag = 'Alto risco (~90%)'; st = 'danger';
        desc = 'Presença de espessamento/implantes peritoneais, omentais ou mesentéricos (encaminhamento oncológico).';
      } else {
        if (curve === 'na') {
          cat = 'Selecione a Curva DCE'; tag = 'Curva obrigatória para tecido sólido'; st = 'warn';
          desc = 'Para lesões com tecido sólido com realce (não dark T2/dark DWI), selecione a curva de realce dinâmico (Tipo 1, Tipo 2 ou Tipo 3 vs. miométrio externo) para definir O-RADS MRI 3, 4 ou 5.';
        } else if (curve === 'tipo1') {
          cat = 'O-RADS MRI 3'; tag = 'Baixo risco (~5%)'; st = 'warn';
          desc = 'Lesão com tecido sólido apresentando curva de realce de baixo risco (Tipo 1 — ascensão lenta e progressiva, sem platô).';
        } else if (curve === 'tipo3') {
          cat = 'O-RADS MRI 5'; tag = 'Alto risco (~90%)'; st = 'danger';
          desc = 'Lesão com tecido sólido apresentando curva de realce de alto risco (Tipo 3 — ascensão inicial mais rápida/intensa que o miométrio externo em 30–40s).';
        } else {
          cat = 'O-RADS MRI 4'; tag = 'Risco intermediário (~50%)'; st = 'danger';
          desc = 'Lesão com tecido sólido apresentando curva de risco intermediário (Tipo 2 — platô ou realce ≤ miométrio externo em 30–40s).';
        }
      }
      document.getElementById('ormVal').textContent = cat;
      document.getElementById('ormTag').textContent = tag;
      document.getElementById('ormDesc').textContent = desc;
      setBoxStatus('ormRes', st);
      const locTxt = loc ? ` (${loc})` : '';
      document.getElementById('ormReport').textContent = (tp === 'solido' && curve === 'na')
        ? 'Selecione a curva de realce dinâmico (Tipo 1, 2 ou 3) do tecido sólido para gerar o laudo ACR O-RADS MRI.'
        : `Lesão anexial avaliada por RM pélvica${locTxt}: ${desc} Classificação ACR O-RADS MRI: ${cat} (${tag.toLowerCase()}).`;
      if (typeof renderAllScorePreviews === 'function') renderAllScorePreviews();
    }

    function resetOradsMri() {
      document.getElementById('ormType').value = 'simples';
      document.getElementById('ormCurve').value = 'na';
      document.getElementById('ormLoc').value = '';
      calcOradsMri();
    }


    /* ==========================================================================
       VI-RADS + RECOLHIMENTO PROTOCOLOS/GLOSSÁRIO + EXPANSÃO GLOSSÁRIO V3
       ========================================================================== */
    function calcVirads() {
      const scEl = document.getElementById('viSc');
      if (!scEl) return;
      const sc = parseInt(scEl.value, 10);
      const dwi = parseInt(document.getElementById('viDwi').value, 10);
      const dce = parseInt(document.getElementById('viDce').value, 10);
      const loc = (document.getElementById('viLoc')?.value || '').trim();

      let finalScore = 2;
      if (dwi === 5 || dce === 5) finalScore = 5;
      else if (dwi === 4 || dce === 4) finalScore = 4;
      else if (sc === 1 && dwi === 1 && dce === 1) finalScore = 1;
      else if (sc <= 3 && dwi <= 2 && dce <= 3) finalScore = 2;
      else finalScore = 3;

      const info = {
        1: ['Invasão muscular altamente improvável', 'ok', 'Lesão superficial (< 1 cm) com integridade preservada da camada muscular própria.'],
        2: ['Invasão muscular improvável', 'ok', 'Lesão > 1 cm com camada interna/haste preservada e sem sinais de invasão do detrusor (favorece tumor não músculo-invasivo).'],
        3: ['Equívoco para invasão muscular', 'warn', 'Ausência de sinais claros de invasão do detrusor, porém sem características típicas de lesão superficial (considerar RTU com amostragem muscular).'],
        4: ['Invasão muscular provável', 'danger', 'Interrupção da linha muscular / extensão focal em DWI e/ou DCE indicando provável invasão da muscular própria (≥ T2).'],
        5: ['Invasão muscular e extravesical altamente provável', 'danger', 'Extensão tumoral além da parede vesical para a gordura perivesical e/ou órgãos adjacentes (≥ T3b/T4).']
      };

      const [tag, st, desc] = info[finalScore];
      document.getElementById('viVal').textContent = `VI-RADS ${finalScore}`;
      document.getElementById('viTag').textContent = tag;
      document.getElementById('viDesc').textContent = `T2W (SC): ${sc} · DWI: ${dwi} · DCE: ${dce}. ${desc}`;
      setBoxStatus('viRes', st);

      const locTxt = loc ? ` na ${loc}` : '';
      document.getElementById('viReport').textContent =
        `Lesão vesical${locTxt} avaliada por RM multiparamétrica (T2W/SC: ${sc}; DWI: ${dwi}; DCE: ${dce}) — escore VI-RADS ${finalScore} (${tag.toLowerCase()}).`;

      if (typeof window.renderRealisticAbdomeExams === 'function') {
        window.renderRealisticAbdomeExams();
      } else if (typeof setPacsSvg === 'function' && document.getElementById('viPreviewSvg')) {
        const inv = finalScore >= 4;
        const ext = finalScore === 5;
        const wallCol = inv ? '#ef4444' : '#38bdf8';
        const tumorSvg = ext
          ? `<path d="M72,96 C70,66 126,66 124,96 L120,122 L76,122 Z" fill="#cbd5e1" opacity="0.82" stroke="#ef4444" stroke-width="1.8"/>`
          : (inv
            ? `<path d="M74,98 C72,68 124,68 122,98 L116,112 L80,112 Z" fill="#cbd5e1" opacity="0.82" stroke="#ef4444" stroke-width="1.8"/>`
            : `<ellipse cx="98" cy="76" rx="22" ry="15" fill="#cbd5e1" opacity="0.8" stroke="#10b981" stroke-width="1.4"/><line x1="98" y1="91" x2="98" y2="99" stroke="#10b981" stroke-width="3"/>`);
        setPacsSvg('viPreview', `RM · VI-RADS ${finalScore}`, `
          <ellipse cx="98" cy="64" rx="64" ry="40" fill="#1e293b" stroke="#94a3b8" stroke-width="1.2"/>
          <path d="M36,96 Q98,112 160,96" fill="none" stroke="${wallCol}" stroke-width="4" stroke-dasharray="${inv ? '10 6' : 'none'}"/>
          ${tumorSvg}
          <text x="98" y="132" text-anchor="middle" fill="#94a3b8" font-size="7" font-family="monospace">${ext ? 'EXTENSÃO PERIVESICAL' : (inv ? 'INTERRUPÇÃO MUSCULAR' : 'MUSCULAR ÍNTEGRA')}</text>
        `, [`SC: <b>${sc}</b>`, `DWI: <b>${dwi}</b>`, `DCE: <b>${dce}</b>`]);
      }
    }

    function resetVirads() {
      document.getElementById('viSc').value = '2';
      document.getElementById('viDwi').value = '2';
      document.getElementById('viDce').value = '2';
      document.getElementById('viLoc').value = '';
      calcVirads();
    }

    // Recolhimento automatico para Protocolos (.protocol-card) e Glossario (.gloss-card)

    /* ==========================================================================
       ACR PE-RADS v2026 (TEP AGUDO) + ESQUEMA PACS DINÂMICO
       ========================================================================== */
    function calcPeRads() {
      const proxEl = document.getElementById('peProx');
      if (!proxEl) return;

      const prox = proxEl.value;
      const rvD = num('peRvDiam');
      const lvD = num('peLvDiam');
      const rvChk = document.getElementById('peRvPlus');
      const tChk = document.getElementById('peTPlus');
      const eChk = document.getElementById('peEMod');

      let ratio = NaN;
      if (Number.isFinite(rvD) && Number.isFinite(lvD) && rvD > 0 && lvD > 0) {
        ratio = rvD / lvD;
        rvChk.checked = ratio >= 1.0;
      }

      const isRv = rvChk.checked;
      const isT = tChk.checked;
      const isEOnly = prox === 'E_only';
      if (typeof setControlDisabled === 'function') setControlDisabled('peEMod', isEOnly);
      else if (eChk) eChk.disabled = isEOnly;
      const isE = isEOnly || eChk.checked;
      document.getElementById('peETypeWrap').classList.toggle('hidden', !isE);
      const eType = document.getElementById('peEType').value;

      const isAcutePe = ['1', '2', '3', '4'].includes(prox);
      let baseCode = prox === 'E_only' ? 'E' : prox;
      let mods = [];
      if (isE && prox !== 'E_only') mods.push('E');
      if (isRv) mods.push('RV+');
      if (isT) mods.push('T+');

      const fullCode = `PE-RADS ${baseCode}${mods.length ? '/' + mods.join('/') : ''}`;

      let tag = '', st = 'ok', desc = '', note = '', report = '';

      if (prox === '0') {
        tag = 'Negativo para TEP agudo'; st = isRv || isT ? 'warn' : 'ok';
        desc = 'Ausência de tromboembolismo pulmonar agudo em exame com qualidade diagnóstica ótima até o nível subsegmentar.';
        note = isRv ? 'Aumento do VD sem TEP agudo: investigar causas alternativas (hipertensão pulmonar, DPOC, cardiopatia).' : 'Qualidade técnica adequada para exclusão de TEP agudo.';
        report = `Ausência de falhas de enchimento compatíveis com tromboembolismo pulmonar agudo em exame de qualidade técnica adequada.${Number.isFinite(ratio) ? ` Relação VD/VE de ${fmt(ratio, 2)}.` : ''} Classificação: ${fullCode}.`;
      } else if (prox === '0L') {
        tag = 'Negativo central/lobar (distal limitado)'; st = 'warn';
        desc = 'Sem TEP agudo nas artérias pulmonares centrais ou lobares; avaliação segmentar e/ou subsegmentar limitada por artefato/opacificação.';
        note = 'O modificador L é utilizado exclusivamente com a categoria 0.';
        report = `Ausência de tromboembolismo pulmonar agudo nas artérias pulmonares centrais e lobares, com avaliação dos ramos segmentares/subsegmentares limitada por fatores técnicos. Classificação: ${fullCode}.`;
      } else if (prox === 'N') {
        tag = 'Exame não diagnóstico'; st = 'warn';
        desc = 'Qualidade de imagem insuficiente para avaliar com segurança as artérias pulmonares centrais e/ou lobares.';
        note = 'Considerar repetição do estudo com ajuste de protocolo ou método diagnóstico alternativo.';
        report = `Exame tecnicamente não diagnóstico para exclusão de tromboembolismo pulmonar agudo nas artérias pulmonares centrais e/ou lobares. Classificação: ${fullCode}.`;
      } else if (prox === 'E_only') {
        tag = 'Falha não aguda / não TEP'; st = 'warn';
        desc = `Falha de enchimento intravascular arterial pulmonar não compatível com TEP agudo (etiologia presumida: ${eType}).`;
        note = 'Descrever sempre a localização e a etiologia presumida no laudo.';
        report = `Falha de enchimento arterial pulmonar não compatível com TEP agudo, favorecendo ${eType}. Classificação: ${fullCode}.`;
      } else if (prox === '1') {
        tag = 'TEP Subsegmentar'; st = isRv || isT ? 'danger' : 'warn';
        desc = 'Êmbolo agudo mais proximal em ramo subsegmentar. Conduta: avaliar anticoagulação vs. vigilância clínica e risco de sangramento; considerar USG Doppler venoso de MMII.';
        note = isRv ? 'Atenção: TEP subsegmentar isolado dificilmente é a única causa de aumento do VD (RV+) — investigar outras etiologias (eco/ECG).' : 'Classificação baseada no êmbolo mais proximal (não mede carga trombótica total).';
        report = `Tromboembolismo pulmonar agudo com acometimento mais proximal em ramo(s) subsegmentar(es)${isRv ? `, associado a aumento do ventrículo direito${Number.isFinite(ratio) ? ` (VD/VE = ${fmt(ratio, 2)})` : ''}` : ''}${isT ? ' e trombo intracavitário em câmaras direitas' : ''}. Classificação: ${fullCode}.`;
      } else if (prox === '2') {
        tag = 'TEP Segmentar'; st = isRv || isT ? 'danger' : 'warn';
        desc = 'Êmbolo agudo mais proximal em artéria pulmonar segmentar. Conduta: anticoagulação e avaliação clínica de sintomas/fatores de risco para TEV.';
        note = isRv ? 'Com RV+: TEP extenso pode contribuir para aumento do VD — considerar avaliação cardiovascular (eco/ECG) e sinais de instabilidade.' : 'Preferir o termo "aumento do VD" em vez de "strain do VD" na imagem.';
        report = `Tromboembolismo pulmonar agudo com acometimento mais proximal em artéria(s) segmentar(es)${isRv ? `, associado a aumento do ventrículo direito${Number.isFinite(ratio) ? ` (VD/VE = ${fmt(ratio, 2)})` : ''}` : ''}${isT ? ' e trombo intracavitário em câmaras direitas' : ''}. Classificação: ${fullCode}.`;
      } else if (prox === '3') {
        tag = 'TEP Lobar / Interlobar'; st = 'danger';
        desc = 'Êmbolo agudo mais proximal em artéria lobar ou interlobar (incluindo tronco basal). Conduta: estratificação de risco de TEP e avaliação clínica de gravidade.';
        note = isRv ? 'Com RV+: TEP é provável causa principal do aumento do VD — avaliar terapia de reperfusão e consulta a especialista / PERT.' : 'Considerar estratificação clínica (PESI/biomarcadores).';
        report = `Tromboembolismo pulmonar agudo comprometendo até artéria(s) lobar(es)/interlobar(es)${isRv ? `, com aumento do ventrículo direito${Number.isFinite(ratio) ? ` (VD/VE = ${fmt(ratio, 2)})` : ''}` : ''}${isT ? ' e trombo definitivo em câmaras direitas' : ''}. Classificação: ${fullCode}.`;
      } else {
        tag = 'TEP Central (Tronco / AP D ou E)'; st = 'danger';
        desc = 'Êmbolo agudo envolvendo artéria pulmonar principal (tronco), direita ou esquerda. Conduta: estratificação de risco imediata, avaliação de instabilidade/reperfusão e acionamento de especialista / PERT.';
        note = isT ? 'ALERTA T+: trombo em trânsito no AD/VD exige avaliação urgente (PERT / cirurgia cardíaca / intervenção vascular).' : 'Acometimento central com maior potencial para intervenção dirigida por cateter/reperfusão.';
        report = `Tromboembolismo pulmonar agudo central comprometendo artéria(s) pulmonar(es) principal(is)${isRv ? `, associado a aumento do ventrículo direito${Number.isFinite(ratio) ? ` (VD/VE = ${fmt(ratio, 2)})` : ''}` : ''}${isT ? ' e trombo em trânsito no átrio/ventrículo direito' : ''}. Classificação: ${fullCode}.`;
      }

      if (isT && prox !== '4') {
        note = 'ALERTA T+: trombo definitivo em AD/VD requer avaliação urgente com especialista/PERT (avaliar risco de embolia paradoxal se FOP). ' + note;
      }
      if (isE && prox !== 'E_only') {
        report = report.replace(`Classificação: ${fullCode}.`, `Achado associado não agudo favorecendo ${eType}. Classificação: ${fullCode}.`);
      }

      document.getElementById('peVal').textContent = fullCode;
      document.getElementById('peTag').textContent = Number.isFinite(ratio) ? `${tag} · VD/VE ${fmt(ratio, 2)}` : tag;
      document.getElementById('peDesc').textContent = desc;
      document.getElementById('peNote').textContent = note;
      setBoxStatus('peRes', st);
      document.getElementById('peReport').textContent = report;

      if (typeof window.renderRealisticToraxExams === 'function') window.renderRealisticToraxExams();
      else if (typeof renderPeRadsPreview === 'function') renderPeRadsPreview(prox, isRv, isT, isE, ratio);
    }


    function resetPeRads() {
      document.getElementById('peProx').value = '2';
      document.getElementById('peRvDiam').value = '';
      document.getElementById('peLvDiam').value = '';
      document.getElementById('peRvPlus').checked = false;
      document.getElementById('peTPlus').checked = false;
      document.getElementById('peEMod').checked = false;
      calcPeRads();
    }

