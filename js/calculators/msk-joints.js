/* ==========================================================================
   RADREF — MSK POR ARTICULAÇÃO (7 CARDS: SUB-ABAS, CALCULADORAS & ESQUEMAS)
   Coluna | Cotovelo | Joelho | Mão e Punho | Ombro | Quadril | Tornozelo e Pé
   ========================================================================== */

function switchJointSubtab(cardId, panelId, btn) {
  const card = (btn && btn.closest ? btn.closest('.card') : null) || document.getElementById(cardId);
  if (!card) return;
  card.querySelectorAll('.joint-subtab').forEach(b => b.classList.toggle('active', b === btn || b.dataset.panel === panelId));
  card.querySelectorAll('.joint-panel').forEach(p => p.classList.toggle('active', p.dataset.panelId === panelId));
  if (typeof renderAllMskGuides === 'function') renderAllMskGuides();
  if (typeof window.renderRealisticToraxExams === 'function') window.renderRealisticToraxExams();
  if (typeof window.renderRealisticPedExams === 'function') window.renderRealisticPedExams();
  if (typeof window.renderRealisticObsExams === 'function') window.renderRealisticObsExams();
}

// =========================================================================
// 1. COLUNA — Pfirrmann (Disco Intervertebral T2)
// =========================================================================
const PFIRRMANN_DATA = {
  1: ['Grau I', 'Normal (hidratado)', 'ok', 'Disco com sinal hiperintenso homogêneo em T2, altura preservada e clara distinção entre núcleo pulposo e ânulo fibroso.'],
  2: ['Grau II', 'Leve (banda central)', 'ok', 'Sinal hiperintenso preservado com fenda/banda horizontal hipointensa intranuclear e altura discal normal.'],
  3: ['Grau III', 'Desidratação moderada', 'warn', 'Sinal intermediário (acinzentado) em T2, perda da distinção núcleo-ânulo e redução discreta da altura discal.'],
  4: ['Grau IV', 'Desidratação acentuada', 'warn', 'Disco hipointenso (escuro) em T2 com redução moderada da altura do espaço intervertebral.'],
  5: ['Grau V', 'Colapso discal', 'danger', 'Disco completamente hipointenso com colapso acentuado do espaço intervertebral.']
};
function calcMskPfirrmann() {
  const el = document.getElementById('pfirrGrade'); if (!el) return;
  const g = parseInt(el.value, 10) || 3;
  const loc = (document.getElementById('pfirrLoc')?.value || '').trim();
  const [lbl, tag, st, desc] = PFIRRMANN_DATA[g] || PFIRRMANN_DATA[3];
  document.getElementById('pfirrVal').textContent = `Pfirrmann ${lbl}`;
  document.getElementById('pfirrTag').textContent = tag;
  document.getElementById('pfirrDesc').textContent = desc;
  setBoxStatus('pfirrRes', st);
  const locTxt = loc ? ` em ${loc}` : '';
  document.getElementById('pfirrReport').textContent =
    `Alteração degenerativa discal${locTxt} compatível com Pfirrmann ${lbl} (${tag.toLowerCase()}): ${desc.toLowerCase()}`;
  if (typeof renderExtraMskJointGuides === 'function') renderExtraMskJointGuides();
}
function resetMskPfirrmann() {
  const e = document.getElementById('pfirrGrade'); if (e) e.value = '3';
  const l = document.getElementById('pfirrLoc'); if (l) l.value = '';
  calcMskPfirrmann();
}

// =========================================================================
// 1B. COLUNA — Alterações de Modic (Platôs Vertebrais T1/T2)
// =========================================================================
const MODIC_DATA = {
  I:   ['Tipo I', 'Edema / Inflamatório (T1↓ T2↑)', 'warn', 'Edema medular / tecido fibrovascular subcondral (hipossinal em T1, hipersinal em T2 e STIR); associado à fase inflamatória ativa (correlacionar clinicamente para afastar espondilodiscite).'],
  II:  ['Tipo II', 'Degeneração Gordurosa (T1↑ T2↑)', 'ok', 'Substituição gordurosa da medula óssea subcondral (hipersinal em T1 e T2, com supressão de sinal em STIR/FS); alteração degenerativa crônica mais frequente.'],
  III: ['Tipo III', 'Esclerose Óssea (T1↓ T2↓)', 'ok', 'Esclerose óssea subcondral reacional (hipossinal acentuado em T1 e T2), correspondendo à fase crônica avançada da degeneração discal.']
};
function calcMskModic() {
  const el = document.getElementById('modicType'); if (!el) return;
  const t = el.value;
  const lvl = (document.getElementById('modicLevel')?.value || '').trim();
  const [lbl, tag, st, desc] = MODIC_DATA[t] || MODIC_DATA.I;
  document.getElementById('modicVal').textContent = `Modic ${lbl}`;
  document.getElementById('modicTag').textContent = tag;
  document.getElementById('modicDesc').textContent = desc;
  setBoxStatus('modicRes', st);
  const lvlTxt = lvl ? ` em ${lvl}` : '';
  document.getElementById('modicReport').textContent =
    `Alteração de sinal dos platôs vertebrais adjacentes${lvlTxt} compatível com Modic ${lbl.toLowerCase()} (${tag.toLowerCase()}): ${desc.toLowerCase()}`;
  if (typeof renderAllMskGuides === 'function') renderAllMskGuides();
  if (typeof window.renderRealisticToraxExams === 'function') window.renderRealisticToraxExams();
  if (typeof window.renderRealisticPedExams === 'function') window.renderRealisticPedExams();
}
function resetMskModic() {
  const e = document.getElementById('modicType'); if (e) e.value = 'I';
  const l = document.getElementById('modicLevel'); if (l) l.value = '';
  calcMskModic();
}

// =========================================================================
// 5B. OMBRO — Morfologia do Acrômio (Bigliani I–III)
// =========================================================================
const BIGLIANI_DATA = {
  I:   ['Tipo I', 'Acrômio plano / reto (~17%)', 'ok', 'Superfície inferior do acrômio retilínea, associada a baixo risco intrínseco de impacto subacromial.'],
  II:  ['Tipo II', 'Acrômio curvo (~43%)', 'ok', 'Superfície inferior do acrômio discretamente curva acompanhando o contorno umeral (morfologia mais frequente; risco moderado de impacto).'],
  III: ['Tipo III', 'Acrômio ganchoso (~40%)', 'warn', 'Projeção/gancho anteroinferior do acrômio reduzindo o desfiladeiro do supraespinal, com maior associação à síndrome do impacto subacromial e rotura do manguito rotador.']
};
function calcMskBigliani() {
  const el = document.getElementById('biglianiType'); if (!el) return;
  const t = el.value;
  const side = (document.getElementById('biglianiSide')?.value || '').trim();
  const [lbl, tag, st, desc] = BIGLIANI_DATA[t] || BIGLIANI_DATA.II;
  document.getElementById('biglianiVal').textContent = `Bigliani ${lbl}`;
  document.getElementById('biglianiTag').textContent = tag;
  document.getElementById('biglianiDesc').textContent = desc;
  setBoxStatus('biglianiRes', st);
  const sideTxt = side ? ` (${side})` : '';
  document.getElementById('biglianiReport').textContent =
    `Acrômio com morfologia tipo ${t} de Bigliani${sideTxt} (${tag.split(' (')[0].toLowerCase()}): ${desc.toLowerCase()}`;
  if (typeof renderAllMskGuides === 'function') renderAllMskGuides();
  if (typeof window.renderRealisticToraxExams === 'function') window.renderRealisticToraxExams();
  if (typeof window.renderRealisticPedExams === 'function') window.renderRealisticPedExams();
}
function resetMskBigliani() {
  const e = document.getElementById('biglianiType'); if (e) e.value = 'II';
  const s = document.getElementById('biglianiSide'); if (s) s.value = '';
  calcMskBigliani();
}

// =========================================================================
// 2. COTOVELO — Mason, Carrying Angle/Alinhamento & Epicondilite/Bíceps RM
// =========================================================================
const MASON_DATA = {
  I:   ['Tipo I', 'Sem desvio (< 2 mm)', 'ok', 'Fratura da cabeça do rádio sem desvio significativo (< 2 mm) e sem bloqueio mecânico à pronossupinação; manejo habitualmente conservador.'],
  II:  ['Tipo II', 'Desvio ≥ 2 mm / parcial', 'warn', 'Fratura marginal/parcial da cabeça do rádio com desvio ≥ 2 mm ou angulação; avaliar bloqueio articular e indicação cirúrgica (RAFI).'],
  III: ['Tipo III', 'Cominutiva completa', 'danger', 'Fratura cominutiva envolvendo toda a cabeça do rádio (deslocamento acentuado); avaliar osteossíntese vs. artroplastia.'],
  IV:  ['Tipo IV', 'Associada à luxação', 'danger', 'Fratura da cabeça do rádio associada à luxação do cotovelo (pesquisar tríade terrível: cabeça do rádio + coronoide + lesão ligamentar lateral).']
};
function calcMskMason() {
  const el = document.getElementById('masonType'); if (!el) return;
  const t = el.value;
  const side = (document.getElementById('masonSide')?.value || '').trim();
  const [lbl, tag, st, desc] = MASON_DATA[t] || MASON_DATA.II;
  document.getElementById('masonVal').textContent = `Mason ${lbl}`;
  document.getElementById('masonTag').textContent = tag;
  document.getElementById('masonDesc').textContent = desc;
  setBoxStatus('masonRes', st);
  const sideTxt = side ? ` (${side})` : '';
  document.getElementById('masonReport').textContent =
    `Fratura da cabeça do rádio${sideTxt} compatível com classificação de Mason ${lbl} (${tag.toLowerCase()}): ${desc.toLowerCase()}`;
  if (typeof renderExtraMskJointGuides === 'function') renderExtraMskJointGuides();
}
function resetMskMason() {
  const e = document.getElementById('masonType'); if (e) e.value = 'II';
  const s = document.getElementById('masonSide'); if (s) s.value = '';
  calcMskMason();
}

