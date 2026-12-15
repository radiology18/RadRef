/* ==========================================================================
   RADREF — REGISTRO DE REFERÊNCIAS CIENTÍFICAS VERIFICADAS (PUBMED / DOI)
   Todos os PMIDs e DOIs abaixo foram verificados em pubmed.ncbi.nlm.nih.gov.
   ========================================================================== */
(function initRadRefReferences() {
  const ICON_BOOK = '<svg class="ui-ico" style="width:13px;height:13px;color:var(--accent);" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>';

  // Cada entrada mapeia padrões normalizados do título do card -> lista de referências verificadas
  const CARD_REF_MAP = [
    // GERAL & ONCOLOGIA
    {
      match: ['densidade de psa', 'psad'],
      refs: [
        { cite: 'Benson et al. · J Urol 1992', title: 'Prostate specific antigen density: a means of distinguishing benign prostatic hypertrophy and prostate cancer', pmid: '1539307', doi: '10.1016/S0022-5347(17)37275-6' },
        { cite: 'Turkbey et al. · Eur Urol 2019 (PI-RADS v2.1)', title: 'Prostate Imaging Reporting and Data System Version 2.1', pmid: '30898406', doi: '10.1016/j.eururo.2019.02.033' }
      ]
    },
    {
      match: ['dose efetiva de tc', 'dlp'],
      refs: [
        { cite: 'Deak et al. · Radiology 2010', title: 'Multisection CT protocols: sex- and age-specific conversion factors used to determine effective dose from dose-length product', pmid: '20851940', doi: '10.1148/radiol.10100047' }
      ]
    },
    {
      match: ['estadiamento tnm'],
      refs: [
        { cite: 'Rami-Porta et al. · J Thorac Oncol 2024 (IASLC 9ª ed.)', title: 'IASLC Lung Cancer Staging Project: Proposals for Revision of the TNM Stage Groups in the Forthcoming (Ninth) Edition', pmid: '38583699', doi: '10.1016/j.jtho.2024.02.011' }
      ]
    },
    {
      match: ['recist 1.1'],
      refs: [
        { cite: 'Eisenhauer et al. · Eur J Cancer 2009', title: 'New response evaluation criteria in solid tumours: revised RECIST guideline (version 1.1)', pmid: '19097774', doi: '10.1016/j.ejca.2008.10.026' }
      ]
    },
    {
      match: ['tempo de duplicacao tumoral', 'vdt'],
      refs: [
        { cite: 'Schwartz · Cancer 1961', title: 'A biomathematical approach to clinical tumor growth', pmid: '13909709', doi: '10.1002/1097-0142(196111/12)14:6<1272::aid-cncr2820140618>3.0.co;2-h' }
      ]
    },

    // CONTRASTE & SEGURANÇA
    {
      match: ['funcao renal', 'ckd-epi 2021'],
      refs: [
        { cite: 'Inker et al. · NEJM 2021 (CKD-EPI 2021)', title: 'New Creatinine- and Cystatin C-Based Equations to Estimate GFR without Race', pmid: '34554658', doi: '10.1056/NEJMoa2102953' },
        { cite: 'Davenport et al. · Radiology 2020 (ACR/NKF)', title: 'Use of Intravenous Iodinated Contrast Media in Patients with Kidney Disease: Consensus Statements from ACR and NKF', pmid: '31961246', doi: '10.1148/radiol.2019192094' }
      ]
    },
    {
      match: ['pre-medicacao antialergica', 'metformina', 'dosagem de contraste', 'reacoes adversas', 'extravasamento'],
      refs: [
        { cite: 'van der Molen et al. · Eur Radiol 2018 (ESUR PC-AKI)', title: 'Post-contrast acute kidney injury — Part 2: risk stratification, hydration, metformin and dialysis (ESUR)', pmid: '29417249', doi: '10.1007/s00330-017-5247-4' },
        { cite: 'Davenport et al. · Radiology 2020 (ACR/NKF)', title: 'Use of Intravenous Iodinated Contrast Media in Patients with Kidney Disease', pmid: '31961246', doi: '10.1148/radiol.2019192094' }
      ]
    },

    // ABDOME & PELVE
    {
      match: ['acr li-rads'],
      refs: [
        { cite: 'Chernyak et al. · Radiology 2018', title: 'Liver Imaging Reporting and Data System (LI-RADS) Version 2018: Imaging of Hepatocellular Carcinoma in At-Risk Patients', pmid: '30251931', doi: '10.1148/radiol.2018181494' }
      ]
    },
    {
      match: ['acr pi-rads'],
      refs: [
        { cite: 'Turkbey et al. · Eur Urol 2019', title: 'Prostate Imaging Reporting and Data System Version 2.1: 2019 Update', pmid: '30898406', doi: '10.1016/j.eururo.2019.02.033' }
      ]
    },
    {
      match: ['vi-rads'],
      refs: [
        { cite: 'Panebianco et al. · Eur Urol 2018', title: 'Multiparametric Magnetic Resonance Imaging for Bladder Cancer: Development of VI-RADS', pmid: '29755006', doi: '10.1016/j.eururo.2018.04.029' }
      ]
    },
    {
      match: ['acr o-rads mri'],
      refs: [
        { cite: 'Sadowski et al. · Radiology 2022', title: 'O-RADS MRI Risk Stratification System: Guide for Assessing Adnexal Lesions from the ACR O-RADS Committee', pmid: '35044238', doi: '10.1148/radiol.204371' },
        { cite: 'Thomassin-Naggara et al. · JAMA Netw Open 2020', title: 'Ovarian-Adnexal Reporting Data System MRI Score for Sonographically Indeterminate Adnexal Masses', pmid: '31900505', doi: '10.1001/jamanetworkopen.2019.19896' }
      ]
    },
    {
      match: ['washout adrenal'],
      refs: [
        { cite: 'Caoili et al. · Radiology 2002', title: 'Adrenal masses: characterization with combined unenhanced and delayed enhanced CT', pmid: '11867777', doi: '10.1148/radiol.2223010766' }
      ]
    },
    {
      match: ['queda de sinal adrenal'],
      refs: [
        { cite: 'Israel et al. · AJR 2004', title: 'Comparison of unenhanced CT and chemical shift MRI in evaluating lipid-rich adrenal adenomas', pmid: '15208141', doi: '10.2214/ajr.183.1.1830215' }
      ]
    },
    {
      match: ['classificacao de bosniak'],
      refs: [
        { cite: 'Silverman et al. · Radiology 2019', title: 'Bosniak Classification of Cystic Renal Masses, Version 2019: An Update Proposal and Needs Assessment', pmid: '31210616', doi: '10.1148/radiol.2019182646' }
      ]
    },
    {
      match: ['ccls v2.0', 'clear cell likelihood'],
      refs: [
        { cite: 'Pedrosa & Cadeddu · Radiology 2022', title: 'How We Do It: Managing the Indeterminate Renal Mass with the MRI Clear Cell Likelihood Score', pmid: '34874215', doi: '10.1148/radiol.210034' },
        { cite: 'Shetty et al. · RadioGraphics 2023', title: 'Renal Mass Imaging with MRI Clear Cell Likelihood Score: A User\'s Guide', pmid: '37788326', doi: '10.1148/rg.220209' }
      ]
    },
    {
      match: ['ctsi modificado'],
      refs: [
        { cite: 'Mortele et al. · AJR 2004', title: 'A modified CT severity index for evaluating acute pancreatitis: improved correlation with patient outcome', pmid: '15505289', doi: '10.2214/ajr.183.5.1831261' }
      ]
    },
    {
      match: ['trauma abdominal', 'aast'],
      refs: [
        { cite: 'Kozar et al. · J Trauma Acute Care Surg 2018 (AAST)', title: 'Organ injury scaling 2018 update: Spleen, liver, and kidney', pmid: '30358683', doi: '10.1097/TA.0000000000002058' }
      ]
    },

    // TÓRAX & MAMA
    {
      match: ['acr pe-rads'],
      refs: [
        { cite: 'Koweek et al. · Radiology / CHEST 2026 (PE-RADS v2026)', title: 'Pulmonary Embolism Reporting and Data System (PE-RADS) v2026 for the Diagnosis of Acute Pulmonary Embolism', pmid: '42478953', doi: '10.1148/radiol.252721' }
      ]
    },
    {
      match: ['acr bi-rads'],
      refs: [
        { cite: 'Spak et al. · Diagn Interv Imaging 2017 (BI-RADS)', title: 'BI-RADS fifth edition: A summary of changes', pmid: '28131457', doi: '10.1016/j.diii.2017.01.001' }
      ]
    },
    {
      match: ['fleischner society'],
      refs: [
        { cite: 'MacMahon et al. · Radiology 2017', title: 'Guidelines for Management of Incidental Pulmonary Nodules Detected on CT Images: From the Fleischner Society 2017', pmid: '28240562', doi: '10.1148/radiol.2017161659' }
      ]
    },
    {
      match: ['acr lung-rads'],
      refs: [
        { cite: 'Christensen et al. · JACR / Chest 2024 (Lung-RADS)', title: 'ACR Lung-RADS v2022: Assessment Categories and Management Recommendations', pmid: '38300206', doi: '10.1016/j.jacr.2023.09.009' }
      ]
    },
    {
      match: ['relacao ap/ao', 'indice cardiotoracico'],
      refs: [
        { cite: 'Truong et al. · Circ Cardiovasc Imaging 2012', title: 'Reference values for normal pulmonary artery dimensions by noncontrast cardiac CT: the Framingham Heart Study', pmid: '22180552', doi: '10.1161/CIRCIMAGING.111.968610' }
      ]
    },
    {
      match: ['indice de qanadli'],
      refs: [
        { cite: 'Qanadli et al. · AJR 2001', title: 'New CT index to quantify arterial obstruction in pulmonary embolism: comparison with angiographic index and echocardiography', pmid: '11373506', doi: '10.2214/ajr.176.6.1761415' }
      ]
    },
    {
      match: ['indice de haller'],
      refs: [
        { cite: 'Haller et al. · J Pediatr Surg 1987', title: 'Use of CT scans in selection of patients for pectus excavatum surgery: a preliminary report', pmid: '3681619', doi: '10.1016/s0022-3468(87)80585-7' }
      ]
    },

    // NEURO & C/P
    {
      match: ['escala aspects'],
      refs: [
        { cite: 'Barber et al. · Lancet 2000', title: 'Validity and reliability of a quantitative computed tomography score in predicting outcome of hyperacute stroke before thrombolytic therapy (ASPECTS)', pmid: '10905241', doi: '10.1016/s0140-6736(00)02237-6' }
      ]
    },
    {
      match: ['estenose carotidea (criterio nascet)'],
      refs: [
        { cite: 'NASCET Collaborators · NEJM 1991', title: 'Beneficial effect of carotid endarterectomy in symptomatic patients with high-grade carotid stenosis', pmid: '1852179', doi: '10.1056/NEJM199108153250701' }
      ]
    },
    {
      match: ['volume de hematoma intraparenquimatoso', 'abc/2'],
      refs: [
        { cite: 'Kothari et al. · Stroke 1996', title: 'The ABCs of measuring intracerebral hemorrhage volumes', pmid: '8711791', doi: '10.1161/01.str.27.8.1304' }
      ]
    },
    {
      match: ['acr ni-rads'],
      refs: [
        { cite: 'Aiken et al. · JACR 2018', title: 'ACR Neck Imaging Reporting and Data Systems (NI-RADS): A White Paper of the ACR NI-RADS Committee', pmid: '29983244', doi: '10.1016/j.jacr.2018.05.006' }
      ]
    },
    {
      match: ['escala de fazekas'],
      refs: [
        { cite: 'Fazekas et al. · AJR 1987', title: 'MR signal abnormalities at 1.5 T in Alzheimer\'s dementia and normal aging', pmid: '3496763', doi: '10.2214/ajr.149.2.351' }
      ]
    },
    {
      match: ['escala mta', 'scheltens'],
      refs: [
        { cite: 'Scheltens et al. · JNNP 1992', title: 'Atrophy of medial temporal lobes on MRI in "probable" Alzheimer\'s disease and normal ageing', pmid: '1424367', doi: '10.1136/jnnp.55.10.967' }
      ]
    },
    {
      match: ['escala de fisher modificada'],
      refs: [
        { cite: 'Frontera et al. · Neurosurgery 2006', title: 'Prediction of symptomatic vasospasm after subarachnoid hemorrhage: the modified fisher scale', pmid: '16823317', doi: '10.1227/01.neu.0000243277.86222.6c' }
      ]
    },

    // MSK
    {
      match: ['bone-rads'],
      refs: [
        { cite: 'Chang et al. · Skeletal Radiol 2022 (SSR Bone-RADS)', title: 'Society of Skeletal Radiology White Paper: Guidelines for Diagnostic Management of Incidental Solitary Bone Lesions on CT and MRI (Bone-RADS)', pmid: '35344076', doi: '10.1007/s00256-022-04022-8' }
      ]
    },
    {
      exactTitle: 'ombro',
      refs: [
        { cite: 'Di Giacomo et al. · Arthroscopy 2014 (Glenoid Track)', title: 'Evolving Concept of Bipolar Bone Loss and the Hill-Sachs Lesion: From Engaging/Non-Engaging to On-Track/Off-Track', pmid: '24384275', doi: '10.1016/j.arthro.2013.10.004' },
        { cite: 'Goutallier et al. · CORR 1994', title: 'Fatty Muscle Degeneration in Cuff Ruptures: Pre- and Postoperative Evaluation by CT Scan', pmid: '8020238', doi: '10.1097/00003086-199407000-00014' }
      ]
    },
    {
      exactTitle: 'coluna',
      refs: [
        { cite: 'Pfirrmann et al. · Spine 2001', title: 'Magnetic resonance classification of lumbar intervertebral disc degeneration', pmid: '11568697', doi: '10.1097/00007632-200109010-00011' },
        { cite: 'Modic et al. · Radiology 1988', title: 'Degenerative disk disease: assessment of changes in vertebral body marrow with MR imaging', pmid: '3336678', doi: '10.1148/radiology.166.1.3336678' },
        { cite: 'Schizas et al. · Spine 2010', title: 'Qualitative grading of severity of lumbar spinal stenosis based on dural sac morphology on MRI', pmid: '20671589', doi: '10.1097/BRS.0b013e3181d359bd' },
        { cite: 'Lee et al. · AJR 2010', title: 'A practical MRI grading system for lumbar foraminal stenosis', pmid: '20357202', doi: '10.2214/AJR.09.2772' }
      ]
    },
    {
      exactTitle: 'joelho',
      refs: [
        { cite: 'Kellgren & Lawrence · Ann Rheum Dis 1957', title: 'Radiological assessment of osteo-arthrosis', pmid: '13498604', doi: '10.1136/ard.16.4.494' },
        { cite: 'Insall & Salvati · Radiology 1971', title: 'Patella position in the normal knee joint', pmid: '5111961', doi: '10.1148/101.1.101' },
        { cite: 'Schatzker et al. · CORR 1979', title: 'The tibial plateau fracture. The Toronto experience 1968–1975', pmid: '445923', doi: '10.1097/00003086-197901000-00013' }
      ]
    },
    {
      exactTitle: 'quadril',
      refs: [
        { cite: 'Mascarenhas et al. · Eur Radiol 2020 (Acordo de Lisboa)', title: 'The Lisbon Agreement on Femoroacetabular Impingement Imaging — Part 1: Overview', pmid: '32681281', doi: '10.1007/s00330-020-06822-9' }
      ]
    },
    {
      exactTitle: 'cotovelo',
      refs: [
        { cite: 'Mason · Br J Surg 1954', title: 'Some observations on fractures of the head of the radius with a review of one hundred cases', pmid: '13209035', doi: '10.1002/bjs.18004217203' }
      ]
    },

    // USG & DOPPLER
    {
      match: ['acr o-rads usg'],
      refs: [
        { cite: 'Strachowski et al. · Radiology 2023 (O-RADS US v2022)', title: 'O-RADS US v2022: An Update from the American College of Radiology\'s O-RADS US Committee', pmid: '37432321', doi: '10.1148/radiol.230685' },
        { cite: 'Andreotti et al. · Radiology 2020', title: 'O-RADS US Risk Stratification and Management System: A Consensus Guideline', pmid: '31694333', doi: '10.1148/radiol.2019191150' }
      ]
    },
    {
      match: ['acr ti-rads'],
      refs: [
        { cite: 'Tessler et al. · JACR 2017', title: 'ACR Thyroid Imaging, Reporting and Data System (TI-RADS): White Paper of the ACR TI-RADS Committee', pmid: '28372962', doi: '10.1016/j.jacr.2017.01.046' }
      ]
    },
    {
      match: ['indice de resistividade', 'relacao reno-aortica'],
      refs: [
        { cite: 'Tublin et al. · AJR 2003', title: 'Review. The resistive index in renal Doppler sonography: where do we stand?', pmid: '12646425', doi: '10.2214/ajr.180.4.1800885' }
      ]
    },
    {
      match: ['doppler carotideo'],
      refs: [
        { cite: 'Grant et al. · Radiology 2003 (SRU Consensus)', title: 'Carotid artery stenosis: gray-scale and Doppler US diagnosis — Society of Radiologists in Ultrasound Consensus Conference', pmid: '14526113', doi: '10.1148/radiol.2292030516' }
      ]
    },
    {
      match: ['tabela de referencia — usg geral'],
      refs: [
        { cite: 'Kamaya et al. · Radiology 2022 (SRU Pólipos Vesiculares)', title: 'Management of Incidentally Detected Gallbladder Polyps: Society of Radiologists in Ultrasound Consensus Conference', pmid: '35787200', doi: '10.1148/radiol.213079' }
      ]
    },

    // OBSTETRÍCIA
    {
      match: ['colo uterino (ustv)'],
      refs: [
        { cite: 'Iams et al. · NEJM 1996', title: 'The length of the cervix and the risk of spontaneous premature delivery', pmid: '8569824', doi: '10.1056/NEJM199602293340904' }
      ]
    },
    {
      match: ['doppler obstetrico completo'],
      refs: [
        { cite: 'Bhide et al. · Ultrasound Obstet Gynecol 2021 (ISUOG)', title: 'ISUOG Practice Guidelines (updated): use of Doppler velocimetry in obstetrics', pmid: '34278615', doi: '10.1002/uog.23698' }
      ]
    },
    {
      match: ['liquido amniotico'],
      refs: [
        { cite: 'Phelan et al. · J Reprod Med 1987', title: 'Amniotic fluid volume assessment with the four-quadrant technique at 36–42 weeks\' gestation', pmid: '3305930' }
      ]
    },
    {
      match: ['peso fetal estimado', 'hadlock'],
      refs: [
        { cite: 'Hadlock et al. · Am J Obstet Gynecol 1985', title: 'Estimation of fetal weight with the use of head, body, and femur measurements — a prospective study', pmid: '3881966', doi: '10.1016/0002-9378(85)90298-4' }
      ]
    },
    {
      match: ['primeiro trimestre', 'perda gestacional precoce'],
      refs: [
        { cite: 'Rodgers et al. · Radiology 2024 (SRU Lexicon)', title: 'A Lexicon for First-Trimester US: Society of Radiologists in Ultrasound Consensus Conference Recommendations', pmid: '39189906', doi: '10.1148/radiol.240122' }
      ]
    },

    // PEDIATRIA
    {
      match: ['metodo de graf', 'displasia do desenvolvimento do quadril'],
      refs: [
        { cite: 'Graf · Arch Orthop Trauma Surg 1984', title: 'Classification of hip joint dysplasia by means of sonography', pmid: '6712426', doi: '10.1007/BF00436138' }
      ]
    },
    {
      match: ['estenose hipertrofica do piloro'],
      refs: [
        { cite: 'Hernanz-Schulman · Radiology 2003', title: 'Infantile hypertrophic pyloric stenosis', pmid: '12637675', doi: '10.1148/radiol.2272011329' }
      ]
    },
    {
      match: ['hemorragia da matriz germinativa', 'papile'],
      refs: [
        { cite: 'Papile et al. · J Pediatr 1978', title: 'Incidence and evolution of subependymal and intraventricular hemorrhage: a study of infants with birth weights less than 1,500 gm', pmid: '305471', doi: '10.1016/s0022-3476(78)80282-0' }
      ]
    },
    {
      match: ['hidronefrose pediatrica', 'classificacao utd'],
      refs: [
        { cite: 'Nguyen et al. · J Pediatr Urol 2014 (Consenso UTD)', title: 'Multidisciplinary consensus on the classification of prenatal and postnatal urinary tract dilation (UTD classification system)', pmid: '25435247', doi: '10.1016/j.jpurol.2014.10.002' }
      ]
    }
  ];

  const PROTOCOL_GLOBAL_REFS = [
    { cite: 'ACR/NKF · Radiology 2020', title: 'Use of Intravenous Iodinated Contrast Media in Patients with Kidney Disease', pmid: '31961246', doi: '10.1148/radiol.2019192094' },
    { cite: 'ESUR PC-AKI · Eur Radiol 2018 (Parte 1)', title: 'Post-contrast acute kidney injury — Part 1: definition, clinical features, incidence, risk factors', pmid: '29417248', doi: '10.1007/s00330-017-5246-5' },
    { cite: 'ESUR PC-AKI · Eur Radiol 2018 (Parte 2)', title: 'Post-contrast acute kidney injury — Part 2: risk stratification, hydration, metformin, dialysis', pmid: '29417249', doi: '10.1007/s00330-017-5247-4' },
    { cite: 'Deak et al. · Radiology 2010 (DLP)', title: 'Multisection CT protocols: conversion factors for effective dose from DLP', pmid: '20851940', doi: '10.1148/radiol.10100047' }
  ];

  function norm(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim();
  }

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function renderRefHtml(refs) {
    return refs.map((r) => {
      const pmidHtml = r.pmid
        ? `<a class="sci-ref-link mono" href="https://pubmed.ncbi.nlm.nih.gov/${encodeURIComponent(r.pmid)}/" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" title="${esc(r.title)} (abrir no PubMed)">PMID ${esc(r.pmid)} ↗</a>`
        : '';
      const doiHtml = r.doi
        ? `<a class="sci-ref-link mono" href="https://doi.org/${encodeURI(r.doi)}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" title="DOI ${esc(r.doi)}">DOI ↗</a>`
        : '';
      return `<span class="sci-ref-item"><span class="sci-ref-cite" title="${esc(r.title)}">${esc(r.cite)}</span>${pmidHtml}${doiHtml}</span>`;
    }).join('');
  }

  function findRefsForTitle(rawTitle) {
    const t = norm(rawTitle);
    if (!t) return null;
    for (const entry of CARD_REF_MAP) {
      if (entry.exactTitle && t === entry.exactTitle) return entry.refs;
      if (entry.match && entry.match.some((k) => t.includes(k))) return entry.refs;
    }
    return null;
  }

  function injectAll() {
    let injectedCards = 0;
    document.querySelectorAll('.section-block .searchable-card').forEach((card) => {
      if (card.dataset.refsReady) return;
      const title = card.dataset.lpTitle || card.querySelector('.card-head h3')?.textContent || '';
      const refs = findRefsForTitle(title);
      if (!refs || !refs.length) return;
      card.dataset.refsReady = '1';

      const footer = document.createElement('footer');
      footer.className = 'sci-ref-bar';
      footer.setAttribute('aria-label', 'Referências científicas verificadas');
      footer.innerHTML = `<span class="sci-ref-label">${ICON_BOOK} Referência</span><div class="sci-ref-list">${renderRefHtml(refs)}</div>`;
      card.appendChild(footer);
      injectedCards++;
    });

    // Injeta também referências verificadas no cabeçalho da aba de Protocolos
    const protoNote = document.querySelector('#sec-protocolos .protocol-note');
    if (protoNote && !protoNote.dataset.refsReady) {
      protoNote.dataset.refsReady = '1';
      const bar = document.createElement('div');
      bar.className = 'sci-ref-bar sci-ref-bar-inline';
      bar.innerHTML = `<span class="sci-ref-label">${ICON_BOOK} Diretrizes (PubMed)</span><div class="sci-ref-list">${renderRefHtml(PROTOCOL_GLOBAL_REFS)}</div>`;
      protoNote.appendChild(bar);
    }
    return injectedCards;
  }

  window.RadRefReferences = {
    CARD_REF_MAP,
    PROTOCOL_GLOBAL_REFS,
    injectAll
  };
})();
