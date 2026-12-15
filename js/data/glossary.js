/* ==========================================================================

   RADREF — GLOSSÁRIO DE PATOLOGIAS, BUSCA REVERSA & RADIOPAEDIA

   ========================================================================== */

    /* ==========================================================================
       GLOSSÁRIO DE PATOLOGIAS, BUSCA REVERSA & OTIMIZAÇÕES DE MENU
       ========================================================================== */
    let glossMode = 'AND';
    let selectedFindings = new Set();

        const commonFindingsList = [
      'Realce globular periférico',
      'Washout',
      'Realce tardio / progressivo',
      'Cicatriz central',
      'Gordura macroscópica',
      'Queda de sinal out-of-phase',
      'Hipersinal T1 (sem contraste)',
      'T2 muito hiperintenso',
      'Restrição à difusão (DWI)',
      'Realce em anel',
      'Cauda dural',
      'Cisto com nódulo mural',
      'Nível líquido-líquido',
      'Vidro fosco',
      'Árvore em brotamento',
      'Faveolamento / Bronquiectasia',
      'Sinal do alvo / halo',
      'Sinal do crescente aéreo',
      'Sinal do dedo de luva',
      'Calcificação em pipoca',
      'Calcificação periférica / casca de ovo',
      'Linfonodomegalia hilar/mediastinal',
      'Sinal do vaso hiperdenso / falha enchimento',
      'Edema da medula óssea',
      'Reação periosteal agressiva',
      'Gás intralesional / Pneumatose',
      'Sinal da dupla bolha',
      'Sinal do redemoinho'
    ];

    const glossaryData = [
      // ==================== ABDOME & PELVE ====================
      {
        name: 'Hemangioma Hepático',
        sys: 'Abdome & Pelve',
        findings: ['Realce globular periférico', 'Realce tardio / progressivo', 'T2 muito hiperintenso'],
        rx: 'Habitualmente normal; raramente flebólitos.',
        usg: 'Nódulo hiperecogênico homogêneo, bem delimitado, com discreto reforço acústico posterior e sem fluxo expressivo ao Doppler.',
        tc: 'Hipoatenuante na fase pré; realce nodular/globular periférico descontínuo na fase arterial com preenchimento centrípeto progressivo nas fases portal e tardia.',
        rm: 'Marcado hipersinal em T2 ("lâmpada"), hipossinal em T1 e preenchimento centrípeto progressivo; em geral sem restrição verdadeira à difusão; o alto sinal em DWI pode refletir efeito T2 shine-through.',
        ddx: 'Metástase hipervascular, colangiocarcinoma, CHC.'
      },
      {
        name: 'Hiperplasia Nodular Focal (HNF)',
        sys: 'Abdome & Pelve',
        findings: ['Cicatriz central', 'Realce tardio / progressivo'],
        rx: 'Sem alterações específicas.',
        usg: 'Lesão isoecoica ("lesão furtiva") com cicatriz central estrelada e vascularização arterial centrífuga ("roda de raios") ao Doppler.',
        tc: 'Realce arterial homogêneo intenso (exceto cicatriz central hipoatenuante), isoatenuante na portal; cicatriz central realça na fase tardia.',
        rm: 'Iso/discreto hipossinal T1, cicatriz central hiperintensa em T2; retenção característica de contraste hepatoespecífico (ácido gadoxético) na fase hepatobiliar.',
        ddx: 'Adenoma hepatocelular, carcinoma fibrolamelar, CHC.'
      },
      {
        name: 'Adenoma Hepatocelular',
        sys: 'Abdome & Pelve',
        findings: ['Queda de sinal out-of-phase', 'Washout', 'Hipersinal T1 (sem contraste)'],
        rx: 'Sem achados específicos.',
        usg: 'Nódulo heterogêneo (iso, hipo ou hiperecogênico se esteatótico), com fluxo intralesional.',
        tc: 'Realce arterial heterogêneo; áreas hiperatenuantes pré-contraste (hemorragia) ou hipoatenuantes (gordura) e pode apresentar washout relativo; interpretar conforme contexto clínico e subtipo.',
        rm: 'Queda de sinal Out-of-Phase (subtipo HNF1α) ou hipersinal T2 periférico (inflamatório); hipointenso na fase hepatobiliar.',
        ddx: 'HNF, CHC, metástase hipervascular.'
      },
      {
        name: 'Carcinoma Hepatocelular (CHC)',
        sys: 'Abdome & Pelve',
        findings: ['Washout', 'Restrição à difusão (DWI)'],
        rx: 'Sem papel diagnóstico.',
        usg: 'Nódulo hipoecoico ou heterogêneo em fígado cirrótico; pesquisar trombo tumoral na veia porta.',
        tc: 'Hiperrealce arterial não-periférico (APHE) seguido de washout na fase portal/tardia e cápsula periférica com realce (LI-RADS 5).',
        rm: 'APHE + washout + cápsula + restrição à difusão (DWI↑ / ADC↓) e hipossinal na fase hepatobiliar.',
        ddx: 'Colangiocarcinoma intra-hepático, metástase, nódulo displásico.'
      },
      {
        name: 'Colangiocarcinoma Intra-hepático',
        sys: 'Abdome & Pelve',
        findings: ['Realce tardio / progressivo', 'Restrição à difusão (DWI)', 'Sinal do alvo / halo'],
        rx: 'Sem papel diagnóstico.',
        usg: 'Massa hepática heterogênea associada a dilatação focal de vias biliares a montante.',
        tc: 'Massa hipoatenuante com realce periférico arterial em anel, preenchimento centrípeto tardio (estroma fibroso) e retração capsular hepática.',
        rm: 'Aspecto em alvo na DWI/T2, retração capsular, dilatação biliar periférica e realce progressivo tardio.',
        ddx: 'Metástase de adenocarcinoma, CHC combinado, abscesso hepático.'
      },
      {
        name: 'Metástase Hepática',
        sys: 'Abdome & Pelve',
        findings: ['Sinal do alvo / halo', 'Realce em anel', 'Restrição à difusão (DWI)'],
        rx: 'Sem papel diagnóstico.',
        usg: 'Múltiplos nódulos hipoecoicos ou em "olho de boi / alvo" (centro ecogênico com halo hipoecoico).',
        tc: 'Lesões hipovasculares com realce periférico em anel na fase portal (TGI, pulmão, mama) ou hipervasculares na fase arterial (CCR, TNE, melanoma).',
        rm: 'Hipossinal T1, moderado hipersinal T2, marcada restrição à difusão e hipossinal na fase hepatobiliar.',
        ddx: 'Colangiocarcinoma, abscesso piogênico, hemangioma atípico.'
      },
      {
        name: 'Angiomiolipoma Renal (AML)',
        sys: 'Abdome & Pelve',
        findings: ['Gordura macroscópica', 'Hipersinal T1 (sem contraste)'],
        rx: 'Raramente radiolucência focal se volumoso.',
        usg: 'Nódulo cortical marcadamente hiperecogênico (semelhante ao seio renal), podendo apresentar sombra acústica posterior.',
        tc: 'Atenuação negativa diagnóstica (< −10 a −20 UH) confirmando gordura macroscópica intralesional, geralmente sem calcificações.',
        rm: 'Hipersinal T1 com supressão completa no Fat-Sat e artefato de "tinta nanquim" (India ink) na interface em Out-of-Phase.',
        ddx: 'Carcinoma de células renais (raramente contém gordura), lipossarcoma retroperitoneal.'
      },
      {
        name: 'Carcinoma de Células Renais (CCR — Células Claras)',
        sys: 'Abdome & Pelve',
        findings: ['Washout', 'Restrição à difusão (DWI)'],
        rx: 'Sem papel diagnóstico.',
        usg: 'Massa renal sólida ou mista (necrose/cistos), frequentemente hipervascular ao Doppler; avaliar veia renal e VCI.',
        tc: 'Massa cortical expansiva com intenso realce heterogêneo na fase corticomedular e washout na fase nefrográfica/excretora.',
        rm: 'Heterogênea em T2, intensa captação precoce com washout e restrição à difusão; pesquisa de trombo tumoral venoso.',
        ddx: 'Oncocitoma, angiomiolipoma pobre em gordura, linfoma renal.'
      },
      {
        name: 'Adenoma Adrenal Rico em Lipídios',
        sys: 'Abdome & Pelve',
        findings: ['Queda de sinal out-of-phase', 'Washout'],
        rx: 'Sem papel diagnóstico.',
        usg: 'Nódulo adrenal homogêneo, bem delimitado, hipoecoico.',
        tc: 'Atenuação ≤ 10 UH na TC sem contraste é diagnóstica. Se > 10 UH (pobre em lipídios), washout absoluto ≥ 60% ou relativo ≥ 40% aos 15 min.',
        rm: 'Queda de sinal na sequência Out-of-Phase vs In-Phase (SII > 16,5% ou ASR < 0,71).',
        ddx: 'Metástase adrenal, feocromocitoma, carcinoma adrenocortical.'
      },
      {
        name: 'Feocromocitoma Adrenal',
        sys: 'Abdome & Pelve',
        findings: ['T2 muito hiperintenso', 'Washout'],
        rx: 'Sem papel diagnóstico.',
        usg: 'Massa adrenal bem delimitada, heterogênea, frequentemente hipervascular.',
        tc: 'Atenuação pré-contraste geralmente > 10–20 UH, intenso realce arterial heterogêneo (pode simular washout de adenoma — correlacionar com clínica/metanefrinas).',
        rm: 'Clássico sinal da "lâmpada" (marcado hipersinal em T2) sem queda de sinal em Out-of-Phase.',
        ddx: 'Adenoma pobre em lipídios, metástase hipervascular, carcinoma adrenocortical.'
      },
      {
        name: 'Apendicite Aguda',
        sys: 'Abdome & Pelve',
        findings: ['Sinal do alvo / halo'],
        rx: 'Apendicolito calcificado no QID (< 10%) e íleo adinâmico regional.',
        usg: 'Estrutura tubular em fundo cego, não compressível, diâmetro > 6 mm, aspecto em "alvo" no transverso, hiperemia parietal e gordura hiperecoica.',
        tc: 'Apêndice distendido (> 6 mm), espessamento e hiperrealce parietal, densificação da gordura mesoapendicular, apendicolito e eventual coleção.',
        rm: 'Gestantes/pediatria: apêndice > 6 mm com hipersinal T2 parietal/periapendicular e restrição à difusão.',
        ddx: 'Adenite mesentérica, diverticulite de Meckel/cecal, DIP.'
      },
      {
        name: 'Diverticulite Aguda Colônica',
        sys: 'Abdome & Pelve',
        findings: ['Gás intralesional / Pneumatose'],
        rx: 'Pneumoperitônio se perfuração livre.',
        usg: 'Espessamento segmentar da parede do sigmoide com divertículo inflamado hiperecogênico e gordura peridiverticular hiperecoica dolorosa à compressão.',
        tc: 'Espessamento parietal segmentar com divertículos, densificação da gordura pericólica, líquido livre e eventuais bolhas gasosas extraluminais ou abscesso (Hinchey).',
        rm: 'Espessamento parietal T2 elevado e borramento mesentérico (alternativa sem radiação).',
        ddx: 'Carcinoma colorretal perfurado, apendagite epiploica, colite isquêmica.'
      },
      {
        name: 'Colecistite Aguda Calculosa',
        sys: 'Abdome & Pelve',
        findings: ['Sinal do alvo / halo'],
        rx: 'Cálculos radiopacos (apenas 15–20%); gás na parede se enfisematosa.',
        usg: 'Exame de escolha: cálculo impactado no infundíbulo/colo, espessamento parietal > 3 mm (delaminação), líquido pericolecístico e sinal de Murphy ultrassonográfico positivo.',
        tc: 'Vesícula distendida, espessamento e hiperrealce parietal, borramento gorduroso e hiperemia hepática transitória adjacente (THAD).',
        rm: 'Edema parietal e líquido pericolecístico hiperintensos em T2/Fat-Sat; colangio-RM afasta coledocolitíase.',
        ddx: 'Adenomiomatose, hepatite aguda, espessamento secundário (ascite/ICC).'
      },
      {
        name: 'Pancreatite Aguda',
        sys: 'Abdome & Pelve',
        findings: ['Realce em anel'],
        rx: 'Alça sentinela / sinal do cólon cortado.',
        usg: 'Avalia etiologia biliar (colelitíase/coledocolitíase); pâncreas aumentado e hipoecoico.',
        tc: 'Aumento focal/difuso do pâncreas, densificação da gordura peripancreática, coleções líquidas agudas e áreas sem realce (necrose — CTSI Modificado).',
        rm: 'Melhor para caracterizar conteúdo sólido/necrótico em coleções (WON) e avaliar integridade do ducto de Wirsung.',
        ddx: 'Neoplasia pancreática obstrutiva, pancreatite autoimune, úlcera perfurada.'
      },
      {
        name: 'Cistoadenoma Seroso Pancreático',
        sys: 'Abdome & Pelve',
        findings: ['Cicatriz central'],
        rx: 'Raramente calcificação central em "explosão solar".',
        usg: 'Lesão pancreática lobulada microcística (pode parecer sólida se microcistos muito pequenos).',
        tc: 'Lesão multicística em "favo de mel" (microcistos < 2 cm), sem comunicação com o ducto pancreático, com cicatriz fibrosa central (frequentemente calcificada).',
        rm: 'Agrupamento de microcistos hiperintensos em T2 com cicatriz central hipointensa e septos finos com realce.',
        ddx: 'IPMN de ramo secundário, cistoadenoma mucinoso, TNE cístico.'
      },
      {
        name: 'IPMN (Neoplasia Mucinosa Papilar Intraductal)',
        sys: 'Abdome & Pelve',
        findings: ['Cisto com nódulo mural'],
        rx: 'Sem papel diagnóstico.',
        usg: 'Lesão cística pancreática (ou dilatação do Wirsung); ecoendoscopia avalia nódulos murais.',
        tc: 'Cisto pancreático (ramo secundário, mais comum no processo uncinado) ou dilatação difusa do ducto principal (> 5 mm); pesquisar estigmas de alto risco (nódulo mural ≥ 5 mm com realce).',
        rm: 'Colangio-RM é padrão-ouro para demonstrar a comunicação direta do cisto com o ducto pancreático principal.',
        ddx: 'Cistoadenoma seroso, cistoadenoma mucinoso, pseudocisto.'
      },

      // ==================== TÓRAX ====================
      {
        name: 'Hamartoma Pulmonar',
        sys: 'Tórax',
        findings: ['Calcificação em pipoca', 'Gordura macroscópica'],
        rx: 'Nódulo pulmonar solitário bem circunscrito, geralmente periférico, com calcificação grosseira central ("em pipoca").',
        usg: 'Sem papel diagnóstico.',
        tc: 'Nódulo liso/lobulado contendo focos de gordura (−40 a −120 UH) e/ou calcificações "em pipoca" — achados benignos definitivos.',
        rm: 'Hipersinal focal T1 com queda no Fat-Sat; septações internas com realce.',
        ddx: 'Carcinoide pulmonar, granuloma, adenocarcinoma.'
      },
      {
        name: 'Pneumonia em Organização (COP)',
        sys: 'Tórax',
        findings: ['Vidro fosco', 'Sinal do alvo / halo'],
        rx: 'Consolidações periféricas ou peribroncovasculares bilaterais, frequentemente migratórias.',
        usg: 'Consolidações subpleurais com broncogramas aéreos dinâmicos.',
        tc: 'Consolidações e vidro fosco peribroncovasculares/subpleurais e sinal do "halo invertido" (atoll sign: vidro fosco central circundado por anel de consolidação).',
        rm: 'Áreas de hipersinal T2 periférico.',
        ddx: 'Pneumonia eosinofílica crônica, adenocarcinoma mucinoso, infarto pulmonar.'
      },
      {
        name: 'Aspergilose Pulmonar Angioinvasiva',
        sys: 'Tórax',
        findings: ['Vidro fosco', 'Sinal do alvo / halo', 'Sinal do crescente aéreo'],
        rx: 'Nódulos ou consolidações mal definidas em paciente neutropênico.',
        usg: 'Sem papel diagnóstico.',
        tc: 'Nódulo/massa circundado por halo de vidro fosco ("sinal do halo" — hemorragia perilesional) evoluindo para sinal do "crescente aéreo" na recuperação neutrofílica.',
        rm: 'Nódulo com sinal alvo em T2/T1+C.',
        ddx: 'Mucormicose, infarto hemorrágico, metástases hemorrágicas.'
      },
      {
        name: 'Aspergiloma (Micetoma)',
        sys: 'Tórax',
        findings: ['Sinal do crescente aéreo'],
        rx: 'Massa arredondada no interior de cavidade pulmonar preexistente (geralmente lobo superior) com halo aéreo superior.',
        usg: 'Sem papel diagnóstico.',
        tc: 'Massa intracavitária móvel à mudança de decúbito (prona/supina) formando o sinal do crescente aéreo ("sinal de Monod").',
        rm: 'Hipointensa em T1 e T2 sem realce interno pelo contraste.',
        ddx: 'Coágulo intracavitário, carcinoma escamoso escavado, abscesso.'
      },
      {
        name: 'Fibrose Pulmonar Idiopática (Padrão PIU / UIP)',
        sys: 'Tórax',
        findings: ['Faveolamento / Bronquiectasia'],
        rx: 'Opacidades reticulares basais e periféricas com redução volumétrica pulmonar.',
        usg: 'Linhas B difusas e irregularidade pleural.',
        tc: 'TCAR: predomínio subpleural e basal, faveolamento (cistos empilhados), reticulação grosseira e bronquiectasias/bronquiolectasias de tração, sem vidro fosco predominante.',
        rm: 'Sem papel rotineiro.',
        ddx: 'PINE fibrótica, pneumonite de hipersensibilidade crônica, asbestose, colagenoses.'
      },
      {
        name: 'Sarcoidose Pulmonar',
        sys: 'Tórax',
        findings: ['Linfonodomegalia hilar/mediastinal', 'Calcificação periférica / casca de ovo'],
        rx: 'Linfonodomegalia hilar bilateral simétrica e paratraqueal direita ("tríade de Garland"), com ou sem infiltrado reticulonodular superior.',
        usg: 'Sem papel diagnóstico.',
        tc: 'Micronódulos de distribuição perilinfática (fissuras, feixes broncovasculares e subpleurais) predominando nos lobos superiores + linfonodos hilares/mediastinais (podem ter calcificação em "casca de ovo").',
        rm: 'RM cardíaca avalia realce tardio miocárdico na sarcoidose cardíaca.',
        ddx: 'Silicose, linfangite carcinomatosa, tuberculose, linfoma.'
      },
      {
        name: 'Tuberculose Pulmonar Pós-Primária',
        sys: 'Tórax',
        findings: ['Árvore em brotamento', 'Linfonodomegalia hilar/mediastinal'],
        rx: 'Consolidações e cavidades nos segmentos apicais/posteriores dos lobos superiores ou superiores dos lobos inferiores.',
        usg: 'Avalia derrame pleural septado/empiema.',
        tc: 'Cavidades de paredes espessas associadas a nódulos centrolobulares e opacidades em "árvore em brotamento" (disseminação endobrônquica) e linfonodos com necrose central.',
        rm: 'Sem papel rotineiro no parênquima.',
        ddx: 'Micobacteriose não tuberculosa, pneumonia necrotizante, carcinoma escamoso.'
      },
      {
        name: 'ABPA (Aspergilose Broncopulmonar Alérgica)',
        sys: 'Tórax',
        findings: ['Sinal do dedo de luva', 'Faveolamento / Bronquiectasia'],
        rx: 'Opacidades tubulares ramificadas peri-hilares ("dedo de luva") e bronquiectasias centrais.',
        usg: 'Sem papel diagnóstico.',
        tc: 'Bronquiectasias varicosas/císticas centrais (predomínio em lobos superiores) preenchidas por impactação mucoide frequentemente hiperatenuante (HAM — altamente específica).',
        rm: 'Impactação mucoide com hipersinal T1 e hipossinal T2.',
        ddx: 'Fibrose cística, asma grave, atresia brônquica.'
      },
      {
        name: 'Tromboembolismo Pulmonar (TEP) Agudo',
        sys: 'Tórax',
        findings: ['Sinal do vaso hiperdenso / falha enchimento'],
        rx: 'Habitualmente normal; raramente sinal de Westermark (oligoemia), corcova de Hampton (infarto periférico) ou sinal de Palla.',
        usg: 'Doppler venoso de MMII pesquisa TVP associada.',
        tc: 'AngioTC: falha de enchimento intraluminal central ("sinal do trilho/polo mint") ou em sela nas artérias pulmonares; avaliar relação VD/VE (> 1,0) e retificação septal.',
        rm: 'AngioRM reservada a contraindicações absolutas à AngioTC.',
        ddx: 'Artefato de fluxo/movimento, sarcoma de artéria pulmonar, TEP crônico.'
      },
      {
        name: 'Dissecção Aórtica Aguda',
        sys: 'Tórax',
        findings: ['Sinal do vaso hiperdenso / falha enchimento'],
        rx: 'Alargamento mediastinal (> 8 cm), deslocamento interno de calcificações intimais ("sinal do cálcio") e derrame pleural esquerdo.',
        usg: 'Ecocardiograma transesofágico visualiza flap intimal na raiz aórtica.',
        tc: 'AngioTC: flap intimal separando luz verdadeira (menor, realce precoce) e falsa luz (maior, "sinal do bico" e cobwebs); classificar Stanford A (envolve ascendente) vs B.',
        rm: 'Excelente para seguimento crônico sem radiação.',
        ddx: 'Hematoma intramural aórtico, úlcera aterosclerótica penetrante, artefato de pulsação.'
      },

      // ==================== NEURO & C/P ====================
      {
        name: 'Glioblastoma (GBM — IDH-wildtype)',
        sys: 'Neuro & C/P',
        findings: ['Realce em anel', 'Restrição à difusão (DWI)'],
        rx: 'Sem papel diagnóstico.',
        usg: 'Apenas intraoperatório.',
        tc: 'Massa intra-axial heterogênea com centro necrótico hipoatenuante, realce anelar espesso/irregular, edema vasogênico e efeito de massa.',
        rm: 'Realce periférico irregular em T1+C delimitando necrose, restrição na borda celular sólida, edema FLAIR infiltrativo (pode cruzar o corpo caloso — "asa de borboleta") e perfusão rCBV elevada.',
        ddx: 'Abscesso cerebral, metástase solitária, linfoma primário do SNC, lesão desmielinizante tumefativa.'
      },
      {
        name: 'Abscesso Cerebral Piogênico',
        sys: 'Neuro & C/P',
        findings: ['Realce em anel', 'Restrição à difusão (DWI)'],
        rx: 'Sem papel diagnóstico.',
        usg: 'Coleção hipoecoica capsulada (em lactentes via fontanela).',
        tc: 'Lesão hipoatenuante com cápsula fina e regular de realce anelar, associada a edema vasogênico.',
        rm: 'Marcada restrição à difusão no centro purulento (DWI muito alto / ADC muito baixo — oposto à necrose tumoral), cápsula fina e "sinal do duplo anel" em T2/SWI.',
        ddx: 'Glioblastoma, metástase necrótica, neurocisticercose.'
      },
      {
        name: 'AVC Isquêmico Agudo',
        sys: 'Neuro & C/P',
        findings: ['Restrição à difusão (DWI)', 'Sinal do vaso hiperdenso / falha enchimento'],
        rx: 'Sem papel diagnóstico.',
        usg: 'Doppler carotídeo/transcraniano avalia estenose ou oclusão.',
        tc: 'Sinal da ACM hiperdensa, perda da diferenciação córtico-subcortical (apagamento da ínsula/lentiforme) e hipoatenuação (ASPECTS).',
        rm: 'Restrição à difusão (DWI↑ / ADC↓) já nos primeiros minutos; FLAIR positivo após ~4,5–6h (mismatch DWI-FLAIR).',
        ddx: 'Encefalite, estado pós-ictal, migrânea hemiplégica, hipoglicemia.'
      },
      {
        name: 'Trombose Venosa Cerebral (TVC)',
        sys: 'Neuro & C/P',
        findings: ['Sinal do vaso hiperdenso / falha enchimento', 'Hipersinal T1 (sem contraste)'],
        rx: 'Sem papel diagnóstico.',
        usg: 'Doppler transfontanelar em neonatos.',
        tc: 'Sem contraste: seio dural ou veia cortical hiperdensa ("sinal do cordão"). Com contraste/AngioTC venosa: falha de enchimento triangular no seio sagital superior ("sinal do delta vazio").',
        rm: 'Ausência de flow-void normal no seio dural, trombo hiperintenso em T1 (subagudo), artefato de blooming no T2*/SWI e falha na AngioRM venosa; infartos venosos hemorrágicos fora de território arterial.',
        ddx: 'Granulação aracnoidea gigante, hipoplasia de seio transverso.'
      },
      {
        name: 'Meningioma',
        sys: 'Neuro & C/P',
        findings: ['Cauda dural'],
        rx: 'Hiperostose localizada da tábua óssea interna.',
        usg: 'Sem papel diagnóstico.',
        tc: 'Massa extra-axial bem delimitada, discretamente hiperatenuante na fase pré, frequentemente calcificada, com intenso realce homogêneo e hiperostose óssea adjacente.',
        rm: 'Isointenso ao córtex em T1 e T2, fenda liquórica (cleft sign), intenso realce homogêneo pós-contraste e espessamento dural adjacente ("cauda dural").',
        ddx: 'Metástase dural, schwannoma, tumor fibroso solitário.'
      },
      {
        name: 'Schwannoma Vestibular (VIII Par)',
        sys: 'Neuro & C/P',
        findings: ['Cisto com nódulo mural'],
        rx: 'Alargamento do conduto auditivo interno (histórico).',
        usg: 'Sem papel diagnóstico.',
        tc: 'Alargamento ósseo do conduto auditivo interno (CAI) e massa no ângulo pontocerebelar.',
        rm: 'Massa extra-axial centrada no CAI estendendo-se para o ângulo pontocerebelar ("aspecto em casquinha de sorvete"), hipersinal T2 heterogêneo/cístico e intenso realce em T1+C.',
        ddx: 'Meningioma do ângulo pontocerebelar, cisto epidermoide, metástase.'
      },
      {
        name: 'Cisto Epidermoide Intracraniano',
        sys: 'Neuro & C/P',
        findings: ['Restrição à difusão (DWI)'],
        rx: 'Raramente erosão óssea se intradiploico.',
        usg: 'Sem papel diagnóstico.',
        tc: 'Lesão extra-axial hipoatenuante semelhante ao líquor (ângulo pontocerebelar), sem realce.',
        rm: 'Segue o líquor em T1/T2, porém não suprime no FLAIR ("FLAIR sujo") e apresenta restrição brilhante na DWI (diferenciando-o do cisto aracnoide).',
        ddx: 'Cisto aracnoide, cisto dermoide, schwannoma cístico.'
      },
      {
        name: 'Hemangioblastoma (Cerebelo / Medula)',
        sys: 'Neuro & C/P',
        findings: ['Cisto com nódulo mural'],
        rx: 'Sem papel diagnóstico.',
        usg: 'Sem papel diagnóstico.',
        tc: 'Lesão cística na fossa posterior com pequeno nódulo mural periférico de intenso realce.',
        rm: 'Cisto com sinal próximo ao líquor + nódulo mural subpial com intenso realce homogêneo em T1+C e flow-voids vasculares proeminentes.',
        ddx: 'Astrocitoma pilocítico, metástase cística.'
      },
      {
        name: 'Metástase Cerebral',
        sys: 'Neuro & C/P',
        findings: ['Realce em anel', 'Hipersinal T1 (sem contraste)'],
        rx: 'Sem papel diagnóstico.',
        usg: 'Sem papel diagnóstico.',
        tc: 'Múltiplas lesões na transição córtico-subcortical com realce nodular ou anelar e edema vasogênico desproporcional.',
        rm: 'Lesões bem delimitadas na junção substância cinzenta-branca, realce sólido/anelar (hipersinal T1 pré se melanoma ou hemorrágica) e edema vasogênico sem infiltração cortical.',
        ddx: 'Abscesso múltiplo, neurocisticercose, glioblastoma multifocal.'
      },
      {
        name: 'Esclerose Múltipla (EM)',
        sys: 'Neuro & C/P',
        findings: ['Realce em anel'],
        rx: 'Sem papel diagnóstico.',
        usg: 'Sem papel diagnóstico.',
        tc: 'Baixa sensibilidade (placas crônicas podem aparecer hipoatenuantes).',
        rm: 'Placas ovais hiperintensas em T2/FLAIR periventriculares perpendiculares aos ventrículos ("dedos de Dawson"), justacorticais, infratentoriais e medulares; lesões ativas apresentam realce nodular ou em "anel incompleto" (aberto para o córtex).',
        ddx: 'Microangiopatia (Fazekas), NMOSD, ADEM, vasculite do SNC.'
      },
      {
        name: 'Malformação Cavernosa (Cavernoma)',
        sys: 'Neuro & C/P',
        findings: ['Calcificação em pipoca', 'Hipersinal T1 (sem contraste)', 'Nível líquido-líquido'],
        rx: 'Sem papel diagnóstico.',
        usg: 'Sem papel diagnóstico.',
        tc: 'Foco hiperatenuante (sangue/calcificação) sem efeito de massa ou edema significativo.',
        rm: 'Aspecto clássico em "pipoca" (núcleo heterogêneo T1/T2 por sangue em diferentes estágios) circundado por halo completo hipointenso de hemossiderina em T2 e marcado blooming no SWI/T2*.',
        ddx: 'Metástase hemorrágica, MAV, micro-hemorragia hipertensiva/amiloide.'
      },

      // ==================== MUSCULOESQUELÉTICO (MSK) ====================
      {
        name: 'Osteoma Osteoide',
        sys: 'MSK',
        findings: ['Edema da medula óssea', 'Sinal do alvo / halo'],
        rx: 'Espessamento cortical fusiforme denso com pequeno nicho radiolucente (< 1,5–2 cm).',
        usg: 'Sinovite reacional se intra-articular.',
        tc: 'Método de escolha: demonstra o nicho radiolucente bem delimitado (< 1,5 cm) com calcificação puntiforme central ("alvo") circundado por esclerose cortical.',
        rm: 'Extenso edema reacional da medula óssea e partes moles adjacentes + realce intenso do nicho no estudo dinâmico.',
        ddx: 'Abscesso de Brodie, fratura por estresse, osteoblastoma (> 2 cm).'
      },
      {
        name: 'Necrose Avascular da Cabeça Femoral (NAV)',
        sys: 'MSK',
        findings: ['Edema da medula óssea'],
        rx: 'Normal inicialmente; evolui para esclerose, sinal do "crescente subcondral" e colapso articular.',
        usg: 'Derrame articular inespecífico.',
        tc: 'Alteração do padrão trabecular ("asterisco"), fratura subcondral e colapso.',
        rm: 'Mais sensível: banda serpiginosa hipointensa em T1 + "sinal da dupla linha" em T2 (anel interno hiperintenso de granulação e externo hipointenso de esclerose).',
        ddx: 'Osteoporose transitória do quadril, fratura por insuficiência subcondral.'
      },
      {
        name: 'Encondroma',
        sys: 'MSK',
        findings: ['Calcificação em pipoca', 'T2 muito hiperintenso'],
        rx: 'Lesão lítica metafisária central bem definida com matriz condroide ("arcos e anéis" ou "pipoca") e discreto recortado endosteal.',
        usg: 'Sem papel diagnóstico.',
        tc: 'Define matriz condroide calcificada e profundidade do recortado endosteal (< 2/3 da espessura cortical).',
        rm: 'Lóbulos cartilaginosos com marcado hipersinal em T2 e realce septal/periférico; ausência de edema medular ou massa de partes moles.',
        ddx: 'Condrossarcoma de baixo grau, infarto ósseo.'
      },
      {
        name: 'Osteossarcoma Convencional',
        sys: 'MSK',
        findings: ['Reação periosteal agressiva', 'Edema da medula óssea'],
        rx: 'Lesão metafisária agressiva (joelho/úmero proximal em jovens) com zona de transição larga, matriz osteoide ("nuvem"), reação periosteal espiculada ("raios de sol") e triângulo de Codman.',
        usg: 'Avalia componente de partes moles e relação vascular.',
        tc: 'Delimita destruição cortical e matriz osteoide mineralizada; TC tórax para estadiamento pulmonar.',
        rm: 'Padrão-ouro para estadiamento local: extensão intramedular (T1), skip lesions, invasão fisária e feixe neurovascular.',
        ddx: 'Sarcoma de Ewing, osteomielite agressiva, metástase.'
      },
      {
        name: 'Cisto Ósseo Aneurismático (COA)',
        sys: 'MSK',
        findings: ['Nível líquido-líquido'],
        rx: 'Lesão lítica metafisária excêntrica, insuflativa ("bolha de sabão"), bem delimitada com fina casca cortical.',
        usg: 'Raramente utilizado.',
        tc: 'Demonstra fina margem cortical preservada e eventuais níveis líquido-líquido.',
        rm: 'Múltiplas lojas císticas contendo clássicos níveis líquido-líquido (produtos hemáticos sedimentados) com realce apenas nos septos finos, sem massa sólida nodular.',
        ddx: 'Tumor de células gigantes (pode ter COA secundário), cisto ósseo simples, osteossarcoma telangiectásico.'
      },
      {
        name: 'Tumor de Células Gigantes (TCG)',
        sys: 'MSK',
        findings: ['Nível líquido-líquido'],
        rx: 'Lesão lítica epifisária-metafisária excêntrica em esqueleto maduro (fise fechada), estendendo-se até o osso subcondral, sem borda esclerótica e sem matriz calcificada.',
        usg: 'Sem papel diagnóstico.',
        tc: 'Avalia adelgaçamento/rotura cortical e fratura patológica subcondral.',
        rm: 'Sinal baixo a intermediário em T1 e T2 (hemossiderina/colágeno), realce sólido ávido e possíveis níveis líquido-líquido (COA secundário).',
        ddx: 'Condroblastoma (fise aberta), cisto ósseo aneurismático, tumor marrom.'
      },
      {
        name: 'Osteomielite Subaguda / Abscesso de Brodie',
        sys: 'MSK',
        findings: ['Edema da medula óssea', 'Realce em anel', 'Hipersinal T1 (sem contraste)'],
        rx: 'Lesão lítica metafisária bem circunscrita (tíbia proximal/distal) com espesso halo de esclerose reacional.',
        usg: 'Pesquisa coleção subperiosteal ou derrame articular.',
        tc: 'Cavidade lítica com esclerose circundante e eventual trajeto fistuloso (cloaca) ou sequestro ósseo.',
        rm: 'Clássico "sinal da penumbra" (halo de discreto hipersinal em T1 pré-contraste ao redor da cavidade central por tecido de granulação vascularizado), realce anelar e intenso edema medular.',
        ddx: 'Osteoma osteoide, granuloma eosinofílico, condroblastoma.'
      },

      // ==================== MAMA & GINECO ====================
      {
        name: 'Teratoma Maduro Ovariano (Cisto Dermoide)',
        sys: 'Mama & Gineco',
        findings: ['Gordura macroscópica', 'Cisto com nódulo mural', 'Hipersinal T1 (sem contraste)', 'Nível líquido-líquido'],
        rx: 'Calcificação dentária / óssea na projeção pélvica.',
        usg: 'Nódulo hiperecogênico com sombra acústica posterior ("nódulo de Rokitansky"), linhas/pontos ecogênicos (pelos) e nível líquido-gordura.',
        tc: 'Lesão anexial contendo gordura macroscópica (< −20 UH), nível gordura-líquido e calcificações/dentes.',
        rm: 'Hipersinal T1 com queda acentuada no Fat-Sat e deslocamento químico (chemical shift).',
        ddx: 'Endometrioma, cisto hemorrágico, teratoma imaturo.'
      },
      {
        name: 'Endometrioma Ovariano',
        sys: 'Mama & Gineco',
        findings: ['Hipersinal T1 (sem contraste)'],
        rx: 'Sem papel diagnóstico.',
        usg: 'Cisto unilocular/multilocular com ecos internos homogêneos de baixa amplitude ("vidro moído"), sem fluxo interno ao Doppler.',
        tc: 'Cisto anexial hiperatenuante inespecífico.',
        rm: 'Hipersinal homogêneo intenso em T1 (NÃO suprime no Fat-Sat) com queda de sinal em T2 ("T2 shading" / dark spot sign).',
        ddx: 'Cisto hemorrágico funcional, teratoma, cistoadenoma mucinoso.'
      },
      {
        name: 'Torção Ovariana / Anexial',
        sys: 'Mama & Gineco',
        findings: ['Sinal do redemoinho'],
        rx: 'Sem papel diagnóstico.',
        usg: 'Ovário marcadamente aumentado, edemaciado e hiperecogênico com folículos deslocados para a periferia ("colar de pérolas"), líquido livre e "sinal do redemoinho" no pedículo; ausência ou assimetria de fluxo ao Doppler (fluxo presente não exclui).',
        tc: 'Ovário aumentado em posição mediana/anômala, espessamento tubário, desvio uterino para o lado torcido e ausência de realce.',
        rm: 'Edema estromal hiperintenso em T2, folículos periféricos e pedículo vascular torcido sem realce.',
        ddx: 'Cisto hemorrágico roto, abscesso tubo-ovariano, apendicite.'
      },
      {
        name: 'Fibroadenoma Mamário',
        sys: 'Mama & Gineco',
        findings: ['Calcificação em pipoca'],
        rx: 'Mamografia: nódulo ovalado, circunscrito; quando involuído apresenta calcificações grosseiras típicas "em pipoca" (BI-RADS 2).',
        usg: 'Nódulo oval, circunscrito, paralelo à pele ("mais largo que alto"), hipoecoico homogêneo.',
        tc: 'Achado incidental circunscrito com realce lento.',
        rm: 'Nódulo oval circunscrito com septações internas hipointensas em T2 que não realçam e curva cinética tipo I (persistente).',
        ddx: 'Cisto espesso, tumor filoides, carcinoma circunscrito.'
      },
      {
        name: 'Carcinoma Ductal Invasivo (CDI) da Mama',
        sys: 'Mama & Gineco',
        findings: ['Washout', 'Restrição à difusão (DWI)'],
        rx: 'Mamografia: nódulo irregular de margens espiculadas ou indistintas, alta densidade, frequentemente associado a microcalcificações pleomórficas agrupadas (BI-RADS 5).',
        usg: 'Nódulo hipoecoico irregular, margens espiculadas/anguladas, orientação não paralela ("mais alto que largo") e sombra acústica posterior.',
        tc: 'Estadiamento sistêmico (tórax/abdome).',
        rm: 'Massa irregular com realce precoce intenso, curva cinética tipo III (washout) ou realce anelar e restrição à difusão.',
        ddx: 'Cicatriz radial, esteatonecrose, mastite granulomatosa.'
      },
      {
        name: 'Adenomiose Uterina',
        sys: 'Mama & Gineco',
        findings: ['Hipersinal T1 (sem contraste)'],
        rx: 'Sem papel diagnóstico.',
        usg: 'Útero globoso e assimétrico, miométrio heterogêneo com estrias acústicas em "cortina veneciana", cistos miometriais e zona juncional mal definida.',
        tc: 'Útero aumentado inespecífico.',
        rm: 'Padrão-ouro: espessamento da zona juncional ≥ 12 mm em T2, com pequenos focos hiperintensos em T2 (e ocasionalmente em T1) correspondentes a ilhas endometriais ectópicas.',
        ddx: 'Leiomioma uterino, contração miometrial transitória, carcinoma endometrial.'
      },
      {
        name: 'Leiomioma Uterino (Mioma)',
        sys: 'Mama & Gineco',
        findings: ['Calcificação em pipoca'],
        rx: 'Calcificações pélvicas grosseiras em "pipoca / amora".',
        usg: 'Nódulo miometrial bem circunscrito, hipoecoico, frequentemente com sombra acústica posterior e vascularização periférica.',
        tc: 'Massa uterina bem delimitada que distorce o contorno, frequentemente calcificada.',
        rm: 'Nódulo bem circunscrito com marcado hipossinal em T2 (músculo liso/colágeno); se degeneração hialina/cística/vermelha pode apresentar hipersinal T2 ou T1.',
        ddx: 'Adenomiose focal (adenomioma), leiomiossarcoma, fibroma ovariano.'
      },

      // ==================== PEDIATRIA ====================
      {
        name: 'Estenose Hipertrófica do Piloro (EHP)',
        sys: 'Pediatria',
        findings: ['Sinal do alvo / halo'],
        rx: 'Distensão gástrica acentuada ("sinal da lagarta") com escassez de gás distal.',
        usg: 'Exame de escolha: espessura muscular pilórica ≥ 3,0 mm, comprimento do canal ≥ 15–17 mm, sinal do "alvo" (transverso) sem abertura à passagem gástrica.',
        tc: 'Não indicado.',
        rm: 'Não indicado.',
        ddx: 'Piloroespasmo transitório, refluxo gastroesofágico, membrana antral.'
      },
      {
        name: 'Atresia Duodenal',
        sys: 'Pediatria',
        findings: ['Sinal da dupla bolha'],
        rx: 'Sinal clássico da "dupla bolha" (estômago e bulbo duodenal distendidos por ar) com ausência total de gás intestinal distal.',
        usg: 'Pré-natal/neonatal: duas estruturas císticas anecoicas comunicantes no abdome superior associadas a polidrâmnio.',
        tc: 'Não indicado.',
        rm: 'Fetal: confirma obstrução duodenal e pesquisa malformações associadas (trissomia 21, pâncreas anular).',
        ddx: 'Má rotação com volvo de intestino médio, pâncreas anular.'
      },
      {
        name: 'Invaginação Intestinal (Intussuscepção)',
        sys: 'Pediatria',
        findings: ['Sinal do alvo / halo', 'Sinal do redemoinho'],
        rx: 'Opacidade de partes moles no QSD, sinal do crescente e escassez de gás no cólon direito.',
        usg: 'Exame de escolha: sinal do "alvo" ou "rosquinha" (anéis concêntricos > 2,5–3 cm no transverso) e "pseudo-rim" no longitudinal, contendo gordura mesentérica e linfonodos.',
        tc: 'Alça dentro de alça com gordura mesentérica e vasos invaginados (reservada para casos atípicos).',
        rm: 'Não indicado na urgência.',
        ddx: 'Adenite mesentérica, enterocolite, apendicite aguda.'
      },
      {
        name: 'Enterocolite Necrosante (ECN)',
        sys: 'Pediatria',
        findings: ['Gás intralesional / Pneumatose'],
        rx: 'Alças intestinais fixas e distendidas, pneumatose intestinal (gás linear ou bolhoso na parede da alça), gás no sistema venoso portal e pneumoperitônio (sinal de Rigler / bola de futebol americano).',
        usg: 'Detecta precocemente pneumatose (focos hiperecoicos parietais), microbolhas na veia porta, espessamento/adelgaçamento parietal e ausência de fluxo ao Doppler (necrose).',
        tc: 'Não indicado.',
        rm: 'Não indicado.',
        ddx: 'Perfuração intestinal espontânea, íleo meconial, sepse neonatal.'
      },
      {
        name: 'Neuroblastoma (Adrenal / Retroperitoneal)',
        sys: 'Pediatria',
        findings: ['Calcificação em pipoca', 'Restrição à difusão (DWI)'],
        rx: 'Massa abdominal calcificada deslocando alças intestinais.',
        usg: 'Massa suprarrenal heterogênea, frequentemente com calcificações puntiformes, deslocando o rim inferiormente.',
        tc: 'Massa retroperitoneal heterogênea com calcificações frequentes (80–90%) que cruza a linha média e ENGLOBA (sem invadir luz) os grandes vasos (aorta, VCI, artérias renais).',
        rm: 'Melhor para avaliar extensão para o canal vertebral (forames neurais) e medula óssea.',
        ddx: 'Tumor de Wilms (desloca vasos e raramente calcifica), hemorragia adrenal neonatal.'
      },
      {
        name: 'Tumor de Wilms (Nefroblastoma)',
        sys: 'Pediatria',
        findings: ['Restrição à difusão (DWI)'],
        rx: 'Grande massa abdominal deslocando alças.',
        usg: 'Volumosa massa renal intrínseca ("sinal da garra") heterogênea; Doppler avalia trombo na veia renal e VCI.',
        tc: 'Massa renal bem delimitada com "sinal da garra" do parênquima renal normal, que DESLOCA (não engloba) os grandes vasos, raramente calcifica (< 15%) e pode invadir a veia renal/VCI.',
        rm: 'Avalia nefroblastomatose associada e acometimento renal bilateral (5–10%) sem radiação.',
        ddx: 'Neuroblastoma, nefroma mesoblástico congênito, sarcoma de células claras.'
      },
      {name:'Abscesso Hepático',sys:'Abdome & Pelve',findings:['Realce periférico','Restrição à difusão (DWI)','Conteúdo líquido'],rx:'Geralmente inespecífico; pode haver nível hidroaéreo.',usg:'Coleção hipoecoica ou complexa, com debris e hiperemia periférica.',tc:'Coleção hipoatenuante com realce periférico; gás intralesional favorece o diagnóstico.',rm:'Centro com hipersinal T2 e restrição à difusão, com realce capsular.',ddx:'Metástase necrótica, cisto complicado, hematoma.'},
      {name:'Diverticulite Aguda',sys:'Abdome & Pelve',findings:['Espessamento parietal','Estriações da gordura','Abscesso'],rx:'Pode haver íleo ou pneumoperitônio em complicações.',usg:'Divertículo inflamado não compressível com gordura hiperecogênica adjacente.',tc:'Espessamento segmentar e densificação pericólica desproporcional; avalia abscesso e perfuração.',rm:'Espessamento e edema pericólico, alternativa selecionada sem radiação.',ddx:'Carcinoma colorretal, colite, apendicite.'},
      {name:'Embolia Pulmonar',sys:'Tórax',findings:['Falha de enchimento','Sinal do halo','Derrame pleural'],rx:'Pode ser normal; atelectasia ou derrame são inespecíficos.',usg:'Ecocardiografia pode mostrar sobrecarga direita; Doppler pesquisa TVP.',tc:'Falha de enchimento intraluminal em angio-TC, com avaliação de repercussão ventricular direita.',rm:'Angio-RM é alternativa selecionada, com menor disponibilidade.',ddx:'Artefato de fluxo, linfonodo hilar, vasculite.'},
      {name:'Pneumonia Organizada',sys:'Tórax',findings:['Consolidação','Vidro fosco','Halo invertido'],rx:'Opacidades periféricas ou peribrônquicas, por vezes migratórias.',usg:'Consolidação subpleural com broncograma aéreo, quando periférica.',tc:'Consolidações perilobulares, vidro fosco e possível sinal do halo invertido.',rm:'Uso limitado; consolidações podem mostrar hipersinal T2 e realce.',ddx:'Infecção, infarto pulmonar, adenocarcinoma.'},
      {name:'Esclerose Múltipla',sys:'Neuro & C/P',findings:['Hipersinal T2/FLAIR','Realce','Restrição à difusão (DWI)'],rx:'Sem papel diagnóstico habitual.',usg:'Sem papel diagnóstico.',tc:'Baixa sensibilidade para placas; útil para diagnósticos alternativos.',rm:'Lesões periventriculares, justacorticais/corticais, infratentoriais e medulares; realce indica atividade.',ddx:'Doença de pequenos vasos, neuromielite óptica, MOGAD, vasculite.'},
      {name:'Encefalite Herpética',sys:'Neuro & C/P',findings:['Hipersinal T2/FLAIR','Restrição à difusão (DWI)','Hemorragia'],rx:'Sem achados específicos.',usg:'Sem papel diagnóstico.',tc:'Hipodensidade e edema temporal, podendo ser inicialmente normal.',rm:'Acometimento temporal mesial/ínsula com FLAIR e DWI alterados; focos hemorrágicos podem ocorrer.',ddx:'Infarto, encefalite autoimune, status epiléptico.'},
      {name:'Schwannoma Vestibular',sys:'Neuro & C/P',findings:['Realce','Alargamento do meato acústico'],rx:'Pode alargar o meato acústico interno.',usg:'Sem papel diagnóstico.',tc:'Massa no ângulo pontocerebelar com alargamento do meato; melhor para osso.',rm:'Lesão com realce intenso no meato acústico interno/ângulo pontocerebelar; protocolo de alta resolução.',ddx:'Meningioma, cisto epidermoide.'},
      {name:'Osteomielite',sys:'MSK',findings:['Edema medular','Realce','Coleção'],rx:'Erosão cortical, periostite e esclerose, geralmente tardias.',usg:'Avalia coleções superficiais e derrames; guia punção.',tc:'Excelente para sequestro, gás, cortical e planejamento cirúrgico.',rm:'Edema medular em T1/T2-STIR, realce e avaliação de abscesso/partes moles.',ddx:'Artropatia neuropática, fratura, tumor.'},
      {name:'Lesão do Manguito Rotador',sys:'MSK',findings:['Descontinuidade tendínea','Edema','Atrofia muscular'],rx:'Pode mostrar redução do espaço acromioumeral e entesopatia.',usg:'Avaliação dinâmica de roturas, retração e bursite.',tc:'Artro-TC é alternativa quando RM é contraindicada.',rm:'Demonstra rotura parcial/total, retração, atrofia e infiltração gordurosa.',ddx:'Tendinose, bursite, capsulite adesiva.'},
      {name:'Endometriose Profunda',sys:'Mama & Gineco',findings:['Hipersinal T1 (sem contraste)','Fibrose','Aderências'],rx:'Sem papel diagnóstico habitual.',usg:'Nódulos hipoecoicos, aderências e avaliação dinâmica por compartimentos.',tc:'Baixa especificidade; pode mostrar espessamentos e complicações.',rm:'Focos hemorrágicos hiperintensos em T1 e placas/nódulos fibrosos hipointensos em T2.',ddx:'Neoplasia, doença inflamatória pélvica, leiomioma.'},
      {name:'Torção Ovariana',sys:'Mama & Gineco',findings:['Edema','Ausência/redução de fluxo','Folículos periféricos'],rx:'Sem papel diagnóstico.',usg:'Ovário aumentado, folículos periféricos e pedículo torcido; fluxo arterial ou venoso presente não exclui torção.',tc:'Ovário aumentado, desvio uterino e edema; pode sugerir pedículo torcido.',rm:'Edema em T2, hemorragia em T1 e redução do realce auxiliam o diagnóstico.',ddx:'Cisto hemorrágico, doença inflamatória pélvica.'},
      {name:'Invaginação Intestinal',sys:'Pediatria',findings:['Sinal do alvo','Obstrução'],rx:'Pode mostrar massa de partes moles e sinais de obstrução.',usg:'Sinal do alvo/donut em transversal e pseudorrim em longitudinal; método de escolha.',tc:'Massa em alvo com gordura e vasos mesentéricos invaginados; pesquisa ponto guia.',rm:'Raramente necessária.',ddx:'Apendicite, gastroenterite, vólvulo.'},
      {name:'Displasia do Desenvolvimento do Quadril',sys:'Pediatria',findings:['Desalinhamento','Cobertura acetabular reduzida'],rx:'Avalia índice acetabular e posição após ossificação adequada.',usg:'Método de escolha nos primeiros meses, com avaliação morfológica e dinâmica.',tc:'Uso seletivo para planejamento ou avaliação pós-redução.',rm:'Avalia redução, interposição de partes moles e núcleo cartilaginoso sem radiação.',ddx:'Imaturidade fisiológica, deformidades neuromusculares.'},
      {name:'Colecistite Aguda',sys:'Abdome & Pelve',findings:['Espessamento parietal','Cálculo','Líquido perivesicular'],rx:'Cálculos radiopacos em minoria; pode haver íleo localizado.',usg:'Cálculo impactado, Murphy ultrassonográfico, parede espessada e líquido perivesicular.',tc:'Distensão, espessamento/realce parietal e inflamação adjacente; avalia complicações.',rm:'CPRM avalia via biliar; edema parietal e líquido em T2.',ddx:'Hepatite, congestão, hipoalbuminemia, pancreatite.'},
      {name:'Metástases Hepáticas',sys:'Abdome & Pelve',findings:['Sinal do alvo','Restrição à difusão (DWI)','Realce periférico'],rx:'Geralmente sem achados específicos.',usg:'Lesões hipo, hiper ou em alvo; contraste ultrassonográfico pode aumentar a detecção.',tc:'Frequentemente hipovasculares na fase portal; tumores hipervasculares podem ser melhores na fase arterial.',rm:'DWI aumenta a conspicuidade; padrão T1 baixo/T2 alto e realce dependem do tumor primário.',ddx:'Hemangioma, abscesso, CHC, colangiocarcinoma.'},
      {name:'Carcinoma de Células Renais',sys:'Abdome & Pelve',findings:['Realce','Necrose','Invasão venosa'],rx:'Pode alterar o contorno renal; calcificação ocasional.',usg:'Massa sólida heterogênea com vascularização variável.',tc:'Massa renal com realce; protocolo multifásico avalia subtipo, extensão e trombo venoso.',rm:'T1/T2 e padrão de realce variáveis; útil para trombo, gordura microscópica e caracterização.',ddx:'Oncocitoma, angiomiolipoma pobre em gordura, metástase.'},
      {name:'Pielonefrite Aguda',sys:'Abdome & Pelve',findings:['Nefrograma estriado','Edema','Estriações da gordura'],rx:'Geralmente normal.',usg:'Pode ser normal; aumento renal, alteração de ecogenicidade ou complicações.',tc:'Áreas cuneiformes hipoatenuantes e nefrograma estriado; avalia abscesso, gás e obstrução.',rm:'DWI pode demonstrar focos inflamatórios e abscessos, especialmente quando se evita radiação.',ddx:'Infarto renal, neoplasia, nefrite intersticial.'},
      {name:'Urolitíase',sys:'Abdome & Pelve',findings:['Cálculo','Hidronefrose','Estriações da gordura'],rx:'Cálculos radiopacos podem ser vistos; sensibilidade limitada.',usg:'Foco ecogênico com sombra e artefato twinkle; avalia hidronefrose.',tc:'TC sem contraste é altamente sensível; mede tamanho, localização, densidade e sinais de obstrução.',rm:'Baixa sensibilidade para cálculos; uro-RM avalia dilatação e obstrução.',ddx:'Flebólito, calcificação vascular, papila calcificada.'},
      {name:'Doença de Crohn',sys:'Abdome & Pelve',findings:['Espessamento parietal','Realce estratificado','Restrição à difusão (DWI)'],rx:'Pode mostrar obstrução ou complicações, mas baixa sensibilidade mucosa.',usg:'Espessamento transmural, hiperemia e alterações da gordura mesentérica.',tc:'Enterografia mostra hiperrealce, estratificação, sinal do pente, estenoses, fístulas e abscessos.',rm:'Enterografia demonstra atividade mural e complicações sem radiação; DWI é complementar.',ddx:'Tuberculose, ileíte infecciosa, colite ulcerativa, neoplasia.'},
      {name:'Aneurisma de Aorta Abdominal',sys:'Abdome & Pelve',findings:['Dilatação vascular','Trombo mural','Hematoma'],rx:'Calcificação mural e massa podem ser vistas.',usg:'Mede diâmetro anteroposterior e avalia fluxo; método de rastreamento.',tc:'Angio-TC define diâmetros, extensão, ramos, ruptura e planejamento endovascular.',rm:'Angio-RM é alternativa selecionada para avaliação anatômica e seguimento.',ddx:'Ectasia, pseudoaneurisma, massa retroperitoneal.'},
      {name:'Dissecção de Aorta',sys:'Tórax',findings:['Flap intimal','Duplo lúmen','Hematoma'],rx:'Pode mostrar alargamento mediastinal, mas exame normal não exclui.',usg:'Ecocardiografia, especialmente transesofágica, avalia aorta proximal e complicações.',tc:'Angio-TC demonstra flap, lúmens verdadeiro/falso, extensão e malperfusão.',rm:'Angio-RM caracteriza a dissecção e fluxo, útil em pacientes estáveis e seguimento.',ddx:'Hematoma intramural, úlcera penetrante, artefato pulsátil.'},
      {name:'Fibrose Pulmonar Idiopática / PIU',sys:'Tórax',findings:['Faveolamento','Bronquiectasias de tração','Predomínio basal e subpleural'],rx:'Reticulação basal periférica e perda volumétrica em doença avançada.',usg:'Linhas B são inespecíficas.',tc:'TCAR com reticulação basal/subpleural, bronquiectasias de tração e faveolamento; ausência de achados incompatíveis favorece padrão PIU.',rm:'Uso clínico limitado para caracterização do interstício.',ddx:'Pneumonite por hipersensibilidade fibrosante, doença do tecido conjuntivo, asbestose.'},
      {name:'Adenocarcinoma Pulmonar',sys:'Tórax',findings:['Nódulo pulmonar','Vidro fosco','Espiculação'],rx:'Nódulo ou massa, por vezes com componente pneumônico.',usg:'Uso limitado a lesões periféricas e procedimentos.',tc:'Nódulo sólido, subsólido ou em vidro fosco; espiculação, broncograma e retração pleural podem ocorrer.',rm:'Uso complementar em invasão de parede, sulco superior ou mediastino.',ddx:'Granuloma, pneumonia organizada, metástase.'},
      {name:'Derrame Pleural',sys:'Tórax',findings:['Líquido pleural','Loculação','Espessamento pleural'],rx:'Velamento do seio costofrênico e menisco; decúbito avalia mobilidade.',usg:'Detecta pequenos volumes, septações e guia drenagem.',tc:'Define extensão, loculações, espessamento/realce pleural e doença associada.',rm:'Uso selecionado para caracterização pleural e conteúdo complicado.',ddx:'Espessamento pleural, atelectasia, hemotórax.'},
      {name:'Glioblastoma',sys:'Neuro & C/P',findings:['Realce anelar','Necrose','Edema vasogênico'],rx:'Sem papel diagnóstico.',usg:'Ultrassom intraoperatório pode auxiliar.',tc:'Massa infiltrativa heterogênea com necrose, realce irregular e efeito de massa.',rm:'T2/FLAIR infiltrativo, realce espesso/irregular, necrose e perfusão elevada; pode cruzar o corpo caloso.',ddx:'Metástase, abscesso, linfoma, tumefactive demyelination.'},
      {name:'Linfoma Primário do SNC',sys:'Neuro & C/P',findings:['Restrição à difusão (DWI)','Realce homogêneo','Localização periventricular'],rx:'Sem papel diagnóstico.',usg:'Sem papel diagnóstico.',tc:'Lesão frequentemente hiperdensa e com realce intenso.',rm:'Restrição marcada, realce homogêneo em imunocompetentes e localização periventricular frequente.',ddx:'Glioblastoma, toxoplasmose, metástase.'},
      {name:'Trombose Venosa Cerebral',sys:'Neuro & C/P',findings:['Defeito de enchimento','Hemorragia','Edema vasogênico'],rx:'Sem papel diagnóstico.',usg:'Sem papel diagnóstico habitual.',tc:'TC pode mostrar seio hiperdenso; venografia evidencia defeito de enchimento e sinal do delta vazio.',rm:'RM/venografia demonstra ausência de fluxo e sinal variável do trombo conforme a idade.',ddx:'Hipoplasia de seio, granulação aracnoide, artefato de fluxo.'},
      {name:'Fratura Oculta / por Estresse',sys:'MSK',findings:['Edema medular','Linha de fratura','Reação periosteal'],rx:'Pode ser inicialmente normal; esclerose ou reação periosteal surgem tardiamente.',usg:'Uso limitado; pode mostrar alteração cortical/periosteal superficial.',tc:'Demonstra linha de fratura e cortical, útil em anatomia complexa.',rm:'Método sensível para edema medular e linha de fratura antes da radiografia.',ddx:'Osteomielite, tumor, osteonecrose.'},
      {name:'Osteonecrose da Cabeça Femoral',sys:'MSK',findings:['Sinal da dupla linha','Edema medular','Colapso subcondral'],rx:'Esclerose, crescente subcondral e colapso em fases avançadas.',usg:'Sem papel diagnóstico principal.',tc:'Demonstra colapso e arquitetura óssea, mas é menos sensível no início.',rm:'Linha serpiginosa e sinal da dupla linha em T2; avalia extensão e bilateralidade.',ddx:'Edema transitório, fratura subcondral, artrose.'},
      {name:'Artrite Séptica',sys:'MSK',findings:['Derrame articular','Sinovite','Edema medular'],rx:'Derrame e perda articular são tardios e inespecíficos.',usg:'Detecta derrame/sinovite e guia aspiração.',tc:'Avalia gás, erosões e coleções profundas.',rm:'Derrame, realce sinovial, edema periarticular e possível osteomielite associada.',ddx:'Artrite inflamatória, gota, artropatia neuropática.'},
      {name:'Carcinoma de Mama',sys:'Mama & Gineco',findings:['Massa espiculada','Realce','Distorção arquitetural'],rx:'Mamografia pode mostrar massa, distorção e microcalcificações suspeitas.',usg:'Massa hipoecoica irregular, não paralela, com margens anguladas/espiculadas e sombra.',tc:'Não é método primário; pode mostrar massa, linfonodos e doença metastática.',rm:'Realce de massa ou não massa, avaliação cinética e extensão multifocal/multicêntrica.',ddx:'Cicatriz radial, adenose esclerosante, necrose gordurosa.'},
      {name:'Placenta Acreta Spectrum',sys:'Mama & Gineco',findings:['Lacunas placentárias','Perda da zona de interface','Bandas hipointensas T2'],rx:'Sem papel diagnóstico.',usg:'Lacunas, perda da zona clara, vasos em ponte e hipervascularização ao Doppler.',tc:'Não é exame de rotina para diagnóstico antenatal.',rm:'Bandas hipointensas em T2, abaulamento uterino e interface miometrial alterada; complementar ao US.',ddx:'Placenta prévia sem invasão, contrações uterinas.'},
      {name:'Enterocolite Necrosante',sys:'Pediatria',findings:['Pneumatose intestinal','Gás portal','Pneumoperitônio'],rx:'Distensão, pneumatose, gás portal e pneumoperitônio; exames seriados podem ser necessários.',usg:'Avalia espessura/perfusão da parede, gás portal, líquido complexo e peristalse.',tc:'Geralmente evitada; uso excepcional em casos selecionados.',rm:'Sem papel na urgência habitual.',ddx:'Íleo, sepse, perfuração espontânea intestinal.'}

    ];

    function toggleDesktopSidebar() {
      document.body.classList.toggle('sidebar-collapsed');
    }

    function initGlossaryUI() {
      const wrap = document.getElementById('findingChipsWrap');
      if (!wrap) return;
      const sortedFindings = [...commonFindingsList].sort((a, b) =>
        a.localeCompare(b, 'pt-BR', { sensitivity: 'base', numeric: true })
      );
      wrap.innerHTML = sortedFindings.map(f =>
        `<button type="button" class="finding-chip${selectedFindings.has(f) ? ' selected' : ''}" data-finding="${f}" onclick="toggleFindingChip(this)">${f}</button>`
      ).join('');
      filterGlossary();
    }

    function toggleFindingChip(btn) {
      const f = btn.dataset.finding;
      if (selectedFindings.has(f)) {
        selectedFindings.delete(f);
        btn.classList.remove('selected');
      } else {
        selectedFindings.add(f);
        btn.classList.add('selected');
      }
      filterGlossary();
    }

    function setGlossMode(mode) {
      glossMode = mode;
      document.getElementById('glossModeAnd').classList.toggle('active', mode === 'AND');
      document.getElementById('glossModeOr').classList.toggle('active', mode === 'OR');
      filterGlossary();
    }

    function resetGlossary() {
      selectedFindings.clear();
      document.querySelectorAll('.finding-chip').forEach(c => c.classList.remove('selected'));
      document.getElementById('glossQuery').value = '';
      document.getElementById('glossSysFilter').value = 'all';
      setGlossMode('AND');
    }

    function copyGlossaryItem(idx) {
      const item = glossaryData[idx];
      if (!item) return;
      const txt = `${item.name} (${item.sys}) — RX: ${item.rx} | USG: ${item.usg} | TC: ${item.tc} | RM: ${item.rm}`;
      try {
        const ta = document.createElement('textarea');
        ta.value = txt;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast('Resumo da patologia copiado!');
      } catch (e) {}
    }

    function filterGlossary() {
      const grid = document.getElementById('glossGrid');
      if (!grid) return;
      const q = normText(document.getElementById('glossQuery').value.trim());
      const sys = document.getElementById('glossSysFilter').value;
      const selArr = Array.from(selectedFindings);

      const filtered = glossaryData.map((item, idx) => ({ item, idx })).filter(({ item }) => {
        if (sys !== 'all' && item.sys !== sys) return false;

        if (selArr.length > 0) {
          if (glossMode === 'AND') {
            const allMatch = selArr.every(f => item.findings.includes(f));
            if (!allMatch) return false;
          } else {
            const anyMatch = selArr.some(f => item.findings.includes(f));
            if (!anyMatch) return false;
          }
        }

        if (q) {
          const blob = normText(`${item.name} ${item.sys} ${item.findings.join(' ')} ${item.rx} ${item.usg} ${item.tc} ${item.rm} ${item.ddx}`);
          if (!blob.includes(q)) return false;
        }
        return true;
      }).sort((a, b) => (a.item.name || '').localeCompare(b.item.name || '', 'pt-BR', { sensitivity: 'base', numeric: true }));

      document.getElementById('glossCountVal').textContent = `${filtered.length} ${filtered.length === 1 ? 'patologia encontrada' : 'patologias encontradas'}`;
      document.getElementById('glossFilterTag').textContent = selArr.length > 0
        ? `Busca reversa: ${selArr.length} achado(s) (${glossMode === 'AND' ? 'E' : 'OU'})`
        : (q || sys !== 'all' ? 'Filtro ativo' : 'Base revisada e expandida');
      setBoxStatus('glossStatus', filtered.length > 0 ? 'ok' : 'warn');

      if (filtered.length === 0) {
        grid.innerHTML = `<div class="empty-search visible" style="grid-column:1/-1;"><strong>Nenhuma patologia combina com todos esses achados simultaneamente.</strong><p style="margin:6px 0 0;font-size:13px;">Tente alternar o modo para <strong>Qualquer (OU)</strong> ou remover um dos chips selecionados.</p></div>`;
        return;
      }

      grid.innerHTML = filtered.map(({ item, idx }) => `
        <article class="gloss-card">
          <div class="gloss-top">
            <div>
              <h3>${item.name}</h3>
              <div class="gloss-tags" style="margin-top:6px;">
                ${item.findings.map(f => `<span class="gloss-tag ${selectedFindings.has(f) ? 'hit' : ''}">${f}</span>`).join('')}
              </div>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;">
              <span class="gloss-sys">${item.sys}</span>
              <button type="button" class="btn-mini" onclick="copyGlossaryItem(${idx})">Copiar</button>
            </div>
          </div>
          <div class="mod-list">
            <div class="mod-row"><span class="mod-tag">RX</span>${item.rx}</div>
            <div class="mod-row"><span class="mod-tag">USG</span>${item.usg}</div>
            <div class="mod-row"><span class="mod-tag">TC</span>${item.tc}</div>
            <div class="mod-row"><span class="mod-tag">RM</span>${item.rm}</div>
          </div>
          <div style="font-size:11.5px;color:var(--text-muted);"><strong>DDx principais:</strong> ${item.ddx}</div>
        </article>
      `).join('');
    }


    /* ==========================================================================
       EXPANSÃO DO GLOSSÁRIO (+37 PATOLOGIAS) & FRASES PRONTAS PARA LAUDO
       ========================================================================== */
    (function setupGlossaryExpansionV2() {
      if (typeof glossaryData === 'undefined' || typeof commonFindingsList === 'undefined') return;
      if (window.__glossV2Applied) return;
      window.__glossV2Applied = true;

      const extraFindings = [
        'Pneumoperitônio / Gás livre',
        'Espessamento parietal intestinal',
        'Dilatação de vias biliares / ureter',
        'Consolidação com broncograma aéreo',
        'Hemorragia / Hiperatenuação aguda',
        'Sinal da cauda de cometa',
        'Derrame articular / Sinovite',
        'Desvio da linha média / Efeito de massa'
      ];
      extraFindings.forEach(f => {
        if (!commonFindingsList.includes(f)) commonFindingsList.push(f);
      });

      const reportTemplatesByNormName = {
        'hemangioma hepatico': 'Achado: Nódulo hepático no segmento [ ], medindo [ ] cm, apresentando realce globular periférico descontínuo na fase arterial com preenchimento centrípeto progressivo nas fases portal e tardia (e marcado hipersinal em T2).\nImpressão: Aspecto de imagem compatível com hemangioma hepático típico.',
        'hiperplasia nodular focal (hnf)': 'Achado: Nódulo hepático no segmento [ ], medindo [ ] cm, com intenso realce arterial homogêneo, tornando-se isoatenuante/isointenso na fase portal, com cicatriz central estrelada de realce tardio.\nImpressão: Achados característicos de hiperplasia nodular focal (HNF).',
        'adenoma hepatocelular': 'Achado: Lesão nodular hepática no segmento [ ], medindo [ ] cm, com realce arterial heterogêneo e queda de sinal na sequência fora de fase / washout parcial.\nImpressão: Aspecto de imagem que favorece adenoma hepatocelular (correlacionar com dados clínicos e uso hormonal).',
        'carcinoma hepatocelular (chc)': 'Achado: Observação hepática no segmento [ ], medindo [ ] mm, exibindo hiperrealce arterial não-periférico (APHE), washout na fase portal/tardia e cápsula com realce.\nImpressão: Observação hepática compatível com carcinoma hepatocelular (ACR LI-RADS 5).',
        'colangiocarcinoma intra-hepatico': 'Achado: Lesão expansiva hepática no segmento [ ], medindo [ ] cm, com realce periférico arterial, preenchimento centrípeto tardio, retração capsular e dilatação de vias biliares periféricas.\nImpressão: Achados suspeitos para colangiocarcinoma intra-hepático.',
        'metastase hepatica': 'Achado: Múltiplas lesões nodulares hepáticas esparsas (maior no segmento [ ], medindo [ ] cm), hipovasculares, com realce periférico em anel e restrição à difusão.\nImpressão: Lesões hepáticas compatíveis com implantes secundários.',
        'angiomiolipoma renal (aml)': 'Achado: Nódulo cortical no terço [ ] do rim [ ], medindo [ ] cm, apresentando conteúdo de gordura macroscópica (atenuação negativa / supressão no Fat-Sat), sem calcificações.\nImpressão: Aspecto compatível com angiomiolipoma renal.',
        'carcinoma de celulas renais (ccr — celulas claras)': 'Achado: Massa sólida expansiva exofítica no terço [ ] do rim [ ], medindo [ ] cm, com intenso realce heterogêneo precoce, áreas centrais de necrose e washout tardio.\nImpressão: Lesão expansiva renal altamente suspeita para neoplasia primária (carcinoma de células renais).',
        'adenoma adrenal rico em lipidios': 'Achado: Nódulo na glândula adrenal [ ], medindo [ ] cm, homogêneo, com atenuação pré-contraste de [ ] UH (≤ 10 UH) / queda significativa de sinal fora de fase.\nImpressão: Nódulo adrenal compatível com adenoma rico em lipídios.',
        'feocromocitoma adrenal': 'Achado: Massa na glândula adrenal [ ], medindo [ ] cm, hipervascular, heterogênea, com marcado hipersinal em T2 e ausência de queda de sinal fora de fase.\nImpressão: Lesão expansiva adrenal indeterminada/hipervascular; considerar feocromocitoma (correlacionar com metanefrinas).',
        'apendicite aguda': 'Achado: Apêndice cecal distendido, medindo [ ] mm de diâmetro transverso, com espessamento e hiperrealce parietal, densificação da gordura mesoapendicular e [sem/com] apendicolito ou coleções.\nImpressão: Sinais compatíveis com apendicite aguda [não complicada / complicada].',
        'diverticulite aguda colonica': 'Achado: Espessamento parietal segmentar no cólon [sigmoide/descendente] associado a divertículos, densificação da gordura pericólica e [sem/com] pequenas bolhas gasosas extraluminais/coleções.\nImpressão: Quadro tomográfico compatível com diverticulite aguda [não complicada / Hinchey ].',
        'colecistite aguda calculosa': 'Achado: Vesícula biliar distendida, com cálculo impactado no infundíbulo medindo [ ] cm, espessamento parietal ([ ] mm) com hiperrealce/delaminação e líquido pericolecístico.\nImpressão: Achados compatíveis com colecistite aguda calculosa.',
        'pancreatite aguda': 'Achado: Pâncreas aumentado de volume, com borramento da gordura peripancreática, [ausência/presença] de coleções líquidas agudas e parênquima [preservado / com necrose de %].\nImpressão: Sinais compatíveis com pancreatite aguda (CTSI Modificado = [ ]/10).',
        'cistoadenoma seroso pancreatico': 'Achado: Lesão cística multiloculada de padrão microcístico ("favo de mel") na [cabeça/corpo/cauda] do pâncreas, medindo [ ] cm, com cicatriz central e sem comunicação com o ducto pancreático.\nImpressão: Aspecto compatível com cistoadenoma seroso pancreático.',
        'ipmn (neoplasia mucinosa papilar intraductal)': 'Achado: Lesão cística pancreática no [processo uncinado/corpo], medindo [ ] cm, demonstrando comunicação com o ducto pancreático principal, [sem/com] nódulo mural com realce ou dilatação ductal > 5 mm.\nImpressão: Achados compatíveis com IPMN de ramo secundário [sem/com estigmas de alto risco].',
        'hamartoma pulmonar': 'Achado: Nódulo pulmonar solitário bem circunscrito no lobo [ ], medindo [ ] mm, contendo focos de gordura intralesional e/ou calcificação central grosseira ("em pipoca").\nImpressão: Nódulo pulmonar benigno compatível com hamartoma.',
        'pneumonia em organizacao (cop)': 'Achado: Consolidações e opacidades em vidro fosco de distribuição peribroncovascular e subpleural, destacando-se áreas com sinal do halo invertido.\nImpressão: Padrão tomográfico compatível com pneumonia em organização (correlacionar com contexto clínico).',
        'aspergilose pulmonar angioinvasiva': 'Achado: Nódulos/consolidações pulmonares esparsos circundados por halo de atenuação em vidro fosco ("sinal do halo").\nImpressão: Em contexto de imunossupressão/neutropenia, considerar doença fúngica angioinvasiva (aspergilose).',
        'aspergiloma (micetoma)': 'Achado: Massa arredondada de atenuação de partes moles no interior de cavidade pulmonar no lobo superior [ ], delimitando halo aéreo periférico (sinal do crescente aéreo), móvel à mudança de decúbito.\nImpressão: Achados compatíveis com bola fúngica (aspergiloma/micetoma).',
        'fibrose pulmonar idiopatica (padrao piu / uip)': 'Achado: Opacidades reticulares grosseiras, faveolamento e bronquiectasias/bronquiolectasias de tração com nítido predomínio subpleural e basal.\nImpressão: Doença pulmonar intersticial fibrosante com padrão de pneumonia intersticial usual (PIU/UIP).',
        'sarcoidose pulmonar': 'Achado: Micronódulos de distribuição perilinfática predominando nos campos pulmonares superiores, associados a linfonodomegalias hilares bilaterais simétricas e mediastinais.\nImpressão: Achados sugestivos de sarcoidose pulmonar (correlacionar com clínica e histopatologia).',
        'tuberculose pulmonar pos-primaria': 'Achado: Consolidações e lesões escavadas de paredes espessas no lobo superior [ ], acompanhadas de micronódulos centrolobulares e opacidades em "árvore em brotamento".\nImpressão: Achados compatíveis com processo infeccioso granulomatoso em atividade (tuberculose pulmonar).',
        'abpa (aspergilose broncopulmonar alergica)': 'Achado: Bronquiectasias centrais predominando nos lobos superiores, preenchidas por impactação mucoide tubular ("dedo de luva"), parcialmente hiperatenuante.\nImpressão: Padrão altamente sugestivo de aspergilose broncopulmonar alérgica (ABPA).',
        'tromboembolismo pulmonar (tep) agudo': 'Achado: Falhas de enchimento intraluminais compatíveis com trombos nas artérias pulmonares [principais/lobares/segmentares], com relação VD/VE de [ ].\nImpressão: Tromboembolismo pulmonar agudo [sem/com] sinais de sobrecarga ventricular direita.',
        'disseccao aortica aguda': 'Achado: Flap intimal na aorta [ascendente/descendente] estendendo-se de [ ] até [ ], delimitando luz verdadeira e falsa luz pérvias.\nImpressão: Dissecção aórtica aguda classificação de Stanford tipo [A/B].',
        'glioblastoma (gbm — idh-wildtype)': 'Achado: Lesão expansiva intra-axial no lobo [ ], medindo [ ] cm, heterogênea, com centro necrótico, realce periférico anelar espesso e irregular, restrição na porção sólida e edema vasogênico com efeito de massa.\nImpressão: Lesão expansiva intra-axial sugestiva de neoplasia glial de alto grau (glioblastoma).',
        'abscesso cerebral piogenico': 'Achado: Lesão expansiva no lobo [ ], medindo [ ] cm, com cápsula fina de realce anelar regular, marcada restrição à difusão no conteúdo central e edema vasogênico perilesional.\nImpressão: Achados altamente sugestivos de abscesso cerebral piogênico.',
        'avc isquemico agudo': 'Achado: Área de restrição à difusão (DWI↑/ADC↓) / hipoatenuação com perda da diferenciação córtico-subcortical no território da artéria [ACM/ACP/ACA] [ ], sem sinais de transformação hemorrágica.\nImpressão: Evento isquêmico agudo no território da artéria [ ] (ASPECTS = [ ]/10).',
        'trombose venosa cerebral (tvc)': 'Achado: Falha de enchimento intraluminal no seio [sagital superior / transverso / sigmoide] [ ], associada a hiperatenuação espontânea / ausência de flow-void.\nImpressão: Sinais compatíveis com trombose venosa cerebral comprometendo [ ].',
        'meningioma': 'Achado: Lesão expansiva extra-axial de base dural na região [ ], medindo [ ] cm, com intenso realce homogêneo pós-contraste, sinal da cauda dural e [ausência/presença] de hiperostose adjacente.\nImpressão: Aspecto característico de meningioma.',
        'schwannoma vestibular (viii par)': 'Achado: Lesão expansiva extra-axial centrada no conduto auditivo interno [ ] com extensão à cisterna do ângulo pontocerebelar, medindo [ ] cm, com realce intenso pelo contraste.\nImpressão: Aspecto compatível com schwannoma vestibular.',
        'cisto epidermoide intracraniano': 'Achado: Lesão extra-axial na cisterna [ângulo pontocerebelar/suprasselar], medindo [ ] cm, com sinal semelhante ao líquor em T1/T2, sem supressão completa no FLAIR e com marcada restrição à difusão.\nImpressão: Achados característicos de cisto epidermoide.',
        'hemangioblastoma (cerebelo / medula)': 'Achado: Lesão expansiva cística no hemisfério cerebelar [ ], medindo [ ] cm, apresentando nódulo mural periférico com intenso realce homogêneo e vasos proeminentes.\nImpressão: Aspecto sugestivo de hemangioblastoma (correlacionar com doença de von Hippel-Lindau).',
        'metastase cerebral': 'Achado: Múltiplas lesões nodulares na transição córtico-subcortical dos hemisférios cerebrais (maior no lobo [ ], medindo [ ] cm), com realce nodular/anelar e edema vasogênico perilesional.\nImpressão: Lesões encefálicas compatíveis com implantes secundários.',
        'esclerose multipla (em)': 'Achado: Lesões ovais hiperintensas em T2/FLAIR na substância branca periventricular (perpendiculares aos ventrículos), justacortical e infratentorial, [sem/com] realce pelo gadolínio.\nImpressão: Lesões desmielinizantes distribuídas no espaço, compatíveis com esclerose múltipla [sem/com sinais de atividade inflamatória].',
        'malformacao cavernosa (cavernoma)': 'Achado: Lesão focal no [lobo/tronco] [ ], medindo [ ] cm, de aspecto heterogêneo ("pipoca") com halo completo hipointenso de hemossiderina em T2 e blooming no SWI, sem efeito de massa significativo.\nImpressão: Aspecto típico de malformação cavernosa (cavernoma).',
        'osteoma osteoide': 'Achado: Pequeno nicho cortical radiolucente na diáfise do [fêmur/tíbia] [ ], medindo [ ] mm, com calcificação central e intensa esclerose cortical / edema medular reacional.\nImpressão: Achados característicos de osteoma osteoide.',
        'necrose avascular da cabeca femoral (nav)': 'Achado: Área subcondral na porção anterossuperior da cabeça femoral [ ] delimitada por linha serpiginosa hipointensa em T1 e sinal da dupla linha em T2, [sem/com] colapso subcondral.\nImpressão: Sinais compatíveis com osteonecrose (necrose avascular) da cabeça femoral [ ].',
        'encondroma': 'Achado: Lesão intramedular metafisária central no [osso], medindo [ ] cm, com matriz condroide calcificada em arcos e anéis, sem edema medular, rotura cortical ou massa de partes moles.\nImpressão: Aspecto compatível com encondroma.',
        'osteossarcoma convencional': 'Achado: Lesão óssea metafisária agressiva no [fêmur distal/tíbia proximal], com destruição cortical, matriz osteoide mineralizada, reação periosteal espiculada e componente de partes moles.\nImpressão: Lesão óssea agressiva altamente suspeita para osteossarcoma.',
        'cisto osseo aneurismatico (coa)': 'Achado: Lesão lítica metafisária excêntrica e insuflativa no [osso], medindo [ ] cm, multiloculada, contendo múltiplos níveis líquido-líquido e realce apenas septal.\nImpressão: Aspecto compatível com cisto ósseo aneurismático.',
        'tumor de celulas gigantes (tcg)': 'Achado: Lesão lítica epifisária-metafisária excêntrica no [osso] estendendo-se até o osso subcondral, sem halo esclerótico, com realce sólido heterogêneo.\nImpressão: Aspecto de imagem compatível com tumor de células gigantes.',
        'osteomielite subaguda / abscesso de brodie': 'Achado: Lesão lítica metafisária bem delimitada no [osso], circundada por halo esclerótico, exibindo sinal da penumbra em T1, realce periférico anelar e edema medular adjacente.\nImpressão: Achados sugestivos de osteomielite subaguda (abscesso de Brodie).',
        'teratoma maduro ovariano (cisto dermoide)': 'Achado: Lesão anexial [ ] medindo [ ] cm, contendo gordura macroscópica, nível líquido-gordura e calcificação/nódulo de Rokitansky.\nImpressão: Aspecto característico de teratoma maduro ovariano (O-RADS 2 se < 10 cm).',
        'endometrioma ovariano': 'Achado: Formação cística no ovário [ ], medindo [ ] cm, com ecos internos finos homogêneos ("vidro moído") / hipersinal homogêneo em T1 sem queda no Fat-Sat e sombreamento em T2 (T2 shading).\nImpressão: Aspecto compatível com endometrioma ovariano.',
        'torcao ovariana / anexial': 'Achado: Ovário [ ] marcadamente aumentado de volume ([ ] cm³), edemaciado, com folículos deslocados para a periferia e sinal do redemoinho no pedículo vascular, com redução/ausência de fluxo ao Doppler.\nImpressão: Achados altamente sugestivos de torção anexial [ ] (urgência ginecológica).',
        'fibroadenoma mamario': 'Achado: Nódulo ovalado, circunscrito, paralelo à pele no Q[ ] da mama [ ], medindo [ ] cm, homogêneo.\nImpressão: Nódulo mamário de aspecto provavelmente benigno / benigno (correlacionar com estabilidade e BI-RADS).',
        'carcinoma ductal invasivo (cdi) da mama': 'Achado: Nódulo irregular, de margens espiculadas, orientação não paralela no Q[ ] da mama [ ], medindo [ ] cm, com sombra acústica posterior / realce precoce com washout.\nImpressão: Achado altamente sugestivo de malignidade (ACR BI-RADS 5).',
        'adenomiose uterina': 'Achado: Útero de volume aumentado e aspecto globoso, com espessamento difuso/focal da zona juncional medindo [ ] mm (≥ 12 mm) e focos hiperintensos miometriais em T2.\nImpressão: Sinais compatíveis com adenomiose uterina.',
        'leiomioma uterino (mioma)': 'Achado: Nódulo miometrial [intramural/subseroso/submucoso] na parede [ ] do útero, medindo [ ] cm, bem circunscrito, hipoecoico / com marcado hipossinal em T2 (FIGO [ ]).\nImpressão: Leiomioma uterino.',
        'estenose hipertrofica do piloro (ehp)': 'Achado: Região pilórica com espessamento da camada muscular medindo [ ] mm (≥ 3 mm) e alongamento do canal pilórico medindo [ ] mm (≥ 15 mm), sem abertura à passagem do conteúdo gástrico.\nImpressão: Achados ultrassonográficos compatíveis com estenose hipertrófica do piloro.',
        'atresia duodenal': 'Achado: Distensão gasosa acentuada do estômago e do bulbo duodenal configurando o sinal da "dupla bolha", com ausência de gás intestinal distal.\nImpressão: Achados radiográficos compatíveis com atresia duodenal.',
        'invaginacao intestinal (intussuscepcao)': 'Achado: Imagem em "alvo" / "pseudo-rim" no quadrante superior direito medindo [ ] cm de diâmetro transverso, contendo gordura mesentérica e linfonodos invaginados.\nImpressão: Sinais ultrassonográficos compatíveis com invaginação intestinal ileocólica.',
        'enterocolite necrosante (ecn)': 'Achado: Alças intestinais distendidas com focos gasosos lineares/bolhosos parietais (pneumatose intestinal), [ausência/presença] de gás no sistema venoso portal e [sem/com] pneumoperitônio.\nImpressão: Achados compatíveis com enterocolite necrosante.',
        'neuroblastoma (adrenal / retroperitoneal)': 'Achado: Volumosa massa retroperitoneal heterogênea com calcificações de permeio, cruzando a linha média e englobando os grandes vasos abdominais, deslocando o rim [ ] inferiormente.\nImpressão: Massa retroperitoneal em faixa pediátrica altamente sugestiva de neuroblastoma.',
        'tumor de wilms (nefroblastoma)': 'Achado: Volumosa massa renal [ ] heterogênea apresentando "sinal da garra" do parênquima renal, deslocando os grandes vasos abdominais sem englobá-los, com veia renal/VCI [pérvia/acometida].\nImpressão: Massa renal pediátrica sugestiva de nefroblastoma (tumor de Wilms).'
      };

      const newPathologies = [
        // ==================== ABDOME & PELVE (+10) ====================
        {
          name: 'Apendagite Epiploica',
          sys: 'Abdome & Pelve',
          findings: ['Gordura macroscópica', 'Sinal do alvo / halo'],
          rx: 'Normal.',
          usg: 'Massa ovoide hiperecogênica não compressível aderida à parede colônica no ponto exato da dor, com halo hipoecoico e sem fluxo ao Doppler.',
          tc: 'Lesão ovoide de atenuação gordurosa (1,5–3,5 cm) adjacente à borda antimesentérica do cólon (mais comum no sigmoide), circundada por anel hiperatenuante ("sinal do anel hiperdenso") e ponto central hiperatenuante (veia trombosada), sem espessamento colônico expressivo.',
          rm: 'Lesão oval com sinal de gordura central e halo hipointenso em T1/T2 com realce periférico.',
          ddx: 'Diverticulite aguda, infarto omental, apendicite.',
          report: 'Achado: Formação ovoide de atenuação gordurosa adjacente à borda antimesentérica do cólon [sigmoide/descendente], medindo [ ] cm, circundada por halo hiperatenuante e discreta densificação adiposa adjacente, sem espessamento parietal colônico expressivo.\nImpressão: Achados tomográficos característicos de apendagite epiploica aguda (condição autolimitada).'
        },
        {
          name: 'Colite Isquêmica',
          sys: 'Abdome & Pelve',
          findings: ['Espessamento parietal intestinal', 'Sinal do alvo / halo', 'Gás intralesional / Pneumatose'],
          rx: 'Sinal das "impressões digitais" (thumbprinting) por edema submucoso.',
          usg: 'Espessamento parietal segmentar estratificado com redução ou ausência de fluxo parietal ao Doppler.',
          tc: 'Espessamento parietal circunferencial segmentar em territórios de fronteira vascular (ângulo esplênico — ponto de Griffith — e junção retossigmoidea — ponto de Sudeck), aspecto em alvo/estratificado, borramento mesentérico e, se grave, pneumatose intestinal ou ausência de realce parietal.',
          rm: 'Edema submucoso hiperintenso em T2 e hiporrealce parietal.',
          ddx: 'Colite infecciosa, doença inflamatória intestinal, colite pseudomembranosa.',
          report: 'Achado: Espessamento parietal segmentar e estratificado comprometendo o [ângulo esplênico / cólon descendente / sigmoide], associado a densificação da gordura pericólica e [sem/com] sinais de pneumatose ou hiporrealce mucoso.\nImpressão: Achados compatíveis com colite isquêmica (correlacionar com dados clínicos e hemodinâmicos).'
        },
        {
          name: 'Obstrução Intestinal / Volvo de Sigmoide',
          sys: 'Abdome & Pelve',
          findings: ['Sinal do redemoinho', 'Pneumoperitônio / Gás livre'],
          rx: 'Distensão de alças com níveis hidroaéreos; no volvo de sigmoide, clássico sinal do "grão de café" (coffee bean sign) apontando para o QSD.',
          usg: 'Alças dilatadas (> 2,5–3 cm no delgado) com peristaltismo de luta ("vai-e-vem") e líquido livre interalças.',
          tc: 'Identifica zona de transição abrupta ("sinal do bico"), alças proximais dilatadas com sinal das "fezes no delgado" e alças distais colabadas; no volvo, sinal do "redemoinho" mesentérico; pesquisar sinais de sofrimento/isquemia.',
          rm: 'Alternativa em gestantes para identificar ponto de transição.',
          ddx: 'Íleo paralítico, síndrome de Ogilvie, neoplasia obstrutiva.',
          report: 'Achado: Distensão líquida e gasosa de alças de [delgado/cólon] até zona de transição abrupta em [local], com [sinal do redemoinho / alças distais colabadas], [sem/com] sinais tomográficos de sofrimento vascular ou pneumoperitônio.\nImpressão: Quadro compatível com obstrução intestinal [mecânica / por volvo de sigmoide].'
        },
        {
          name: 'Pielonefrite Aguda',
          sys: 'Abdome & Pelve',
          findings: ['Restrição à difusão (DWI)', 'Dilatação de vias biliares / ureter'],
          rx: 'Sem papel diagnóstico (exceto gás se enfisematosa).',
          usg: 'Frequentemente normal; pode mostrar aumento volumétrico renal, perda da diferenciação corticomedular, áreas focais hipo/hiperecoicas e hipoperfusão ao Doppler.',
          tc: 'Aumento renal, nefrograma estriado ("em cunha" — áreas hipoatenuantes triangulares da medula ao córtex na fase nefrográfica), espessamento urotelial e densificação da gordura perirrenal; pesquisar abscesso ou obstrução.',
          rm: 'Áreas em cunha com restrição marcada na DWI (excelente sem contraste em gestantes).',
          ddx: 'Infarto renal (sinal do anel cortical), linfoma renal, carcinoma renal infiltrativo.',
          report: 'Achado: Rim [ ] discretamente aumentado de volume, exibindo áreas cuneiformes de hiporrealce parenquimatoso (nefrograma estriado) e densificação da gordura perirrenal, sem coleções organizadas ou dilatação obstrutiva.\nImpressão: Achados compatíveis com pielonefrite aguda não complicada à [ ].'
        },
        {
          name: 'Litíase Ureteral (Ureterolitíase)',
          sys: 'Abdome & Pelve',
          findings: ['Dilatação de vias biliares / ureter'],
          rx: 'Cálculo radiopaco no trajeto ureteral (sensibilidade limitada; diferenciar de flebólitos).',
          usg: 'Dilatação pielocalicial/ureteral ipsilateral, cálculo hiperecogênico com sombra acústica posterior e artefato de cintilação (twinkling artifact) ao Doppler colorido; redução do jato ureteral.',
          tc: 'TC sem contraste é padrão-ouro: cálculo hiperatenuante no ureter com "sinal do halo tecidual" (edema da parede ureteral), ureterohidronefrose a montante, nefromegalia e densificação da gordura perirrenal.',
          rm: 'Uro-RM sem radiação (gestantes): falha de enchimento no ureter dilatado e edema perirrenal.',
          ddx: 'Flebólito pélvico (centro radiolucente e sinal da cauda), estenose ureteral, tumor urotelial.',
          report: 'Achado: Cálculo hiperatenuante localizado no [terço proximal/médio/distal / JUV] do ureter [ ], medindo [ ] mm (densidade de [ ] UH), determinando dilatação pielocalicial e ureteral a montante, além de densificação da gordura perirrenal.\nImpressão: Ureterolitíase obstrutiva à [ ].'
        },
        {
          name: 'Abscesso Hepático Piogênico',
          sys: 'Abdome & Pelve',
          findings: ['Realce em anel', 'Sinal do alvo / halo', 'Restrição à difusão (DWI)', 'Gás intralesional / Pneumatose'],
          rx: 'Elevação da hemicúpula direita ou nível hidroaéreo subdiafragmático (raro).',
          usg: 'Lesão hipoecoica/anecoica heterogênea de paredes espessas com debris móveis internos e eventual gás (artefatos reverberantes).',
          tc: 'Lesão hipoatenuante com realce periférico em anel e halo externo hipoatenuante de edema ("sinal do duplo alvo"), aspecto em "cacho" (cluster sign), hiperemia hepática transitória adjacente e eventuais focos gasosos.',
          rm: 'Centro hiperintenso em T2 com marcada restrição à difusão (DWI↑/ADC↓), cápsula com realce e edema perilesional.',
          ddx: 'Metástase necrótica, colangiocarcinoma, abscesso amebiano, cisto hidático.',
          report: 'Achado: Coleção hipoatenuante multiloculada ("cluster sign") no segmento hepático [ ], medindo [ ] cm, com realce parietal em duplo alvo, edema perilesional e [ausência/presença] de focos gasosos.\nImpressão: Achados compatíveis com abscesso hepático piogênico (correlacionar com quadro infeccioso).'
        },
        {
          name: 'Cisto Hepático Simples',
          sys: 'Abdome & Pelve',
          findings: ['T2 muito hiperintenso'],
          rx: 'Sem alterações.',
          usg: 'Lesão anecoica homogênea, parede imperceptível, contornos bem definidos e reforço acústico posterior.',
          tc: 'Lesão bem delimitada de atenuação líquida (−10 a +20 UH), sem paredes espessadas, septos ou realce em nenhuma fase.',
          rm: 'Hipossinal T1, marcado hipersinal homogêneo em T2, sem restrição à difusão e sem realce pós-contraste.',
          ddx: 'Hamartoma biliar, metástase cística, cistoadenoma biliar.',
          report: 'Achado: Formação cística simples no segmento hepático [ ], medindo [ ] cm, de conteúdo homogêneo, paredes imperceptíveis e sem realce pelo meio de contraste.\nImpressão: Cisto hepático simples (achado benigno).'
        },
        {
          name: 'Esteatose Hepática (Difusa / Focal)',
          sys: 'Abdome & Pelve',
          findings: ['Queda de sinal out-of-phase'],
          rx: 'Sem papel diagnóstico.',
          usg: 'Aumento difuso da ecogenicidade hepática em relação ao córtex renal direito, atenuação do feixe acústico posterior e borramento das paredes dos vasos portais.',
          tc: 'Redução difusa da atenuação hepática (< 40 UH ou fígado ≥ 10 UH menor que o baço na fase sem contraste); vasos sem efeito de massa atravessando áreas focais.',
          rm: 'Queda difusa ou focal de sinal na sequência Out-of-Phase em comparação à In-Phase; quantificação exata por PDFF (normal < 5%).',
          ddx: 'Lesão focal verdadeira (na esteatose focal / área de preservação focal), hepatite.',
          report: 'Achado: Fígado com redução difusa da atenuação parenquimatosa (atenuação média de [ ] UH vs baço [ ] UH) / aumento difuso da ecogenicidade com atenuação posterior.\nImpressão: Sinais compatíveis com esteatose hepática [leve/moderada/acentuada].'
        },
        {
          name: 'Adenomiomatose da Vesícula Biliar',
          sys: 'Abdome & Pelve',
          findings: ['Sinal da cauda de cometa'],
          rx: 'Sem papel diagnóstico.',
          usg: 'Espessamento parietal focal (geralmente fúndico), segmentar ou difuso com pequenos cistos intramurais (seios de Rokitansky-Aschoff) e artefatos reverberantes em "cauda de cometa" (cristais de colesterol).',
          tc: 'Espessamento parietal com pequenos focos hipoatenuantes intramurais ("sinal do rosário").',
          rm: 'Padrão-ouro: múltiplos focos hiperintensos em T2 na espessura da parede vesicular configurando o "sinal do colar de pérolas" (pearl necklace sign).',
          ddx: 'Carcinoma da vesícula biliar, colecistite crônica, pólipo vesicular.',
          report: 'Achado: Espessamento parietal [focal fúndico / segmentar] da vesícula biliar contendo pequenos focos císticos intramurais (seios de Rokitansky-Aschoff) com artefato em cauda de cometa / sinal do colar de pérolas.\nImpressão: Aspecto característico de adenomiomatose da vesícula biliar (benigno).'
        },
        {
          name: 'Aneurisma de Aorta Abdominal (AAA)',
          sys: 'Abdome & Pelve',
          findings: ['Hemorragia / Hiperatenuação aguda', 'Calcificação periférica / casca de ovo'],
          rx: 'Calcificações parietais curvilíneas projetadas na região paravertebral.',
          usg: 'Dilatação da aorta infrarrenal ≥ 3,0 cm (medida externa a externa) com ou sem trombo mural.',
          tc: 'AngioTC define diâmetro máximo, extensão (supra/justa/infrarrenal), colo proximal, trombo mural e sinais de rotura iminente/franca ("sinal do crescente hiperatenuante" no trombo, hematoma retroperitoneal, extravasamento ativo).',
          rm: 'Alternativa de seguimento sem radiação.',
          ddx: 'Pseudoaneurisma aórtico, aneurisma micótico, fibrose retroperitoneal.',
          report: 'Achado: Dilatação aneurismática fusiforme da aorta abdominal infrarrenal medindo [ ] cm no maior diâmetro transverso (extensão longitudinal de [ ] cm), com trombo mural excêntrico e luz pérvia de [ ] cm, [sem/com] sinais de rotura ou hematoma retroperitoneal.\nImpressão: Aneurisma de aorta abdominal infrarrenal [sem sinais de rotura aguda].'
        },

        // ==================== TÓRAX (+7) ====================
        {
          name: 'Pneumonia Bacteriana (Lobar / Broncopneumonia)',
          sys: 'Tórax',
          findings: ['Consolidação com broncograma aéreo', 'Vidro fosco'],
          rx: 'Opacidade parenquimatosa homogênea com broncogramas aéreos e sinal da silhueta.',
          usg: 'Consolidação subpleural com aspecto hepatizado ("tissue-like sign") e broncogramas aéreos dinâmicos.',
          tc: 'Consolidação parenquimatosa lobar/segmentar com broncogramas aéreos, opacidades em vidro fosco adjacentes e eventual derrame pleural parapneumônico.',
          rm: 'Consolidação hiperintensa em T2 (pouco utilizada de rotina).',
          ddx: 'Infarto pulmonar, edema alveolar focal, adenocarcinoma mucinoso, atelectasia.',
          report: 'Achado: Consolidação parenquimatosa com broncogramas aéreos comprometendo o lobo [ ], associada a opacidades em vidro fosco adjacentes e [ausência/presença] de derrame pleural.\nImpressão: Achados compatíveis com processo infeccioso/inflamatório parenquimatoso pulmonar (pneumonia).'
        },
        {
          name: 'Edema Agudo de Pulmão (Congestão Cardiogênica)',
          sys: 'Tórax',
          findings: ['Vidro fosco'],
          rx: 'Cardiomegalia, cefalização vascular, linhas B de Kerley, borramento peri-hilar ("asa de morcego") e derrame pleural bilateral.',
          usg: 'Múltiplas linhas B confluentes bilaterais difusas com linha pleural fina e regular.',
          tc: 'Espessamento liso de septos interlobulares, opacidades em vidro fosco gravitacionais/centrais, espessamento peribroncovascular, cardiomegalia e derrame pleural bilateral.',
          rm: 'Não indicada na urgência.',
          ddx: 'SDRA (edema não cardiogênico), pneumonia viral/PCP, hemorragia alveolar.',
          report: 'Achado: Espessamento liso de septos interlobulares e opacidades em vidro fosco difusas de predomínio central/gravitacional, associados a cardiomegalia e derrame pleural bilateral.\nImpressão: Achados compatíveis com congestão pulmonar / edema agudo de pulmão.'
        },
        {
          name: 'Pneumotórax',
          sys: 'Tórax',
          findings: ['Pneumoperitônio / Gás livre'],
          rx: 'Linha pleural visceral fina sem trama vascular periférica; no decúbito dorsal, "sinal do sulco profundo"; se hipertensivo, desvio contralateral do mediastino e retificação diafragmática.',
          usg: 'Ausência de deslizamento pleural (lung sliding), padrão de "código de barras" no modo M e identificação do "ponto pulmonar" (lung point — específico).',
          tc: 'Padrão-ouro: ar livre no espaço pleural (inclusive pequenos pneumotórax anteriores ocultos ao RX); avalia bolhas subpleurais e enfisema.',
          rm: 'Não indicada.',
          ddx: 'Bolha gigante de enfisema, prega cutânea no RX portátil.',
          report: 'Achado: Pneumotórax à [ ] de [pequeno/moderado/grande] volume (lâmina máxima de [ ] cm), determinando atelectasia restritiva parcial do parênquima adjacente, [sem/com] desvio contralateral das estruturas mediastinais.\nImpressão: Pneumotórax à [ ] [sem/com sinais de hipertensão].'
        },
        {
          name: 'Enfisema Pulmonar (DPOC)',
          sys: 'Tórax',
          findings: ['Faveolamento / Bronquiectasia'],
          rx: 'Hiperinsuflação pulmonar, retificação das cúpulas diafragmáticas, aumento do espaço retroesternal e redução da trama vascular periférica.',
          usg: 'Sem papel diagnóstico.',
          tc: 'Áreas focais de baixa atenuação sem paredes visíveis: centrolobular (campos superiores, tabagismo), parasseptal (subpleural/bolhas) ou panlobular (campos inferiores, deficiência de alfa-1 antitripsina).',
          rm: 'Sem papel rotineiro.',
          ddx: 'Doença pulmonar cística (LAM, BHD, histiocitose — possuem paredes definidas).',
          report: 'Achado: Sinais de enfisema pulmonar [centrolobular e parasseptal] de grau [leve/moderado/acentuado], predominando nos lobos superiores, [com/sem] bolhas subpleurais.\nImpressão: Enfisema pulmonar [ ].'
        },
        {
          name: 'Linfangite Carcinomatosa',
          sys: 'Tórax',
          findings: ['Linfonodomegalia hilar/mediastinal'],
          rx: 'Opacidades reticulonodulares assimétricas, linhas B de Kerley e derrame pleural.',
          usg: 'Avalia derrame pleural associado.',
          tc: 'Espessamento nodular ou irregular dos septos interlobulares e feixes peribroncovasculares, frequentemente assimétrico/unilateral, preservando a arquitetura lobular, associado a linfonodomegalias mediastinais/hilares e derrame pleural.',
          rm: 'Não indicada.',
          ddx: 'Edema pulmonar (espessamento septal liso e simétrico), sarcoidose.',
          report: 'Achado: Espessamento nodular de septos interlobulares e feixes peribroncovasculares predominando no pulmão [ ], associado a linfonodomegalias mediastinais/hilares e derrame pleural.\nImpressão: Em contexto oncológico, achados altamente sugestivos de linfangite carcinomatosa.'
        },
        {
          name: 'Timoma / Massa Mediastinal Anterior',
          sys: 'Tórax',
          findings: ['Calcificação periférica / casca de ovo'],
          rx: 'Alargamento focal do mediastino anterior apagando a borda cardíaca anterior no perfil.',
          usg: 'Limitada.',
          tc: 'Massa bem delimitada ou lobulada no mediastino pré-vascular (anterior), homogênea ou com pequenas calcificações/áreas císticas; pesquisar invasão vascular e implantes pleurais ("drop metastases").',
          rm: 'Auxilia na diferenciação de hiperplasia tímica (queda de sinal em Out-of-Phase ocorre na hiperplasia, não no timoma).',
          ddx: 'Linfoma, teratoma mediastinal, bócio mergulhante (4 Ts).',
          report: 'Achado: Lesão expansiva sólida no mediastino anterior (pré-vascular), medindo [ ] cm, de contornos [regulares/lobulados], com realce homogêneo e [sem/com] plano de clivagem com os grandes vasos.\nImpressão: Massa mediastinal anterior; considerar neoplasia tímica (timoma) entre os principais diferenciais.'
        },
        {
          name: 'Bronquiolite Infecciosa',
          sys: 'Tórax',
          findings: ['Árvore em brotamento', 'Vidro fosco'],
          rx: 'Frequentemente normal ou discreto espessamento peribrônquico.',
          usg: 'Sem papel diagnóstico.',
          tc: 'Micronódulos centrolobulares e opacidades ramificadas em "árvore em brotamento" (impactação bronquiolar), espessamento de paredes brônquicas e áreas de atenuação em mosaico / aprisionamento aéreo.',
          rm: 'Não indicada.',
          ddx: 'Tuberculose endobrônquica, aspiração crônica, panbronquiolite.',
          report: 'Achado: Múltiplos micronódulos centrolobulares e opacidades em "árvore em brotamento" distribuídos nos lobos [ ], associados a espessamento de paredes brônquicas.\nImpressão: Achados compatíveis com processo inflamatório/infeccioso de pequenas vias aéreas (bronquiolite infecciosa).'
        },

        // ==================== NEURO & C/P (+7) ====================
        {
          name: 'Hematoma Subdural (Agudo / Crônico)',
          sys: 'Neuro & C/P',
          findings: ['Hemorragia / Hiperatenuação aguda', 'Desvio da linha média / Efeito de massa'],
          rx: 'Sem papel diagnóstico.',
          usg: 'Apenas transfontanelar em lactentes.',
          tc: 'Coleção extra-axial em forma de "crescente" (côncavo-convexa) que cruza suturas cranianas mas respeita a foice/tentório: hiperatenuante (agudo), isoatenuante (subagudo) ou hipoatenuante (crônico); medir espessura máxima e desvio de linha média.',
          rm: 'Sinal variável conforme idade do sangue; excelente para hematomas isodensos ou membranas/ressangramento.',
          ddx: 'Hematoma epidural (biconvexo), higroma subdural, empiema subdural.',
          report: 'Achado: Coleção extra-axial em crescente na convexidade [ ] medindo [ ] mm de espessura máxima, [hiperatenuante/hipoatenuante/mista], determinando apagamento de sulcos adjacentes e desvio da linha média de [ ] mm para a [ ].\nImpressão: Hematoma subdural [agudo/crônico/agudizado] à [ ].'
        },
        {
          name: 'Hematoma Epidural Agudo',
          sys: 'Neuro & C/P',
          findings: ['Hemorragia / Hiperatenuação aguda', 'Desvio da linha média / Efeito de massa'],
          rx: 'Pode demonstrar linha de fratura temporal/parietal associada.',
          usg: 'Não indicada.',
          tc: 'Coleção extra-axial hiperatenuante de morfologia biconvexa ("lente biconvexa") limitada pelas suturas cranianas (pode cruzar a foice/seios durais), frequentemente associada a fratura craniana subjacente; "swirl sign" indica sangramento ativo.',
          rm: 'Raramente necessária na urgência.',
          ddx: 'Hematoma subdural agudo.',
          report: 'Achado: Coleção extra-axial biconvexa hiperatenuante na região [temporoparietal] [ ], medindo [ ] mm de espessura máxima (volume estimado de [ ] mL), associada a fratura óssea subjacente e desvio da linha média de [ ] mm.\nImpressão: Hematoma epidural agudo à [ ] (urgência neurocirúrgica).'
        },
        {
          name: 'Hemorragia Subaracnoidea (HSA)',
          sys: 'Neuro & C/P',
          findings: ['Hemorragia / Hiperatenuação aguda'],
          rx: 'Não indicada.',
          usg: 'Doppler transcraniano monitora vasoespasmo.',
          tc: 'TC sem contraste (alta sensibilidade nas primeiras 6–24h): conteúdo hiperatenuante preenchendo as cisternas da base, fissuras sylvianas e sulcos corticais; AngioTC pesquisa aneurisma roto.',
          rm: 'FLAIR (hipersinal sulcal) e SWI/T2* altamente sensíveis nas fases subagudas.',
          ddx: 'Pseudo-HSA (edema cerebral difuso), meningite, contraste intratecal.',
          report: 'Achado: Material espontaneamente hiperatenuante preenchendo as cisternas da base e fissuras sylvianas [com/sem hemorragia intraventricular], sem hidrocefalia aguda.\nImpressão: Hemorragia subaracnoidea aguda (Fisher Modificada grau [ ]); recomendada complementação com AngioTC intracraniana.'
        },
        {
          name: 'Encefalite Herpética (HSV-1)',
          sys: 'Neuro & C/P',
          findings: ['Restrição à difusão (DWI)', 'Desvio da linha média / Efeito de massa'],
          rx: 'Sem papel diagnóstico.',
          usg: 'Sem papel diagnóstico.',
          tc: 'Pode ser normal nas primeiras 24–48h; depois hipoatenuação com efeito de massa no lobo temporal medial e ínsula (poupando núcleos da base).',
          rm: 'Exame de escolha: hipersinal T2/FLAIR assimétrico e restrição à difusão envolvendo lobos temporais mediais, ínsula e giro do cíngulo, POUPANDO os núcleos da base; possíveis micro-hemorragias no SWI e realce giral tardio.',
          ddx: 'Glioma temporal de baixo grau, encefalite autoimune/límbica, infarto de ACM.',
          report: 'Achado: Extensa área de hipersinal em T2/FLAIR com restrição à difusão e efeito tumefativo envolvendo o lobo temporal medial, ínsula e giro do cíngulo à [ ], poupando os núcleos lentiformes.\nImpressão: Padrão de imagem altamente sugestivo de encefalite herpética (emergência neurológica).'
        },
        {
          name: 'Linfoma Primário do SNC (LPSNC)',
          sys: 'Neuro & C/P',
          findings: ['Restrição à difusão (DWI)', 'Hemorragia / Hiperatenuação aguda'],
          rx: 'Sem papel diagnóstico.',
          usg: 'Sem papel diagnóstico.',
          tc: 'Massa periventricular / corpo caloso espontaneamente hiperatenuante na fase pré (alta celularidade) com intenso realce homogêneo em imunocompetentes.',
          rm: 'Iso/hipointenso em T2, marcada restrição à difusão (ADC muito baixo por alta celularidade), intenso realce homogêneo (ou anelar em imunocomprometidos) e perfusão rCBV relativamente baixa comparada ao GBM.',
          ddx: 'Glioblastoma, toxoplasmose (em imunocomprometidos), metástase.',
          report: 'Achado: Lesão expansiva periventricular envolvendo o [corpo caloso / região frontal], espontaneamente hiperatenuante na TC, com marcada restrição à difusão e intenso realce homogêneo pelo gadolínio.\nImpressão: Achados sugestivos de linfoma primário do SNC.'
        },
        {
          name: 'Rinossinusite Aguda',
          sys: 'Neuro & C/P',
          findings: ['Nível líquido-líquido'],
          rx: 'Pouco recomendada; pode mostrar nível hidroaéreo maxilar.',
          usg: 'Não indicada.',
          tc: 'Padrão-ouro para complicações: nível hidroaéreo e secreção com bolhas gasosas nos seios paranasais, espessamento mucoso e obstrução dos complexos óstio-meatais; descartar complicações orbitárias (Chandler) ou intracranianas.',
          rm: 'Indicação restrita a complicações intracranianas/orbitárias ou suspeita fúngica/tumoral.',
          ddx: 'Rinossinusite crônica, bola fúngica (hiperatenuante), pólipo antrocoanal.',
          report: 'Achado: Velamento parcial e níveis hidroaéreos com bolhas gasosas nos seios [maxilares/etmoidais/frontais], associados a obliteração dos complexos óstio-meatais, sem sinais de extensão orbitária ou intracraniana.\nImpressão: Achados compatíveis com rinossinusite aguda não complicada.'
        },
        {
          name: 'Sialolitíase / Sialoadenite Aguda',
          sys: 'Neuro & C/P',
          findings: ['Dilatação de vias biliares / ureter'],
          rx: 'Pode mostrar cálculos submandibulares radiopacos.',
          usg: 'Cálculo hiperecogênico com sombra acústica no ducto de Wharton/Stensen, dilatação ductal a montante e glândula aumentada, hipoecoica e hipervascular ao Doppler.',
          tc: 'TC com contraste (e fase pré/corte fino): cálculo hiperatenuante ductal, dilatação ductal, aumento e hiperrealce da glândula salivar com densificação adiposa adjacente; afasta abscesso.',
          rm: 'Sialo-RM demonstra estenoses/falhas de enchimento ductais sem radiação.',
          ddx: 'Tumor de glândula salivar, linfadenite submandibular, síndrome de Sjögren.',
          report: 'Achado: Cálculo hiperatenuante medindo [ ] mm no ducto [submandibular/parotídeo] [ ], determinando dilatação ductal a montante, aumento volumétrico e hiperrealce da glândula [ ], sem coleções organizadas.\nImpressão: Sialolitíase obstrutiva associada a sialoadenite aguda à [ ].'
        },

        // ==================== MSK (+6) ====================
        {
          name: 'Rotura do Manguito Rotador (Supraespinal)',
          sys: 'MSK',
          findings: ['Derrame articular / Sinovite'],
          rx: 'Ascensão da cabeça umeral com redução do espaço subacromial (< 7 mm) nas roturas extensas crônicas.',
          usg: 'Defeito focal hipo/anecoico atravessando a espessura do tendão (transfixante) ou parcial, com depressão da bursa subacromial-subdeltoidea e líquido bursal.',
          tc: 'Artro-TC como alternativa se contraindicação à RM.',
          rm: 'Padrão-ouro: solução de continuidade preenchida por sinal líquido (T2/DP Fat-Sat) com ou sem retração miotendínea; avaliar trofismo e lipossubstituição muscular (Goutallier).',
          ddx: 'Tendinopatia degenerativa (sem defeito fluido), tendinite calcária.',
          report: 'Achado: Rotura [transfixante / parcial articular / parcial bursal] das fibras [anteriores/médias] do tendão do supraespinal medindo [ ] mm no sentido anteroposterior com retração de [ ] mm, acompanhada de líquido na bursa subacromial-subdeltoidea e ventre muscular Goutallier grau [ ].\nImpressão: Rotura [ ] do tendão do supraespinal.'
        },
        {
          name: 'Lesão do Ligamento Cruzado Anterior (LCA)',
          sys: 'MSK',
          findings: ['Edema da medula óssea', 'Derrame articular / Sinovite'],
          rx: 'Sinal da fratura de Segond (avulsão capsular lateral da tíbia — patognomônica) e derrame articular.',
          usg: 'Limitada para avaliação intra-articular direta.',
          tc: 'Identifica fraturas avulsivas (Segond / espinha tibial).',
          rm: 'Padrão-ouro: descontinuidade e alteração difusa de sinal/trajeto horizontalizado das fibras do LCA, contusões ósseas clássicas em "pivot-shift" (côndilo femoral lateral + platô tibial posterolateral), translação tibial anterior (> 5–7 mm) e flambagem do LCP.',
          ddx: 'Degeneração mucoide do LCA, lesão parcial.',
          report: 'Achado: Descontinuidade completa das fibras do ligamento cruzado anterior em seu terço [proximal/médio], acompanhada de edema ósseo contusional no côndilo femoral lateral e platô tibial posterolateral (padrão pivot-shift) e derrame articular.\nImpressão: Rotura completa do ligamento cruzado anterior.'
        },
        {
          name: 'Lesão Meniscal',
          sys: 'MSK',
          findings: ['Derrame articular / Sinovite'],
          rx: 'Normal (avalia apenas osteoartrite secundária).',
          usg: 'Avalia apenas extrusão meniscal ou cistos parameniscais periféricos.',
          tc: 'Artro-TC se contraindicação à RM.',
          rm: 'Padrão-ouro: hipersinal linear intrameniscal em DP/T2 que atinge inequivocamente a superfície articular superior ou inferior em pelo menos dois cortes consecutivos (regra dos dois cortes) ou alteração morfológica (ex.: alça de balde — "sinal do duplo LCP").',
          ddx: 'Degeneração mucoide intrassubstancial (não atinge superfície articular), menisco discoide.',
          report: 'Achado: Alteração linear de sinal no [corno posterior / corpo] do menisco [medial/lateral] atingindo a superfície articular [inferior/superior], configurando rotura [horizontal / radial / complexa / em alça de balde], [sem/com] cisto parameniscal associado.\nImpressão: Rotura do menisco [ ].'
        },
        {
          name: 'Hérnia Discal Lombar (Protrusão / Extrusão)',
          sys: 'MSK',
          findings: ['Edema da medula óssea'],
          rx: 'Redução da altura do espaço discal (inespecífico).',
          usg: 'Não indicada.',
          tc: 'Identifica material discal posterior comprimindo saco dural/raízes (menor resolução para partes moles que RM).',
          rm: 'Padrão-ouro: deslocamento focal do material discal (protrusão: base mais larga que profundidade; extrusão: profundidade maior que a base ou migração cranial/caudal), definindo localização (central, paracentral, foraminal) e conflito radicular.',
          ddx: 'Cisto sinovial facetário, schwannoma radicular, fibrose epidural pós-operatória.',
          report: 'Achado: No nível [L4-L5 / L5-S1], observa-se [protrusão/extrusão] discal [centro-lateral direita/esquerda / foraminal], determinando compressão sobre a face ventral do saco dural e conflito com a raiz nervosa [ ] descendente/emergente.\nImpressão: Hérnia discal ([protrusão/extrusão]) em [ ] com compressão radicular.'
        },
        {
          name: 'Fratura por Estresse / Insuficiência',
          sys: 'MSK',
          findings: ['Edema da medula óssea'],
          rx: 'Frequentemente normal nas primeiras 2 semanas; depois banda linear de esclerose trabecular e reação periosteal localizada.',
          usg: 'Espessamento periosteal focal com hiperemia ao Doppler (ossos superficiais como metatarsos/tíbia).',
          tc: 'Demonstra linha de fratura cortical/trabecular fina (útil no colo femoral/sacro).',
          rm: 'Padrão-ouro precoce: linha hipointensa em T1 e T2 perpendicular à cortical circundada por extenso edema medular ósseo (STIR/T2 Fat-Sat) e edema periosteal.',
          ddx: 'Osteoma osteoide, osteomielite, lesão neoplásica infiltrativa.',
          report: 'Achado: Linha de hipossinal em T1 e T2 no [osso/região], circundada por extenso edema da medula óssea e reação periosteal adjacente.\nImpressão: Achados compatíveis com fratura por estresse/insuficiência em [ ].'
        },
        {
          name: 'Cisto de Baker (Cisto Poplíteo)',
          sys: 'MSK',
          findings: ['T2 muito hiperintenso', 'Derrame articular / Sinovite'],
          rx: 'Aumento de partes moles poplíteas (raro).',
          usg: 'Coleção anecoica bem definida na fossa poplítea posteromedial com colo comunicante característico entre o tendão do semimembranoso e a cabeça medial do gastrocnêmio.',
          tc: 'Formação hipoatenuante posteromedial na fossa poplítea.',
          rm: 'Formação cística com sinal líquido (T1↓ / T2 muito ↑) comunicando-se entre o semimembranoso e o gastrocnêmio medial; avaliar rotura (líquido dissecando planos fasciais da panturrilha).',
          ddx: 'Aneurisma de artéria poplítea (sempre usar Doppler!), TVP (na rotura), sarcoma sinovial.',
          report: 'Achado: Formação cística de conteúdo homogêneo na fossa poplítea posteromedial, medindo [ ] cm, exibindo colo entre os tendões do semimembranoso e cabeça medial do gastrocnêmio, [sem/com] sinais de rotura.\nImpressão: Cisto de Baker (poplíteo) [íntegro/roto].'
        },

        // ==================== MAMA & GINECO (+3) ====================
        {
          name: 'Cisto Mamário Simples / Complicado',
          sys: 'Mama & Gineco',
          findings: ['T2 muito hiperintenso'],
          rx: 'Mamografia: nódulo ovalado/redondo circunscrito isodenso.',
          usg: 'Simples (BI-RADS 2): anecoico, circunscrito, parede fina imperceptível e reforço acústico posterior. Complicado: ecos internos finos homogêneos/nível líquido-debris sem componente sólido ou fluxo ao Doppler.',
          tc: 'Nódulo hipoatenuante circunscrito sem realce.',
          rm: 'Hipossinal T1, marcado hipersinal T2, sem realce interno pós-contraste.',
          ddx: 'Fibroadenoma, cisto complexo (parede/septo espesso ou massa mural — requer biópsia), carcinoma mucinoso.',
          report: 'Achado: Formação cística [simples / de conteúdo espesso] localizada no Q[ ] da mama [ ], medindo [ ] cm, circunscrita, sem vegetações murais ou fluxo interno ao Doppler.\nImpressão: Cisto mamário [simples — ACR BI-RADS 2 / complicado].'
        },
        {
          name: 'Doença Inflamatória Pélvica (DIP) / Abscesso Tubo-ovariano',
          sys: 'Mama & Gineco',
          findings: ['Realce em anel', 'Restrição à difusão (DWI)'],
          rx: 'Sem papel diagnóstico.',
          usg: 'Tuba dilatada com paredes espessas e pregas mucosas proeminentes ("sinal da roda dentada" — cogwheel sign), conteúdo espesso (piossalpinge) ou massa anexial complexa multiloculada com hiperemia ao Doppler e líquido livre na pelve.',
          tc: 'Massa anexial cística multiloculada de paredes espessas com intenso realce, densificação da gordura pélvica, espessamento dos ligamentos uterossacros e líquido livre.',
          rm: 'Conteúdo tubário/cístico com marcada restrição à difusão (DWI↑/ADC↓) e intenso realce parietal.',
          ddx: 'Endometrioma infectado, apendicite perfurada, neoplasia ovariana cística.',
          report: 'Achado: Formação anexial complexa multiloculada à [ ], medindo [ ] cm, de paredes espessas com intenso realce, associada a dilatação tubária, densificação da gordura pélvica e líquido livre.\nImpressão: Achados compatíveis com doença inflamatória pélvica complicada com abscesso tubo-ovariano à [ ].'
        },
        {
          name: 'Gravidez Ectópica',
          sys: 'Mama & Gineco',
          findings: ['Sinal do alvo / halo', 'Hemorragia / Hiperatenuação aguda'],
          rx: 'Não indicada.',
          usg: 'Útero vazio (com β-hCG acima da zona discriminatória), massa anexial extraovariana com anel tubário ecogênico ("sinal do anel de fogo" ao Doppler), eventual embrião/vesícula vitelínica extrauterina e líquido livre ecogênico (hemoperitônio) na pelve/Morrison se rota.',
          tc: 'Se realizada inadvertidamente: hemoperitônio hiperatenuante e massa anexial cística com realce periférico intenso.',
          rm: 'Reservada a casos duvidosos estáveis (localização intersticial/cicatriz de cesárea).',
          ddx: 'Corpo lúteo hemorrágico roto (move-se junto com o ovário), apendicite.',
          report: 'Achado: Cavidade uterina sem saco gestacional identificável. Massa anexial paraovariana à [ ] medindo [ ] cm com anel ecogênico e hipervascularização periférica ("anel de fogo"), associada a [moderada/grande] quantidade de líquido livre com ecos finos na pelve (hemoperitônio).\nImpressão: Achados altamente sugestivos de gravidez ectópica [íntegra/rota] (correlacionar com β-hCG — urgência).'
        },

        // ==================== PEDIATRIA (+4) ====================
        {
          name: 'Adenite Mesentérica',
          sys: 'Pediatria',
          findings: ['Espessamento parietal intestinal'],
          rx: 'Inespecífico.',
          usg: 'Aglomerado de ≥ 3 linfonodos mesentéricos no quadrante inferior direito com eixo curto ≥ 5 mm (frequentemente ≥ 8 mm), ovais, com hilo preservado e aumento do fluxo hilar ao Doppler, na presença de APÊNDICE CECAL NORMAL.',
          tc: 'Linfonodos mesentéricos aumentados no QID sem apendicite ou coleção.',
          rm: 'Linfonodos agrupados no QID com apêndice normal.',
          ddx: 'Apendicite aguda (obrigatório excluir!), ileíte terminal, invaginação.',
          report: 'Achado: Múltiplos linfonodos mesentéricos agrupados no quadrante inferior direito (maior medindo [ ] mm no eixo curto), de morfologia ovalada e hipervascularizados ao Doppler, com apêndice cecal de calibre e aspecto normais.\nImpressão: Achados compatíveis com adenite mesentérica.'
        },
        {
          name: 'Doença da Membrana Hialina (SDR Neonatal)',
          sys: 'Pediatria',
          findings: ['Vidro fosco', 'Consolidação com broncograma aéreo'],
          rx: 'Recém-nascido prematuro com pulmões hipoinsuflados, padrão reticulogranular difuso bilateral ("vidro moído") e broncogramas aéreos proeminentes, podendo evoluir para "pulmão branco".',
          usg: 'Padrão de linhas B coalescentes ("pulmão branco" bilateral) e consolidações subpleurais sem áreas poupadas.',
          tc: 'Não indicada.',
          rm: 'Não indicada.',
          ddx: 'Taquipneia transitória do RN (pulmões hiperinsuflados e fissuras espessadas), pneumonia neonatal, aspiração de mecônio.',
          report: 'Achado: Pulmões de volumes reduzidos exibindo opacidades reticulogranulares difusas bilaterais ("vidro moído") associadas a broncogramas aéreos.\nImpressão: Em recém-nascido pré-termo, achados compatíveis com síndrome do desconforto respiratório (doença da membrana hialina).'
        },
        {
          name: 'Bronquiolite Viral Aguda (Pediatria)',
          sys: 'Pediatria',
          findings: ['Árvore em brotamento'],
          rx: 'Hiperinsuflação pulmonar bilateral (retificação diafragmática e aumento dos espaços intercostais), espessamento peribrônquico peri-hilar e eventuais atelectasias subsegmentares.',
          usg: 'Pequenas consolidações subpleurais esparsas e linhas B focais.',
          tc: 'Não indicada de rotina.',
          rm: 'Não indicada.',
          ddx: 'Pneumonia bacteriana, aspiração de corpo estranho (hiperinsuflação unilateral).',
          report: 'Achado: Sinais de hiperinsuflação pulmonar bilateral associados a espessamento de paredes brônquicas nas regiões peri-hilares e [sem/com] pequenas atelectasias subsegmentares.\nImpressão: Achados radiográficos compatíveis com processo inflamatório de pequenas vias aéreas (bronquiolite viral aguda).'
        },
        {
          name: 'Sinovite Transitória do Quadril',
          sys: 'Pediatria',
          findings: ['Derrame articular / Sinovite'],
          rx: 'Habitualmente normal (serve para excluir Perthes, epifisiólise ou fraturas).',
          usg: 'Exame de escolha: derrame articular coxofemoral com abaulamento da cápsula anterior (distância colo-cápsula > 5 mm ou diferença > 2 mm em relação ao lado contralateral).',
          tc: 'Não indicada.',
          rm: 'Reservada para diferenciar de artrite séptica (na artrite séptica há alteração de sinal/hipoperfusão da medula óssea femoral e edema de partes moles).',
          ddx: 'Artrite séptica do quadril (diferencial crítico — correlacionar com febre/PCR/leucocitose!), doença de Legg-Calvé-Perthes.',
          report: 'Achado: Presença de derrame articular no quadril [ ], com espessamento/abaulamento da cápsula anterior medindo [ ] mm (contralateral: [ ] mm), de conteúdo anecoico homogêneo.\nImpressão: Derrame articular coxofemoral à [ ] (em contexto clínico favorável, compatível com sinovite transitória; correlacionar com dados clínico-laboratoriais para afastar artrite séptica).'
        }
      ];

      const existingNames = new Set(glossaryData.map(g => normText(g.name)));
      newPathologies.forEach(np => {
        if (!existingNames.has(normText(np.name))) {
          glossaryData.push(np);
          existingNames.add(normText(np.name));
        }
      });

      // Garante frase de laudo em 100% das patologias (existentes + novas)
      glossaryData.forEach(item => {
        if (!item.report) {
          const k = normText(item.name);
          if (reportTemplatesByNormName[k]) {
            item.report = reportTemplatesByNormName[k];
          } else {
            const bestMod = item.tc && !item.tc.startsWith('Não') ? item.tc : (item.rm && !item.rm.startsWith('Não') ? item.rm : (item.usg || item.rx || ''));
            item.report = `Achado: ${bestMod}\nImpressão: Aspecto de imagem compatível com ${item.name} (correlacionar com dados clínicos e exames prévios).`;
          }
        }
      });

      window.copyGlossaryReport = function(idx) {
        const item = glossaryData[idx];
        if (!item || !item.report) return;
        try {
          const ta = document.createElement('textarea');
          ta.value = item.report;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          showToast('Frase de laudo copiada!');
        } catch (e) {}
      };

      // Atualiza renderizacao dos cards do glossario incluindo caixa de laudo pronto
      window.filterGlossary = function() {
        const grid = document.getElementById('glossGrid');
        if (!grid) return;
        const q = normText(document.getElementById('glossQuery').value.trim());
        const sys = document.getElementById('glossSysFilter').value;
        const selArr = Array.from(selectedFindings);

        const filtered = glossaryData.map((item, idx) => ({ item, idx })).filter(({ item }) => {
          if (sys !== 'all' && item.sys !== sys) return false;
          if (selArr.length > 0) {
            if (glossMode === 'AND') {
              if (!selArr.every(f => item.findings.includes(f))) return false;
            } else {
              if (!selArr.some(f => item.findings.includes(f))) return false;
            }
          }
          if (q) {
            const blob = normText(`${item.name} ${item.sys} ${(item.findings || []).join(' ')} ${item.rx} ${item.usg} ${item.tc} ${item.rm} ${item.ddx} ${item.report || ''}`);
            if (!blob.includes(q)) return false;
          }
          return true;
        }).sort((a, b) => (a.item.name || '').localeCompare(b.item.name || '', 'pt-BR', { sensitivity: 'base', numeric: true }));

        document.getElementById('glossCountVal').textContent = `${filtered.length} ${filtered.length === 1 ? 'patologia encontrada' : 'patologias encontradas'}`;
        document.getElementById('glossFilterTag').textContent = selArr.length > 0
          ? `Busca reversa: ${selArr.length} achado(s) (${glossMode === 'AND' ? 'E' : 'OU'})`
          : (q || sys !== 'all' ? 'Filtro ativo' : `Base completa (${glossaryData.length} patologias)`);
        setBoxStatus('glossStatus', filtered.length > 0 ? 'ok' : 'warn');

        const navCount = document.getElementById('glossNavCount');
        if (navCount) navCount.textContent = glossaryData.length;

        if (filtered.length === 0) {
          grid.innerHTML = `<div class="empty-search visible" style="grid-column:1/-1;"><strong>Nenhuma patologia combina com todos esses achados simultaneamente.</strong><p style="margin:6px 0 0;font-size:13px;">Tente alternar o modo para <strong>Qualquer (OU)</strong> ou remover um dos chips selecionados.</p></div>`;
          return;
        }

        grid.innerHTML = filtered.map(({ item, idx }) => `
          <article class="gloss-card">
            <div class="gloss-top">
              <div>
                <h3>${item.name}</h3>
                <div class="gloss-tags" style="margin-top:6px;">
                  ${(item.findings || []).map(f => `<span class="gloss-tag ${selectedFindings.has(f) ? 'hit' : ''}">${f}</span>`).join('')}
                </div>
              </div>
              <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;">
                <span class="gloss-sys">${item.sys}</span>
                <button type="button" class="btn-mini" onclick="copyGlossaryItem(${idx})" title="Copiar resumo por modalidade">Resumo</button>
              </div>
            </div>
            <div class="mod-list">
              <div class="mod-row"><span class="mod-tag">RX</span>${item.rx}</div>
              <div class="mod-row"><span class="mod-tag">USG</span>${item.usg}</div>
              <div class="mod-row"><span class="mod-tag">TC</span>${item.tc}</div>
              <div class="mod-row"><span class="mod-tag">RM</span>${item.rm}</div>
            </div>
            <div style="font-size:11.5px;color:var(--text-muted);"><strong>DDx principais:</strong> ${item.ddx}</div>
            <div class="gloss-report-box">
              <div class="gloss-report-head">
                <span class="gloss-report-label">Texto para Laudo</span>
                <button type="button" class="btn-copy" onclick="copyGlossaryReport(${idx})">Copiar Laudo</button>
              </div>
              <div class="gloss-report-text">${item.report}</div>
            </div>
          </article>
        `).join('');
      };

    })();


    // Expansao do Glossario V3 (+24 patologias e +10 achados)
    (function setupGlossaryExpansionV3() {
      if (typeof glossaryData === 'undefined' || typeof commonFindingsList === 'undefined') return;
      if (window.__glossV3Applied) return;
      window.__glossV3Applied = true;

      const moreFindings = [
        'Realce leptomeníngeo / paquimeníngeo',
        'Lesão lítica / destruição cortical',
        'Massa cística multiloculada',
        'Sinal da garra (claw sign)',
        'Atenuação em mosaico / aprisionamento aéreo',
        'Hipersinal T2/FLAIR em núcleos da base',
        'Calcificações periventriculares / parenquimatosas',
        'Derrame pleural / pericárdico',
        'Invasão vascular / trombo tumoral',
        'Espessamento pleural / sinal da pleura dividida'
      ];
      moreFindings.forEach(f => {
        if (!commonFindingsList.includes(f)) commonFindingsList.push(f);
      });

      const morePathologies = [
        // ABDOME & PELVE (+5)
        {
          name: 'Carcinoma Urotelial de Bexiga',
          sys: 'Abdome & Pelve',
          findings: ['Restrição à difusão (DWI)', 'Invasão vascular / trombo tumoral'],
          rx: 'Sem papel diagnóstico.',
          usg: 'Lesão vegetante/polipoide ecogênica fixa à parede vesical (não móvel à mudança de decúbito) com fluxo interno ao Doppler.',
          tc: 'Uro-TC: espessamento parietal focal ou massa polipoide com realce precoce; falha de enchimento na fase excretora; avalia linfonodos e trato urinário superior.',
          rm: 'Padrão-ouro para estadiamento local (VI-RADS): avalia integridade da linha hipointensa da muscular própria em T2, DWI e DCE.',
          ddx: 'Coágulo intravesical (móvel e sem realce), cistite focal, hiperplasia prostática protrusa.',
          report: 'Achado: Lesão vegetante/infiltrativa na parede [ ] da bexiga medindo [ ] cm, apresentando restrição à difusão e realce precoce, [sem/com] sinais de interrupção da camada muscular própria.\nImpressão: Lesão vesical suspeita para neoplasia urotelial (VI-RADS [ ]).'
        },
        {
          name: 'Doença de Crohn (Ileíte Terminal)',
          sys: 'Abdome & Pelve',
          findings: ['Espessamento parietal intestinal', 'Sinal do alvo / halo'],
          rx: 'Sem papel rotineiro (exceto obstrução).',
          usg: 'Espessamento parietal do íleo terminal (> 3 mm), hiperemia parietal ao Doppler, proliferação fibrogordurosa mesentérica e linfonodos regionais.',
          tc: 'Entero-TC: espessamento parietal assimétrico (borda mesentérica) com estratificação/hiperrealce mucoso, ingurgitamento de vasos retos ("sinal do pente"), proliferação gordurosa ("creeping fat"), estenoses, fístulas e abscessos.',
          rm: 'Entero-RM (preferida em jovens): edema parietal T2/Fat-Sat, restrição à difusão e hiperrealce precoce indicam atividade inflamatória aguda; avalia fístulas perianais.',
          ddx: 'Ileíte infecciosa (Yersinia/TB), linfoma intestinal, apendicite.',
          report: 'Achado: Espessamento parietal segmentar e estratificado comprometendo o íleo terminal (extensão de [ ] cm), com hiperrealce mucoso, ingurgitamento dos vasos retos ("sinal do pente") e proliferação fibrogordurosa, [sem/com] estenose obstrutiva, fístulas ou coleções.\nImpressão: Achados compatíveis com doença inflamatória intestinal em atividade (doença de Crohn).'
        },
        {
          name: 'Infarto Esplênico',
          sys: 'Abdome & Pelve',
          findings: ['Invasão vascular / trombo tumoral'],
          rx: 'Normal.',
          usg: 'Área periférica hipoecoica em cunha, com base capsular e ausência de fluxo ao Doppler.',
          tc: 'Área hipoatenuante periférica bem delimitada em forma de cunha ("wedge-shaped") com base voltada para a cápsula e ápice para o hilo, sem realce em todas as fases.',
          rm: 'Área cuneiforme sem realce pós-contraste; sinal variável em T1/T2 conforme evolução.',
          ddx: 'Abscesso esplênico (realce parietal/gás), linfoma esplênico, laceração traumática.',
          report: 'Achado: Área hipoatenuante periférica em forma de cunha no parênquima esplênico, com base capsular e ausência de realce pelo meio de contraste.\nImpressão: Aspecto compatível com infarto esplênico.'
        },
        {
          name: 'Trombose de Veia Porta (Benigna vs. Tumoral)',
          sys: 'Abdome & Pelve',
          findings: ['Invasão vascular / trombo tumoral', 'Sinal do vaso hiperdenso / falha enchimento'],
          rx: 'Sem papel diagnóstico.',
          usg: 'Material ecogênico intraluminal na veia porta com ausência de fluxo ao Doppler; no trombo tumoral há fluxo arterial pulsátil intratrombo e expansão do calibre venoso.',
          tc: 'Falha de enchimento intraluminal na fase portal. Trombo tumoral (LR-TIV): expande a veia e apresenta realce precoce na fase arterial (neovascularização) em continuidade com massa hepática. Crônica: transformação cavernomatosa.',
          rm: 'Trombo tumoral exibe hiperrealce arterial e restrição à difusão (DWI↑).',
          ddx: 'Fluxo lento / pseudo-falha de enchimento na fase arterial.',
          report: 'Achado: Falha de enchimento intraluminal comprometendo o [tronco / ramo direito / ramo esquerdo] da veia porta, [sem/com] expansão luminal ou realce arterial intratrombo.\nImpressão: Trombose portal [blanda / com características de trombo tumoral — LR-TIV].'
        },
        {
          name: 'Hérnia de Parede Abdominal (Encarcerada / Estrangulada)',
          sys: 'Abdome & Pelve',
          findings: ['Espessamento parietal intestinal', 'Pneumoperitônio / Gás livre'],
          rx: 'Níveis hidroaéreos em alças projetadas fora dos limites abdominais.',
          usg: 'Saco herniário contendo gordura ou alça intestinal através de defeito aponeurótico; avaliar redutibilidade, peristaltismo e fluxo parietal ao Doppler.',
          tc: 'Define exatamente o colo herniário (inguinal indireta/direta, femoral, umbilical, incisional) e conteúdo; sinais de estrangulamento: espessamento/hiporrealce parietal da alça, líquido no saco herniário e densificação mesentérica.',
          rm: 'Raramente necessária na urgência.',
          ddx: 'Lipoma de cordão, hematoma de parede abdominal, linfonodomegalia inguinal.',
          report: 'Achado: Herniação [inguinal/umbilical/incisional] à [ ] com colo medindo [ ] cm, contendo [gordura omental / segmento de alça de delgado], [sem/com] sinais de obstrução ou sofrimento vascular.\nImpressão: Hérnia [ ] à [ ] [não complicada / encarcerada com sinais de obstrução].'
        },

        // TÓRAX (+4)
        {
          name: 'Derrame Pleural / Empiema (Pleura Dividida)',
          sys: 'Tórax',
          findings: ['Derrame pleural / pericárdico', 'Espessamento pleural / sinal da pleura dividida'],
          rx: 'Obliteração do seio costofrênico com parábola de Damoiseau; coleção loculada de borda obtusa na parede torácica.',
          usg: 'Diferencia líquido anecoico livre (transudato) de coleção com septações/ecos internos (exsudato/empiema) e guia toracocentese.',
          tc: 'Empiema: coleção pleural lenticular loculada formando ângulos obtusos com a parede, espessamento e hiperrealce das pleuras visceral e parietal ("sinal da pleura dividida" — split pleura sign) e espessamento da gordura extrapleural.',
          rm: 'Alta sensibilidade para septações e restrição à difusão no empiema.',
          ddx: 'Abscesso pulmonar periférico (ângulos agudos e paredes espessas irregulares), hemotórax, derrame neoplásico.',
          report: 'Achado: Coleção pleural loculada à [ ] apresentando espessamento e hiperrealce das lâminas pleurais ("sinal da pleura dividida") e atelectasia compressiva do parênquima adjacente.\nImpressão: Derrame pleural complicado / empiema à [ ].'
        },
        {
          name: 'Mesotelioma Pleural Maligno',
          sys: 'Tórax',
          findings: ['Espessamento pleural / sinal da pleura dividida', 'Derrame pleural / pericárdico'],
          rx: 'Espessamento pleural nodular circunferencial com redução volumétrica do hemitórax ipsilateral e derrame pleural.',
          usg: 'Avalia derrame pleural e espessamento nodular diafragmático.',
          tc: 'Espessamento pleural nodular circunferencial (> 1 cm) envolvendo a pleura mediastinal e fissuras interlobares, com contração do hemitórax afetado; pesquisar placas pleurais calcificadas (exposição prévia ao asbesto).',
          rm: 'Superior para avaliar invasão da parede torácica, diafragma e pericárdio.',
          ddx: 'Metástase pleural (adenocarcinoma), fibrotórax benigno, empiema crônico.',
          report: 'Achado: Espessamento pleural difuso, nodular e circunferencial no hemitórax [ ], envolvendo a superfície mediastinal e fissuras, associado a derrame pleural e redução volumétrica ipsilateral.\nImpressão: Achados altamente suspeitos para neoplasia pleural (mesotelioma maligno vs. implantes pleurais secundários).'
        },
        {
          name: 'Pneumonite de Hipersensibilidade (PH)',
          sys: 'Tórax',
          findings: ['Vidro fosco', 'Atenuação em mosaico / aprisionamento aéreo', 'Faveolamento / Bronquiectasia'],
          rx: 'Frequentemente normal ou opacidades nodulares/reticulares mal definidas.',
          usg: 'Sem papel diagnóstico.',
          tc: 'Não fibrótica: micronódulos centrolobulares em vidro fosco difusos, atenuação em mosaico e aprisionamento aéreo na expiração ("sinal dos três padrões / queijo de cabeça" — headcheese sign). Fibrótica: fibrose peribroncovascular/campos médios e superiores + aprisionamento aéreo.',
          rm: 'Sem papel rotineiro.',
          ddx: 'PIU/FPI, bronquiolite respiratória, sarcoidose.',
          report: 'Achado: Micronódulos centrolobulares em vidro fosco e áreas de atenuação em mosaico (padrão de três densidades) com aprisionamento aéreo à expiração, [sem/com] sinais de fibrose peribroncovascular.\nImpressão: Padrão tomográfico compatível com pneumonite de hipersensibilidade [não fibrótica / fibrótica].'
        },
        {
          name: 'Síndrome do Desconforto Respiratório Agudo (SDRA)',
          sys: 'Tórax',
          findings: ['Vidro fosco', 'Consolidação com broncograma aéreo'],
          rx: 'Opacidades alveolares difusas bilaterais simétricas ("pulmão branco") com área cardíaca normal e sem derrame pleural volumoso.',
          usg: 'Linhas B confluentes heterogêneas com áreas poupadas, consolidações posteriores e linha pleural espessada/irregular.',
          tc: 'Gradiente anteroposterior típico: áreas anteriores relativamente poupadas ou em vidro fosco evoluindo para consolidações densas com broncogramas aéreos nas porções dependentes/posteriores.',
          rm: 'Não indicada.',
          ddx: 'Edema agudo de pulmão cardiogênico (cardiomegalia/linhas B de Kerley/derrame), hemorragia alveolar, pneumonia extensa.',
          report: 'Achado: Extensas opacidades em vidro fosco e consolidações com broncogramas aéreos bilaterais de predomínio nas regiões dependentes (gradiente anteroposterior), sem cardiomegalia significativa.\nImpressão: Em contexto clínico compatível, achados sugestivos de lesão alveolar difusa / SDRA.'
        },

        // NEURO & C/P (+5)
        {
          name: 'Meningite Bacteriana / Empiema Subdural',
          sys: 'Neuro & C/P',
          findings: ['Realce leptomeníngeo / paquimeníngeo', 'Restrição à difusão (DWI)'],
          rx: 'Sem papel diagnóstico.',
          usg: 'Apenas transfontanelar em neonatos.',
          tc: 'Pode ser normal; serve para excluir hipertensão intracraniana antes da punção lombar e detectar empiema subdural (coleção extra-axial hipoatenuante com realce periférico) ou sinusite associada.',
          rm: 'FLAIR pós-contraste e T1+C: realce leptomeníngeo (sulcal) difuso e hipersinal sulcal no FLAIR. No empiema subdural, marcada restrição à difusão (DWI↑/ADC↓) no interior da coleção.',
          ddx: 'Hemorragia subaracnoidea, carcinomatose meníngea, higroma subdural (sem restrição na DWI).',
          report: 'Achado: Hipersinal sulcal no FLAIR associado a realce leptomeníngeo difuso após o gadolínio, [sem/com] coleção extra-axial com restrição à difusão (empiema subdural).\nImpressão: Achados compatíveis com processo inflamatório/infeccioso meníngeo (meningite [complicada com empiema]).'
        },
        {
          name: 'Hidrocefalia de Pressão Normal (HPN)',
          sys: 'Neuro & C/P',
          findings: ['Desvio da linha média / Efeito de massa'],
          rx: 'Sem papel diagnóstico.',
          usg: 'Sem papel diagnóstico.',
          tc: 'Ventriculomegalia desproporcional à atrofia cortical (Índice de Evans > 0,30), alargamento das fissuras sylvianas e apagamento dos sulcos da alta convexidade (DESH).',
          rm: 'Confirma Evans > 0,30, ângulo caloso agudo (< 90° no coronal perpendicular à linha AC-PC), padrão DESH, hiperfluxo liquórico no aqueduto (flow-void proeminente) e discreto halo periventricular (transudação).',
          ddx: 'Atrofia cerebral senil (sulcos da alta convexidade alargados, ângulo caloso > 100°), hidrocefalia obstrutiva.',
          report: 'Achado: Ventriculomegalia supratentorial (Índice de Evans = [ ]) desproporcional aos sulcos corticais, associada a apagamento dos sulcos na alta convexidade, alargamento das fissuras sylvianas (padrão DESH) e redução do ângulo caloso ([ ]°).\nImpressão: Achados de imagem sugestivos de hidrocefalia de pressão normal (correlacionar com tríade clínica).'
        },
        {
          name: 'Neurocisticercose',
          sys: 'Neuro & C/P',
          findings: ['Realce em anel', 'Calcificações periventriculares / parenquimatosas', 'Cisto com nódulo mural'],
          rx: 'Calcificações em "grão de arroz" em partes moles (musculatura).',
          usg: 'Sem papel intracraniano.',
          tc: 'Múltiplas calcificações nodulares parenquimatosas (estágio nodular calcificado — mais comum) ou lesões císticas com escólex excêntrico e realce anelar (estágio coloidal).',
          rm: 'Vesicular: cisto com sinal liquórico e ponto excêntrico (escólex — "cisto com ponto") sem edema. Coloidal: conteúdo turvo, realce anelar e edema perilesional. SWI detecta calcificações residuais.',
          ddx: 'Tuberculoma, toxoplasmose, metástases múltiplas, abscesso.',
          report: 'Achado: [Lesões císticas parenquimatosas com ponto excêntrico sugestivo de escólex / focos nodulares calcificados esparsos], [sem/com] realce anelar e edema perilesional.\nImpressão: Achados compatíveis com neurocisticercose em fase [vesicular / coloidal / nodular calcificada].'
        },
        {
          name: 'Adenoma Hipofisário (Micro / Macroadenoma)',
          sys: 'Neuro & C/P',
          findings: ['Desvio da linha média / Efeito de massa'],
          rx: 'Alargamento da sela turca (histórico).',
          usg: 'Sem papel diagnóstico.',
          tc: 'Alargamento selar e massa selar/suprasselar; útil para avaliar remodelamento ósseo e invasão do seio esfenoidal.',
          rm: 'Padrão-ouro (protocolo sela turca): microadenoma (< 10 mm) apresenta hiporrealce relativo precoce no estudo dinâmico e desvio contralateral da haste. Macroadenoma (≥ 10 mm) exibe aspecto em "boneco de neve", compressão do quiasma óptico e invasão do seio cavernoso (classificação de Knosp).',
          ddx: 'Cisto da bolsa de Rathke, craniofaringioma, meningioma suprasselar, aneurisma carotídeo.',
          report: 'Achado: Lesão expansiva selar [com extensão suprasselar] medindo [ ] cm, determinando [compressão/elevação do quiasma óptico / desvio da haste hipofisária] e [sem/com] invasão do seio cavernoso (Knosp [ ]).\nImpressão: Aspecto compatível com [micro/macro]adenoma hipofisário.'
        },
        {
          name: 'Dissecção Arterial Cervical (Carótida / Vertebral)',
          sys: 'Neuro & C/P',
          findings: ['Hipersinal T1 (sem contraste)', 'Sinal do vaso hiperdenso / falha enchimento'],
          rx: 'Sem papel diagnóstico.',
          usg: 'Doppler: flap intimal, luz dupla, estenose afilada em "chama de vela" ou fluxo de alta resistência.',
          tc: 'AngioTC: estreitamento excêntrico progressivo do lúmen ("sinal da chama de vela / corda"), espessamento parietal em crescente (hematoma intramural), aumento do diâmetro externo do vaso e eventual pseudoaneurisma.',
          rm: 'T1 Fat-Sat axial cervical é padrão-ouro para demonstrar o hematoma intramural em "crescente hiperintenso em T1" (fase subaguda) circundando o flow-void residual reduzido.',
          ddx: 'Aterosclerose carotídea, displasia fibromuscular, trombo intraluminal.',
          report: 'Achado: Espessamento parietal excêntrico em crescente com hipersinal em T1 Fat-Sat (hematoma intramural) determinando redução luminal afilada no segmento cervical da artéria [carótida interna / vertebral] [ ].\nImpressão: Sinais compatíveis com dissecção da artéria [ ] à [ ].'
        },

        // MSK (+4)
        {
          name: 'Espondilodiscite Infecciosa',
          sys: 'MSK',
          findings: ['Edema da medula óssea', 'Realce em anel', 'Lesão lítica / destruição cortical'],
          rx: 'Normal inicialmente; após 2–4 semanas: redução do espaço discal e erosão das placas terminais adjacentes.',
          usg: 'Sem papel vertebral.',
          tc: 'Demonstra erosão/destruição das placas terminais vertebrais, perda da altura discal e coleções paravertebrais/no psoas.',
          rm: 'Padrão-ouro: hipossinal T1 e hipersinal T2/STIR envolvendo o disco intervertebral e ambos os corpos vertebrais adjacentes, erosão das placas terminais, intenso realce discal/ósseo e pesquisa de abscesso epidural ou paravertebral (com realce anelar e restrição à difusão).',
          ddx: 'Alteração degenerativa Modic tipo I (disco hipointenso em T2, sem abscesso), metástase (poupa o disco), espondilite anquilosante.',
          report: 'Achado: Alteração de sinal (hipossinal T1, hipersinal T2/STIR e intenso realce) comprometendo o disco intervertebral e as placas terminais de [nível], com erosão óssea, flegmão/coleção paravertebral e [sem/com] componente epidural.\nImpressão: Achados altamente sugestivos de espondilodiscite infecciosa em [nível].'
        },
        {
          name: 'Metástase Óssea & Mieloma Múltiplo',
          sys: 'MSK',
          findings: ['Lesão lítica / destruição cortical', 'Edema da medula óssea'],
          rx: 'Metástases: lesões líticas (pulmão, rim, tireoide) ou blásticas (próstata, mama). Mieloma: múltiplas lesões líticas "em saca-bocado" (punched-out), especialmente em crânio/coluna.',
          usg: 'Apenas massas de partes moles associadas.',
          tc: 'Avalia destruição cortical, risco de fratura patológica e envolvimento do pedículo vertebral (metástase).',
          rm: 'Lesões focais com hipossinal em T1 (mais escuro que o disco/músculo), hipersinal STIR, restrição à difusão e realce pós-contraste; avalia compressão medular/epidural.',
          ddx: 'Hemangioma vertebral atípico, fratura osteoporótica benigna, linfoma ósseo.',
          report: 'Achado: Múltiplas lesões ósseas [líticas/blásticas/mistas] distribuídas no esqueleto axial (destaque em [ ]), exibindo hipossinal T1, hipersinal STIR e realce, [sem/com] fratura patológica ou compressão do canal vertebral.\nImpressão: Lesões ósseas secundárias / doença linfoproliferativa (correlacionar com quadro oncológico/hematológico).'
        },
        {
          name: 'Tendinite Calcária do Ombro (Hidroxiapatita)',
          sys: 'MSK',
          findings: ['Calcificações periventriculares / parenquimatosas', 'Derrame articular / Sinovite'],
          rx: 'Calcificação amorfa densa projetada na topografia da inserção do supraespinal (ou infraespinal/subescapular), sem trabeculado ósseo.',
          usg: 'Foco hiperecogênico intratendíneo (em arco com sombra acústica na fase formativa; fragmentado/sem sombra com hiperemia intensa ao Doppler na fase reabsortiva dolorosa).',
          tc: 'Define localização exata e eventual migração intraóssea ou bursal.',
          rm: 'Foco de marcado hipossinal em todas as sequências (T1/T2/DP) no tendão, circundado por intenso edema peritendíneo e bursite na fase reabsortiva.',
          ddx: 'Fratura avulsiva do tubérculo maior, entesófito degenerativo.',
          report: 'Achado: Depósito cálcico intratendíneo localizado na porção distal do tendão do [supraespinal/infraespinal], medindo [ ] cm, associado a [discreto/acentuado] edema perilesional e bursite subacromial-subdeltoidea.\nImpressão: Tendinopatia calcária do [ ].'
        },
        {
          name: 'Rotura do Tendão do Calcâneo (Aquiles)',
          sys: 'MSK',
          findings: ['Derrame articular / Sinovite'],
          rx: 'Apagamento do coxim gorduroso de Kager (sinal de Toygar) e espessamento de partes moles.',
          usg: 'Exame dinâmico de excelência: descontinuidade das fibras tendíneas (geralmente a 2–6 cm da inserção calcânea), interposição de hematoma/gordura de Kager e afastamento dos cotos à dorsiflexão (medir o gap em flexão plantar e neutra).',
          tc: 'Não indicada.',
          rm: 'Solução de continuidade completa preenchida por líquido/hemorragia em T2/DP Fat-Sat com retração dos cotos e edema no coxim de Kager.',
          ddx: 'Rotura do tendão plantar delgado (permanece íntegro na rotura de Aquiles), tendinopatia insercional.',
          report: 'Achado: Rotura [completa/parcial] do tendão do calcâneo (Aquiles) a cerca de [ ] cm proximalmente à sua inserção óssea, com afastamento (gap) entre os cotos medindo [ ] cm em posição neutra e [ ] cm em flexão plantar.\nImpressão: Rotura [completa/parcial] do tendão do calcâneo.'
        },

        // MAMA & GINECO (+3)
        {
          name: 'Carcinoma Lobular Invasivo (CLI) da Mama',
          sys: 'Mama & Gineco',
          findings: ['Washout', 'Restrição à difusão (DWI)'],
          rx: 'Mamografia: frequentemente sutil/oculto; manifesta-se como distorção arquitetural, assimetria focal ou redução volumétrica da mama ("shrinking breast").',
          usg: 'Área mal definida hipoecoica com sombra acústica posterior discreta ou distorção arquitetural.',
          tc: 'Estadiamento sistêmico.',
          rm: 'Mais sensível para extensão real, multifocalidade e bilateralidade: realce não-massa segmentar/regional ou massa irregular com cinética variável.',
          ddx: 'Cicatriz radial, carcinoma ductal invasivo, mastopatia diabética.',
          report: 'Achado: Área de [distorção arquitetural / realce não-massa segmentar] localizada no Q[ ] da mama [ ], medindo [ ] cm de extensão.\nImpressão: Achado suspeito para neoplasia mamária (ACR BI-RADS [4C/5]); recomendada avaliação histopatológica.'
        },
        {
          name: 'Câncer de Endométrio (RM Pélvica — FIGO)',
          sys: 'Mama & Gineco',
          findings: ['Restrição à difusão (DWI)'],
          rx: 'Sem papel diagnóstico.',
          usg: 'Espessamento endometrial focal ou difuso (> 4–5 mm na pós-menopausa) heterogêneo com aumento da vascularização ao Doppler.',
          tc: 'Estadiamento a distância (tórax/abdome).',
          rm: 'Padrão-ouro para estadiamento local (FIGO): massa intracavitária hipointensa/intermediária em T2, com marcada restrição à difusão (DWI↑/ADC↓) e hiporrealce relativo ao miométrio no DCE; define invasão miometrial (< 50% = IA vs ≥ 50% = IB), invasão do estroma cervical (II) e linfonodos.',
          ddx: 'Pólipo endometrial, hiperplasia endometrial, sarcoma uterino.',
          report: 'Achado: Lesão expansiva endometrial medindo [ ] cm, com restrição à difusão e hiporrealce em relação ao miométrio, demonstrando invasão miometrial [< 50% / ≥ 50%] da espessura parietal, [sem/com] invasão do estroma cervical ou linfonodomegalias pélvicas.\nImpressão: Achados compatíveis com neoplasia endometrial (estadiamento por imagem FIGO [IA/IB/II]).'
        },
        {
          name: 'Câncer de Colo Uterino (RM Pélvica — FIGO)',
          sys: 'Mama & Gineco',
          findings: ['Restrição à difusão (DWI)', 'Dilatação de vias biliares / ureter'],
          rx: 'Sem papel diagnóstico.',
          usg: 'Massa cervical heterogênea hipervascular ao Doppler.',
          tc: 'Estadiamento a distância e pesquisa de hidronefrose.',
          rm: 'Padrão-ouro para estadiamento local: massa cervical hiperintensa em T2 em relação ao estroma fibroso hipointenso, com restrição à difusão; avalia integridade do anel estromal cervical (interrupção completa sugere invasão parametrial — estádio IIB), invasão vaginal, vesical/retal e linfonodos.',
          ddx: 'Pólipo endocervical, mioma parido, cervicite crônica.',
          report: 'Achado: Massa expansiva no colo uterino medindo [ ] cm no maior eixo, com sinal intermediário/elevado em T2 e restrição à difusão, [preservando/interrompendo] o anel estromal cervical, [sem/com] extensão parametrial, vaginal ou ureterohidronefrose.\nImpressão: Neoplasia do colo uterino (estadiamento local por imagem FIGO [IB/IIA/IIB]).'
        },

        // PEDIATRIA (+3)
        {
          name: 'Estenose de JUP (Hidronefrose Pediátrica)',
          sys: 'Pediatria',
          findings: ['Dilatação de vias biliares / ureter'],
          rx: 'Sem papel diagnóstico.',
          usg: 'Dilatação da pelve renal (diâmetro AP ≥ 10 mm pós-natal) e dos cálices renais com afilamento parenquimatoso variável e AUSÊNCIA de dilatação do ureter (diferenciando de megaureter/RVU).',
          tc: 'Uro-TC (ou AngioTC) para pesquisar vaso polar cruzando a JUP em crianças maiores.',
          rm: 'Uro-RM funcional avalia anatomia e função renal diferencial sem radiação ionizante.',
          ddx: 'Refluxo vesicoureteral (ureter dilatado — pesquisar UCM), megaureter primário, rim displásico multicístico (cistos não comunicantes).',
          report: 'Achado: Dilatação pielocalicial no rim [ ] (diâmetro anteroposterior da pelve renal medindo [ ] mm), com [preservação/afilamento] do parênquima renal e ausência de dilatação ureteral identificável.\nImpressão: Hidronefrose à [ ] sugestiva de estenose da junção ureteropélvica (JUP).'
        },
        {
          name: 'Doença de Legg-Calvé-Perthes',
          sys: 'Pediatria',
          findings: ['Edema da medula óssea', 'Derrame articular / Sinovite'],
          rx: 'Criança de 4–8 anos: alargamento medial do espaço articular, núcleo epifisário menor e esclerótico, fratura subcondral ("sinal do crescente" em Lauenstein), evoluindo para fragmentação e achatamento (coxa plana).',
          usg: 'Derrame articular e sinovite reacional inespecífica.',
          tc: 'Raramente necessária.',
          rm: 'Mais sensível nas fases precoces (RX normal): hipossinal T1 e ausência de realce na epífise femoral proximal (necrose avascular idiopática) com derrame articular.',
          ddx: 'Sinovite transitória do quadril, osteonecrose secundária (anemia falciforme/corticoide), displasia epifisária múltipla.',
          report: 'Achado: Esclerose, [achatamento/fragmentação] e redução volumétrica da epífise femoral proximal [ ] com sinal do crescente subcondral / alteração de sinal compatível com osteonecrose.\nImpressão: Achados compatíveis com doença de Legg-Calvé-Perthes no quadril [ ].'
        },
        {
          name: 'Taquipneia Transitória do Recém-Nascido (TTRN)',
          sys: 'Pediatria',
          findings: ['Derrame pleural / pericárdico'],
          rx: 'Recém-nascido a termo (frequentemente cesárea): pulmões normais ou HIPERINSUFLADOS, estrias vasculares peri-hilares proeminentes, espessamento líquido das fissuras interlobares e pequeno derrame pleural; resolução rápida em 24–72h.',
          usg: 'Sinal do "ponto pulmonar duplo" (double lung point: linhas B confluentes nas bases e linhas A nos campos superiores).',
          tc: 'Não indicada.',
          rm: 'Não indicada.',
          ddx: 'Doença da membrana hialina (prematuro, pulmões hipoinsuflados), pneumonia neonatal, aspiração de mecônio.',
          report: 'Achado: Pulmões bem expandidos / discretamente hiperinsuflados exibindo proeminência da trama vascular peri-hilar, espessamento líquido da fissura horizontal e mínimo derrame pleural.\nImpressão: Em recém-nascido a termo, achados compatíveis com taquipneia transitória do recém-nascido (retenção de líquido pulmonar fetal).'
        }
      ];

      const existingSet = new Set(glossaryData.map(g => normText(g.name)));
      morePathologies.forEach(mp => {
        if (!existingSet.has(normText(mp.name))) {
          glossaryData.push(mp);
          existingSet.add(normText(mp.name));
        }
      });
    })();


    /* ==========================================================================
       EXPANSÃO DO GLOSSÁRIO V4 (+20 PATOLOGIAS & +5 ACHADOS)
       ========================================================================== */
    (function setupGlossaryExpansionV4() {
      if (typeof glossaryData === 'undefined' || typeof commonFindingsList === 'undefined') return;
      if (window.__glossV4Applied) return;
      window.__glossV4Applied = true;

      const v4Findings = [
        'Sinal do anel de sinete',
        'Flow-voids vasculares / nidus',
        'Espessamento tendíneo / fascial',
        'Compressão / espessamento neural',
        'Retração / redução volumétrica'
      ];
      v4Findings.forEach(f => {
        if (!commonFindingsList.includes(f)) commonFindingsList.push(f);
      });

      const v4Pathologies = [
        // ABDOME & PELVE (+5)
        {
          name: 'Colesterolose / Pólipo de Colesterol',
          sys: 'Abdome & Pelve',
          findings: ['Sinal da cauda de cometa'],
          rx: 'Sem alterações.',
          usg: 'Pequenos pólipos hiperecogênicos aderidos à parede vesicular (não móveis à mudança de decúbito), geralmente < 5–10 mm, sem sombra acústica e frequentemente com artefato em "cauda de cometa"; parede vesicular normal.',
          tc: 'Frequentemente invisível na TC devido ao pequeno tamanho e composição lipídica.',
          rm: 'Raramente identificada.',
          ddx: 'Adenomiomatose focal (espessa a parede com cistos intramurais), cálculo aderido, pólipo adenomatoso.',
          report: 'Achado: Pequena(s) imagem(ns) polipoide(s) hiperecogênica(s) aderida(s) à parede da vesícula biliar, fixa(s) à mudança de decúbito, sem sombra acústica posterior, a maior medindo [ ] mm, com parede vesicular de espessura normal.\nImpressão: Achados compatíveis com pólipo(s) de colesterol / colesterolose vesicular.'
        },
        {
          name: 'Cisto de Colédoco (Classificação de Todani)',
          sys: 'Abdome & Pelve',
          findings: ['Dilatação de vias biliares / ureter'],
          rx: 'Sem papel diagnóstico.',
          usg: 'Dilatação cística ou fusiforme da via biliar extra-hepática (ou intra-hepática — Caroli) comunicando-se com a árvore biliar, sem cálculo ou massa obstrutiva.',
          tc: 'Define relação anatômica com cabeça pancreática e vasos; pesquisa neoplasia biliar associada em adultos.',
          rm: 'Colangio-RM é padrão-ouro: classifica segundo Todani (Tipo I fusiforme/sacular é o mais comum — 80–90%; Tipo V = doença de Caroli) e avalia junção pancreatobiliar anômala.',
          ddx: 'Obstrução biliar por cálculo/tumor, pseudocisto pancreático, cisto de duplicação duodenal.',
          report: 'Achado: Dilatação [fusiforme/sacular] do hepatocolédoco medindo até [ ] cm no maior diâmetro transverso, sem fator obstrutivo intraluminal identificável.\nImpressão: Achados compatíveis com cisto de colédoco (Todani tipo [I/IV/V]).'
        },
        {
          name: 'Cirrose Hepática & Hipertensão Portal',
          sys: 'Abdome & Pelve',
          findings: ['Retração / redução volumétrica'],
          rx: 'Sem papel diagnóstico.',
          usg: 'Contornos hepáticos serrilhados/nodulares, ecotextura heterogênea, hipertrofia do lobo caudado e segmento lateral esquerdo, redução do lobo direito, esplenomegalia, ascite, veia porta > 13 mm e fluxo lento/hepatofugal ao Doppler.',
          tc: 'Fígado dismórfico de contornos lobulados, alargamento de fissuras, colaterais portossistêmicas (veia paraumbilical recanalizada, varizes esofagogástricas/esplenorrenais), esplenomegalia e ascite.',
          rm: 'Avalia nódulos de regeneração/displásicos e rastreamento de CHC (LI-RADS); elastografia por RM quantifica fibrose.',
          ddx: 'Pseudocirrose (pós-quimioterapia), esquistossomose hepatoesplênica, síndrome de Budd-Chiari.',
          report: 'Achado: Fígado de contornos lobulados e dimensões reduzidas (com hipertrofia relativa do lobo caudado), associado a esplenomegalia, circulação colateral portossistêmica e [ausência/presença] de ascite.\nImpressão: Sinais de hepatopatia crônica / cirrose com hipertensão portal.'
        },
        {
          name: 'Hematoma da Bainha do Reto Abdominal',
          sys: 'Abdome & Pelve',
          findings: ['Hemorragia / Hiperatenuação aguda', 'Nível líquido-líquido'],
          rx: 'Inespecífico.',
          usg: 'Massa heterogênea fusiforme confinada à musculatura do reto abdominal (não cruza a linha média), sem fluxo interno ao Doppler.',
          tc: 'Massa hiperatenuante (agudo) fusiforme/biconvexa na bainha do músculo reto abdominal (geralmente infraumbilical por rotura da artéria epigástrica inferior), podendo apresentar nível hematócrito; AngioTC pesquisa extravasamento ativo (blush).',
          rm: 'Hipersinal em T1 subagudo confirmando produtos hemáticos.',
          ddx: 'Abscesso de parede abdominal, tumor desmoide, hérnia encarcerada.',
          report: 'Achado: Coleção hiperatenuante fusiforme confinada à bainha do músculo reto abdominal à [ ], medindo [ ] cm, [sem/com] extravasamento ativo de contraste (blush arterial).\nImpressão: Hematoma da bainha do músculo reto abdominal à [ ].'
        },
        {
          name: 'Mucocele do Apêndice',
          sys: 'Abdome & Pelve',
          findings: ['Calcificação periférica / casca de ovo'],
          rx: 'Raramente calcificação curvilínea no QID.',
          usg: 'Lesão cística tubular/ovoide bem definida no QID em continuidade com o ceco, com camadas concêntricas ecogênicas internas ("sinal da casca de cebola" — altamente sugestivo).',
          tc: 'Apêndice cecal acentuadamente distendido (> 13–15 mm) preenchido por conteúdo hipoatenuante homogêneo, frequentemente com calcificações parietais curvilíneas e SEM borramento inflamatório expressivo (diferenciando de apendicite); pesquisar pseudomixoma peritoneal.',
          rm: 'Estrutura tubular hiperintensa em T2 no QID sem espessamento inflamatório adjacente.',
          ddx: 'Apendicite aguda, cisto anexial direito, cisto de duplicação entérica.',
          report: 'Achado: Apêndice cecal acentuadamente distendido medindo [ ] cm de diâmetro transverso, preenchido por conteúdo líquido/mucinoso homogêneo, com [sem/com] calcificações parietais curvilíneas e ausência de sinais inflamatórios adjacentes ou implantes peritoneais.\nImpressão: Aspecto compatível com mucocele do apêndice (neoplasia mucinosa apendicular — correlação cirúrgica).'
        },

        // TÓRAX (+4)
        {
          name: 'Atelectasia Pulmonar (Lobar / Redonda)',
          sys: 'Tórax',
          findings: ['Retração / redução volumétrica', 'Espessamento pleural / sinal da pleura dividida'],
          rx: 'Opacidade parenquimatosa com sinais diretos/indiretos de perda volumétrica (deslocamento de fissuras, elevação diafragmática, desvio ipsilateral do mediastino e aproximação de arcos costais).',
          usg: 'Consolidação subpleural com broncogramas aéreos estáticos (sem movimentação respiratória).',
          tc: 'Parênquima colabado com realce homogêneo. Na atelectasia redonda: massa subpleural adjacente a espessamento pleural com vasos e brônquios convergindo em curva ("sinal da cauda de cometa").',
          rm: 'Raramente necessária.',
          ddx: 'Pneumonia lobar (sem perda volumétrica), neoplasia pulmonar obstrutiva (sinal do S de Golden).',
          report: 'Achado: Opacidade parenquimatosa com redução volumétrica comprometendo o lobo [ ] (deslocamento fissural e elevação da hemicúpula ipsilateral), [sem/com] lesão endobrônquica obstrutiva evidente.\nImpressão: Atelectasia do lobo [ ].'
        },
        {
          name: 'Bronquiectasias (Cilíndricas / Varicosas / Císticas)',
          sys: 'Tórax',
          findings: ['Faveolamento / Bronquiectasia', 'Sinal do anel de sinete'],
          rx: 'Imagens em "trilho de bonde" (paredes brônquicas espessadas paralelas) e opacidades císticas agrupadas.',
          usg: 'Sem papel diagnóstico.',
          tc: 'TCAR é padrão-ouro: dilatação brônquica irreversível com relação broncoarterial > 1,0 ("sinal do anel de sinete"), ausência de afilamento brônquico normal na periferia e visualização de brônquios a < 1 cm da pleura costal.',
          rm: 'Sem papel rotineiro.',
          ddx: 'Faveolamento (cistos empilhados sem artéria acompanhante), enfisema bolhoso.',
          report: 'Achado: Dilatações brônquicas [cilíndricas/varicosas/císticas] com espessamento parietal e sinal do anel de sinete distribuídas nos lobos [ ], [sem/com] impactação mucoide associada.\nImpressão: Bronquiectasias [ ] em [ ].'
        },
        {
          name: 'Derrame Pericárdico & Tamponamento Cardíaco',
          sys: 'Tórax',
          findings: ['Derrame pleural / pericárdico'],
          rx: 'Aumento simétrico da silhueta cardíaca em "moringa / garrafa de água" (water bottle sign) com campos pulmonares limpos.',
          usg: 'Ecocardiograma / POCUS é padrão-ouro: lâmina anecoica circunferencial no espaço pericárdico; no tamponamento, colapso diastólico do VD e sistólico do AD com VCI dilatada sem colapso inspiratório.',
          tc: 'Espaço pericárdico distendido por líquido (avaliar atenuação: > 20–30 UH sugere hemopericárdio/exsudato); sinais de tamponamento: achatamento da parede anterior do coração, refluxo de contraste para VCI/veias hepáticas e alargamento da VCI.',
          rm: 'Quantifica derrame e avalia inflamação/espessamento pericárdico (realce tardio).',
          ddx: 'Cardiomegalia por miocardiopatia, coxim gorduroso epicárdico.',
          report: 'Achado: Derrame pericárdico de volume [discreto/moderado/acentuado] (espessura máxima de [ ] mm), de atenuação [líquida/elevada], [sem/com] sinais indiretos de restrição diastólica/tamponamento.\nImpressão: Derrame pericárdico [ ].'
        },
        {
          name: 'Tumor de Pancoast (Sulco Pulmonar Superior)',
          sys: 'Tórax',
          findings: ['Lesão lítica / destruição cortical'],
          rx: 'Opacidade/espessamento apical unilateral assimétrico (> 5 mm) com eventual destruição dos 1º–3º arcos costais posteriores.',
          usg: 'Pode guiar biópsia supraclavicular.',
          tc: 'Massa no ápice pulmonar invadindo pleura apical, parede torácica, arcos costais superiores e corpos vertebrais.',
          rm: 'Padrão-ouro para estadiamento cirúrgico: define invasão do plexo braquial, vasos subclávios, forames neurais e canal vertebral.',
          ddx: 'Espessamento pleural apical benigno (fibrose/TB antiga), linfoma, schwannoma apical.',
          report: 'Achado: Massa sólida no ápice pulmonar [ ] medindo [ ] cm, com invasão da parede torácica superior, erosão dos [ ] arcos costais e [sem/com] envolvimento dos vasos subclávios / plexo braquial.\nImpressão: Lesão expansiva no sulco pulmonar superior à [ ] compatível com tumor de Pancoast.'
        },

        // NEURO & C/P (+4)
        {
          name: 'Malformação Arteriovenosa (MAV) Cerebral',
          sys: 'Neuro & C/P',
          findings: ['Flow-voids vasculares / nidus', 'Hemorragia / Hiperatenuação aguda'],
          rx: 'Sem papel diagnóstico.',
          usg: 'Sem papel em adultos.',
          tc: 'Sem contraste: estruturas serpiginosas discretamente hiperatenuantes, frequentemente com calcificações (ou hemorragia intraparenquimatosa em jovens). AngioTC: nidus vascular enovelado com artérias nutridoras dilatadas e drenagem venosa precoce.',
          rm: 'Aglomerado de flow-voids serpiginosos ("saco de vermes" — bag of worms) em T2 sem parênquima cerebral normal interposto no nidus; classificar por Spetzler-Martin (tamanho, eloquência, drenagem venosa profunda).',
          ddx: 'Fístula arteriovenosa dural (sem nidus parenquimatoso), anomalia venosa do desenvolvimento (DVA — "cabeça de medusa"), cavernoma.',
          report: 'Achado: Nidus vascular enovelado (flow-voids serpiginosos) no lobo [ ] medindo [ ] cm, nutrido por ramos da artéria [ ] com drenagem venosa [superficial/profunda], [sem/com] sinais de hemorragia aguda.\nImpressão: Malformação arteriovenosa cerebral (Spetzler-Martin grau [ ]).'
        },
        {
          name: 'Aneurisma Cerebral Sacular',
          sys: 'Neuro & C/P',
          findings: ['Hemorragia / Hiperatenuação aguda'],
          rx: 'Sem papel diagnóstico.',
          usg: 'Sem papel diagnóstico.',
          tc: 'AngioTC intracraniana (alta sensibilidade ≥ 3 mm): dilatação sacular focal em bifurcações do polígono de Willis (ACoA, ACoP, bifurcação da ACM, topo da basilar); medir fundo, colo e orientação.',
          rm: 'AngioRM TOF (rastreamento sem contraste/radiação): foco de hipersinal arterial sacular em continuidade com o vaso nutridor.',
          ddx: 'Infundíbulo arterial (cônico < 3 mm com vaso saindo do ápice), alça vascular.',
          report: 'Achado: Dilatação aneurismática sacular emergindo da [ACoA / ACoP / bifurcação da ACM] à [ ], medindo [ ] × [ ] mm, com colo de [ ] mm e orientação [ ], sem sinais de hemorragia subaracnoidea.\nImpressão: Aneurisma cerebral sacular não roto em [ ].'
        },
        {
          name: 'Colesteatoma da Orelha Média',
          sys: 'Neuro & C/P',
          findings: ['Restrição à difusão (DWI)', 'Lesão lítica / destruição cortical'],
          rx: 'Sem papel diagnóstico.',
          usg: 'Não indicada.',
          tc: 'TC de mastoides (alta resolução): opacidade de partes moles no espaço de Prussak / epitímpano com erosão característica do esporão de Chaussé (escuto), erosão da cadeia ossicular e possível fístula do canal semicircular lateral.',
          rm: 'DWI não-EPI (HASTE/PROPELLER) é padrão-ouro para diagnóstico e detecção de recidiva pós-operatória: acentuada restrição à difusão (hiperintenso em DWI) SEM realce interno pós-contraste (diferenciando de tecido de granulação).',
          ddx: 'Otite média crônica / tecido de granulação (sem restrição na DWI e com realce), granuloma de colesterol (hiperintenso em T1).',
          report: 'Achado: Material com atenuação de partes moles ocupando o epitímpano e espaço de Prussak à [ ], associado a erosão do esporão de Chaussé e cadeia ossicular (com restrição à difusão na RM não-EPI).\nImpressão: Achados compatíveis com colesteatoma adquirido da orelha média à [ ].'
        },
        {
          name: 'Abscesso Peritonsilar / Retrofaríngeo',
          sys: 'Neuro & C/P',
          findings: ['Realce em anel', 'Desvio da linha média / Efeito de massa'],
          rx: 'Perfil cervical (retrofaríngeo): espessamento de partes moles pré-vertebrais (> 7 mm em C2 ou > 22 mm em C6 no adulto).',
          usg: 'Intraoral ou transcervical pode diferenciar celulite de coleção drenável no espaço peritonsilar.',
          tc: 'TC cervical com contraste é padrão-ouro: coleção hipoatenuante com realce periférico em anel no espaço peritonsilar (desviando úvula) ou retrofaríngeo (entre faringe e fáscia pré-vertebral); avaliar permeabilidade da via aérea e extensão mediastinal.',
          rm: 'Reservada a casos selecionados.',
          ddx: 'Flegmão/celulite (sem coleção organizada), linfadenite supurativa, tendinite calcária do longo do pescoço (efusão retrofaríngea sem realce anelar + calcificação em C1–C2).',
          report: 'Achado: Coleção hipoatenuante de paredes espessas com realce periférico localizada no espaço [peritonsilar / retrofaríngeo] à [ ], medindo [ ] cm, determinando [discreto/acentuado] estreitamento da via aérea, sem extensão mediastinal.\nImpressão: Abscesso [peritonsilar/retrofaríngeo] à [ ] (urgência otorrinolaringológica).'
        },

        // MSK (+4)
        {
          name: 'Síndrome do Túnel do Carpo (STC)',
          sys: 'MSK',
          findings: ['Compressão / espessamento neural'],
          rx: 'Normal (exclui causas ósseas).',
          usg: 'Exame de escolha inicial: espessamento e hipoecogenicidade do nervo mediano na entrada do túnel do carpo (nível do pisiforme) com área de secção transversa (AST) ≥ 10–12 mm² (ou diferença > 2 mm² em relação ao pronador quadrado) e achatamento distal ("notch sign").',
          tc: 'Não indicada.',
          rm: 'Espessamento e hipersinal T2 do nervo mediano proximal ao túnel, achatamento no nível do hamato e abaulamento palmar do retináculo flexor.',
          ddx: 'Tenossinovite flexora, gânglion do túnel do carpo, nervo mediano bífido com artéria mediana persistente.',
          report: 'Achado: Nervo mediano espessado e hipoecoico na entrada do túnel do carpo (nível do pisiforme), com área de secção transversa (AST) medindo [ ] mm² (ref: < 10 mm²), com perda do padrão fascicular habitual.\nImpressão: Sinais ultrassonográficos compatíveis com neuropatia compressiva do nervo mediano (síndrome do túnel do carpo).'
        },
        {
          name: 'Fascite Plantar',
          sys: 'MSK',
          findings: ['Espessamento tendíneo / fascial', 'Edema da medula óssea'],
          rx: 'Pode mostrar entesófito plantar (esporão de calcâneo — achado inespecífico presente em assintomáticos).',
          usg: 'Espessamento da fáscia plantar na sua inserção calcânea (> 4,0 mm), com hipoecogenicidade, perda do padrão fibrilar e eventual hiperemia ao Doppler.',
          tc: 'Não indicada.',
          rm: 'Espessamento focal da banda central da fáscia plantar (> 4 mm) com hipersinal intrassubstancial em T2/DP Fat-Sat, edema perifascial e edema ósseo reacional na tuberosidade medial do calcâneo.',
          ddx: 'Rotura da fáscia plantar, fibromatose plantar (nódulo de Ledderhose no médiopé), fratura por estresse do calcâneo.',
          report: 'Achado: Espessamento focal da fáscia plantar em sua inserção calcânea medindo [ ] mm (> 4 mm), associado a hipoecogenicidade / edema perifascial e [sem/com] edema medular calcâneo adjacente.\nImpressão: Sinais compatíveis com fascite plantar.'
        },
        {
          name: 'Bursite (Subacromial-Subdeltoidea / Trocantérica)',
          sys: 'MSK',
          findings: ['Derrame articular / Sinovite', 'T2 muito hiperintenso'],
          rx: 'Normal ou discreto aumento de partes moles.',
          usg: 'Distensão da bursa por líquido anecoico ou espesso (> 2 mm na bursa subacromial), espessamento sinovial e hiperemia parietal ao Doppler.',
          tc: 'Coleção hipoatenuante na topografia bursal.',
          rm: 'Coleção fluida bem delimitada (T1↓ / T2 muito ↑) na bursa, com espessamento/realce sinovial se inflamatória ou séptica.',
          ddx: 'Rotura tendínea associada (manguito / glúteo médio), abscesso de partes moles.',
          report: 'Achado: Distensão líquida da bursa [subacromial-subdeltoidea / trocantérica] com espessamento sinovial discreto, sem coleções septadas.\nImpressão: Bursite [ ].'
        },
        {
          name: 'Miosite Ossificante',
          sys: 'MSK',
          findings: ['Calcificação periférica / casca de ovo', 'Edema da medula óssea'],
          rx: 'Calcificação heterotópica em partes moles com fenômeno zonal clássico: calcificação MAIS DENSA NA PERIFERIA e centro radiolucente ("casca de ovo"), separada da cortical óssea subjacente (evolui em 3–6 semanas pós-trauma).',
          usg: 'Massa intramuscular com halo hiperecogênico periférico produtor de sombra acústica.',
          tc: 'Melhor método para demonstrar o padrão zonal periférico de ossificação madura e a linha de clivagem com o osso adjacente ("não tocar / do not touch").',
          rm: 'Na fase aguda pode simular sarcoma (intenso edema muscular e realce); correlacionar sempre com RX/TC para evitar biópsia desnecessária.',
          ddx: 'Osteossarcoma parosteal (calcificação mais densa no centro e aderida ao osso), sarcoma sinovial calcificado.',
          report: 'Achado: Formação calcificada em partes moles no compartimento [ ] exibindo padrão zonal de ossificação periférica mais densa com centro relativamente lucente, mantendo plano de clivagem com a cortical óssea adjacente.\nImpressão: Aspecto compatível com miosite ossificante (lesão benigna "do not touch"; correlacionar com histórico de trauma).'
        },

        // MAMA & GINECO (+1)
        {
          name: 'Esteatonecrose Mamária (Cisto Oleoso)',
          sys: 'Mama & Gineco',
          findings: ['Gordura macroscópica', 'Calcificação periférica / casca de ovo'],
          rx: 'Mamografia: massa radiolucente (conteúdo gorduroso) bem circunscrita, frequentemente com calcificação parietal curvilínea fina em "casca de ovo" (BI-RADS 2 — patognomônico).',
          usg: 'Nódulo oval anecoico/hipoecoico com nível líquido-gordura ou área hiperecogênica mal definida em local de trauma/cirurgia prévia.',
          tc: 'Nódulo mamário com atenuação de gordura e halo calcificado.',
          rm: 'Hipersinal em T1 com supressão completa no Fat-Sat (gordura macroscópica) e realce periférico variável.',
          ddx: 'Carcinoma mamário (nas fases precoces sem cisto oleoso típico), hematoma.',
          report: 'Achado: Formação nodular radiolucente / de conteúdo gorduroso circunscrita no Q[ ] da mama [ ], medindo [ ] cm, com calcificação parietal em casca de ovo (sítio de cirurgia/trauma prévio).\nImpressão: Cisto oleoso / esteatonecrose mamária (ACR BI-RADS 2).'
        },

        // PEDIATRIA (+2)
        {
          name: 'Válvula de Uretra Posterior (VUP)',
          sys: 'Pediatria',
          findings: ['Dilatação de vias biliares / ureter'],
          rx: 'Sem papel diagnóstico.',
          usg: 'Menino (pré-natal ou RN): bexiga distendida de paredes espessadas e trabeculadas com dilatação da uretra posterior configurando o "sinal da fechadura" (keyhole sign), associado a ureterohidronefrose bilateral e oligoâmnio no pré-natal.',
          tc: 'Não indicada.',
          rm: 'Uro-RM fetal/pós-natal em casos complexos; UCM (uretrocistografia miccional) é o exame confirmatório pós-natal.',
          ddx: 'Síndrome de Prune-Belly, refluxo vesicoureteral primário grave, bexiga neurogênica.',
          report: 'Achado: Bexiga distendida de paredes acentuadamente espessadas e trabeculadas, associada a dilatação da uretra posterior ("sinal da fechadura") e ureterohidronefrose bilateral.\nImpressão: Achados altamente sugestivos de válvula de uretra posterior (VUP).'
        },
        {
          name: 'Doença de Osgood-Schlatter',
          sys: 'Pediatria',
          findings: ['Espessamento tendíneo / fascial', 'Edema da medula óssea'],
          rx: 'Adolescente esportista: fragmentação/irregularidade da apófise da tuberosidade anterior da tíbia (TAT) e espessamento de partes moles pré-tibiais (correlacionar com clínica, pois fragmentação isolada pode ser variante normal).',
          usg: 'Espessamento e hipoecogenicidade da inserção distal do tendão patelar, fragmentação da TAT, hiperemia ao Doppler e bursite infrapatelar profunda.',
          tc: 'Não indicada.',
          rm: 'Edema medular na apófise da TAT, espessamento/hipersinal da inserção distal do tendão patelar e edema da gordura de Hoffa / bursa infrapatelar profunda.',
          ddx: 'Doença de Sinding-Larsen-Johansson (polo inferior da patela), fratura avulsiva aguda da TAT.',
          report: 'Achado: Irregularidade/fragmentação da apófise da tuberosidade anterior da tíbia associada a espessamento da inserção distal do tendão patelar, edema da bursa infrapatelar profunda e partes moles adjacentes.\nImpressão: Em contexto clínico compatível, achados sugestivos de apofisite de tração (doença de Osgood-Schlatter).'
        }
      ];

      const existingV4 = new Set(glossaryData.map(g => normText(g.name)));
      v4Pathologies.forEach(np => {
        if (!existingV4.has(normText(np.name))) {
          glossaryData.push(np);
          existingV4.add(normText(np.name));
        }
      });

    })();


    /* ==========================================================================
       REMOÇÃO MODO PLANTÃO + EXPANSÃO GLOSSÁRIO V5 (VARIANTES, PATOLOGIAS & DDx)
       ========================================================================== */
    (function setupGlossaryExpansionV5() {
      // Garante que o modo plantao nunca fique ativo

      try { localStorage.removeItem('lp_shift_mode'); } catch (e) {}

      if (typeof glossaryData === 'undefined' || typeof commonFindingsList === 'undefined') return;
      if (window.__glossV5Applied) return;
      window.__glossV5Applied = true;

      const v5Findings = [
        'Variação anatômica / pseudolesão',
        'Compressão vascular (Nutcracker / May-Thurner)',
        'Cistos pulmonares de paredes finas',
        'Sinal do bico / saca-rolhas',
        'Herniação tonsilar / fossa posterior'
      ];
      v5Findings.forEach(f => {
        if (!commonFindingsList.includes(f)) commonFindingsList.push(f);
      });

      const v5Entries = [
        // ==================== VARIAÇÕES ANATÔMICAS (+14) ====================
        {
          name: 'Lobo da Veia Ázigos (Variante Anatômica)',
          sys: 'Variações Anatômicas',
          findings: ['Variação anatômica / pseudolesão'],
          rx: 'Fina linha curvilínea convexa lateralmente no ápice pulmonar direito terminando em densidade em "lágrima invertida" (arco da veia ázigos) junto ao mediastino.',
          usg: 'Não aplicável.',
          tc: 'Fissura acessória composta por 4 folhetos pleurais delimitando o lobo da ázigos no segmento apical do lobo superior direito, com o arco da ázigos em sua base.',
          rm: 'Fissura acessória visível nos planos coronal e axial.',
          ddx: 'Bolha apical, pneumotórax loculado, nódulo paratraqueal (arco da ázigos no RX).',
          report: 'Achado: Presença de fissura e lobo acessório da veia ázigos no ápice pulmonar direito (variação da normalidade).\nImpressão: Lobo da veia ázigos (variante anatômica sem significado patológico).'
        },
        {
          name: 'Artéria Subclávia Direita Aberrante (Lusória)',
          sys: 'Variações Anatômicas',
          findings: ['Variação anatômica / pseudolesão', 'Compressão vascular (Nutcracker / May-Thurner)'],
          rx: 'Impressão oblíqua posterior no esôfago (esofagograma) ou discreta proeminência mediastinal superior.',
          usg: 'Não aplicável em adultos.',
          tc: 'AngioTC: artéria subclávia direita emerge como último ramo do arco aórtico esquerdo e cruza a linha média posteriormente ao esôfago (80%) rumo ao membro superior direito; avaliar dilatação na origem (divertículo de Kommerell).',
          rm: 'AngioRM demonstra o trajeto retroesofágico sem radiação.',
          ddx: 'Anel vascular completo (duplo arco aórtico), massa mediastinal posterior.',
          report: 'Achado: Artéria subclávia direita emergindo distalmente do arco aórtico com trajeto retroesofágico habitual, [sem/com] ectasia aneurismática em sua origem (divertículo de Kommerell).\nImpressão: Artéria subclávia direita aberrante (variante anatômica).'
        },
        {
          name: 'Arco Aórtico Bovino (Tronco Comum)',
          sys: 'Variações Anatômicas',
          findings: ['Variação anatômica / pseudolesão'],
          rx: 'Normal.',
          usg: 'Sem papel diagnóstico.',
          tc: 'AngioTC: origem comum da artéria carótida comum esquerda junto ao tronco braquiocefálico (ou emergindo diretamente dele) — variante mais comum dos ramos supra-aórticos (~15–25%).',
          rm: 'AngioRM demonstra a mesma configuração de 2 ramos principais no arco.',
          ddx: 'Importante relatar antes de procedimentos endovasculares / cateterismo cerebral.',
          report: 'Achado: Origem comum da artéria carótida comum esquerda e do tronco braquiocefálico no arco aórtico (configuração tipo "arco bovino").\nImpressão: Variante anatômica dos ramos supra-aórticos.'
        },
        {
          name: 'Lobo de Riedel (Fígado)',
          sys: 'Variações Anatômicas',
          findings: ['Variação anatômica / pseudolesão'],
          rx: 'Pode simular hepatomegalia no RX simples.',
          usg: 'Prolongamento inferior em forma de língua dos segmentos V/VI do lobo hepático direito estendendo-se abaixo do polo renal direito, com ecotextura normal.',
          tc: 'Prolongamento caudal do lobo direito hepático além do polo inferior do rim direito, com atenuação e realce idênticos ao restante do parênquima.',
          rm: 'Sinal e realce idênticos ao parênquima hepático normal.',
          ddx: 'Hepatomegalia verdadeira, massa abdominal palpável no flanco direito.',
          report: 'Achado: Prolongamento caudal do lobo hepático direito estendendo-se inferiormente ao polo renal direito (lobo de Riedel), com parênquima homogêneo.\nImpressão: Lobo de Riedel (variante anatômica da morfologia hepática).'
        },
        {
          name: 'Hipertrofia da Coluna de Bertin & Bossa Dromedária',
          sys: 'Variações Anatômicas',
          findings: ['Variação anatômica / pseudolesão'],
          rx: 'Sem papel diagnóstico.',
          usg: 'Coluna de Bertin: indentação do seio renal no terço médio com ecogenicidade e vascularização idênticas ao córtex. Bossa dromedária: abaulamento focal na borda lateral do rim esquerdo (impressão esplênica) acompanhando o contorno calicial.',
          tc: 'Atenuação e padrão de realce RIGOROSAMENTE idênticos ao córtex renal normal em todas as fases (corticomedular, nefrográfica e excretora), sem efeito de massa.',
          rm: 'Isointensa ao córtex renal em T1, T2, DWI e pós-contraste.',
          ddx: 'Carcinoma de células renais (pseudotumor renal — sempre confirmar realce idêntico ao córtex em todas as fases).',
          report: 'Achado: [Proeminência cortical invaginando o seio renal no terço médio (hipertrofia da coluna de Bertin) / abaulamento focal na borda lateral do rim esquerdo (bossa dromedária)], com comportamento de sinal/realce idêntico ao córtex renal normal em todas as fases.\nImpressão: Variante anatômica renal (sem evidência de lesão expansiva).'
        },
        {
          name: 'Rim em Ferradura & Duplicidade Pielocalicial',
          sys: 'Variações Anatômicas',
          findings: ['Variação anatômica / pseudolesão', 'Dilatação de vias biliares / ureter'],
          rx: 'Eixos renais verticalizados/convergentes inferiormente.',
          usg: 'Polos inferiores fundidos anterior à aorta (istmo) ou dois seios renais separados por banda parenquimatosa na duplicidade.',
          tc: 'Rim em ferradura: fusão dos polos inferiores (istmo parenquimatoso ou fibroso) anterior à aorta/VCI e abaixo da AMI; pelves rodadas anteriormente. Duplicidade completa segue a regra de Weigert-Meyer (polo superior drena inferior/medial → ureterocele/obstrução; polo inferior drena superior/lateral → RVU).',
          rm: 'Uro-RM define anatomia coletora e vascularização anômala sem radiação.',
          ddx: 'Massa retroperitoneal (istmo do rim em ferradura pode simular linfonodomegalia na USG se não rastreado!).',
          report: 'Achado: [Fusão dos polos renais inferiores por istmo parenquimatoso anterior à aorta (rim em ferradura), com má rotação das pelves / Duplicidade pielocalicial [completa/incompleta] à [ ], sem hidronefrose].\nImpressão: [Rim em ferradura / Duplicidade pielocalicial à [ ]] (variante anatômica).'
        },
        {
          name: 'Pâncreas Divisum & Pâncreas Anular',
          sys: 'Variações Anatômicas',
          findings: ['Variação anatômica / pseudolesão'],
          rx: 'Pâncreas anular em neonatos pode cursar com sinal da dupla bolha.',
          usg: 'Limitada para anatomia ductal fina.',
          tc: 'Pâncreas anular: tecido pancreático circundando parcial ou completamente a 2ª porção duodenal. Divisum: difícil na TC de rotina.',
          rm: 'Colangio-RM é padrão-ouro: no pâncreas divisum, o ducto dorsal (Santorini) drena quase todo o pâncreas diretamente na papila MENOR, cruzando anteriormente o colédoco sem se fundir ao ducto ventral (Wirsung).',
          ddx: 'Estenose ductal tumoral, pancreatite crônica, tumor periampular.',
          report: 'Achado: [Ducto pancreático dorsal dominante drenando diretamente na papila menor, independente do ducto ventral (pâncreas divisum) / Tecido pancreático circundando a segunda porção duodenal (pâncreas anular), sem dilatação gástrica ou duodenal a montante].\nImpressão: [Pâncreas divisum / Pâncreas anular].'
        },
        {
          name: 'Baço Acessório (Esplenúnculo)',
          sys: 'Variações Anatômicas',
          findings: ['Variação anatômica / pseudolesão'],
          rx: 'Sem alterações.',
          usg: 'Nódulo arredondado bem definido (1–3 cm) próximo ao hilo esplênico ou cauda pancreática com ecogenicidade idêntica ao baço.',
          tc: 'Nódulo homogêneo bem circunscrito com atenuação e padrão de realce idênticos ao parênquima esplênico em todas as fases (inclusive aspecto tigrado na fase arterial).',
          rm: 'Sinal idêntico ao baço em T1, T2, DWI (lembrar que o baço tem restrição fisiológica na DWI!) e pós-contraste.',
          ddx: 'Tumor neuroendócrino pancreático (quando intrapancreático na cauda — confirmar com cintilografia/RM), linfonodomegalia, metástase.',
          report: 'Achado: Nódulo arredondado junto ao [hilo esplênico / cauda pancreática], medindo [ ] cm, exibindo atenuação/sinal e padrão de realce idênticos ao parênquima esplênico em todas as fases.\nImpressão: Baço acessório (esplenúnculo).'
        },
        {
          name: 'Anomalia Venosa do Desenvolvimento (DVA — "Cabeça de Medusa")',
          sys: 'Variações Anatômicas',
          findings: ['Variação anatômica / pseudolesão', 'Flow-voids vasculares / nidus'],
          rx: 'Sem papel diagnóstico.',
          usg: 'Sem papel diagnóstico.',
          tc: 'Veia coletora linear com realce pós-contraste drenando para o sistema superficial ou ependimário.',
          rm: 'T1+C e SWI: múltiplas pequenas veias medulares convergindo radialmente ("cabeça de medusa") para uma única veia coletora calibrosa, com parênquima cerebral normal interposto; frequentemente associada a cavernoma adjacente.',
          ddx: 'MAV cerebral (tem nidus e artérias nutridoras), telangiectasia capilar. Variante "do not touch" (nunca ressecar sob risco de infarto venoso).',
          report: 'Achado: Múltiplas veias medulares convergindo para veia coletora única no [lobo frontal / hemisfério cerebelar] [ ] ("cabeça de medusa"), sem efeito de massa ou alteração parenquimatosa adjacente.\nImpressão: Anomalia venosa do desenvolvimento (DVA — variante anatômica benigna).'
        },
        {
          name: 'Cavum do Septo Pelúcido & Cavum Vergae',
          sys: 'Variações Anatômicas',
          findings: ['Variação anatômica / pseudolesão'],
          rx: 'Sem papel diagnóstico.',
          usg: 'Visível na USTF neonatal (normal em prematuros/RN).',
          tc: 'Espaço liquórico mediano entre os cornos frontais dos ventrículos laterais (Cavum do Septo Pelúcido); quando se estende posteriormente aos pilares do fórnix, denomina-se Cavum Vergae.',
          rm: 'Segue exatamente o sinal do líquor em todas as sequências (T1, T2, FLAIR e DWI), sem realce ou efeito de massa.',
          ddx: 'Cisto do septo pelúcido (paredes abauladas lateralmente > 10 mm com obstrução do forame de Monro), agenesia do corpo caloso.',
          report: 'Achado: Persistência do cavum do septo pelúcido [e cavum vergae] com conteúdo liquórico habitual e paredes paralelas, sem efeito expansivo.\nImpressão: Variante da normalidade (cavum do septo pelúcido).'
        },
        {
          name: 'Patela Bipartida',
          sys: 'Variações Anatômicas',
          findings: ['Variação anatômica / pseudolesão'],
          rx: 'Fragmento acessório de bordas corticais lisas e bem definidas localizado tipicamente no quadrante SUPEROLATERAL da patela (Tipo III de Saupe — 75%), frequentemente bilateral.',
          usg: 'Descontinuidade cortical lisa superolateral sem hematoma.',
          tc: 'Corticalização completa das margens da sincondrose.',
          rm: 'Sinal medular normal; se houver dor focal, pesquisar edema medular na sincondrose (patela bipartida sintomática por estresse).',
          ddx: 'Fratura aguda da patela (bordas agudas não corticalizadas, sem localização superolateral típica, acompanhada de hemartrose).',
          report: 'Achado: Fragmento ósseo acessório bem corticalizado no quadrante superolateral da patela [ ], compatível com patela bipartida, [sem/com] edema medular na sincondrose.\nImpressão: Patela bipartida (variante anatômica).'
        },
        {
          name: 'Os Trigonum & Os Acromiale',
          sys: 'Variações Anatômicas',
          findings: ['Variação anatômica / pseudolesão'],
          rx: 'Os trigonum: ossículo bem corticalizado posterior ao tálus no perfil do tornozelo. Os acromiale: falha de fusão da apófise do acrômio (melhor vista no RX axilar do ombro).',
          usg: 'Pode identificar sinovite ou tendinopatia do FLH adjacente ao os trigonum.',
          tc: 'Confirma margens lisas e corticalizadas diferenciando de fratura aguda.',
          rm: 'Na síndrome do impacto posterior do tornozelo (os trigonum) ou impacto subacromial (os acromiale instável), observa-se edema medular na sincondrose e sinovite adjacente.',
          ddx: 'Fratura do processo posterior do tálus (Shepherd) e fratura do acrômio.',
          report: 'Achado: [Ossículo acessório bem corticalizado posterior ao tálus (os trigonum) / Falha de fusão da apófise acromial (os acromiale)], [sem/com] edema ósseo na sincondrose ou sinais inflamatórios adjacentes.\nImpressão: [Os trigonum / Os acromiale] (variante anatômica).'
        },
        {
          name: 'Vértebra de Transição Lombossacra (Castellvi)',
          sys: 'Variações Anatômicas',
          findings: ['Variação anatômica / pseudolesão'],
          rx: 'Sacralização de L5 ou lombarização de S1 com processo transverso displásico (> 19 mm), pseudoarticulação (Tipo II) ou fusão óssea com o sacro (Tipo III/IV).',
          usg: 'Não aplicável.',
          tc: 'Define perfeitamente a pseudoarticulação (Castellvi II) ou fusão completa (III) e artrose na neoarticulação (síndrome de Bertolotti).',
          rm: 'Obrigatório correlacionar com localizador de coluna inteira para contagem correta; pesquisar edema medular na pseudoarticulação (Bertolotti) e degeneração discal no nível imediatamente acima.',
          ddx: 'Erro de numeração cirúrgica (sempre descrever explicitamente o critério de contagem adotado no laudo!).',
          report: 'Achado: Vértebra de transição lombossacra (classificação de Castellvi tipo [IIa/IIb/IIIa/IIIb]), com [pseudoarticulação / fusão] do processo transverso [ ] com a asa sacral, [sem/com] esclerose/edema reacional.\nImpressão: Vértebra de transição lombossacra (Castellvi tipo [ ]).'
        },
        {
          name: 'Costela Cervical',
          sys: 'Variações Anatômicas',
          findings: ['Variação anatômica / pseudolesão', 'Compressão vascular (Nutcracker / May-Thurner)'],
          rx: 'Costela supranumerária articulando-se com o processo transverso de C7 (processo transverso de C7 aponta para baixo, enquanto T1 aponta para cima).',
          usg: 'Doppler arterial subclávio com manobras de abdução avalia síndrome do desfiladeiro torácico.',
          tc: 'AngioTC com braços neutros e elevados avalia compressão da artéria subclávia ou fusão com a 1ª costela.',
          rm: 'Avalia compressão do plexo braquial e bandas fibrosas.',
          ddx: 'Mega-apófise transversa de C7 (não possui articulação costotransversária separada).',
          report: 'Achado: Presença de costela cervical [unilateral à / bilateral] articulada em C7, [livre / fundida à primeira costela].\nImpressão: Costela cervical (variante anatômica; correlacionar com clínica de desfiladeiro torácico se sintomático).'
        },

        // ==================== NOVAS PATOLOGIAS (+12) ====================
        {
          name: 'Hemorragia / Infarto Adrenal',
          sys: 'Abdome & Pelve',
          findings: ['Hemorragia / Hiperatenuação aguda', 'Hipersinal T1 (sem contraste)'],
          rx: 'Calcificação adrenal crônica tardia.',
          usg: 'Massa suprarrenal ecogênica aguda que evolui para hipoecoica/cística sem fluxo ao Doppler (comum em neonatos).',
          tc: 'Massa adrenal arredondada hiperatenuante (50–90 UH) na fase pré-contraste, SEM realce após contraste, com borramento adiposo periadrenal; evolui com redução dimensional no seguimento.',
          rm: 'Hipersinal em T1 (meta-hemoglobina na fase subaguda), halo hipointenso de hemossiderina em T2 e ausência total de realce na subtração.',
          ddx: 'Adenoma, feocromocitoma hemorrágico, metástase hemorrágica (sempre reavaliar resolução no seguimento!).',
          report: 'Achado: Espessamento nodular hiperatenuante na adrenal [ ] medindo [ ] cm (atenuação pré-contraste de [ ] UH), sem realce significativo após o contraste, associado a densificação adiposa adjacente.\nImpressão: Achados sugestivos de hematoma/hemorragia adrenal (recomendado controle evolutivo para confirmar regressão).'
        },
        {
          name: 'Síndrome de Nutcracker (Quebra-Nozes)',
          sys: 'Abdome & Pelve',
          findings: ['Compressão vascular (Nutcracker / May-Thurner)'],
          rx: 'Sem papel diagnóstico.',
          usg: 'Doppler: redução do calibre da veia renal esquerda (VRE) na pinça aortomesentérica com relação de diâmetro (hilo/pinça) > 5 e relação de velocidades (VPS pinça/hilo) > 5.',
          tc: 'AngioTC: compressão acentuada da VRE entre a aorta e a artéria mesentérica superior ("sinal do bico" — beak sign), ângulo aortomesentérico reduzido (< 35–40°), relação de calibre > 4,9 e dilatação da veia gonadal esquerda / varizes pélvicas.',
          rm: 'AngioRM demonstra a mesma compressão e colaterais sem radiação.',
          ddx: 'Fenômeno de Nutcracker (achado anatômico assintomático — só é SÍNDROME com hematúria/dor em flanco/varicocele).',
          report: 'Achado: Compressão da veia renal esquerda no espaço aortomesentérico (ângulo aortomesentérico de [ ]°, sinal do bico), com dilatação a montante (relação de calibre de [ ]) e ectasia da veia gonadal esquerda.\nImpressão: Achados compatíveis com fenômeno de quebra-nozes (correlacionar com hematúria/sintomas para síndrome de Nutcracker).'
        },
        {
          name: 'Síndrome de May-Thurner (Cockett)',
          sys: 'Abdome & Pelve',
          findings: ['Compressão vascular (Nutcracker / May-Thurner)', 'Sinal do vaso hiperdenso / falha enchimento'],
          rx: 'Sem papel diagnóstico.',
          usg: 'Doppler venoso de MMII detecta TVP iliofemoral esquerda e perda da fasicidade respiratória.',
          tc: 'AngioTC venosa pélvica: compressão significativa (> 50–70%) da veia ilíaca comum esquerda entre a artéria ilíaca comum direita (anteriormente) e o corpo vertebral de L5 (posteriormente), com ou sem TVP iliofemoral esquerda e colaterais pélvicas.',
          rm: 'AngioRM venosa confirma compressão e trombose sem radiação.',
          ddx: 'Compressão extrínseca por massa pélvica/linfonodomegalia, TVP primária.',
          report: 'Achado: Compressão da veia ilíaca comum esquerda entre a artéria ilíaca comum direita e o corpo vertebral de L5, [sem/com] falha de enchimento intraluminal compatível com trombose venosa profunda iliofemoral esquerda.\nImpressão: Aspecto compatível com compressão tipo May-Thurner [complicada com TVP à esquerda].'
        },
        {
          name: 'Sequestro Pulmonar (Intralobar / Extralobar)',
          sys: 'Tórax',
          findings: ['Consolidação com broncograma aéreo'],
          rx: 'Opacidade persistente ou massa basal posterior (mais comum no lobo inferior esquerdo) em paciente com pneumonias de repetição no mesmo local.',
          usg: 'Pré-natal/neonatal: massa pulmonar hiperecogênica basal com vaso arterial nutridor originado da aorta ao Doppler.',
          tc: 'AngioTC é diagnóstica: massa ou consolidação/cistos no lobo inferior (geralmente segmento basal posterior esquerdo) nutrida por ARTÉRIA SISTÊMICA anômala emergindo da aorta torácica descendente ou abdominal; drenagem venosa pulmonar (intralobar) ou sistêmica/ázigos (extralobar).',
          rm: 'AngioRM demonstra o vaso nutridor sistêmico em crianças/gestantes.',
          ddx: 'Pneumonia crônica, abscesso pulmonar, malformação adenomatoide cística (CPAM).',
          report: 'Achado: Consolidação/massa basal posterior no lobo inferior [esquerdo/direito] nutrida por ramo arterial sistêmico anômalo originado da aorta [torácica descendente / abdominal], com drenagem venosa [pulmonar/sistêmica].\nImpressão: Achados diagnósticos de sequestro pulmonar [intralobar/extralobar].'
        },
        {
          name: 'Linfangioleiomiomatose (LAM) / Doença Cística Pulmonar',
          sys: 'Tórax',
          findings: ['Cistos pulmonares de paredes finas', 'Derrame pleural / pericárdico'],
          rx: 'Normal inicialmente; hiperinsuflação, pneumotórax de repetição ou quilotórax.',
          usg: 'Avalia angiomiolipomas renais associados (esclerose tuberosa).',
          tc: 'TCAR (mulher em idade fértil): múltiplos cistos pulmonares redondos, de paredes finas e uniformes, distribuídos DIFUSAMENTE por todos os campos pulmonares (incluindo seios costofrênicos — diferente da histiocitose que poupa bases), com parênquima interposto normal; pesquisar pneumotórax/quilotórax e AML renal.',
          rm: 'Não indicada para parênquima pulmonar.',
          ddx: 'Histiocitose de células de Langerhans (tabagista, cistos bizarros + nódulos, poupa bases), síndrome de Birt-Hogg-Dubé (cistos lentiformes basais/subpleurais), LIP, enfisema.',
          report: 'Achado: Múltiplos cistos pulmonares arredondados de paredes finas e regulares distribuídos difusamente em ambos os pulmões, incluindo as bases, com parênquima adjacente preservado.\nImpressão: Doença pulmonar cística difusa; em paciente do sexo feminino, considerar linfangioleiomiomatose (LAM) entre os principais diferenciais.'
        },
        {
          name: 'Malformação de Chiari Tipo I',
          sys: 'Neuro & C/P',
          findings: ['Herniação tonsilar / fossa posterior'],
          rx: 'Sem papel diagnóstico.',
          usg: 'Não indicada.',
          tc: 'Pode sugerir ocupação do forame magno, porém subestima partes moles.',
          rm: 'Padrão-ouro (sagital T1/T2): herniação inferior e afilamento ("peg-like") das tonsilas cerebelares ≥ 5 mm abaixo da linha de McRae (básio–opístio) no forame magno; pesquisar obrigatoriamente siringo-hidromielia cervical/torácica e hidrocefalia.',
          ddx: 'Ectopia tonsilar benigna (< 5 mm, arredondada), hipotensão liquórica intracraniana (tonsila baixa + realce paquimeníngeo difuso!).',
          report: 'Achado: Herniação inferior e aspecto afilado das tonsilas cerebelares estendendo-se cerca de [ ] mm abaixo do plano do forame magno (linha de McRae), com apagamento do espaço liquórico local e [ausência/presença] de siringomielia cervical.\nImpressão: Achados compatíveis com malformação de Chiari tipo I.'
        },
        {
          name: 'Hipotensão Liquórica Espontânea (SIH)',
          sys: 'Neuro & C/P',
          findings: ['Realce leptomeníngeo / paquimeníngeo', 'Herniação tonsilar / fossa posterior'],
          rx: 'Sem papel diagnóstico.',
          usg: 'Sem papel diagnóstico.',
          tc: 'Pode mostrar coleções subdurais bilaterais e apagamento das cisternas da base.',
          rm: 'Mnemônico SEEPS: coleções Subdurais bilaterais, Realce (Enhancement) paquimeníngeo difuso e liso, Engorgement (ingurgitamento) dos seios venosos, Pituitary (aumento/hiperemia hipofisária) e Sagging (desabamento do tronco cerebral com apagamento da cisterna pré-pontina e descenso tonsilar).',
          ddx: 'Malformação de Chiari I, meningite paquimeníngea, hematoma subdural traumático.',
          report: 'Achado: Espessamento e realce paquimeníngeo difuso e liso, ingurgitamento venoso/hipofisário, desabamento do tronco encefálico com redução da distância mamilopontina e [ausência/presença] de coleções subdurais bilaterais.\nImpressão: Achados característicos de hipotensão liquórica intracraniana (pesquisar fístula liquórica espinhal).'
        },
        {
          name: 'PRES (Encefalopatia Posterior Reversível)',
          sys: 'Neuro & C/P',
          findings: ['Desvio da linha média / Efeito de massa'],
          rx: 'Sem papel diagnóstico.',
          usg: 'Sem papel diagnóstico.',
          tc: 'Áreas hipoatenuantes cortico-subcorticais bilaterais e relativamente simétricas nos lobos parieto-occipitais.',
          rm: 'Padrão-ouro: edema vasogênico (hipersinal T2/FLAIR SEM restrição à difusão — ADC elevado!) bilateral e relativamente simétrico na substância branca subcortical e córtex dos lobos parieto-occipitais (e frontais superiores/cerebelo); pesquisar micro-hemorragias no SWI.',
          ddx: 'Infarto de circulação posterior (restringe na DWI!), trombose venosa cerebral, encefalite, gliomatose.',
          report: 'Achado: Áreas bilaterais e relativamente simétricas de hipersinal em T2/FLAIR comprometendo a substância branca subcortical e córtex parieto-occipital, sem restrição significativa à difusão (edema vasogênico).\nImpressão: Em contexto clínico compatível (hipertensão/pré-eclâmpsia/imunossupressores), achados característicos de PRES.'
        },
        {
          name: 'Doença de Kienböck (Osteonecrose do Semilunar)',
          sys: 'MSK',
          findings: ['Edema da medula óssea'],
          rx: 'Estágios de Lichtman: I normal; II esclerose do semilunar; IIIA colapso sem rotação escafoide; IIIB colapso + rotação escafoide; IV artrose radiocárpica. Frequentemente associada a variância ulnar negativa.',
          usg: 'Sem papel diagnóstico.',
          tc: 'Define fratura subcondral, fragmentação e colapso articular.',
          rm: 'Mais sensível (Estágio I): hipossinal difuso em T1 envolvendo todo o semilunar com alteração de sinal variável em T2/STIR e ausência de realce pós-contraste (necrose).',
          ddx: 'Síndrome do impacto ulnocarpal (alteração focal apenas na margem ulnar proximal do semilunar com variância ulnar positiva!), cisto intraósseo.',
          report: 'Achado: Hipossinal difuso em T1 e esclerose/alteração de sinal acometendo o osso semilunar, [sem/com] colapso ou fragmentação (Lichtman estágio [ ]), associado a variância ulnar [negativa/neutra].\nImpressão: Achados compatíveis com osteonecrose do semilunar (doença de Kienböck).'
        },
        {
          name: 'Lesão de Bankart & Hill-Sachs (Instabilidade do Ombro)',
          sys: 'MSK',
          findings: ['Edema da medula óssea', 'Derrame articular / Sinovite'],
          rx: 'Incidência AP com rotação interna / Stryker Notch mostra impacção posterolateral da cabeça umeral (Hill-Sachs); perfil axilar/West Point avalia Bankart ósseo.',
          usg: 'Pode identificar o entalhe cortical de Hill-Sachs posteriormente.',
          tc: 'Padrão-ouro para quantificar perda óssea da glenoide anterior (Bankart ósseo) e calcular o Glenoid Track (On-track vs. Off-track).',
          rm: 'Artro-RM / RM: destacamento do lábio glenoidal anteroinferior (3h–6h) com lesão do periósteo (Bankart) ou fratura da borda anterior (Bankart ósseo) + impacção óssea com edema medular na face posterossuperior da cabeça umeral (Hill-Sachs).',
          ddx: 'Lesão ALPSA, Perthes, lesão SLAP (lábio superior 11h–1h), forame sublabral (variante anatômica anterossuperior 1h–3h).',
          report: 'Achado: Rotura/destacamento do complexo labroligamentar anteroinferior da glenoide (lesão de Bankart [fibrocartilaginosa/óssea]) associada a fratura impacção na porção posterossuperior da cabeça umeral (lesão de Hill-Sachs).\nImpressão: Achados compatíveis com instabilidade glenoumeral anterior (lesões de Bankart e Hill-Sachs).'
        },
        {
          name: 'Mastite Aguda & Abscesso Mamário',
          sys: 'Mama & Gineco',
          findings: ['Realce em anel', 'Restrição à difusão (DWI)'],
          rx: 'Mamografia (quando tolerada): espessamento cutâneo difuso e aumento da densidade trabecular (diferencial obrigatório com carcinoma inflamatório se não melhorar após antibiótico!).',
          usg: 'Exame de escolha: espessamento cutâneo (> 2 mm), aumento difuso da ecogenicidade do parênquima/gordura com hiperemia ao Doppler; no abscesso, coleção hipoecoica/anecoica irregular com debris móveis, paredes espessas hipervasculares e reforço posterior (guia punção).',
          tc: 'Espessamento cutâneo e coleção com realce periférico em anel.',
          rm: 'Abscesso mostra realce anelar espesso e restrição à difusão central (DWI↑/ADC↓).',
          ddx: 'Carcinoma inflamatório da mama (obrigatório reavaliar resposta clínica/radiológica pós-antibioticoterapia!).',
          report: 'Achado: Espessamento cutâneo difuso e hiperecogenicidade do tecido subcutâneo/parenquimatoso na mama [ ] com hiperemia ao Doppler, [sem coleções organizadas / associado a coleção heterogênea de paredes espessas medindo [ ] cm no Q[ ]].\nImpressão: Achados compatíveis com mastite aguda [complicada com abscesso mamário].'
        },
        {
          name: 'Má Rotação Intestinal com Volvo de Intestino Médio',
          sys: 'Pediatria',
          findings: ['Sinal do redemoinho', 'Sinal do bico / saca-rolhas'],
          rx: 'Pode ser normal ou mostrar distensão gastroduodenal (dupla bolha incompleta) com escassez de gás distal.',
          usg: 'Inversão da relação vascular mesentérica (VMS à ESQUERDA da AMS) e "sinal do redemoinho" (whirlpool sign) dos vasos mesentéricos enrolados no sentido horário ao Doppler colorido.',
          tc: 'Sinal do redemoinho mesentérico, inversão VMS/AMS e eventual isquemia de alças.',
          rm: 'Estudo contrastado EED (padrão-ouro clássico): junção duodenojejunal (ângulo de Treitz) deslocada para a direita/inferiormente e aspecto em "saca-rolhas" (corkscrew sign) do duodeno/jejuno proximal no volvo.',
          ddx: 'Atresia duodenal, estenose hipertrófica do piloro (vômito não bilioso; no volvo o vômito é BILIOSO — emergência cirúrgica!).',
          report: 'Achado: Inversão da relação vascular mesentérica (veia mesentérica superior à esquerda da artéria) associada a sinal do redemoinho vascular mesentérico / aspecto em saca-rolhas do duodeno proximal.\nImpressão: Achados altamente sugestivos de má rotação intestinal complicada com volvo de intestino médio (EMERGÊNCIA CIRÚRGICA).'
        },

        // ==================== GAMUTS & DIAGNÓSTICOS DIFERENCIAIS (+8) ====================
        {
          name: 'DDx: Lesão Cerebral com Realce em Anel (MAGIC DR)',
          sys: 'Gamuts & DDx',
          findings: ['Realce em anel', 'Restrição à difusão (DWI)'],
          rx: 'Não aplicável.',
          usg: 'Não aplicável.',
          tc: 'Avalia número de lesões, localização (transição córtico-subcortical), espessura da parede, edema e efeito de massa.',
          rm: 'Mnemônico MAGIC DR: Metástase, Abscesso (DWI brilhante no centro!), Glioblastoma (parede irregular + rCBV alto), Infarto subagudo, Contusão/Hematoma em resolução, Desmielinizante (anel INCOMPLETO aberto para o córtex), Radionecrose (ou Linfoma/Toxoplasmose em imunocomprometidos).',
          ddx: 'Chave prática na RM: DWI central restrita = Abscesso; Anel incompleto = Desmielinizante; Múltiplas na junção = Metástase; rCBV alto + parede espessa = GBM.',
          report: 'Impressão: Lesão(ões) encefálica(s) com realce periférico anelar; entre os principais diagnósticos diferenciais destacam-se [abscesso / neoplasia glial de alto grau / implantes secundários / lesão desmielinizante], recomendando-se correlação clínico-laboratorial e com difusão/perfusão.'
        },
        {
          name: 'DDx: Lesões Hiperintensas em T1 (Sem Contraste)',
          sys: 'Gamuts & DDx',
          findings: ['Hipersinal T1 (sem contraste)', 'Gordura macroscópica'],
          rx: 'Não aplicável.',
          usg: 'Correlacionar com conteúdo sólido/cístico ou gordura.',
          tc: 'Ajuda a confirmar gordura (UH negativa), cálcio ou sangue agudo hiperdenso.',
          rm: 'Principais causas de T1 brilhante pré-contraste: 1) GORDURA (cai no Fat-Sat: teratoma, lipoma, AML); 2) SANGUE subagudo (meta-hemoglobina — permanece brilhante no Fat-Sat: endometrioma, hematoma); 3) PROTEÍNA/MUCINA espessa (cisto de Rathke, cisto coloide, cisto renal hemorrágico); 4) MELANINA (metástase de melanoma); 5) MINERAIS (manganês/calcificação fina) e fluxo lento.',
          ddx: 'Passo 1 obrigatório: checar T1 Fat-Sat (suprimiu = gordura; manteve = sangue/proteína/melanina). Passo 2: usar subtração pós-contraste para confirmar realce verdadeiro.',
          report: 'Achado: Lesão espontaneamente hiperintensa em T1 pré-contraste, [com/sem] queda de sinal nas sequências com saturação de gordura e [sem/com] realce verdadeiro nas imagens de subtração.'
        },
        {
          name: 'DDx: Massas do Mediastino Anterior / Pré-Vascular (4 Ts)',
          sys: 'Gamuts & DDx',
          findings: ['Linfonodomegalia hilar/mediastinal', 'Gordura macroscópica'],
          rx: 'Alargamento mediastinal anterior apagando o espaço retroesternal no perfil (sinal da silhueta cardíaca anterior; sinal da sobreposição hilar preservado).',
          usg: 'Avalia continuidade cervical no bócio mergulhante.',
          tc: 'Mnemônico 4 Ts (ITMIG pré-vascular): 1) TIMO (timoma, carcinoma tímico, hiperplasia, cisto tímico); 2) TERATOMA / tumores de células germinativas (gordura + cálcio + líquido em jovens); 3) TIREOIDE (bócio mergulhante — continuidade com a glândula e alta atenuação pré-contraste); 4) TERRÍVEL LINFOMA (massa lobulada envolvendo vasos sem ocluí-los, linfonodomegalias associadas).',
          rm: 'Chemical shift diferencia hiperplasia tímica (queda em Out-of-Phase) de timoma/linfoma.',
          ddx: 'Timoma, Teratoma, Tireoide (bócio) e Linfoma (além de cisto pericárdico/tímico e aneurisma da aorta ascendente).',
          report: 'Impressão: Lesão expansiva no mediastino anterior (pré-vascular); considerar entre os principais diagnósticos diferenciais [neoplasia tímica / doença linfoproliferativa / tumor de células germinativas / bócio mergulhante].'
        },
        {
          name: 'DDx: Nódulos / Massas Pulmonares Escavados (CAVITY)',
          sys: 'Gamuts & DDx',
          findings: ['Sinal do crescente aéreo', 'Árvore em brotamento'],
          rx: 'Lesões com área central radiolucente e eventual nível hidroaéreo.',
          usg: 'Sem papel diagnóstico.',
          tc: 'Mnemônico CAVITY: C = Câncer (carcinoma escamoso — parede espessa > 15 mm e irregular, metástases escavadas); A = Autoimune (granulomatose com poliangiíte / nódulos reumatoides); V = Vascular (êmbolo séptico — múltiplos periféricos com vaso nutridor; infarto escavado); I = Infecção (TB em lobos superiores, abscesso piogênico, fungos/aspergilose); T = Trauma (pneumatocele); Y = Youth/Congênito (CPAM/sequestro).',
          rm: 'Sem papel rotineiro.',
          ddx: 'Paredes finas (< 4 mm) favorecem benignidade; paredes espessas (> 15 mm) e nodulares favorecem neoplasia ou infecção necrotizante.',
          report: 'Impressão: Lesão(ões) pulmonar(es) escavada(s); correlacionar com evolução temporal e clínica para diferenciar processo infeccioso granulomatoso/necrotizante, êmbolos sépticos, vasculite e neoplasia.'
        },
        {
          name: 'DDx: Lesões Hepáticas Hipervasculares na Fase Arterial',
          sys: 'Gamuts & DDx',
          findings: ['Washout', 'Realce globular periférico', 'Cicatriz central'],
          rx: 'Não aplicável.',
          usg: 'Auxilia na detecção; caracterização definitiva exige TC/RM multifásica.',
          tc: 'Em FÍGADO CIRRÓTICO: pensar primeiro em CHC (APHE + washout/cápsula = LI-RADS 5) e shunts arterioportais. Em FÍGADO NÃO CIRRÓTICO: 1) Hemangioma (globular periférico centrípeto); 2) HNF (homogêneo + cicatriz central + retém Primovist); 3) Adenoma (mulher/ACO, gordura/sangue, não retém Primovist); 4) Metástases hipervasculares (CCR, TNE, melanoma, tireoide, mama, GIST); 5) Carcinoma fibrolamelar.',
          rm: 'Combinação de T2, Out-of-Phase, DWI e contraste hepatoespecífico resolve > 90% dos casos.',
          ddx: 'Hemangioma flash-filling, HNF, Adenoma, CHC, Metástases hipervasculares (TNE/CCR/Melanoma) e SHUNT arterioportal.',
          report: 'Impressão: Nódulo hepático hipervascular na fase arterial; no contexto clínico [sem/com hepatopatia crônica], considerar [HNF / adenoma / hemangioma de preenchimento rápido / CHC / metástase hipervascular].'
        },
        {
          name: 'DDx: Lesões Ósseas Líticas Bem Definidas (FEGNOMASHIC)',
          sys: 'Gamuts & DDx',
          findings: ['Lesão lítica / destruição cortical', 'Nível líquido-líquido'],
          rx: 'Regra principal: IDADE do paciente + LOCALIZAÇÃO (epífise, metáfise, diáfise; central vs. excêntrica) + zona de transição + matriz. Mnemônico clássico FEGNOMASHIC: Displasia Fibrosa, Encondroma / Granuloma Eosinofílico, Tumor de Células Gigantes (epífise, fise fechada), Fibroma Não Ossificante, Osteoblastoma, Metástase/Mieloma (> 40 anos!), Cisto Ósseo Aneurismático, Cisto Ósseo Simples, Hiperparatireoidismo (tumor marrom), Infecção (Brodie), Condroblastoma (epífise, fise aberta) / Fibroma Condromixoide.',
          usg: 'Não aplicável.',
          tc: 'Define matriz (condroide vs. osteoide vs. vidro fosco) e integridade cortical.',
          rm: 'Define edema medular, níveis líquido-líquido e extensão para partes moles.',
          ddx: 'Acima de 40 anos, sempre considerar Metástase e Mieloma Múltiplo no topo da lista.',
          report: 'Achado: Lesão lítica [central/excêntrica] na [epífise/metáfise/diáfise] do [osso], com zona de transição [estreita/larga] e [sem/com] esclerose marginal, reação periosteal ou massa de partes moles.'
        },
        {
          name: 'DDx: Lesões do Ângulo Pontocerebelar (APC)',
          sys: 'Gamuts & DDx',
          findings: ['Cauda dural', 'Restrição à difusão (DWI)'],
          rx: 'Não aplicável.',
          usg: 'Não aplicável.',
          tc: 'Alargamento do CAI (schwannoma) vs. hiperostose/calcificação (meningioma) vs. lesão hipoatenuante liquórica (epidermoide/aracnoide).',
          rm: 'Regra dos 3 grandes (> 90% dos casos): 1) SCHWANNOMA VESTIBULAR (~75%): centrado no CAI ("casquinha de sorvete"), ângulo agudo, intenso realce; 2) MENINGIOMA (~10–15%): base dural larga, ângulo obtuso, cauda dural, geralmente excêntrico ao CAI; 3) CISTO EPIDERMOIDE (~5%): "insinua-se" nas cisternas, FLAIR sujo e BRILHANTE na DWI (cisto aracnoide suprime no FLAIR e NÃO restringe na DWI).',
          ddx: 'Schwannoma vestibular, Meningioma, Cisto epidermoide, Cisto aracnoide, Metástase, Aneurisma da AICA/basilar.',
          report: 'Impressão: Lesão expansiva extra-axial na cisterna do ângulo pontocerebelar [ ], cujas características favorecem [schwannoma vestibular / meningioma / cisto epidermoide].'
        },
        {
          name: 'DDx: Doenças Pulmonares Císticas Difusas (TCAR)',
          sys: 'Gamuts & DDx',
          findings: ['Cistos pulmonares de paredes finas', 'Faveolamento / Bronquiectasia'],
          rx: 'Baixa sensibilidade para caracterização fina.',
          usg: 'Não aplicável.',
          tc: '1) LAM: mulher jovem, cistos redondos uniformes difusos até as bases; 2) HISTIOCITOSE (PLCH): tabagista, cistos bizarros/irregulares + nódulos centrolobulares, POUPA bases e seios costofrênicos; 3) BIRT-HOGG-DUBÉ (BHD): cistos ovais/lentiformes predominando nas bases e subpleurais/paramediastinais; 4) LIP (Sjögren): poucos cistos esparsos com vidro fosco/nódulos; 5) PNEUMATOCELES / PCP: contexto infeccioso agudo.',
          rm: 'Não aplicável.',
          ddx: 'Diferenciar de enfisema (sem paredes visíveis e ponto vascular central), bronquiectasias císticas (continuidade brônquica) e faveolamento (subpleural empilhado com fibrose).',
          report: 'Impressão: Padrão de doença pulmonar cística difusa com distribuição [difusa / predomínio superior poupando bases / predomínio basal subpleural], recomendando-se correlação clínico-epidemiológica para diferenciar [LAM / histiocitose de células de Langerhans / síndrome de Birt-Hogg-Dubé / LIP].'
        }
      ];

      const existingV5 = new Set(glossaryData.map(g => normText(g.name)));
      v5Entries.forEach(item => {
        if (!existingV5.has(normText(item.name))) {
          glossaryData.push(item);
          existingV5.add(normText(item.name));
        }
      });

    })();

    /* ==========================================================================
       LINKS DE REFERÊNCIA DO RADIOPAEDIA NO GLOSSÁRIO
       ========================================================================== */
    (function setupGlossaryRadiopaediaLinks() {
      if (window.__radLinksReady) return;
      window.__radLinksReady = true;

      const radSlugMap = {
        // Abdome & Pelve
        'hemangioma hepatico': 'hepatic-haemangioma',
        'hiperplasia nodular focal (hnf)': 'focal-nodular-hyperplasia',
        'adenoma hepatocelular': 'hepatic-adenoma',
        'carcinoma hepatocelular (chc)': 'hepatocellular-carcinoma',
        'colangiocarcinoma intra-hepatico': 'cholangiocarcinoma',
        'metastase hepatica': 'hepatic-metastases',
        'angiomiolipoma renal (aml)': 'renal-angiomyolipoma',
        'carcinoma de celulas renais (ccr — celulas claras)': 'clear-cell-renal-cell-carcinoma',
        'adenoma adrenal rico em lipidios': 'adrenal-adenoma',
        'feocromocitoma adrenal': 'phaeochromocytoma',
        'apendicite aguda': 'appendicitis',
        'diverticulite aguda colonica': 'diverticulitis',
        'colecistite aguda calculosa': 'acute-cholecystitis',
        'pancreatite aguda': 'acute-pancreatitis',
        'cistoadenoma seroso pancreatico': 'serous-cystadenoma-of-the-pancreas',
        'ipmn (neoplasia mucinosa papilar intraductal)': 'intraductal-papillary-mucinous-neoplasm-of-the-pancreas',
        'apendagite epiploica': 'epiploic-appendagitis',
        'colite isquemica': 'ischaemic-colitis',
        'obstrucao intestinal / volvo de sigmoide': 'sigmoid-volvulus',
        'pielonefrite aguda': 'acute-pyelonephritis',
        'litiase ureteral (ureterolitiase)': 'urolithiasis',
        'abscesso hepatico piogenico': 'pyogenic-hepatic-abscess',
        'cisto hepatico simples': 'simple-hepatic-cyst',
        'esteatose hepatica (difusa / focal)': 'hepatic-steatosis',
        'adenomiomatose da vesicula biliar': 'adenomyomatosis-of-the-gallbladder',
        'aneurisma de aorta abdominal (aaa)': 'abdominal-aortic-aneurysm',
        'carcinoma urotelial de bexiga': 'bladder-cancer',
        'doenca de crohn (ileite terminal)': 'crohn-disease',
        'infarto esplenico': 'splenic-infarction',
        'trombose de veia porta (benigna vs. tumoral)': 'portal-vein-thrombosis',
        'hernia de parede abdominal (encarcerada / estrangulada)': 'abdominal-wall-hernias',
        'colesterolose / polipo de colesterol': 'cholesterolosis-of-the-gallbladder',
        'cisto de coledoco (classificacao de todani)': 'choledochal-cyst',
        'cirrose hepatica & hipertensao portal': 'cirrhosis',
        'hematoma da bainha do reto abdominal': 'rectus-sheath-haematoma',
        'mucocele do apendice': 'appendiceal-mucocele',

        // Tórax
        'hamartoma pulmonar': 'pulmonary-hamartoma',
        'pneumonia em organizacao (cop)': 'cryptogenic-organising-pneumonia',
        'aspergilose pulmonar angioinvasiva': 'angioinvasive-aspergillosis',
        'aspergiloma (micetoma)': 'aspergilloma',
        'fibrose pulmonar idiopatica (padrao piu / uip)': 'usual-interstitial-pneumonia',
        'sarcoidose pulmonar': 'sarcoidosis',
        'tuberculose pulmonar pos-primaria': 'post-primary-tuberculosis',
        'abpa (aspergilose broncopulmonar alergica)': 'allergic-bronchopulmonary-aspergillosis',
        'tromboembolismo pulmonar (tep) agudo': 'pulmonary-embolism',
        'disseccao aortica aguda': 'aortic-dissection',
        'pneumonia bacteriana (lobar / broncopneumonia)': 'pneumonia',
        'edema agudo de pulmao (congestao cardiogenica)': 'pulmonary-oedema',
        'pneumotorax': 'pneumothorax',
        'enfisema pulmonar (dpoc)': 'pulmonary-emphysema',
        'linfangite carcinomatosa': 'lymphangitis-carcinomatosa',
        'timoma / massa mediastinal anterior': 'thymoma',
        'bronquiolite infecciosa': 'infectious-bronchiolitis',
        'derrame pleural / empiema (pleura dividida)': 'thoracic-empyema',
        'mesotelioma pleural maligno': 'malignant-pleural-mesothelioma',
        'pneumonite de hipersensibilidade (ph)': 'hypersensitivity-pneumonitis',
        'sindrome do desconforto respiratorio agudo (sdra)': 'acute-respiratory-distress-syndrome',
        'atelectasia pulmonar (lobar / redonda)': 'pulmonary-atelectasis',
        'bronquiectasias (cilindricas / varicosas / cisticas)': 'bronchiectasis',
        'derrame pericardico & tamponamento cardiaco': 'pericardial-effusion',
        'tumor de pancoast (sulco pulmonar superior)': 'pancoast-tumour',

        // Neuro & C/P
        'glioblastoma (gbm — idh-wildtype)': 'glioblastoma',
        'abscesso cerebral piogenico': 'cerebral-abscess',
        'avc isquemico agudo': 'ischaemic-stroke',
        'trombose venosa cerebral (tvc)': 'cerebral-venous-thrombosis',
        'meningioma': 'meningioma',
        'schwannoma vestibular (viii par)': 'vestibular-schwannoma',
        'cisto epidermoide intracraniano': 'intracranial-epidermoid-cyst',
        'hemangioblastoma (cerebelo / medula)': 'haemangioblastoma',
        'metastase cerebral': 'cerebral-metastases',
        'esclerose multipla (em)': 'multiple-sclerosis',
        'malformacao cavernosa (cavernoma)': 'cerebral-cavernous-venous-malformation',
        'hematoma subdural (agudo / cronico)': 'subdural-haemorrhage',
        'hematoma epidural agudo': 'extradural-haemorrhage',
        'hemorragia subaracnoidea (hsa)': 'subarachnoid-haemorrhage',
        'encefalite herpetica (hsv-1)': 'herpes-simplex-encephalitis',
        'linfoma primario do snc (lpsnc)': 'primary-cns-lymphoma',
        'rinossinusite aguda': 'acute-rhinosinusitis',
        'sialolitiase / sialoadenite aguda': 'sialolithiasis',
        'meningite bacteriana / empiema subdural': 'meningitis',
        'hidrocefalia de pressao normal (hpn)': 'normal-pressure-hydrocephalus',
        'neurocisticercose': 'neurocysticercosis',
        'adenoma hipofisario (micro / macroadenoma)': 'pituitary-adenoma',
        'disseccao arterial cervical (carotida / vertebral)': 'cervical-arterial-dissection',
        'malformacao arteriovenosa (mav) cerebral': 'cerebral-arteriovenous-malformation',
        'aneurisma cerebral sacular': 'cerebral-aneurysm',
        'colesteatoma da orelha media': 'cholesteatoma',
        'abscesso peritonsilar / retrofaringeo': 'peritonsillar-abscess',

        // MSK
        'osteoma osteoide': 'osteoid-osteoma',
        'necrose avascular da cabeca femoral (nav)': 'avascular-necrosis-of-the-femoral-head',
        'encondroma': 'enchondroma',
        'osteossarcoma convencional': 'osteosarcoma',
        'cisto osseo aneurismatico (coa)': 'aneurysmal-bone-cyst',
        'tumor de celulas gigantes (tcg)': 'giant-cell-tumour-of-bone',
        'osteomielite subaguda / abscesso de brodie': 'brodie-abscess',
        'rotura do manguito rotador (supraespinal)': 'rotator-cuff-tear',
        'lesao do ligamento cruzado anterior (lca)': 'anterior-cruciate-ligament-tear',
        'lesao meniscal': 'meniscal-tear',
        'hernia discal lombar (protrusao / extrusao)': 'intervertebral-disc-disease',
        'fratura por estresse / insuficiencia': 'stress-fracture',
        'cisto de baker (cisto popliteo)': 'baker-cyst',
        'espondilodiscite infecciosa': 'spondylodiscitis',
        'metastase ossea & mieloma multiplo': 'multiple-myeloma',
        'tendinite calcaria do ombro (hidroxiapatita)': 'calcific-tendinitis',
        'rotura do tendao do calcaneo (aquiles)': 'achilles-tendon-tear',
        'sindrome do tunel do carpo (stc)': 'carpal-tunnel-syndrome',
        'fascite plantar': 'plantar-fasciitis',
        'bursite (subacromial-subdeltoidea / trocanterica)': 'subacromial-subdeltoid-bursitis',
        'miosite ossificante': 'myositis-ossificans',

        // Mama & Gineco
        'teratoma maduro ovariano (cisto dermoide)': 'mature-cystic-ovarian-teratoma',
        'endometrioma ovariano': 'endometrioma',
        'torcao ovariana / anexial': 'ovarian-torsion',
        'fibroadenoma mamario': 'fibroadenoma',
        'carcinoma ductal invasivo (cdi) da mama': 'invasive-ductal-carcinoma-of-the-breast',
        'adenomiose uterina': 'adenomyosis',
        'leiomioma uterino (mioma)': 'uterine-leiomyoma',
        'cisto mamario simples / complicado': 'breast-cyst',
        'doenca inflamatoria pelvica (dip) / abscesso tubo-ovariano': 'pelvic-inflammatory-disease',
        'gravidez ectopica': 'ectopic-pregnancy',
        'carcinoma lobular invasivo (cli) da mama': 'invasive-lobular-carcinoma',
        'cancer de endometrio (rm pelvica — figo)': 'endometrial-carcinoma',
        'cancer de colo uterino (rm pelvica — figo)': 'cervical-cancer',
        'esteatonecrose mamaria (cisto oleoso)': 'fat-necrosis-of-the-breast',

        // Pediatria
        'estenose hipertrofica do piloro (ehp)': 'hypertrophic-pyloric-stenosis',
        'atresia duodenal': 'duodenal-atresia',
        'invaginacao intestinal (intussuscepcao)': 'intussusception',
        'enterocolite necrosante (ecn)': 'necrotising-enterocolitis',
        'neuroblastoma (adrenal / retroperitoneal)': 'neuroblastoma',
        'tumor de wilms (nefroblastoma)': 'wilms-tumour',
        'adenite mesenterica': 'mesenteric-adenitis',
        'doenca da membrana hialina (sdr neonatal)': 'respiratory-distress-syndrome',
        'bronquiolite viral aguda (pediatria)': 'bronchiolitis',
        'sinovite transitoria do quadril': 'transient-synovitis-of-the-hip',
        'estenose de jup (hidronefrose pediatrica)': 'pelviureteric-junction-obstruction',
        'doenca de legg-calve-perthes': 'legg-calve-perthes-disease',
        'taquipneia transitoria do recem-nascido (ttrn)': 'transient-tachypnoea-of-the-newborn'
      };

      function getRadiopaediaUrl(name) {
        const key = typeof normText === 'function' ? normText(name) : (name || '').toLowerCase();
        if (radSlugMap[key]) {
          return `https://radiopaedia.org/articles/${radSlugMap[key]}`;
        }
        const cleanQuery = (name || '').replace(/\(.*?\)/g, '').trim();
        return `https://radiopaedia.org/search?q=${encodeURIComponent(cleanQuery)}&scope=articles`;
      }

      function injectRadiopaediaLinks() {
        const grid = document.getElementById('glossGrid');
        if (!grid) return;
        grid.querySelectorAll('.gloss-card').forEach(card => {
          if (card.querySelector('.btn-radiopaedia')) return;
          const h4 = card.querySelector('.gloss-top h3, .gloss-top h4');
          const top = card.querySelector('.gloss-top');
          if (!h4 || !top) return;

          const url = getRadiopaediaUrl(h4.textContent.trim());
          const rightCol = top.children[1] || top;

          const link = document.createElement('a');
          link.className = 'btn-radiopaedia';
          link.href = url;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.title = 'Abrir artigo de referência no Radiopaedia';
          link.textContent = 'Radiopaedia ↗';
          link.addEventListener('click', (e) => e.stopPropagation());

          const resumoBtn = rightCol.querySelector('.btn-mini');
          if (resumoBtn && resumoBtn.parentNode === rightCol) {
            const row = document.createElement('div');
            row.className = 'gloss-actions-row';
            rightCol.insertBefore(row, resumoBtn);
            row.appendChild(link);
            row.appendChild(resumoBtn);
          } else {
            rightCol.appendChild(link);
          }
        });
      }

          window.initRadiopaediaObserver = function() {
        const grid = document.getElementById('glossGrid');
        if (!grid || grid.dataset.radiopaediaObs) return;
        grid.dataset.radiopaediaObs = '1';
        const mo = new MutationObserver(() => injectRadiopaediaLinks());
        mo.observe(grid, { childList: true });
        injectRadiopaediaLinks();
      };
    })();