function calcMskElbowAlign() {
  if (!document.getElementById('elbRcl')) return;
  const carry = num('elbCarry');
  const rcl = document.getElementById('elbRcl').value;
  const fat = document.getElementById('elbFat').value;
  const parts = [], tags = [];
  let st = 'ok';

  if (Number.isFinite(carry)) {
    let cls = 'normal (5°–15°)';
    if (carry < 5) { cls = 'reduzido / cúbito varo (< 5°)'; st = 'warn'; }
    else if (carry > 15) { cls = 'aumentado / cúbito valgo (> 15°)'; st = 'warn'; }
    parts.push(`Ângulo de carregamento de ${fmt(carry, 1)}° (${cls}).`);
    tags.push(`Carry: ${fmt(carry, 1)}°`);
  }
  if (rcl === 'lux') {
    parts.push('Perda do alinhamento da linha radiocapitelar, indicando luxação/subluxação da cabeça do rádio.');
    tags.push('RCL alterada');
    st = 'danger';
  } else {
    parts.push('Linha radiocapitelar preservada, interceptando o centro do capítulo umeral.');
    tags.push('RCL normal');
  }
  if (fat === 'post') {
    parts.push('Deslocamento do coxim adiposo posterior (sinal de derrame articular significativo — alta suspeita de fratura intra-articular oculta).');
    tags.push('Coxim posterior +');
    if (st !== 'danger') st = 'danger';
  } else if (fat === 'ant') {
    parts.push('Elevação do coxim adiposo anterior ("sinal da vela"), compatível com derrame articular.');
    tags.push('Sinal da vela +');
    if (st === 'ok') st = 'warn';
  }

  document.getElementById('elbAlignVal').textContent = st === 'danger' ? 'Alteração significativa' : (st === 'warn' ? 'Achado de atenção' : 'Alinhamento preservado');
  document.getElementById('elbAlignTag').textContent = tags.join(' · ');
  document.getElementById('elbAlignDesc').textContent = parts.join(' ');
  setBoxStatus('elbAlignRes', st);
  document.getElementById('elbAlignReport').textContent = parts.join(' ');
  if (typeof renderExtraMskJointGuides === 'function') renderExtraMskJointGuides();
}
function resetMskElbowAlign() {
  const c = document.getElementById('elbCarry'); if (c) c.value = '';
  const r = document.getElementById('elbRcl'); if (r) r.value = 'normal';
  const f = document.getElementById('elbFat'); if (f) f.value = 'none';
  calcMskElbowAlign();
}

function calcMskElbowMri() {
  const tEl = document.getElementById('elbTendon'), gEl = document.getElementById('elbGrade');
  if (!tEl || !gEl) return;
  const tMap = {
    ext:    ['Tendão extensor comum', 'epicondilite lateral'],
    flex:   ['Tendão flexor-pronador comum', 'epicondilite medial'],
    biceps: ['Tendão do bíceps braquial distal', 'lesão do bíceps distal']
  };
  const gMap = {
    tend:      ['Tendinopatia', 'ok', 'espessamento e alteração de sinal intrassubstancial sem solução de continuidade definida'],
    part_low:  ['Rotura parcial (< 50%)', 'warn', 'fissura/rotura parcial de baixo grau comprometendo menos de 50% da espessura tendínea'],
    part_high: ['Rotura parcial (> 50%)', 'danger', 'rotura parcial de alto grau comprometendo mais de 50% da espessura tendínea'],
    full:      ['Rotura completa', 'danger', 'rotura transfixante completa das fibras tendíneas com retração do coto']
  };
  const [tName, tClin] = tMap[tEl.value] || tMap.ext;
  const [gLbl, st, gDesc] = gMap[gEl.value] || gMap.part_low;
  document.getElementById('elbMriVal').textContent = gLbl;
  document.getElementById('elbMriTag').textContent = tName;
  document.getElementById('elbMriDesc').textContent = `${tName}: ${gDesc}.`;
  setBoxStatus('elbMriRes', st);
  document.getElementById('elbMriReport').textContent =
    `${tName} apresentando ${gDesc}, achados compatíveis com ${tClin} (${gLbl.toLowerCase()}).`;
  if (typeof renderExtraMskJointGuides === 'function') renderExtraMskJointGuides();
}
function resetMskElbowMri() {
  const t = document.getElementById('elbTendon'); if (t) t.value = 'ext';
  const g = document.getElementById('elbGrade'); if (g) g.value = 'part_low';
  calcMskElbowMri();
}

// =========================================================================
// 3. JOELHO — Outerbridge (Cartilagem RM) & Schatzker (Platô Tibial)
// =========================================================================
const OUTERBRIDGE_DATA = {
  1: ['Grau I', 'Edema focal', 'ok', 'Alteração de sinal / edema cartilaginoso focal com superfície articular intacta.'],
  2: ['Grau II', 'Fissura < 50%', 'warn', 'Fibrilação ou fissura superficial envolvendo menos de 50% da espessura condral.'],
  3: ['Grau III', 'Defeito > 50%', 'warn', 'Fissuração profunda / erosão comprometendo > 50% da espessura condral sem exposição do osso subcondral.'],
  4: ['Grau IV', 'Exposição subcondral', 'danger', 'Defeito condral de espessura total com exposição e alteração reacional do osso subcondral.']
};
function calcMskOuterbridge() {
  const el = document.getElementById('outGrade'); if (!el) return;
  const g = parseInt(el.value, 10) || 2;
  const loc = (document.getElementById('outLoc')?.value || '').trim();
  const [lbl, tag, st, desc] = OUTERBRIDGE_DATA[g] || OUTERBRIDGE_DATA[2];
  document.getElementById('outVal').textContent = `Outerbridge ${lbl}`;
  document.getElementById('outTag').textContent = tag;
  document.getElementById('outDesc').textContent = desc;
  setBoxStatus('outRes', st);
  const locTxt = loc ? ` na ${loc}` : '';
  document.getElementById('outReport').textContent =
    `Condropatia${locTxt} graduada como Outerbridge ${lbl} (${tag.toLowerCase()}): ${desc.toLowerCase()}`;
  if (typeof renderExtraMskJointGuides === 'function') renderExtraMskJointGuides();
}
function resetMskOuterbridge() {
  const e = document.getElementById('outGrade'); if (e) e.value = '2';
  const l = document.getElementById('outLoc'); if (l) l.value = '';
  calcMskOuterbridge();
}

const SCHATZKER_DATA = {
  I:   ['Tipo I', 'Cisalhamento lateral', 'warn', 'Fratura em cunha (cisalhamento puro) do côndilo tibial lateral sem depressão articular.'],
  II:  ['Tipo II', 'Cisalhamento + depressão', 'warn', 'Fratura do côndilo tibial lateral associada à depressão articular (padrão mais frequente).'],
  III: ['Tipo III', 'Depressão lateral pura', 'warn', 'Afundamento central/lateral da superfície articular preservando a cortical lateral.'],
  IV:  ['Tipo IV', 'Platô medial', 'danger', 'Fratura do côndilo tibial medial (pior prognóstico; alta associação com lesão neurovascular/ligamentar).'],
  V:   ['Tipo V', 'Bicondilar', 'danger', 'Acometimento dos platôs medial e lateral preservando continuidade metafisária-diafisária.'],
  VI:  ['Tipo VI', 'Dissociação metáfise-diáfise', 'danger', 'Fratura bicondilar/complexa com traço transverso dissociando a metáfise da diáfise tibial.']
};
function calcMskSchatzker() {
  const el = document.getElementById('schatzType'); if (!el) return;
  const t = el.value;
  const dep = num('schatzDep');
  const [lbl, tag, st, desc] = SCHATZKER_DATA[t] || SCHATZKER_DATA.II;
  document.getElementById('schatzVal').textContent = `Schatzker ${lbl}`;
  document.getElementById('schatzTag').textContent = tag;
  document.getElementById('schatzDesc').textContent = desc;
  setBoxStatus('schatzRes', st);
  const depTxt = Number.isFinite(dep) && dep > 0 ? `, com degrau/afundamento articular estimado em ${fmt(dep, 1)} mm` : '';
  document.getElementById('schatzReport').textContent =
    `Fratura do platô tibial compatível com Schatzker ${lbl} (${tag.toLowerCase()})${depTxt}: ${desc.toLowerCase()}`;
  if (typeof renderExtraMskJointGuides === 'function') renderExtraMskJointGuides();
}
function resetMskSchatzker() {
  const e = document.getElementById('schatzType'); if (e) e.value = 'II';
  const d = document.getElementById('schatzDep'); if (d) d.value = '';
  calcMskSchatzker();
}

// =========================================================================
// 4. MÃO E PUNHO — Rádio Distal, Instabilidade Carpal (DISI/VISI) & Frykman/Escafoide
// =========================================================================
function calcMskWristRad() {
  if (!document.getElementById('wrInc')) return;
  const inc = num('wrInc'), tilt = num('wrTilt'), uln = num('wrUlnar');
  const parts = [], tags = [];
  let st = null;
  if (Number.isFinite(inc)) {
    const abn = inc < 15 || inc > 25;
    parts.push(`Inclinação radial de ${fmt(inc, 1)}° (${abn ? (inc < 15 ? 'reduzida — impactação radial' : 'aumentada') : 'normal: 15°–25°'}).`);
    tags.push(`Incl. ${fmt(inc, 0)}°`);
    st = abn ? 'warn' : (st || 'ok');
  }
  if (Number.isFinite(tilt)) {
    let cls = 'volar normal (10°–25°)';
    if (tilt < 0) { cls = `inclinação DORSAL patológica (${fmt(Math.abs(tilt), 1)}° dorsal — padrão Colles)`; st = 'danger'; }
    else if (tilt < 10) { cls = 'redução do tilt volar (< 10°)'; if (st !== 'danger') st = 'warn'; }
    else if (tilt > 25) { cls = 'tilt volar acentuado (> 25° — avaliar padrão Smith)'; if (st !== 'danger') st = 'warn'; }
    else if (!st) st = 'ok';
    parts.push(`Inclinação sagital distal do rádio de ${fmt(tilt, 1)}° (${cls}).`);
    tags.push(`Tilt ${fmt(tilt, 0)}°`);
  }
  if (Number.isFinite(uln)) {
    let cls = 'neutra (−2 a +2 mm)';
    if (uln > 2) { cls = 'positiva (> +2 mm — risco de impacto ulnocarpal)'; if (st !== 'danger') st = 'warn'; }
    else if (uln < -2) { cls = 'negativa (< −2 mm — associação com Kienböck)'; if (st !== 'danger') st = 'warn'; }
    else if (!st) st = 'ok';
    parts.push(`Variância ulnar de ${uln > 0 ? '+' : ''}${fmt(uln, 1)} mm (${cls}).`);
    tags.push(`Var. ${uln > 0 ? '+' : ''}${fmt(uln, 1)} mm`);
  }
  if (!parts.length) {
    document.getElementById('wrRadVal').textContent = '—';
    document.getElementById('wrRadTag').textContent = 'Aguardando medidas';
    document.getElementById('wrRadReport').textContent = 'Informe inclinação radial, tilt volar e/ou variância ulnar.';
    setBoxStatus('wrRadRes', null);
  } else {
    document.getElementById('wrRadVal').textContent = tags.join(' · ');
    document.getElementById('wrRadTag').textContent = st === 'danger' ? 'Angulação dorsal' : (st === 'warn' ? 'Alterado' : 'Normal');
    document.getElementById('wrRadReport').textContent = parts.join(' ');
    setBoxStatus('wrRadRes', st);
  }
  if (typeof renderExtraMskJointGuides === 'function') renderExtraMskJointGuides();
}
function resetMskWristRad() {
  ['wrInc', 'wrTilt', 'wrUlnar'].forEach(id => { const e = document.getElementById(id); if (e) e.value = ''; });
  calcMskWristRad();
}

function calcMskWristCarpal() {
  if (!document.getElementById('wrSlAng')) return;
  const sl = num('wrSlAng'), cl = num('wrClAng'), gap = num('wrSlGap');
  const parts = [], tags = [];
  let st = null;
  if (Number.isFinite(sl)) {
    let cls = 'normal (30°–60°)';
    if (sl > 60) { cls = 'aumentado (> 60° — padrão DISI / instabilidade dorsal)'; st = 'danger'; }
    else if (sl < 30) { cls = 'reduzido (< 30° — padrão VISI / instabilidade volar)'; st = 'danger'; }
    else st = 'ok';
    parts.push(`Ângulo escafolunar de ${fmt(sl, 1)}° (${cls}).`);
    tags.push(`SL ${fmt(sl, 0)}°`);
  }
  if (Number.isFinite(cl)) {
    const abn = cl > 20;
    parts.push(`Ângulo capitolunar de ${fmt(cl, 1)}° (${abn ? 'aumentado > 20° — instabilidade intercalar' : 'normal ≤ 20°'}).`);
    tags.push(`CL ${fmt(cl, 0)}°`);
    if (abn) st = 'danger'; else if (!st) st = 'ok';
  }
  if (Number.isFinite(gap)) {
    const abn = gap >= 3;
    parts.push(`Intervalo escafolunar de ${fmt(gap, 1)} mm (${abn ? 'alargado ≥ 3 mm — sinal de Terry-Thomas / lesão ligamento SL' : 'normal < 3 mm'}).`);
    tags.push(`Gap ${fmt(gap, 1)} mm`);
    if (abn) st = 'danger'; else if (!st) st = 'ok';
  }
  if (!parts.length) {
    document.getElementById('wrCarpalVal').textContent = '—';
    document.getElementById('wrCarpalTag').textContent = 'Aguardando medidas';
    document.getElementById('wrCarpalReport').textContent = 'Informe ângulo escafolunar, capitolunar e/ou intervalo escafolunar.';
    setBoxStatus('wrCarpalRes', null);
  } else {
    document.getElementById('wrCarpalVal').textContent = tags.join(' · ');
    document.getElementById('wrCarpalTag').textContent = st === 'danger' ? 'Instabilidade carpal' : 'Alinhamento normal';
    document.getElementById('wrCarpalReport').textContent = parts.join(' ');
    setBoxStatus('wrCarpalRes', st);
  }
  if (typeof renderExtraMskJointGuides === 'function') renderExtraMskJointGuides();
}
function resetMskWristCarpal() {
  ['wrSlAng', 'wrClAng', 'wrSlGap'].forEach(id => { const e = document.getElementById(id); if (e) e.value = ''; });
  calcMskWristCarpal();
}

function calcMskWristFrykman() {
  const fEl = document.getElementById('wrFryk');
  if (!fEl) return;
  const f = fEl.value;
  const side = (document.getElementById('wrFrykSide')?.value || '').trim();
  const fMap = {
    I:    ['Extra-articular sem estiloide ulnar', 'ok', 'Fratura extra-articular do rádio distal sem comprometimento da estiloide ulnar.'],
    II:   ['Extra-articular + estiloide ulnar', 'warn', 'Fratura extra-articular do rádio distal associada à fratura do processo estiloide da ulna.'],
    III:  ['Intra-articular radiocarpal', 'warn', 'Fratura do rádio distal com extensão à articulação radiocarpal, preservando a estiloide ulnar.'],
    IV:   ['Intra-articular radiocarpal + estiloide ulnar', 'warn', 'Fratura intra-articular radiocarpal do rádio distal associada à fratura da estiloide ulnar.'],
    V:    ['Intra-articular ARUD', 'warn', 'Fratura do rádio distal com extensão à articulação radioulnar distal (ARUD), sem estiloide ulnar.'],
    VI:   ['Intra-articular ARUD + estiloide ulnar', 'danger', 'Fratura do rádio distal com extensão à ARUD associada à fratura da estiloide ulnar (maior instabilidade).'],
    VII:  ['Intra-articular radiocarpal + ARUD', 'danger', 'Fratura complexa do rádio distal envolvendo as articulações radiocarpal e radioulnar distal.'],
    VIII: ['Intra-articular radiocarpal + ARUD + estiloide ulnar', 'danger', 'Fratura cominutiva/complexa comprometendo articulações radiocarpal, ARUD e processo estiloide ulnar.']
  };
  const [tag, st, desc] = fMap[f] || fMap.III;
  const sideTxt = side ? ` (${side})` : '';
  document.getElementById('wrFrykVal').textContent = `Frykman Tipo ${f}`;
  document.getElementById('wrFrykTag').textContent = tag;
  document.getElementById('wrFrykDesc').textContent = desc;
  setBoxStatus('wrFrykRes', st);
  document.getElementById('wrFrykReport').textContent =
    `Fratura do rádio distal${sideTxt} classificada como Frykman tipo ${f} (${tag.toLowerCase()}): ${desc.toLowerCase()}`;
  if (typeof renderAllMskGuides === 'function') renderAllMskGuides();
  if (typeof window.renderRealisticToraxExams === 'function') window.renderRealisticToraxExams();
  if (typeof window.renderRealisticPedExams === 'function') window.renderRealisticPedExams();
}
function resetMskWristFrykman() {
  const f = document.getElementById('wrFryk'); if (f) f.value = 'III';
  const s = document.getElementById('wrFrykSide'); if (s) s.value = '';
  calcMskWristFrykman();
}

function calcMskWristScaphoid() {
  const sEl = document.getElementById('wrScaph');
  if (!sEl) return;
  const s = sEl.value;
  const side = (document.getElementById('wrScaphSide')?.value || '').trim();
  const sMap = {
    dist:  ['Polo distal / tubérculo', 'Baixo risco NAV (~10%)', 'ok', 'Fratura no polo distal/tubérculo do escafoide (~10% dos casos), com vascularização preservada e baixo risco de necrose avascular.'],
    waist: ['Cintura (terço médio)', 'Risco moderado NAV (~30%)', 'warn', 'Fratura na cintura (terço médio) do escafoide (~70% dos casos), com risco moderado (~30%) de necrose avascular do polo proximal e pseudoartrose.'],
    prox:  ['Polo proximal', 'ALTO RISCO NAV (> 80–90%)', 'danger', 'Fratura do polo proximal do escafoide (~20% dos casos), associada a altíssimo risco (> 80–90%) de necrose avascular e pseudoartrose devido à irrigação retrógrada.']
  };
  const [lbl, tag, st, desc] = sMap[s] || sMap.waist;
  const sideTxt = side ? ` (${side})` : '';
  document.getElementById('wrScaphVal').textContent = `Escafoide — ${lbl}`;
  document.getElementById('wrScaphTag').textContent = tag;
  document.getElementById('wrScaphDesc').textContent = desc;
  setBoxStatus('wrScaphRes', st);
  document.getElementById('wrScaphReport').textContent =
    `Fratura do escafoide${sideTxt} acometendo ${lbl.toLowerCase()} — ${desc.toLowerCase()}`;
  if (typeof renderAllMskGuides === 'function') renderAllMskGuides();
  if (typeof window.renderRealisticToraxExams === 'function') window.renderRealisticToraxExams();
  if (typeof window.renderRealisticPedExams === 'function') window.renderRealisticPedExams();
}
function resetMskWristScaphoid() {
  const s = document.getElementById('wrScaph'); if (s) s.value = 'waist';
  const side = document.getElementById('wrScaphSide'); if (side) side.value = '';
  calcMskWristScaphoid();
}
function calcMskWristFx() { calcMskWristFrykman(); calcMskWristScaphoid(); }
function resetMskWristFx() { resetMskWristFrykman(); resetMskWristScaphoid(); }

// --- Separadores independentes para Coluna (Torg-Pavlov / Meyerding), Ombro (GT / Patte) e Pé (Hálux / Arco) ---
function calcMskTorgPavlov() {
  if (!document.getElementById('tpCanal')) return;
  const c = num('tpCanal'), b = num('tpCorpo');
  if (Number.isFinite(c) && Number.isFinite(b) && c > 0 && b > 0) {
    const r = c / b;
    const low = r < 0.80;
    document.getElementById('tpVal').textContent = fmt(r, 2);
    document.getElementById('tpTag').textContent = low ? 'Estenose (< 0,80)' : 'Normal (≥ 0,80)';
    setBoxStatus('tpRes', low ? 'warn' : 'ok');
    const rep = document.getElementById('tpReport');
    if (rep) rep.textContent = `Índice de Torg-Pavlov de ${fmt(r, 2)} (canal AP ${fmt(c, 1)} mm / corpo vertebral AP ${fmt(b, 1)} mm — ${low ? 'sugestivo de estenose constitucional do canal vertebral cervical' : 'dentro dos limites da normalidade'}).`;
  } else {
    document.getElementById('tpVal').textContent = '—';
    document.getElementById('tpTag').textContent = 'Normal ≥ 0,80';
    setBoxStatus('tpRes', null);
    const rep = document.getElementById('tpReport');
    if (rep) rep.textContent = 'Informe as medidas AP do canal e do corpo vertebral cervical.';
  }
  if (typeof renderAllMskGuides === 'function') renderAllMskGuides();
  if (typeof window.renderRealisticToraxExams === 'function') window.renderRealisticToraxExams();
  if (typeof window.renderRealisticPedExams === 'function') window.renderRealisticPedExams();
}
function resetMskTorgPavlov() {
  ['tpCanal', 'tpCorpo'].forEach(id => { const e = document.getElementById(id); if (e) e.value = ''; });
  calcMskTorgPavlov();
}

function calcMskMeyerdingOnly() {
  if (!document.getElementById('meySlip')) return;
  const s = num('meySlip'), pl = num('meyPlate');
  if (Number.isFinite(s) && Number.isFinite(pl) && s >= 0 && pl > 0) {
    const pct = (s / pl) * 100;
    let g = 'Grau I (< 25%)', st = 'ok';
    if (pct > 100) { g = 'Grau V (> 100% — espondiloptose)'; st = 'danger'; }
    else if (pct >= 75) { g = 'Grau IV (75–100%)'; st = 'danger'; }
    else if (pct >= 50) { g = 'Grau III (50–75%)'; st = 'danger'; }
    else if (pct >= 25) { g = 'Grau II (25–50%)'; st = 'warn'; }
    document.getElementById('meyVal').textContent = `${fmt(pct, 0)}%`;
    document.getElementById('meyTag').textContent = g;
    setBoxStatus('meyRes', st);
    const rep = document.getElementById('meyReport');
    if (rep) rep.textContent = `Espondilolistese com deslizamento anterior estimado em ${fmt(pct, 0)}% (${fmt(s, 1)} mm / platô ${fmt(pl, 1)} mm), compatível com Meyerding ${g}.`;
  } else {
    document.getElementById('meyVal').textContent = '—%';
    document.getElementById('meyTag').textContent = 'Graus I a V';
    setBoxStatus('meyRes', null);
    const rep = document.getElementById('meyReport');
    if (rep) rep.textContent = 'Informe o deslizamento anterior e o diâmetro AP do platô vertebral inferior.';
  }
  if (typeof renderAllMskGuides === 'function') renderAllMskGuides();
  if (typeof window.renderRealisticToraxExams === 'function') window.renderRealisticToraxExams();
  if (typeof window.renderRealisticPedExams === 'function') window.renderRealisticPedExams();
}
function resetMskMeyerdingOnly() {
  ['meySlip', 'meyPlate'].forEach(id => { const e = document.getElementById(id); if (e) e.value = ''; });
  calcMskMeyerdingOnly();
}

function calcMskShoulderGt() {
  if (!document.getElementById('shD')) return;
  const D = num('shD'), d = num('shLoss') || 0, hsi = num('shHsi');
  let st = null, val = '—', tag = 'GT = 0,83×D − d', desc = 'On-Track (HSI ≤ GT): sem engajamento. Off-Track (HSI > GT): lesão engajante (maior risco de recidiva).';
  let rep = 'Informe D, d e HSI para calcular o Glenoid Track.';
  if (Number.isFinite(D) && D > 0 && Number.isFinite(hsi) && hsi > 0) {
    const gt = 0.83 * D - d;
    const off = hsi > gt;
    val = `GT: ${fmt(gt, 1)} mm | HSI: ${fmt(hsi, 1)} mm`;
    tag = off ? 'OFF-TRACK (Engaging)' : 'ON-TRACK (Non-engaging)';
    st = off ? 'danger' : 'ok';
    desc = off ? 'Intervalo de Hill-Sachs maior que o Glenoid Track: lesão Off-track (maior risco de instabilidade/recidiva).' : 'Intervalo de Hill-Sachs menor ou igual ao Glenoid Track: lesão On-track.';
    rep = `Avaliação de instabilidade glenoumeral (Glenoid Track): GT estimado em ${fmt(gt, 1)} mm (D = ${fmt(D, 1)} mm; perda óssea anterior = ${fmt(d, 1)} mm) e intervalo de Hill-Sachs de ${fmt(hsi, 1)} mm — lesão ${off ? 'OFF-TRACK (engajante)' : 'ON-TRACK (não engajante)'}.`;
  }
  document.getElementById('shVal').textContent = val;
  document.getElementById('shTag').textContent = tag;
  document.getElementById('shDesc').textContent = desc;
  setBoxStatus('shRes', st);
  document.getElementById('shReport').textContent = rep;
  if (typeof renderAllMskGuides === 'function') renderAllMskGuides();
  if (typeof window.renderRealisticToraxExams === 'function') window.renderRealisticToraxExams();
  if (typeof window.renderRealisticPedExams === 'function') window.renderRealisticPedExams();
}
function resetMskShoulderGt() {
  ['shD', 'shLoss', 'shHsi'].forEach(id => { const e = document.getElementById(id); if (e) e.value = ''; });
  calcMskShoulderGt();
}

function calcMskShoulderPatte() {
  const el = document.getElementById('shPatte');
  if (!el) return;
  const g = parseInt(el.value, 10) || 2;
  const tend = (document.getElementById('shPatteTendon')?.value || '').trim();
  const map = {
    1: ['Grau 1', 'Próximo à inserção', 'ok', 'Coto tendíneo localizado próximo à inserção óssea no tubérculo maior (retração mínima).'],
    2: ['Grau 2', 'Nível da cabeça umeral', 'warn', 'Coto tendíneo retraído até o nível da superfície articular da cabeça umeral (retração moderada).'],
    3: ['Grau 3', 'Nível da glenoide', 'danger', 'Coto tendíneo retraído medialmente até o nível da cavidade glenoide (retração acentuada).']
  };
  const [lbl, tag, st, desc] = map[g] || map[2];
  const tendTxt = tend ? ` (${tend})` : ' do tendão do supraespinal';
  document.getElementById('patteVal').textContent = `Patte ${lbl}`;
  document.getElementById('patteTag').textContent = tag;
  document.getElementById('patteDesc').textContent = desc;
  setBoxStatus('patteRes', st);
  document.getElementById('patteReport').textContent =
    `Retração tendínea${tendTxt} classificada como Patte ${lbl.toLowerCase()} (${tag.toLowerCase()}): ${desc.toLowerCase()}`;
  if (typeof renderAllMskGuides === 'function') renderAllMskGuides();
  if (typeof window.renderRealisticToraxExams === 'function') window.renderRealisticToraxExams();
  if (typeof window.renderRealisticPedExams === 'function') window.renderRealisticPedExams();
}
function resetMskShoulderPatte() {
  const e = document.getElementById('shPatte'); if (e) e.value = '2';
  const t = document.getElementById('shPatteTendon'); if (t) t.value = '';
  calcMskShoulderPatte();
}

function calcMskFootHallux() {
  if (!document.getElementById('ftHva')) return;
  const hva = num('ftHva'), ima = num('ftIma');
  const parts = [], vals = [];
  let st = 'ok';
  if (Number.isFinite(hva)) {
    const cls = hva < 15 ? 'normal (< 15°)' : (hva <= 20 ? 'hálux valgo leve (15°–20°)' : (hva <= 40 ? 'hálux valgo moderado (20°–40°)' : 'hálux valgo grave (> 40°)'));
    if (hva >= 15) st = hva > 40 ? 'danger' : 'warn';
    vals.push(`HVA ${fmt(hva, 0)}°`);
    parts.push(`Ângulo de hálux valgo (HVA) de ${fmt(hva, 0)}° (${cls}).`);
  }
  if (Number.isFinite(ima)) {
    const cls = ima < 9 ? 'normal (< 9°)' : (ima <= 13 ? 'aumentado leve (9°–13°)' : (ima <= 16 ? 'moderado (> 13°–16°)' : 'acentuado (> 16°)'));
    if (ima >= 9 && st === 'ok') st = 'warn';
    if (ima > 16) st = 'danger';
    vals.push(`IMA ${fmt(ima, 0)}°`);
    parts.push(`Ângulo intermetatarsal 1º–2º (IMA) de ${fmt(ima, 0)}° (${cls}).`);
  }
  document.getElementById('halluxVal').textContent = vals.length ? vals.join(' · ') : '—';
  document.getElementById('halluxTag').textContent = vals.length ? (st === 'danger' ? 'Deformidade acentuada' : (st === 'warn' ? 'Hálux valgo' : 'Normal')) : 'HVA < 15° | IMA < 9°';
  setBoxStatus('halluxRes', vals.length ? st : null);
  document.getElementById('halluxReport').textContent = parts.length ? parts.join(' ') : 'Informe os ângulos HVA e/ou IMA no RX AP com carga.';
  if (typeof renderAllMskGuides === 'function') renderAllMskGuides();
  if (typeof window.renderRealisticToraxExams === 'function') window.renderRealisticToraxExams();
  if (typeof window.renderRealisticPedExams === 'function') window.renderRealisticPedExams();
}
function resetMskFootHallux() {
  ['ftHva', 'ftIma'].forEach(id => { const e = document.getElementById(id); if (e) e.value = ''; });
  calcMskFootHallux();
}

function calcMskFootArch() {
  if (!document.getElementById('ftMeary')) return;
  const meary = num('ftMeary'), pitch = num('ftPitch');
  const parts = [], vals = [];
  let st = 'ok';
  if (Number.isFinite(meary)) {
    const cls = Math.abs(meary) <= 4 ? 'normal (−4° a +4°)' : (meary < -4 ? 'reduzido / sugestivo de pé plano' : 'aumentado / sugestivo de pé cavo');
    if (Math.abs(meary) > 4) st = Math.abs(meary) > 15 ? 'danger' : 'warn';
    vals.push(`Meary ${fmt(meary, 0)}°`);
    parts.push(`Ângulo talo-1º metatarso (Meary) de ${fmt(meary, 0)}° (${cls}).`);
  }
  if (Number.isFinite(pitch)) {
    const cls = pitch < 20 ? 'reduzido (< 20° — pé plano)' : (pitch <= 30 ? 'normal (20°–30°)' : 'aumentado (> 30° — pé cavo)');
    if ((pitch < 20 || pitch > 30) && st === 'ok') st = 'warn';
    vals.push(`Pitch ${fmt(pitch, 0)}°`);
    parts.push(`Ângulo de inclinação do calcâneo (pitch) de ${fmt(pitch, 0)}° (${cls}).`);
  }
  document.getElementById('archVal').textContent = vals.length ? vals.join(' · ') : '—';
  document.getElementById('archTag').textContent = vals.length ? (st === 'ok' ? 'Arco preservado' : 'Alteração do arco plantar') : 'Meary ±4° | Pitch 20–30°';
  setBoxStatus('archRes', vals.length ? st : null);
  document.getElementById('archReport').textContent = parts.length ? parts.join(' ') : 'Informe os ângulos de Meary e/ou Pitch calcâneo no RX Perfil com carga.';
  if (typeof renderAllMskGuides === 'function') renderAllMskGuides();
  if (typeof window.renderRealisticToraxExams === 'function') window.renderRealisticToraxExams();
  if (typeof window.renderRealisticPedExams === 'function') window.renderRealisticPedExams();
}
function resetMskFootArch() {
  ['ftMeary', 'ftPitch'].forEach(id => { const e = document.getElementById(id); if (e) e.value = ''; });
  calcMskFootArch();
}

// =========================================================================
// 5. OMBRO — Goutallier & Neer
// =========================================================================
const GOUT_DATA = {
  0: ['Grau 0', 'Músculo normal', 'ok', 'Ventre muscular completamente normal, sem infiltração gordurosa.'],
  1: ['Grau 1', 'Estrias discretas', 'ok', 'Algumas estrias gordurosas discretas no ventre muscular.'],
  2: ['Grau 2', 'Músculo > Gordura', 'warn', 'Infiltração gordurosa moderada, porém ainda com predomínio de tecido muscular (< 50% gordura).'],
  3: ['Grau 3', 'Músculo = Gordura', 'danger', 'Infiltração gordurosa acentuada com proporção equivalente de gordura e músculo (~50% — prognóstico cirúrgico reservado).'],
  4: ['Grau 4', 'Gordura > Músculo', 'danger', 'Lipossubstituição grave com predomínio de gordura (> 50%) — alta taxa de re-rotura após reparo.']
};
function calcMskGoutallier() {
  const mEl = document.getElementById('goutMuscle'), gEl = document.getElementById('goutGrade');
  if (!mEl || !gEl) return;
  const musc = mEl.value;
  const g = parseInt(gEl.value, 10) || 0;
  const [lbl, tag, st, desc] = GOUT_DATA[g] || GOUT_DATA[2];
  document.getElementById('goutVal').textContent = `Goutallier ${lbl}`;
  document.getElementById('goutTag').textContent = tag;
  document.getElementById('goutDesc').textContent = desc;
  setBoxStatus('goutRes', st);
  document.getElementById('goutReport').textContent =
    `Ventre muscular do ${musc} com lipossubstituição classificada como Goutallier ${lbl} (${tag.toLowerCase()}): ${desc.toLowerCase()}`;
  if (typeof renderExtraMskJointGuides === 'function') renderExtraMskJointGuides();
}
function resetMskGoutallier() {
  const m = document.getElementById('goutMuscle'); if (m) m.value = 'supraespinal';
  const g = document.getElementById('goutGrade'); if (g) g.value = '2';
  calcMskGoutallier();
}

const NEER_DATA = {
  1: ['1 Parte', 'Sem desvio significativo', 'ok', 'Nenhum dos 4 segmentos anatômicos (cabeça/colo anatômico, tubérculo maior, tubérculo menor, diáfise) apresenta desvio > 1 cm ou angulação > 45°.'],
  2: ['2 Partes', '1 segmento desviado', 'warn', 'Desvio significativo (> 1 cm ou > 45°) de 1 segmento (habitualmente colo cirúrgico ou tubérculo maior).'],
  3: ['3 Partes', '2 segmentos desviados', 'danger', 'Desvio significativo de 2 segmentos (ex.: colo cirúrgico + tubérculo maior ou menor), com instabilidade rotacional.'],
  4: ['4 Partes', '3–4 segmentos desviados', 'danger', 'Cominuição grave com desvio de 3 ou 4 segmentos e alto risco de necrose avascular (NAV) da cabeça umeral.']
};
function calcMskNeer() {
  const el = document.getElementById('neerParts'); if (!el) return;
  const p = parseInt(el.value, 10) || 2;
  const note = (document.getElementById('neerNote')?.value || '').trim();
  const [lbl, tag, st, desc] = NEER_DATA[p] || NEER_DATA[2];
  document.getElementById('neerVal').textContent = `Neer ${lbl}`;
  document.getElementById('neerTag').textContent = tag;
  document.getElementById('neerDesc').textContent = desc;
  setBoxStatus('neerRes', st);
  const noteTxt = note ? ` (${note})` : '';
  document.getElementById('neerReport').textContent =
    `Fratura do úmero proximal${noteTxt} classificada como Neer em ${lbl.toLowerCase()} (${tag.toLowerCase()}): ${desc.toLowerCase()}`;
  if (typeof renderExtraMskJointGuides === 'function') renderExtraMskJointGuides();
}
function resetMskNeer() {
  const e = document.getElementById('neerParts'); if (e) e.value = '2';
  const n = document.getElementById('neerNote'); if (n) n.value = '';
  calcMskNeer();
}

// =========================================================================
// 6. QUADRIL — Tönnis & Colo-Diafisário (NSA) + Osteonecrose (Ficat-Arlet)
// =========================================================================
function calcMskHipAngles() {
  if (!document.getElementById('hipTonnis')) return;
  const ton = num('hipTonnis'), nsa = num('hipNsa');
  const parts = [], tags = [];
  let st = null;
  if (Number.isFinite(ton)) {
    let cls = 'normal (0°–10°)';
    if (ton > 10) { cls = 'aumentado (> 10° — displasia acetabular)'; st = 'danger'; }
    else if (ton < 0) { cls = 'negativo (< 0° — sobrecobertura acetabular / Pincer)'; st = 'warn'; }
    else st = 'ok';
    parts.push(`Ângulo de Tönnis (obliquidade do teto acetabular) de ${fmt(ton, 1)}° (${cls}).`);
    tags.push(`Tönnis ${fmt(ton, 1)}°`);
  }
  if (Number.isFinite(nsa)) {
    let cls = 'normal (120°–135°)';
    if (nsa < 120) { cls = 'reduzido (< 120° — coxa vara)'; if (st !== 'danger') st = 'warn'; }
    else if (nsa > 135) { cls = 'aumentado (> 135° — coxa valga)'; if (st !== 'danger') st = 'warn'; }
    else if (!st) st = 'ok';
    parts.push(`Ângulo colo-diafisário (NSA) de ${fmt(nsa, 1)}° (${cls}).`);
    tags.push(`NSA ${fmt(nsa, 0)}°`);
  }
  if (!parts.length) {
    document.getElementById('hipAngVal').textContent = '—';
    document.getElementById('hipAngTag').textContent = 'Aguardando medidas';
    document.getElementById('hipAngReport').textContent = 'Informe o ângulo de Tönnis e/ou o ângulo colo-diafisário.';
    setBoxStatus('hipAngRes', null);
  } else {
    document.getElementById('hipAngVal').textContent = tags.join(' · ');
    document.getElementById('hipAngTag').textContent = st === 'ok' ? 'Normal' : 'Alterado';
    document.getElementById('hipAngReport').textContent = parts.join(' ');
    setBoxStatus('hipAngRes', st);
  }
  if (typeof renderExtraMskJointGuides === 'function') renderExtraMskJointGuides();
}
function resetMskHipAngles() {
  ['hipTonnis', 'hipNsa'].forEach(id => { const e = document.getElementById(id); if (e) e.value = ''; });
  calcMskHipAngles();
}

const AVN_DATA = {
  I:   ['Estágio I', 'RX normal · RM positiva', 'warn', 'Radiografia normal; RM evidencia linha geográfica hipointensa em T1 e sinal da "dupla linha" em T2, com preservação da esfericidade cefálica.'],
  II:  ['Estágio II', 'Esclerose/cistos · sem colapso', 'warn', 'Áreas de esclerose e cistos subcondrais na cabeça femoral visíveis na RX/TC/RM, ainda com esfericidade preservada (sem sinal do crescente).'],
  III: ['Estágio III', 'Sinal do crescente / colapso', 'danger', 'Fratura subcondral ("sinal do crescente") e/ou achatamento/colapso da superfície articular da cabeça femoral, ainda com espaço articular relativamente preservado.'],
  IV:  ['Estágio IV', 'Colapso + osteoartrite', 'danger', 'Colapso avançado da cabeça femoral associado à osteoartrite secundária (estreitamento do espaço articular e alterações degenerativas acetabulares).']
};
function calcMskHipAvn() {
  const el = document.getElementById('avnStage'); if (!el) return;
  const s = el.value;
  const side = (document.getElementById('avnSide')?.value || '').trim();
  const [lbl, tag, st, desc] = AVN_DATA[s] || AVN_DATA.II;
  document.getElementById('avnVal').textContent = `Ficat-Arlet ${lbl}`;
  document.getElementById('avnTag').textContent = tag;
  document.getElementById('avnDesc').textContent = desc;
  setBoxStatus('avnRes', st);
  const sideTxt = side ? ` (${side})` : '';
  document.getElementById('avnReport').textContent =
    `Osteonecrose da cabeça femoral${sideTxt} compatível com estágio ${s} de Ficat-Arlet (${tag.toLowerCase()}): ${desc.toLowerCase()}`;
  if (typeof renderExtraMskJointGuides === 'function') renderExtraMskJointGuides();
}
function resetMskHipAvn() {
  const e = document.getElementById('avnStage'); if (e) e.value = 'II';
  const s = document.getElementById('avnSide'); if (s) s.value = '';
  calcMskHipAvn();
}

// =========================================================================
// 7. TORNOZELO E PÉ — Danis-Weber (A, B, C) & Sindesmose
// =========================================================================
const WEBER_DATA = {
  A: ['Tipo A', 'Infrassindesmal', 'ok', 'Traço de fratura fibular distal ao nível da sindesmose tibiofibular (sindesmose e membrana interóssea íntegras).'],
  B: ['Tipo B', 'Transsindesmal', 'warn', 'Traço oblíquo/espiralado na fíbula distal ao nível da sindesmose (~50% de associação com lesão sindesmal).'],
  C: ['Tipo C', 'Suprassindesmal', 'danger', 'Traço fibular proximal à sindesmose — implica rotura da sindesmose e membrana interóssea (avaliar fratura proximal de Maisonneuve).']
};
function calcMskWeber() {
  const el = document.getElementById('weberType'); if (!el) return;
  const t = el.value;
  const tfc = num('weberTfc');
  const [lbl, tag, baseSt, desc] = WEBER_DATA[t] || WEBER_DATA.B;
  let st = baseSt;
  let tfcTxt = '';
  if (Number.isFinite(tfc) && tfc > 0) {
    const abn = tfc >= 6;
    tfcTxt = ` Espaço claro tibiofibular de ${fmt(tfc, 1)} mm (${abn ? 'alargado ≥ 6 mm — lesão sindesmal' : 'normal < 6 mm'}).`;
    if (abn) st = 'danger';
  }
  document.getElementById('weberVal').textContent = `Danis-Weber ${lbl}`;
  document.getElementById('weberTag').textContent = tag;
  document.getElementById('weberDesc').textContent = desc + tfcTxt;
  setBoxStatus('weberRes', st);
  document.getElementById('weberReport').textContent =
    `Fratura do maléolo lateral classificada como Danis-Weber ${lbl} (${tag.toLowerCase()}): ${desc.toLowerCase()}${tfcTxt}`;
  if (typeof renderExtraMskJointGuides === 'function') renderExtraMskJointGuides();
}
function resetMskWeber() {
  const e = document.getElementById('weberType'); if (e) e.value = 'B';
  const t = document.getElementById('weberTfc'); if (t) t.value = '';
  calcMskWeber();
}

// =========================================================================
// ESQUEMAS PACS DEDICADOS PARA TODAS AS NOVAS SUB-ABAS MSK (14 ESQUEMAS)
// =========================================================================
function renderExtraMskJointGuides() {
  if (typeof window.renderRealisticMskExams === 'function') {
    window.renderRealisticMskExams();
    return;
  }
  if (typeof paintMskViewport !== 'function') return;

  // 1. Pfirrmann (Coluna)
  if (document.getElementById('mskPfirrmannSvg')) {
    const g = parseInt(document.getElementById('pfirrGrade')?.value || '3', 10);
    const discH = [18, 18, 15, 11, 5][g - 1];
    const discFill = ['#e2e8f0', '#cbd5e1', '#64748b', '#334155', '#1e293b'][g - 1];
    const col = g <= 2 ? '#10b981' : (g <= 4 ? '#f59e0b' : '#ef4444');
    const yMid = 84;
    const body = `
      <rect x="64" y="${(yMid - discH/2 - 44).toFixed(1)}" width="76" height="42" rx="6" fill="url(#mbone_mskPfirrmann)" stroke="#94a3b8" stroke-width="1.3"/>
      <rect x="68" y="${(yMid - discH/2).toFixed(1)}" width="68" height="${discH}" rx="${Math.min(6, discH/2)}" fill="${discFill}" stroke="${col}" stroke-width="1.8"/>
      ${g === 2 ? `<line x1="76" y1="${yMid}" x2="128" y2="${yMid}" stroke="#1e293b" stroke-width="2.2"/>` : ''}
      <rect x="64" y="${(yMid + discH/2 + 2).toFixed(1)}" width="76" height="42" rx="6" fill="url(#mbone_mskPfirrmann)" stroke="#94a3b8" stroke-width="1.3"/>
      <!-- Canal vertebral posterior com liquor claro T2 -->
      <rect x="148" y="24" width="22" height="120" rx="4" fill="#cbd5e1" opacity="0.22" stroke="#64748b" stroke-width="1"/>
      <text x="192" y="${yMid + 3}" text-anchor="middle" fill="${col}" font-size="8.5" font-family="monospace" font-weight="700">Grau ${['I','II','III','IV','V'][g-1]}</text>
    `;
    paintMskViewport('mskPfirrmann', `RM SAGITAL T2 · PFIRRMANN ${['I','II','III','IV','V'][g-1]}`, body,
      [`Grau: <b>${['I','II','III','IV','V'][g-1]}</b>`, `Sinal T2: <b>${g<=2?'Alto':(g===3?'Intermediário':'Baixo')}</b>`],
      ['<strong>Avaliar em Sagital T2:</strong> intensidade de sinal do núcleo pulposo, distinção núcleo-ânulo e altura do espaço discal.']
    );
  }

  // 2. Mason (Cotovelo)
  if (document.getElementById('mskMasonSvg')) {
    const t = document.getElementById('masonType')?.value || 'II';
    const col = t === 'I' ? '#10b981' : (t === 'II' ? '#f59e0b' : '#ef4444');
    const dispX = t === 'I' ? 0 : (t === 'II' ? 6 : 11);
    const luxY = t === 'IV' ? 14 : 0;
    const body = `
      <!-- Umero distal / capitulo -->
      <path d="M58,18 L128,18 L124,62 C118,74 70,74 64,62 Z" fill="url(#mbone_mskMason)" stroke="#cbd5e1" stroke-width="1.4"/>
      <circle cx="80" cy="64" r="14" fill="#475569" stroke="#cbd5e1" stroke-width="1.2"/>
      <!-- Ulna / olecrano -->
      <path d="M108,74 L148,74 L142,150 L114,150 Z" fill="#334155" stroke="#94a3b8" stroke-width="1.2"/>
      <!-- Cabeca do radio + fragmento -->
      <g transform="translate(0,${luxY})">
        <path d="M68,94 L98,94 L94,150 L72,150 Z" fill="url(#mbone_mskMason)" stroke="#cbd5e1" stroke-width="1.3"/>
        <rect x="64" y="80" width="24" height="14" rx="3" fill="#64748b" stroke="#e2e8f0" stroke-width="1.4"/>
        <rect x="${88 + dispX}" y="${80 + (t==='I'?0:3)}" width="14" height="14" rx="2" fill="#475569" stroke="${col}" stroke-width="1.8"/>
        <line x1="88" y1="80" x2="86" y2="96" stroke="${col}" stroke-width="2"/>
        ${(t === 'III' || t === 'IV') ? `<line x1="74" y1="80" x2="78" y2="95" stroke="#ef4444" stroke-width="1.8"/><line x1="65" y1="88" x2="96" y2="87" stroke="#ef4444" stroke-width="1.4"/>` : ''}
      </g>
      <text x="188" y="88" text-anchor="middle" fill="${col}" font-size="8.5" font-family="monospace" font-weight="700">MASON ${t}</text>
      ${t === 'IV' ? `<text x="188" y="102" text-anchor="middle" fill="#fca5a5" font-size="7" font-family="monospace">+ LUXAÇÃO</text>` : ''}
    `;
    paintMskViewport('mskMason', `RX/TC COTOVELO · MASON ${t}`, body,
      [`Tipo: <b>Mason ${t}</b>`, `Critério: <b>${t==='I'?'< 2 mm':(t==='II'?'≥ 2 mm':(t==='III'?'Cominutiva':'Luxação'))}</b>`],
      ['<strong>I:</strong> sem desvio (&lt; 2 mm) | <strong>II:</strong> parcial com desvio ≥ 2 mm | <strong>III:</strong> cominutiva | <strong>IV:</strong> associada à luxação.']
    );
  }

  // 3. Elbow Align (Carrying Angle + RCL + Fat Pad)
  if (document.getElementById('mskElbowAlignSvg')) {
    const rcl = document.getElementById('elbRcl')?.value || 'normal';
    const fat = document.getElementById('elbFat')?.value || 'none';
    const rclCol = rcl === 'lux' ? '#ef4444' : '#10b981';
    const body = `
      <!-- Perfil 90° esquematico: umero + radio + ulna -->
      <path d="M74,18 L104,18 L104,88 C104,104 74,104 74,88 Z" fill="url(#mbone_mskElbowAlign)" stroke="#cbd5e1" stroke-width="1.4"/>
      <circle cx="94" cy="96" r="13" fill="#475569" stroke="#e2e8f0" stroke-width="1.3"/>
      <!-- Ulna -->
      <path d="M72,114 C62,114 62,134 80,136 L196,136 L196,118 L92,118 Z" fill="#334155" stroke="#94a3b8" stroke-width="1.2"/>
      <!-- Radio (deslocado se lux) -->
      <rect x="116" y="${rcl === 'lux' ? 70 : 88}" width="80" height="16" rx="4" fill="url(#mbone_mskElbowAlign)" stroke="#cbd5e1" stroke-width="1.3"/>
      <!-- Linha radiocapitelar -->
      <line x1="80" y1="${rcl === 'lux' ? 78 : 96}" x2="206" y2="${rcl === 'lux' ? 78 : 96}" stroke="${rclCol}" stroke-width="1.8" stroke-dasharray="4 2"/>
      <!-- Coxim anterior (sinal da vela) -->
      ${fat !== 'none' ? `<path d="M104,54 L124,78 L104,82 Z" fill="rgba(245,158,11,0.55)" stroke="#f59e0b" stroke-width="1.4"/>` : ''}
      <!-- Coxim posterior -->
      ${fat === 'post' ? `<path d="M74,60 L56,84 L74,88 Z" fill="rgba(239,68,68,0.62)" stroke="#ef4444" stroke-width="1.5"/>` : ''}
      <text x="156" y="42" fill="${rclCol}" font-size="7.2" font-family="monospace" font-weight="700">Linha Radiocapitelar</text>
      ${fat === 'post' ? `<text x="34" y="76" fill="#fca5a5" font-size="6.8" font-family="monospace">Coxim Post.</text>` : ''}
    `;
    paintMskViewport('mskElbowAlign', 'RX PERFIL 90° · RCL & COXINS', body,
      [`RCL: <b>${rcl === 'lux' ? 'Alterada' : 'Normal'}</b>`, `Coxim: <b>${fat === 'post' ? 'Posterior +' : (fat === 'ant' ? 'Vela ant.' : 'Normal')}</b>`],
      ['<strong>Linha radiocapitelar:</strong> o eixo central do colo do rádio deve cruzar o centro do capítulo em TODAS as incidências.',
       '<strong>Coxim posterior visível:</strong> sempre patológico no perfil 90° — pesquisar fratura oculta (cabeça do rádio no adulto / supracondiliana na criança).']
    );
  }

  // 4. Elbow MRI (Epicondilite / Biceps)
  if (document.getElementById('mskElbowMriSvg')) {
    const t = document.getElementById('elbTendon')?.value || 'ext';
    const g = document.getElementById('elbGrade')?.value || 'part_low';
    const col = g === 'tend' ? '#10b981' : (g === 'part_low' ? '#f59e0b' : '#ef4444');
    const lx = t === 'ext' ? 68 : (t === 'flex' ? 176 : 112);
    const ly = t === 'biceps' ? 124 : 78;
    const body = `
      <!-- Umero coronal -->
      <path d="M96,18 L148,18 L168,74 C150,86 94,86 76,74 Z" fill="#334155" stroke="#94a3b8" stroke-width="1.4"/>
      <!-- Radio (lat) e Ulna (med) -->
      <path d="M78,94 L112,94 L108,150 L82,150 Z" fill="#334155" stroke="#94a3b8" stroke-width="1.3"/>
      <path d="M126,90 L164,90 L160,150 L130,150 Z" fill="#334155" stroke="#94a3b8" stroke-width="1.3"/>
      <!-- Tendoes -->
      <path d="M76,72 L64,116" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>
      <path d="M168,72 L180,116" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>
      <!-- Lesao hiperintensa T2 FS -->
      <circle cx="${lx}" cy="${ly}" r="${g === 'full' ? 12 : (g === 'part_high' ? 9 : 6.5)}" fill="${col}" opacity="0.45" stroke="${col}" stroke-width="1.8"/>
      <text x="40" y="64" fill="#94a3b8" font-size="6.8" font-family="monospace">Epic. Lat</text>
      <text x="180" y="64" fill="#94a3b8" font-size="6.8" font-family="monospace">Epic. Med</text>
    `;
    paintMskViewport('mskElbowMri', 'RM CORONAL T2 FS · TENDÕES', body,
      [`Estrutura: <b>${t==='ext'?'Extensor':(t==='flex'?'Flexor':'Bíceps distal')}</b>`, `Grau: <b>${g==='full'?'Completa':(g==='part_high'?'>50%':(g==='part_low'?'<50%':'Tendinopatia'))}</b>`],
      ['<strong>Epicôndilo lateral:</strong> origem do tendão extensor comum (ECRB mais acometido). <strong>Bíceps distal:</strong> melhor avaliado em posição FABS na tuberosidade radial.']
    );
  }

  // 5. Outerbridge (Joelho Cartilagem)
  if (document.getElementById('mskOuterbridgeSvg')) {
    const g = parseInt(document.getElementById('outGrade')?.value || '2', 10);
    const col = g === 1 ? '#10b981' : (g <= 3 ? '#f59e0b' : '#ef4444');
    let defect = '';
    if (g === 1) defect = `<ellipse cx="122" cy="84" rx="22" ry="7" fill="#38bdf8" opacity="0.45"/>`;
    if (g === 2) defect = `<path d="M108,74 L122,86 L136,74 Z" fill="#0b1120" stroke="${col}" stroke-width="1.6"/>`;
    if (g === 3) defect = `<path d="M104,74 L122,98 L140,74 Z" fill="#0b1120" stroke="${col}" stroke-width="1.8"/>`;
    if (g === 4) defect = `<path d="M100,74 L112,104 L132,104 L144,74 Z" fill="#0b1120" stroke="#ef4444" stroke-width="2"/><ellipse cx="122" cy="116" rx="26" ry="10" fill="rgba(239,68,68,0.45)"/>`;
    const body = `
      <!-- Osso subcondral -->
      <rect x="28" y="104" width="188" height="44" rx="6" fill="url(#mbone_mskOuterbridge)" stroke="#94a3b8" stroke-width="1.4"/>
      <!-- Camada de cartilagem -->
      <rect x="28" y="74" width="188" height="30" rx="4" fill="#64748b" opacity="0.65" stroke="#cbd5e1" stroke-width="1.2"/>
      ${defect}
      <text x="122" y="132" text-anchor="middle" fill="#e2e8f0" font-size="7.5" font-family="monospace">OSSO SUBCONDRAL</text>
      <text x="122" y="54" text-anchor="middle" fill="${col}" font-size="8.5" font-family="monospace" font-weight="700">OUTERBRIDGE GRAU ${['I','II','III','IV'][g-1]}</text>
    `;
    paintMskViewport('mskOuterbridge', `RM DP FS · OUTERBRIDGE ${['I','II','III','IV'][g-1]}`, body,
      [`Grau: <b>Outerbridge ${['I','II','III','IV'][g-1]}</b>`],
      ['<strong>I:</strong> edema sem fissura | <strong>II:</strong> fissura &lt; 50% | <strong>III:</strong> erosão &gt; 50% | <strong>IV:</strong> defeito total expondo osso subcondral (+ edema reacional).']
    );
  }

  // 6. Schatzker (Platô Tibial)
  if (document.getElementById('mskSchatzkerSvg')) {
    const t = document.getElementById('schatzType')?.value || 'II';
    const col = ['I','II','III'].includes(t) ? '#f59e0b' : '#ef4444';
    let fx = '';
    if (t === 'I')   fx = `<path d="M90,46 L68,108" stroke="${col}" stroke-width="2.4" fill="none"/>`;
    if (t === 'II')  fx = `<path d="M96,46 L70,108" stroke="${col}" stroke-width="2.4" fill="none"/><rect x="74" y="54" width="18" height="10" fill="rgba(245,158,11,0.5)" stroke="${col}" stroke-width="1.5"/>`;
    if (t === 'III') fx = `<rect x="78" y="55" width="22" height="11" fill="rgba(245,158,11,0.55)" stroke="${col}" stroke-width="1.8"/>`;
    if (t === 'IV')  fx = `<path d="M138,46 L168,112" stroke="#ef4444" stroke-width="2.5" fill="none"/>`;
    if (t === 'V')   fx = `<path d="M96,46 L72,108 M146,46 L170,108" stroke="#ef4444" stroke-width="2.4" fill="none"/>`;
    if (t === 'VI')  fx = `<path d="M96,46 L72,104 M146,46 L170,104 M78,116 L166,116" stroke="#ef4444" stroke-width="2.4" fill="none"/>`;
    const body = `
      <!-- Tibia proximal AP (Lateral esquerda, Medial direita) -->
      <path d="M62,48 L182,48 C184,74 166,94 156,114 L152,152 L92,152 L88,114 C78,94 60,74 62,48 Z" fill="url(#mbone_mskSchatzker)" stroke="#cbd5e1" stroke-width="1.6"/>
      <!-- Fibula lateral -->
      <path d="M40,68 L56,68 L54,152 L42,152 Z" fill="#334155" stroke="#94a3b8" stroke-width="1.2"/>
      ${fx}
      <text x="50" y="34" fill="#94a3b8" font-size="7" font-family="monospace">LAT</text>
      <text x="176" y="34" fill="#94a3b8" font-size="7" font-family="monospace">MED</text>
      <text x="122" y="140" text-anchor="middle" fill="${col}" font-size="8.2" font-family="monospace" font-weight="700">SCHATZKER ${t}</text>
    `;
    paintMskViewport('mskSchatzker', `RX/TC JOELHO · SCHATZKER ${t}`, body,
      [`Tipo: <b>Schatzker ${t}</b>`],
      ['<strong>I–III:</strong> platô lateral (I cisalhamento, II cisalhamento + depressão, III depressão pura). <strong>IV:</strong> medial. <strong>V:</strong> bicondilar. <strong>VI:</strong> dissociação metáfise-diáfise.']
    );
  }

  // 7. Wrist Radial Morphometry (PA + Perfil)
  if (document.getElementById('mskWristRadSvg')) {
    const tilt = num('wrTilt');
    const dorsal = Number.isFinite(tilt) && tilt < 0;
    const body = `
      <!-- PA a esquerda: Radio + Ulna -->
      <path d="M36,148 L36,68 L84,82 L84,148 Z" fill="url(#mbone_mskWristRad)" stroke="#cbd5e1" stroke-width="1.4"/>
      <path d="M92,148 L92,84 L112,84 L112,148 Z" fill="#334155" stroke="#94a3b8" stroke-width="1.2"/>
      <line x1="36" y1="68" x2="88" y2="83" stroke="#38bdf8" stroke-width="1.8"/>
      <line x1="30" y1="82" x2="116" y2="82" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 2"/>
      <text x="72" y="54" text-anchor="middle" fill="#38bdf8" font-size="6.8" font-family="monospace">PA: Incl. 15-25°</text>
      <!-- Perfil a direita: Tilt volar vs dorsal -->
      <line x1="126" y1="22" x2="126" y2="152" stroke="#1e293b" stroke-width="1"/>
      <path d="M164,148 L164,${dorsal ? 84 : 70} L204,${dorsal ? 68 : 84} L204,148 Z" fill="url(#mbone_mskWristRad)" stroke="#cbd5e1" stroke-width="1.4"/>
      <line x1="158" y1="${dorsal ? 84 : 70}" x2="210" y2="${dorsal ? 68 : 84}" stroke="${dorsal ? '#ef4444' : '#10b981'}" stroke-width="2"/>
      <line x1="156" y1="77" x2="212" y2="77" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 2"/>
      <text x="184" y="54" text-anchor="middle" fill="${dorsal ? '#fca5a5' : '#10b981'}" font-size="6.8" font-family="monospace">${dorsal ? 'PERFIL: DORSAL' : 'PERFIL: VOLAR'}</text>
    `;
    paintMskViewport('mskWristRad', 'RX PA & PERFIL · RÁDIO DISTAL', body,
      ['Incl. Radial: <b>15°–25°</b>', 'Tilt Volar: <b>10°–25°</b>', 'Variância: <b>−2 a +2 mm</b>'],
      ['<strong>PA:</strong> inclinação radial entre a tangente articular e a perpendicular ao eixo do rádio; variância ulnar compara o nível da cabeça ulnar com a fossa semilunar.',
       '<strong>Perfil estrito:</strong> tilt volar normal 10°–25° (inversão dorsal = padrão Colles).']
    );
  }

  // 8. Wrist Carpal Instability (DISI / VISI + Terry-Thomas)
  if (document.getElementById('mskWristCarpalSvg')) {
    const sl = num('wrSlAng'), gap = num('wrSlGap');
    const isDisi = Number.isFinite(sl) && sl > 60;
    const isVisi = Number.isFinite(sl) && sl < 30;
    const col = (isDisi || isVisi || (Number.isFinite(gap) && gap >= 3)) ? '#ef4444' : '#10b981';
    const lunRot = isDisi ? -24 : (isVisi ? 24 : 0);
    const body = `
      <!-- Perfil Carpo: Radio -> Semilunar -> Capitato -->
      <rect x="96" y="114" width="52" height="36" rx="4" fill="url(#mbone_mskWristCarpal)" stroke="#cbd5e1" stroke-width="1.3"/>
      <g transform="translate(122,94) rotate(${lunRot})">
        <path d="M-16,12 C-16,-10 16,-10 16,12 C8,4 -8,4 -16,12 Z" fill="#64748b" stroke="${col}" stroke-width="1.7"/>
        <line x1="0" y1="-16" x2="0" y2="18" stroke="#fbbf24" stroke-width="1.6"/>
      </g>
      <rect x="110" y="42" width="24" height="36" rx="6" fill="#475569" stroke="#cbd5e1" stroke-width="1.3"/>
      <!-- Eixo do escafoide -->
      <line x1="94" y1="68" x2="136" y2="106" stroke="#38bdf8" stroke-width="1.8"/>
      <text x="54" y="64" fill="#38bdf8" font-size="6.8" font-family="monospace">Escafoide</text>
      <text x="176" y="88" fill="#fbbf24" font-size="6.8" font-family="monospace">Semilunar</text>
      <text x="122" y="160" text-anchor="middle" fill="${col}" font-size="7.5" font-family="monospace" font-weight="700">${isDisi ? 'PADRÃO DISI (SL > 60°)' : (isVisi ? 'PADRÃO VISI (SL < 30°)' : 'ALINHAMENTO NEUTRO (SL 30–60°)')}</text>
    `;
    paintMskViewport('mskWristCarpal', 'RX PERFIL · ÂNGULO SL & CL', body,
      ['SL: <b>30°–60°</b>', 'CL: <b>≤ 20°</b>', 'Gap SL: <b>< 3 mm</b>'],
      ['<strong>DISI (SL &gt; 60°):</strong> semilunar bascula dorsalmente (lesão do ligamento escafolunar).',
       '<strong>VISI (SL &lt; 30°):</strong> semilunar bascula volarmente (lesão do ligamento lunopiramidal).']
    );
  }

  // 9. Wrist Fractures (Frykman & Scaphoid)
  if (document.getElementById('mskWristFxSvg')) {
    const f = document.getElementById('wrFryk')?.value || 'III';
    const s = document.getElementById('wrScaph')?.value || 'none';
    const fNum = { I:1, II:2, III:3, IV:4, V:5, VI:6, VII:7, VIII:8 }[f] || 0;
    const hasUlnar = fNum > 0 && fNum % 2 === 0;
    const hasRC = [3,4,7,8].includes(fNum);
    const hasDRUJ = [5,6,7,8].includes(fNum);
    const body = `
      <!-- Radio distal + Ulna -->
      <path d="M44,148 L44,78 L112,92 L112,148 Z" fill="url(#mbone_mskWristFx)" stroke="#cbd5e1" stroke-width="1.4"/>
      <path d="M124,148 L124,94 L152,94 L152,148 Z" fill="#334155" stroke="#94a3b8" stroke-width="1.2"/>
      <!-- Traco basico extra-articular -->
      ${fNum > 0 ? `<line x1="44" y1="112" x2="112" y2="114" stroke="#f59e0b" stroke-width="2"/>` : ''}
      ${hasRC ? `<line x1="78" y1="85" x2="78" y2="113" stroke="#ef4444" stroke-width="2.2"/>` : ''}
      ${hasDRUJ ? `<line x1="94" y1="113" x2="112" y2="100" stroke="#ef4444" stroke-width="2.2"/>` : ''}
      ${hasUlnar ? `<line x1="142" y1="92" x2="154" y2="102" stroke="#ef4444" stroke-width="2.2"/>` : ''}
      <!-- Escafoide (acima do radio) -->
      <ellipse cx="76" cy="54" rx="22" ry="11" transform="rotate(-20 76 54)" fill="#475569" stroke="${s==='prox'?'#ef4444':(s==='waist'?'#f59e0b':'#cbd5e1')}" stroke-width="1.6"/>
      ${s === 'prox' ? `<line x1="88" y1="42" x2="94" y2="58" stroke="#ef4444" stroke-width="2.4"/>` : ''}
      ${s === 'waist' ? `<line x1="74" y1="44" x2="78" y2="64" stroke="#f59e0b" stroke-width="2.4"/>` : ''}
      ${s === 'dist' ? `<line x1="60" y1="50" x2="64" y2="68" stroke="#10b981" stroke-width="2.4"/>` : ''}
      <text x="196" y="64" text-anchor="middle" fill="#94a3b8" font-size="6.8" font-family="monospace">Escafoide</text>
      <text x="196" y="112" text-anchor="middle" fill="#f59e0b" font-size="7.2" font-family="monospace">${f !== 'none' ? 'Frykman ' + f : 'Rádio íntegro'}</text>
    `;
    paintMskViewport('mskWristFx', 'RX PA · FRYKMAN & ESCAFOIDE', body,
      [`Frykman: <b>${f === 'none' ? 'N/A' : f}</b>`, `Escafoide: <b>${s === 'none' ? 'Íntegro' : s.toUpperCase()}</b>`],
      ['<strong>Frykman pares (II, IV, VI, VIII):</strong> associam fratura da estiloide ulnar.',
       '<strong>Escafoide:</strong> irrigação retrógrada distal → proximal; fratura do <strong>polo proximal</strong> tem alto risco de NAV.']
    );
  }

  // 10. Goutallier (Ombro — Plano Y da Escapula T1)
  if (document.getElementById('mskGoutallierSvg')) {
    const g = parseInt(document.getElementById('goutGrade')?.value || '2', 10);
    const col = g <= 1 ? '#10b981' : (g === 2 ? '#f59e0b' : '#ef4444');
    const fatDots = g === 0 ? '' : (g === 1
      ? `<line x1="106" y1="46" x2="128" y2="54" stroke="#fef08a" stroke-width="1.5"/>`
      : (g === 2
        ? `<path d="M100,44 L132,52 M104,54 L134,44 M110,58 L128,58" stroke="#fef08a" stroke-width="2.2"/>`
        : (g === 3
          ? `<ellipse cx="118" cy="50" rx="18" ry="12" fill="#fef08a" opacity="0.52"/>`
          : `<ellipse cx="118" cy="50" rx="21" ry="14" fill="#fef08a" opacity="0.82"/>`)));
    const body = `
      <!-- Y da escapula -->
      <path d="M118,86 L74,38 M118,86 L168,42 M118,86 L118,148" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>
      <!-- Fossa supraespinal (superior) -->
      <ellipse cx="118" cy="50" rx="24" ry="16" fill="#475569" stroke="${col}" stroke-width="1.8"/>
      ${fatDots}
      <!-- Subescapular e Infraespinal -->
      <ellipse cx="88" cy="108" rx="18" ry="22" fill="#334155" stroke="#64748b" stroke-width="1.2"/>
      <ellipse cx="148" cy="104" rx="20" ry="24" fill="#334155" stroke="#64748b" stroke-width="1.2"/>
      <text x="118" y="24" text-anchor="middle" fill="${col}" font-size="7.5" font-family="monospace" font-weight="700">GOUTALLIER ${g}/4</text>
      <text x="58" y="142" fill="#94a3b8" font-size="6.4" font-family="monospace">Subescap.</text>
      <text x="150" y="142" fill="#94a3b8" font-size="6.4" font-family="monospace">Infraesp.</text>
    `;
    paintMskViewport('mskGoutallier', `RM SAGITAL T1 · GOUTALLIER ${g}`, body,
      [`Grau: <b>Goutallier ${g}</b>`],
      ['<strong>Plano Y da escápula (T1 sem supressão):</strong> gordura aparece hiperintensa (clara) infiltrando o músculo escuro.',
       '<strong>Corte crítico:</strong> graus <b>3 e 4</b> (≥ 50% gordura) associam-se a maior risco de falha no reparo do manguito.']
    );
  }

  // 11. Neer (Ombro — Úmero Proximal)
  if (document.getElementById('mskNeerSvg')) {
    const p = parseInt(document.getElementById('neerParts')?.value || '2', 10);
    const col = p === 1 ? '#10b981' : (p === 2 ? '#f59e0b' : '#ef4444');
    const body = `
      <!-- Cabeca umeral + tuberculos + diafise -->
      <circle cx="110" cy="56" r="24" fill="url(#mbone_mskNeer)" stroke="#cbd5e1" stroke-width="1.5"/>
      <path d="M90,74 L134,74 L132,150 L96,150 Z" fill="url(#mbone_mskNeer)" stroke="#cbd5e1" stroke-width="1.5"/>
      <!-- Tuberosidade maior (lateral) e menor (anterior) -->
      <ellipse cx="${p >= 3 ? 142 : 134}" cy="58" rx="10" ry="14" fill="#64748b" stroke="${p >= 3 ? '#ef4444' : '#94a3b8'}" stroke-width="1.6"/>
      ${p >= 2 ? `<line x1="88" y1="86" x2="138" y2="82" stroke="${col}" stroke-width="2.4"/>` : ''}
      ${p >= 3 ? `<line x1="126" y1="42" x2="128" y2="82" stroke="#ef4444" stroke-width="2.2"/>` : ''}
      ${p >= 4 ? `<line x1="94" y1="48" x2="120" y2="78" stroke="#ef4444" stroke-width="2.2"/>` : ''}
      <text x="190" y="76" text-anchor="middle" fill="${col}" font-size="8.5" font-family="monospace" font-weight="700">NEER ${p}P</text>
      <text x="190" y="90" text-anchor="middle" fill="#94a3b8" font-size="6.4" font-family="monospace">&gt;1cm ou &gt;45°</text>
    `;
    paintMskViewport('mskNeer', `RX/TC OMBRO · NEER ${p} PARTES`, body,
      [`Segmentos: <b>Neer ${p} parte(s)</b>`],
      ['<strong>Regra de Neer:</strong> um segmento só conta como "parte" separada se desviado <strong>&gt; 1 cm</strong> ou angulado <strong>&gt; 45°</strong>.']
    );
  }

  // 12. Hip Angles (Tönnis & NSA)
  if (document.getElementById('mskHipAnglesSvg')) {
    const ton = num('hipTonnis'), nsa = num('hipNsa');
    const body = `
      <!-- Acetabulo + cabeca femoral + colo + diafise -->
      <path d="M58,34 C82,22 126,26 138,54" fill="none" stroke="#e2e8f0" stroke-width="4" stroke-linecap="round"/>
      <circle cx="104" cy="64" r="22" fill="url(#mbone_mskHipAngles)" stroke="#cbd5e1" stroke-width="1.4"/>
      <path d="M118,78 L158,104 L156,154 L132,154 L134,112 L104,88 Z" fill="url(#mbone_mskHipAngles)" stroke="#cbd5e1" stroke-width="1.4"/>
      <!-- Angulo de Tonnis (teto acetabular vs horizontal) -->
      <line x1="72" y1="36" x2="152" y2="36" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3 2"/>
      <line x1="76" y1="36" x2="138" y2="26" stroke="#38bdf8" stroke-width="2"/>
      <text x="166" y="34" fill="#38bdf8" font-size="7" font-family="monospace">Tönnis 0-10°</text>
      <!-- Angulo Colo-Diafisario (NSA) -->
      <line x1="104" y1="64" x2="148" y2="108" stroke="#fbbf24" stroke-width="1.8"/>
      <line x1="146" y1="100" x2="144" y2="152" stroke="#fbbf24" stroke-width="1.8"/>
      <text x="184" y="132" fill="#fbbf24" font-size="7" font-family="monospace">NSA 120-135°</text>
    `;
    paintMskViewport('mskHipAngles', 'RX AP BACIA · TÖNNIS & NSA', body,
      [`Tönnis: <b>${Number.isFinite(ton) ? fmt(ton,1)+'°' : '0°–10°'}</b>`, `NSA: <b>${Number.isFinite(nsa) ? fmt(nsa,0)+'°' : '120°–135°'}</b>`],
      ['<strong>Tönnis (azul):</strong> ângulo entre a horizontal e a linha do teto esclerótico acetabular (&gt; 10° = displasia).',
       '<strong>NSA (âmbar):</strong> ângulo entre o eixo do colo e o eixo da diáfise femoral (&lt; 120° coxa vara; &gt; 135° coxa valga).']
    );
  }

  // 13. Hip AVN (Ficat-Arlet)
  if (document.getElementById('mskHipAvnSvg')) {
    const s = document.getElementById('avnStage')?.value || 'II';
    const col = (s === 'I' || s === 'II') ? '#f59e0b' : '#ef4444';
    const flat = (s === 'III' || s === 'IV');
    const body = `
      <!-- Acetabulo -->
      <path d="M62,48 C82,22 142,22 162,56" fill="none" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>
      <!-- Cabeca femoral (achatada nos estagios III/IV) -->
      ${flat
        ? `<path d="M84,78 C84,54 96,52 126,52 C142,54 148,66 146,82 C144,98 130,108 112,108 C94,108 84,96 84,78 Z" fill="url(#mbone_mskHipAvn)" stroke="#e2e8f0" stroke-width="1.5"/>`
        : `<circle cx="114" cy="76" r="30" fill="url(#mbone_mskHipAvn)" stroke="#e2e8f0" stroke-width="1.5"/>`}
      <!-- Zona de osteonecrose anterossuperior -->
      <path d="M94,56 Q114,76 134,56" fill="none" stroke="${col}" stroke-width="2.4"/>
      ${s === 'I' ? `<path d="M96,60 Q114,80 132,60" fill="none" stroke="#38bdf8" stroke-width="1.6"/>` : ''}
      ${s === 'II' ? `<ellipse cx="114" cy="60" rx="14" ry="7" fill="rgba(245,158,11,0.38)" stroke="#f59e0b" stroke-width="1.2"/>` : ''}
      ${s === 'III' ? `<path d="M96,53 Q114,48 132,53" fill="none" stroke="#020617" stroke-width="3.2"/>` : ''}
      ${s === 'IV' ? `<path d="M86,44 Q114,34 144,48" fill="none" stroke="#ef4444" stroke-width="2.4" stroke-dasharray="3 2"/>` : ''}
      <text x="122" y="138" text-anchor="middle" fill="${col}" font-size="8" font-family="monospace" font-weight="700">FICAT-ARLET ${s}</text>
    `;
    paintMskViewport('mskHipAvn', `RM/RX QUADRIL · FICAT ${s}`, body,
      [`Estágio: <b>Ficat-Arlet ${s}</b>`],
      ['<strong>I:</strong> RX normal, sinal da dupla linha na RM. <strong>II:</strong> esclerose/cistos sem colapso. <strong>III:</strong> sinal do crescente / colapso subcondral. <strong>IV:</strong> colapso + OA secundária.']
    );
  }

  // 14. Danis-Weber (Tornozelo)
  if (document.getElementById('mskWeberSvg')) {
    const t = document.getElementById('weberType')?.value || 'B';
    const col = t === 'A' ? '#10b981' : (t === 'B' ? '#f59e0b' : '#ef4444');
    const fxY = t === 'A' ? 114 : (t === 'B' ? 92 : 52);
    const body = `
      <!-- Tibia distal AP -->
      <path d="M94,20 L146,20 L152,102 L144,116 L136,102 L92,102 Z" fill="url(#mbone_mskWeber)" stroke="#cbd5e1" stroke-width="1.5"/>
      <!-- Fibula lateral -->
      <path d="M68,20 L84,20 L86,126 L74,126 Z" fill="url(#mbone_mskWeber)" stroke="#cbd5e1" stroke-width="1.4"/>
      <!-- Talus -->
      <rect x="92" y="106" width="44" height="36" rx="8" fill="#475569" stroke="#cbd5e1" stroke-width="1.3"/>
      <!-- Nivel da sindesmose -->
      <line x1="50" y1="92" x2="176" y2="92" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="4 2"/>
      <text x="180" y="95" fill="#38bdf8" font-size="6.8" font-family="monospace">Sindesmose</text>
      <!-- Traco de fratura na fibula -->
      <line x1="64" y1="${fxY - 6}" x2="90" y2="${fxY + 8}" stroke="${col}" stroke-width="3"/>
      <text x="180" y="56" fill="${col}" font-size="8.2" font-family="monospace" font-weight="700">WEBER ${t}</text>
    `;
    paintMskViewport('mskWeber', `RX AP/MORTISE · WEBER ${t}`, body,
      [`Tipo: <b>Danis-Weber ${t}</b>`, `Sindesmose: <b>${t==='A'?'Íntegra':(t==='B'?'~50% lesão':'Lesada')}</b>`],
      ['<strong>A:</strong> abaixo da sindesmose | <strong>B:</strong> no nível da sindesmose | <strong>C:</strong> acima da sindesmose (sempre avaliar espaço claro tibiofibular &lt; 6 mm e fíbula proximal).']
    );
  }
  if (typeof window.renderRealisticMskExams === 'function') window.renderRealisticMskExams();
}

window.switchJointSubtab = switchJointSubtab;
window.renderExtraMskJointGuides = renderExtraMskJointGuides;
