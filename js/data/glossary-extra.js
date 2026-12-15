/* ==========================================================================
   RADREF — EXPANSÃO DO GLOSSÁRIO (+83 PATOLOGIAS, VARIAÇÕES ANATÔMICAS,
   GAMUTS & +18 ACHADOS DE BUSCA REVERSA)
   Carregado logo após js/data/glossary.js, antes do boot DOMContentLoaded.
   ========================================================================== */
(function extendRadRefGlossary() {
  if (typeof commonFindingsList === 'undefined' || typeof glossaryData === 'undefined') return;

  const extraFindings = [
    'Sinal do halo invertido (Atol)',
    'Pavimentação em mosaico (Crazy-paving)',
    'Espessamento septal interlobular',
    'Sinal do duplo contorno / duplo LCP',
    'Sinal liquórico (FLAIR suprime)',
    'Micro-hemorragias (SWI / T2*)',
    'Sinal do cordão / trombo intraluminal',
    'Matriz condroide (arcos e anéis)',
    'Avulsão óssea / fragmento cortical',
    'Espessamento cortical / hiperostose',
    'Cisto subcondral / geodo & osteófito',
    'Dilatação ventricular / hidrocefalia',
    'Calcificação distrófica / vascular',
    'Hematoma intramural / sinal do crescente',
    'Estenose / oclusão arterial',
    'Hiperemia / anel de fogo ao Doppler',
    'Nível fluido-gordura / lipo-hemartrose',
    'Erosão articular / sinal da gaivota',
    'Pseudocápsula / efeito de massa sem invasão'
  ];

  extraFindings.forEach(f => {
    if (!commonFindingsList.includes(f)) commonFindingsList.push(f);
  });

  const extraEntries = [
    // =========================================================================
    // 1. VARIAÇÕES ANATÔMICAS (+20)
    // =========================================================================
    {
      name: 'Complexo de Buford & Forame Sublabral (Ombro)',
      sys: 'Variações Anatômicas',
      findings: ['Variação anatômica / pseudolesão'],
      rx: 'Não visualizados.',
      usg: 'Sem papel diagnóstico.',
      tc: 'Artro-TC demonstra ausência do lábio anterossuperior com ligamento glenoumeral médio (LGUM) espessado.',
      rm: 'Forame sublabral (1h–3h): espaço fisiológico entre o lábio anterossuperior e a glenoide (NUNCA se estende abaixo do equador/3h). Complexo de Buford (~1,5%): ausência congênita do lábio anterossuperior associada a LGUM espessado "em cordão" inserido direto no lábio superior (não confundir com lesão de Bankart ou SLAP!).',
      ddx: 'Lesão SLAP (estende-se posteriormente e inclina lateralmente), lesão de Bankart (sempre anteroinferior, 3h–6h).'
    },
    {
      name: 'Veia Renal Esquerda Retroaórtica & Circumaórtica',
      sys: 'Variações Anatômicas',
      findings: ['Variação anatômica / pseudolesão', 'Compressão vascular (Nutcracker / May-Thurner)'],
      rx: 'Não visualizadas.',
      usg: 'Doppler mostra trajeto venoso posterior à aorta abdominal.',
      tc: 'Retroaórtica (~2–3%): veia renal esquerda cruza posteriormente à aorta para drenar na VCI (pode causar síndrome de quebra-nozes posterior!). Circumaórtica (~5–8%): colar venoso anterior e posterior abraçando a aorta — crucial relatar antes de nefrectomia ou cirurgia de AAA.',
      rm: 'Mesmo trajeto característico nas sequências vasculares e T2.',
      ddx: 'Linfonodomegalia retroaórtica (na fase pré-contraste), síndrome de Nutcracker anterior.'
    },
    {
      name: 'Artéria Hepática Direita Substituída (Origem na AMS)',
      sys: 'Variações Anatômicas',
      findings: ['Variação anatômica / pseudolesão'],
      rx: 'Não aplicável.',
      usg: 'Trajeto arterial retroportal no hilo hepático.',
      tc: 'Variante mais relevante da classificação de Michels (Tipo III, ~11%): artéria hepática direita nasce da artéria mesentérica superior (AMS) e sobe posteriormente à cabeça do pâncreas e à veia porta. Relato obrigatório antes de duodenopancreatectomia (Whipple) e transplante hepático.',
      rm: 'Angio-RM define origem e trajeto retroportal.',
      ddx: 'Artéria hepática direita acessória (Michels tipo VI, quando coexiste com ramo nativo do tronco celíaco).'
    },
    {
      name: 'Veia Cava Inferior Duplicada & VCI à Esquerda',
      sys: 'Variações Anatômicas',
      findings: ['Variação anatômica / pseudolesão'],
      rx: 'Não aplicável.',
      usg: 'Vaso venoso infrarrenal à esquerda da aorta.',
      tc: 'VCI duplicada (~0,2–3%): dois troncos infrarrenais paralelos à aorta; o esquerdo drena na veia renal esquerda e cruza para a direita. VCI à esquerda (~0,2–0,5%): tronco único à esquerda da aorta até o nível renal. Armadilha clássica: simula linfonodomegalia para-aórtica em exames sem contraste; impacta implante de filtro de VCI.',
      rm: 'Flow-void tubular contínuo com veias ilíacas e renal esquerda.',
      ddx: 'Linfonodomegalia retroperitoneal, veia gonadal dilatada, ureter dilatado.'
    },
    {
      name: 'Polígono de Willis: Origem Fetal da Artéria Cerebral Posterior (ACP)',
      sys: 'Variações Anatômicas',
      findings: ['Variação anatômica / pseudolesão'],
      rx: 'Não aplicável.',
      usg: 'Doppler transcraniano demonstra fluxo da ACP dependente da circulação anterior.',
      tc: 'Angio-TC (~20–30% da população): segmento P1 da ACP é hipoplásico ou ausente e a artéria comunicante posterior (AComP) tem calibre calibroso irrigando o lobo occipital diretamente a partir da carótida interna. Importância clínica: estenose carotídea pode causar infarto occipital!',
      rm: 'Angio-RM TOF mostra continuidade direta ACI → AComP → segmento P2 da ACP.',
      ddx: 'Oclusão trombótica do segmento P1 da ACP.'
    },
    {
      name: 'Artéria de Percheron (Tronco Talâmico Paramédico Único)',
      sys: 'Variações Anatômicas',
      findings: ['Variação anatômica / pseudolesão', 'Restrição à difusão (DWI)', 'Hipersinal T2/FLAIR em núcleos da base'],
      rx: 'Não aplicável.',
      usg: 'Não aplicável.',
      tc: 'Na oclusão, hipodensidade simétrica nos tálamos paramedianos bilaterais ± mesencéfalo rostral.',
      rm: 'Variante anatômica em que um único tronco arterial origina-se de um dos segmentos P1 da ACP para irrigar AMBOS os tálamos paramedianos. Sua oclusão gera infarto bitalâmico paramediano simétrico com restrição à DWI e "sinal em V" no mesencéfalo anterior.',
      ddx: 'Trombose venosa cerebral profunda (veias cerebrais internas), encefalopatia de Wernicke, glioma bitalâmico.'
    },
    {
      name: 'Espaços Perivasculares de Virchow-Robin Proeminentes',
      sys: 'Variações Anatômicas',
      findings: ['Variação anatômica / pseudolesão', 'Sinal liquórico (FLAIR suprime)'],
      rx: 'Não aplicável.',
      usg: 'Não aplicável.',
      tc: 'Pequenos focos hipoatenuantes lineares/puntiformes nos núcleos da base inferiores (comissura anterior), mesencéfalo ou substância branca.',
      rm: 'Seguem EXATAMENTE o sinal do líquor em TODAS as sequências (T1 hipo, T2 hiper, SUPRIMEM no FLAIR, sem restrição na DWI e sem realce), sem gliose periférica (diferente de infarto lacunar!). Podem ser gigantes (tumefativos) no mesencéfalo ou substância branca sem efeito de massa neoplásico.',
      ddx: 'Infarto lacunar crônico (halo hiperintenso de gliose no FLAIR), neurocisticercose, criptococose (pseudocistos gelatinosos).'
    },
    {
      name: 'Granulações Aracnoides (Corpos de Pacchioni) Gigantes',
      sys: 'Variações Anatômicas',
      findings: ['Variação anatômica / pseudolesão', 'Sinal liquórico (FLAIR suprime)'],
      rx: 'Impressões radiolucentes bem delimitadas na tábua interna parietal (fóveas granulares).',
      usg: 'Não aplicável.',
      tc: 'Falha de enchimento focal arredondada e bem delimitada no seio transverso ou sagital superior com atenuação liquórica (diferente de trombo hiperdenso), frequentemente remodelando a tábua interna adjacente.',
      rm: 'Isointensa ao líquor em T1/T2 (pode ter supressão incompleta no FLAIR), sem restrição na DWI e sem realce sólido; fluxo venoso contorna livremente a estrutura.',
      ddx: 'Trombose venosa cerebral (alongada, hiperdensa na TC e sem sinal liquórico), meningioma intrassinusal (realce intenso).'
    },
    {
      name: 'Cisto da Glândula Pineal (Achado Incidental)',
      sys: 'Variações Anatômicas',
      findings: ['Variação anatômica / pseudolesão', 'T2 muito hiperintenso'],
      rx: 'Eventual calcificação pineal periférica deslocada.',
      usg: 'Não aplicável.',
      tc: 'Lesão cística bem delimitada na topografia da pineal com finas calcificações parietais.',
      rm: 'Cisto unilocular de paredes finas (< 2 mm), hipo T1, hiper T2, com supressão incompleta no FLAIR (conteúdo proteico), fino realce parietal incompleto ("em crescente"), sem restrição à DWI e sem hidrocefalia. Cistos simples < 10–14 mm em adultos assintomáticos não requerem seguimento.',
      ddx: 'Pineocitoma, germinoma (componente sólido com realce intenso e restrição DWI), cisto aracnoide da cisterna quadrigeminal.'
    },
    {
      name: 'Fissura Interlobar Acessória (Fissura Acessória Inferior / Menor Esquerda)',
      sys: 'Variações Anatômicas',
      findings: ['Variação anatômica / pseudolesão'],
      rx: 'Linha fina bem delimitada na base pulmonar direita (fissura acessória inferior) ou terço médio esquerdo (fissura menor esquerda).',
      usg: 'Não aplicável.',
      tc: 'Linha fina de interface pleural separando segmentos pulmonares (ex.: segmento basal medial ou superior do lobo inferior); pode delimitar pneumonias ou derrames interlobares sem significar pneumotórax ou bolha.',
      rm: 'Sem papel rotineiro.',
      ddx: 'Pneumotórax, parede de bolha enfisematosa, atelectasia linear laminar.'
    },
    {
      name: 'Os Naviculare Acessório (Tipo I–III) & Os Peroneum',
      sys: 'Variações Anatômicas',
      findings: ['Variação anatômica / pseudolesão', 'Edema da medula óssea'],
      rx: 'Ossículo bem corticado medial ao navicular (Os Naviculare Acessório: Tipo I sesamoide no tibial posterior; Tipo II sincondrose — o mais sintomático!; Tipo III cornuado fundido). Os Peroneum: ossículo ovalar no tendão fibular longo junto ao cuboide.',
      usg: 'Mostra ossículo intratendíneo com sombra acústica e eventual tenossinovite associada.',
      tc: 'Distingue margens lisas e bem corticadas de fratura aguda.',
      rm: 'Na síndrome do os naviculare sintomático (Tipo II), observa-se edema medular na sincondrose e tenossinovite do tibial posterior.',
      ddx: 'Fratura avulsão da tuberosidade do navicular, fratura do Os Peroneum (fragmentação/migração proximal).'
    },
    {
      name: 'Fabela & Ciamela (Ossículos Sesamoides do Joelho)',
      sys: 'Variações Anatômicas',
      findings: ['Variação anatômica / pseudolesão'],
      rx: 'Fabela (10–30%): ossículo arredondado bem corticado no tendão da cabeça lateral do gastrocnêmio (posterior ao côndilo femoral lateral). Ciamela (raro): sesamoide no tendão poplíteo.',
      usg: 'Estrutura hiperecogênica ovalar posterior ao côndilo lateral com sombra acústica.',
      tc: 'Osso trabecular com cortical íntegra e contornos lisos.',
      rm: 'Sinal de medula óssea gordurosa normal (hiper T1) no interior do tendão; pode raramente sofrer fratura ou condromalácia (síndrome da fabela).',
      ddx: 'Corpo livre intra-articular (osteocondromatose), osteófito destacado, calcificação vascular poplítea.'
    },
    {
      name: 'Fossa Romboide da Clavícula & Forame Esternal',
      sys: 'Variações Anatômicas',
      findings: ['Variação anatômica / pseudolesão'],
      rx: 'Fossa romboide: concavidade cortical lisa na face inferomedial da clavícula proximal (inserção do ligamento costoclavicular — não confundir com osteomielite ou erosão!).',
      usg: 'Sem papel diagnóstico.',
      tc: 'Forame esternal (~4–8%): defeito ovalar liso na linha média do corpo esternal inferior por fusão incompleta dos centros de ossificação — ALERTA crítico para evitar perfuração cardíaca em punção esternal/acupuntura!',
      rm: 'Sem edema medular nem massa de partes moles.',
      ddx: 'Lesão lítica neoplásica (metástase/mieloma), osteomielite clavicular, fratura.'
    },
    {
      name: 'Pseudonódulo Pulmonar (Sombra Mamilar / Calcificação da 1ª Costela)',
      sys: 'Variações Anatômicas',
      findings: ['Variação anatômica / pseudolesão'],
      rx: 'Opacidades nodulares bilaterais e simétricas nas bases inferiores (mamilos) ou ápices/1º arco costal anterior (calcificação condral irregular da 1ª costela) simulando nódulo pulmonar solitário.',
      usg: 'Não aplicável.',
      tc: 'Confirma parênquima pulmonar completamente normal; na radiografia, repetir com marcador metálico mamilar ou incidência oblíqua resolve o dilema.',
      rm: 'Não aplicável.',
      ddx: 'Nódulo pulmonar verdadeiro (neoplasia, granuloma), lesão cutânea elevada (nevo/neurofibroma).'
    },
    {
      name: 'Vesícula Biliar em "Barrete Frígio" (Phrygian Cap)',
      sys: 'Variações Anatômicas',
      findings: ['Variação anatômica / pseudolesão'],
      rx: 'Não aplicável.',
      usg: 'Variante congênita mais comum da vesícula (~4%): dobra do fundo vesicular sobre o corpo formando pseudossepto ecogênico sem espessamento parietal ou sombra acústica — muda com decúbito/inspiração.',
      tc: 'Dobra fúndica bem delimitada com parede fina e conteúdo homogêneo.',
      rm: 'CPRM confirma dobra do fundo vesicular sem massa ou cálculo.',
      ddx: 'Adenomiomatose segmentar da vesícula, pólipo vesicular, septação pós-inflamatória.'
    },
    {
      name: 'Poupança Lipomatosa do Processo Uncinado Pancreático (Pseudomassa)',
      sys: 'Variações Anatômicas',
      findings: ['Variação anatômica / pseudolesão', 'Queda de sinal out-of-phase'],
      rx: 'Não aplicável.',
      usg: 'Cabeça/processo uncinado mais hipoecoico em contraste com o restante do pâncreas hiperecogênico (lipossubstituído).',
      tc: 'Área relativamente mais densa/normal na cabeça posterior/processo uncinado cercada por parênquima difusamente hipoatenuante por infiltração gordurosa, sem dilatação do ducto de Wirsung ou efeito de massa.',
      rm: 'Restante do pâncreas apresenta queda de sinal em Out-of-Phase (gordura), enquanto o broto embriológico ventral (uncinado) preserva sinal normal sem restrição à DWI.',
      ddx: 'Adenocarcinoma da cabeça do pâncreas (causa efeito de massa, obstrução ductal e hiporrealce).'
    },
    {
      name: 'Rebote Tímico / Hiperplasia Tímica (Mediastino Anterior)',
      sys: 'Variações Anatômicas',
      findings: ['Variação anatômica / pseudolesão', 'Queda de sinal out-of-phase'],
      rx: 'Alargamento mediastinal anterior triangular simétrico ("sinal da vela" em crianças).',
      usg: 'Em pediatria, ecotextura "céu estrelado" homogênea sem compressão vascular.',
      tc: 'Aumento difuso e simétrico do timo mantendo formato bilobado/triangular de bordas retas ou côncavas (comum após quimioterapia, corticoides ou estresse), sem invadir vasos.',
      rm: 'CHAVE DIAGNÓSTICA: queda homogênea de sinal nas sequências T1 Out-of-Phase (gordura microscópica normal entremeada — razão de deslocamento químico < 0,9), diferenciando de timoma e linfoma!',
      ddx: 'Timoma, linfoma mediastinal (não apresentam queda de sinal em Out-of-Phase).'
    },
    {
      name: 'Anomalias Müllerianas: Útero Septado vs. Bicorno vs. Didelfo',
      sys: 'Variações Anatômicas',
      findings: ['Variação anatômica / pseudolesão'],
      rx: 'Histerossalpingografia mostra duas cavidades endometriais (não diferencia com certeza contorno fúndico externo).',
      usg: 'USG 3D coronal é excelente: avalia o contorno seroso fúndico externo vs. indentação interna.',
      tc: 'Menor definição zonal uterina.',
      rm: 'Padrão-ouro: ÚTERO SEPTADO (mais comum, maior risco de aborto, tratável por histeroscopia): contorno fúndico externo CONVEXO/plano (indentação < 1 cm) com septo fibroso/muscular interno. ÚTERO BICORNO: fenda fúndica externa profunda (> 1 cm) separando dois cornos. DIDELFO: duplicação completa de dois úteros e dois colos.',
      ddx: 'Útero arqueado (variante normal com indentação interna suave < 1 cm), mioma submucoso.'
    },
    {
      name: 'Coalizão Tarsal (Calcaneonavicular & Talocalcânea)',
      sys: 'Variações Anatômicas',
      findings: ['Variação anatômica / pseudolesão', 'Edema da medula óssea'],
      rx: 'Calcaneonavicular (incidência oblíqua 45°): "sinal do nariz de tamanduá" (prolongamento anterior do calcâneo). Talocalcânea (perfil): "sinal do C" contínuo e bico talar dorsal.',
      usg: 'Sem papel rotineiro.',
      tc: 'Padrão-ouro para coalizão óssea (sinostose) e quantificação da porcentagem de acometimento da faceta média.',
      rm: 'Melhor método para coalizões fibrosas/cartilaginosas (não ossificadas), demonstrando estreitamento articular, irregularidade subcondral e edema medular reativo.',
      ddx: 'Artrose subtalar primária, fratura por estresse do calcâneo/navicular.'
    },
    {
      name: 'Lobo Caudado Proeminente & Fissura do Ligamento Redondo (Pseudomassa)',
      sys: 'Variações Anatômicas',
      findings: ['Variação anatômica / pseudolesão'],
      rx: 'Não aplicável.',
      usg: 'Gordura na fissura do ligamento redondo simula nódulo hiperecogênico no lobo esquerdo (confirma-se girando o transdutor 90° — continua-se com a fissura!).',
      tc: 'Atenuação de gordura triangular/linear típica na topografia do ligamento redondo/falciforme e hipertrofia benigna do segmento I (caudado) em cirrose ou variante normal.',
      rm: 'Sinal de gordura macroscópica pura na fissura sem realce anômalo.',
      ddx: 'Hemangioma hepático, lipoma hepático, metástase no lobo esquerdo.'
    },

    // =========================================================================
    // 2. ABDOME & PELVE (+14)
    // =========================================================================
    {
      name: 'Adenocarcinoma Ductal de Pâncreas (ADP)',
      sys: 'Abdome & Pelve',
      findings: ['Dilatação de vias biliares / ureter', 'Invasão vascular / trombo tumoral', 'Restrição à difusão (DWI)'],
      rx: 'Sem papel diagnóstico.',
      usg: 'Massa pancreática hipoecoica mal definida com dilatação do ducto de Wirsung e colédoco.',
      tc: 'Protocolo pâncreas (fase pancreática 40–45s + portal): massa HIPOVASCULAR infiltrativa (hipoatenuante), sinal do "duplo ducto" (dilatação do colédoco + Wirsung), atrofia do parênquima a montante e estadiamento obrigatório de contato vascular (AMS, tronco celíaco, VMS/porta: ≤ 180° vs. > 180°).',
      rm: 'Hipointenso em T1 Fat-Sat (melhor contraste!), discreto hiper T2, hiporrealce na fase arterial/pancreática e restrição na DWI.',
      ddx: 'Pancreatite focal formadora de massa / autoimune (sinal do ducto penetrante!), tumor neuroendócrino (hipervascular!).'
    },
    {
      name: 'Tumor Neuroendócrino Pancreático (TNE / PNET)',
      sys: 'Abdome & Pelve',
      findings: ['Realce globular periférico', 'Washout', 'Restrição à difusão (DWI)'],
      rx: 'Raramente calcificações grosseiras.',
      usg: 'Nódulo bem circunscrito hipo ou isoecoico, frequentemente hipervascular ao Doppler.',
      tc: 'Lesão bem delimitada MARCADAMENTE HIPERVASCULAR na fase arterial (homogênea se pequena; heterogênea/cística com anel hipervascular se grande), geralmente SEM dilatação ductal desproporcional; metástases hepáticas também são hipervasculares.',
      rm: 'Hipointenso T1, hiperintenso T2, intenso realce arterial precoce e restrição à DWI; alta expressão de receptores de somatostatina (PET-TC 68Ga-DOTATATE).',
      ddx: 'Baço acessório intrapancreático (segue exatamente o sinal/realce do baço na cauda!), metástase hipervascular (CCR), adenocarcinoma (hipovascular).'
    },
    {
      name: 'Tumor Sólido Pseudopapilar do Pâncreas (Tumor de Frantz)',
      sys: 'Abdome & Pelve',
      findings: ['Hipersinal T1 (sem contraste)', 'Massa cística multiloculada', 'Calcificação periférica / casca de ovo', 'Sinal da garra (claw sign)', 'Pseudocápsula / efeito de massa sem invasão'],
      rx: 'Sem papel diagnóstico.',
      usg: 'Massa encapsulada mista sólido-cística em mulher jovem (20–35 anos).',
      tc: 'Massa volumosa bem encapsulada na cauda/corpo pancreático com áreas sólidas periféricas (realce heterogêneo progressivo), áreas císticas/hemorrágicas centrais e eventuais calcificações periféricas.',
      rm: 'Cápsula fibrosa hipointensa em T1/T2 + focos HIPERINTENSOS EM T1 (hemorragia intralesional — marca registrada!) + níveis líquido-líquido.',
      ddx: 'Cistoadenoma mucinoso, TNE cístico, pseudocisto pancreático.'
    },
    {
      name: 'Pancreatite Autoimune (PAI — "Pâncreas em Salsicha")',
      sys: 'Abdome & Pelve',
      findings: ['Realce tardio / progressivo', 'Dilatação de vias biliares / ureter', 'Restrição à difusão (DWI)'],
      rx: 'Sem papel diagnóstico.',
      usg: 'Pâncreas difusamente aumentado e hipoecoico.',
      tc: 'Aumento difuso com perda das lobulações ("pâncreas em salsicha") e halo periférico hipoatenuante ("cápsula-like rim") com realce tardio; na forma focal, preserva o "sinal do ducto penetrante" sem dilatação abrupta acentuada (responde dramaticamente a corticoides!).',
      rm: 'Hipossinal difuso T1, halo periférico hipointenso T2 com realce tardio, restrição difusa na DWI e estenoses longas/múltiplas do Wirsung na CPRM.',
      ddx: 'Adenocarcinoma ductal pancreático, linfoma pancreático.'
    },
    {
      name: 'Pancreatite Crônica (Calcificações & Ducto em Contas)',
      sys: 'Abdome & Pelve',
      findings: ['Calcificação distrófica / vascular', 'Dilatação de vias biliares / ureter', 'Retração / redução volumétrica'],
      rx: 'Calcificações grosseiras cruzando a linha média em L1–L2 (patognomônicas na radiografia simples!).',
      usg: 'Parênquima heterogêneo atrófico com múltiplos focos ecogênicos (cálculos) e Wirsung dilatado/tortuoso.',
      tc: 'Tríade clássica: calcificações parenquimatosas/intraductais + dilatação irregular do ducto pancreático principal ("em contas de rosário") + atrofia parenquimatosa; pesquisar pseudocistos e trombose de veia esplênica.',
      rm: 'CPRM (com secretina) demonstra ectasia de ramos secundários ("cadeia de lagos") e perda do hipersinal fisiológico em T1.',
      ddx: 'IPMN de ducto principal, adenocarcinoma pancreático enxertado em pancreatite crônica.'
    },
    {
      name: 'Colangite Esclerosante Primária (CEP)',
      sys: 'Abdome & Pelve',
      findings: ['Dilatação de vias biliares / ureter', 'Retração / redução volumétrica'],
      rx: 'Não aplicável.',
      usg: 'Espessamento parietal de ductos biliares e dilatação biliar segmentar.',
      tc: 'Estenoses multifocais intercaladas por pequenas dilatações biliares, atrofia periférica com hipertrofia central/caudado e pesquisa obrigatória de colangiocarcinoma complicador.',
      rm: 'CPRM (padrão-ouro): estenoses curtas multifocais intra e extra-hepáticas alternando com dilatações saculares ("aspecto em contas de rosário" / "beaded appearance") e aspecto em "árvore podada" na fase avançada.',
      ddx: 'Colangite secundária (IgG4, isquêmica, recorrente), colangiocarcinoma hilar (Klatskin).'
    },
    {
      name: 'Doença de Caroli (Sinal do Ponto Central)',
      sys: 'Abdome & Pelve',
      findings: ['Dilatação de vias biliares / ureter', 'T2 muito hiperintenso'],
      rx: 'Não aplicável.',
      usg: 'Múltiplas formações císticas intra-hepáticas comunicantes com a árvore biliar e eventuais cálculos intraluminais.',
      tc: 'Dilatações saculares/fusiformes dos ductos biliares intra-hepáticos contendo no centro um pequeno foco com realce vascular — o clássico "Sinal do Ponto Central" ("central dot sign" = ramo portal envolvido pelo ducto dilatado!).',
      rm: 'CPRM + contraste hepatoespecífico (ácido gadoxético) confirmam comunicação direta das dilatações císticas com a árvore biliar.',
      ddx: 'Doença hepática policística (não comunica com vias biliares), colangite piogênica recorrente, múltiplos abscessos.'
    },
    {
      name: 'Síndrome de Budd-Chiari (Oclusão das Veias Hepáticas)',
      sys: 'Abdome & Pelve',
      findings: ['Invasão vascular / trombo tumoral', 'Sinal do cordão / trombo intraluminal', 'Realce tardio / progressivo'],
      rx: 'Não aplicável.',
      usg: 'Doppler: ausência de fluxo ou fluxo invertido/turbulento nas veias hepáticas, colaterais venosas intra-hepáticas "em vírgula" e hipertrofia do lobo caudado.',
      tc: 'Realce heterogêneo "em noz-moscada / flip-flop" (realce central precoce no lobo caudado poupado + hiporrealce periférico tardio), ausência de opacificação das veias hepáticas, ascite e nódulos regenerativos hipervasculares benignos (simulam HNF).',
      rm: 'Confirma trombose das veias hepáticas/VCI supra-hepática, colaterais em vírgula e hipertrofia marcante do lobo caudado (drenagem direta para a VCI).',
      ddx: 'Hepatopatia congestiva cardíaca (veias hepáticas pérvias e dilatadas!), síndrome de obstrução sinusoidal (SOS).'
    },
    {
      name: 'Síndrome de Mirizzi',
      sys: 'Abdome & Pelve',
      findings: ['Dilatação de vias biliares / ureter', 'Espessamento parietal intestinal'],
      rx: 'Eventual cálculo calcificado no quadrante superior direito.',
      usg: 'Cálculo volumoso impactado no infundíbulo/ducto cístico causando compressão extrínseca do ducto hepático comum com dilatação biliar proximal e colédoco distal de calibre normal.',
      tc: 'Define cálculo impactado, inflamação perivesicular, dilatação intra-hepática a montante e afasta neoplasia da vesícula/colangiocarcinoma.',
      rm: 'CPRM (padrão-ouro não invasivo): demonstra o ponto exato da compressão extrínseca e eventual fístula colecistobiliar (classificação de Csendes I–V).',
      ddx: 'Colangiocarcinoma hilar (Klatskin), carcinoma de vesícula biliar, coledocolitíase primária.'
    },
    {
      name: 'Íleo Biliar (Tríade de Rigler)',
      sys: 'Abdome & Pelve',
      findings: ['Gás intralesional / Pneumatose', 'Espessamento parietal intestinal', 'Calcificação distrófica / vascular'],
      rx: 'Tríade clássica de Rigler: 1) Pneumobilia (ar na árvore biliar), 2) Obstrução mecânica de intestino delgado e 3) Cálculo biliar ectópico (geralmente no íleo distal / válvula ileocecal).',
      usg: 'Pneumobilia e vesícula murcha/aderida ao duodeno.',
      tc: 'Confirma a Tríade de Rigler com altíssima sensibilidade, identifica a fístula bilioentérica (colecistoduodenal) e localiza inclusive cálculos pouco calcificados (ou no bulbo duodenal = Síndrome de Bouveret!).',
      rm: 'Sem papel na urgência.',
      ddx: 'Obstrução por bridas/hérnia, aerobilia pós-CPRE/papilotomia, síndrome de Bouveret (obstrução gástrica).'
    },
    {
      name: 'Retocolite Ulcerativa (RCU — "Tubo de Chumbo")',
      sys: 'Abdome & Pelve',
      findings: ['Espessamento parietal intestinal', 'Sinal do alvo / halo'],
      rx: 'Perda das haustrações colônicas ("tubo de chumbo"); no megacólon tóxico, dilatação do cólon transverso > 6 cm com impressões digitais (emergência!).',
      usg: 'Espessamento parietal contínuo mucosa/submucosa sem fístulas.',
      tc: 'Acometimento CONTÍNUO e simétrico iniciando SEMPRE no reto e estendendo-se proximalmente (diferente do Crohn!), espessamento parietal com halo mucoso/gorduroso ("fat halo sign"), proliferação gordurosa perirretal e pseudopólipos.',
      rm: 'Entero-RM / RM pélvica avalia atividade inflamatória mucosa e diferencia de Crohn perianal.',
      ddx: 'Doença de Crohn (salteada, transmural, fístulas, poupa o reto), colite infecciosa, colite isquêmica.'
    },
    {
      name: 'Tumor Estromal Gastrointestinal (GIST)',
      sys: 'Abdome & Pelve',
      findings: ['Realce em anel', 'Gás intralesional / Pneumatose', 'Pseudocápsula / efeito de massa sem invasão'],
      rx: 'Raramente massa abdominal deslocando alças.',
      usg: 'Massa hipoecoica heterogênea submucosa/exofítica.',
      tc: 'Massa bem circunscrita predominantemente EXOFÍTICA (mais comum no estômago ~60% e delgado ~30%), hipervascular ou heterogênea com necrose/ulceração central (pode conter gás/contraste oral comunicando com o lúmen!), tipicamente SEM linfonodomegalia e SEM obstrução intestinal precoce. Resposta ao imatinibe (critérios de Choi): cai a densidade (UH) antes de reduzir tamanho!',
      rm: 'Hipo T1, hiper T2 nas áreas necróticas/císticas, realce periférico intenso.',
      ddx: 'Adenocarcinoma gástrico (causa linfonodomegalia e obstrução), linfoma gástrico, schwannoma gástrico.'
    },
    {
      name: 'Divertículo de Meckel (Diverticulite / Sangramento)',
      sys: 'Abdome & Pelve',
      findings: ['Espessamento parietal intestinal', 'Sinal do alvo / halo'],
      rx: 'Normal ou sinais de obstrução intestinal.',
      usg: 'Estrutura tubular em fundo cego saindo da borda antimesentérica do íleo distal (diferente do apêndice que sai do ceco!).',
      tc: 'Bolsa em fundo cego na borda antimesentérica do íleo distal (regra dos 2: ~2% pop., ~60 cm da válvula ileocecal), com parede espessada, realce mucoso e densificação da gordura adjacente — sempre checar se o apêndice cecal está normal!',
      rm: 'Entero-RM identifica em casos subagudos; cintilografia com Tc-99m pertecnetato detecta mucosa gástrica ectópica em crianças com sangramento.',
      ddx: 'Apendicite aguda, diverticulite cecal/ileal, doença de Crohn.'
    },
    {
      name: 'Fibrose Retroperitoneal (Doença de Ormond)',
      sys: 'Abdome & Pelve',
      findings: ['Dilatação de vias biliares / ureter', 'Realce tardio / progressivo'],
      rx: 'Não aplicável.',
      usg: 'Ureterohidronefrose bilateral + placa hipoecoica pré-vertebral periaórtica.',
      tc: 'Placa de partes moles bem delimitada envolvendo a aorta infrarrenal e artérias ilíacas comuns (típica associação com IgG4!), tracionando os ureteres MEDIALMENTE com hidronefrose — CHAVE: NÃO desloca a aorta anteriormente da coluna (diferente do linfoma/sarcoma!).',
      rm: 'Hipointensa T1; na fase ativa (responde a corticoide) tem hipersinal T2, realce intenso e restrição DWI; na fase crônica fibrótica é hipointensa T2.',
      ddx: 'Linfoma retroperitoneal (desloca a aorta anteriormente — "sinal da aorta flutuante"!), aneurisma inflamatório, metástases.'
    },

    // =========================================================================
    // 3. TÓRAX (+11)
    // =========================================================================
    {
      name: 'Hematoma Intramural Aórtico (HIM) & Úlcera Penetrante (UAP)',
      sys: 'Tórax',
      findings: ['Hematoma intramural / sinal do crescente', 'Hemorragia / Hiperatenuação aguda'],
      rx: 'Alargamento mediastinal e deslocamento interno de calcificações intimais.',
      usg: 'Ecocardiograma transesofágico identifica espessamento parietal sem flap intimal.',
      tc: 'FASE PRÉ-CONTRASTE OBRIGATÓRIA: HIM aparece como espessamento parietal em CRESCENTE espontaneamente HIPERATENUANTE (> 50–60 UH) sem flap intimal nem falso lúmen pérvio, deslocando calcificações intimais para dentro. UAP: protusão focal de contraste tipo "cogumelo/outpouching" através de placa ateromatosa calcificada estendendo-se além da íntima (Tipo A = cirurgia urgente!).',
      rm: 'HIM subagudo mostra hipersinal T1 (meta-hemoglobina) na parede aórtica.',
      ddx: 'Dissecção aórtica clássica (flap + duplo lúmen), trombo mural ateromatoso (não desloca calcificação intimal), aortite.'
    },
    {
      name: 'Proteinose Alveolar Pulmonar (PAP — Crazy-Paving)',
      sys: 'Tórax',
      findings: ['Pavimentação em mosaico (Crazy-paving)', 'Vidro fosco', 'Espessamento septal interlobular'],
      rx: 'Opacidades alveolares bilaterais simétricas peri-hilares ("asas de morcego"), geralmente sem cardiomegalia ou derrame pleural.',
      usg: 'Linhas B confluentes.',
      tc: 'Protótipo clássico do padrão de PAVIMENTAÇÃO EM MOSAICO ("crazy-paving"): áreas geográficas bem delimitadas de vidro fosco com superposição de espessamento septal interlobular e linhas intralobulares, poupando frequentemente ângulos costofrênicos (dissociação clínico-radiológica: TC muito alterada com paciente relativamente pouco dispneico!).',
      rm: 'Sem papel rotineiro.',
      ddx: 'Edema agudo pulmonar, hemorragia alveolar difusa, pneumonia por PJP/COVID-19, adenocarcinoma mucinoso invasivo.'
    },
    {
      name: 'Pneumonia por Pneumocystis jirovecii (PJP / PCP)',
      sys: 'Tórax',
      findings: ['Vidro fosco', 'Cistos pulmonares de paredes finas', 'Pavimentação em mosaico (Crazy-paving)'],
      rx: 'Infiltrado intersticial/granular perihilar bilateral simétrico (pode ser normal inicialmente em até 10–20%!).',
      usg: 'Sem papel diagnóstico.',
      tc: 'Vidro fosco bilateral simétrico de predomínio central/perihilar e lobos superiores, frequentemente poupando a periferia subpleural, associado a pneumatoceles / cistos pulmonares de paredes finas (risco elevado de pneumotórax espontâneo!) em pacientes imunossuprimidos (HIV com CD4 < 200).',
      rm: 'Sem papel.',
      ddx: 'Pneumonia viral (CMV, COVID-19), edema pulmonar, hemorragia alveolar.'
    },
    {
      name: 'Pneumonia Viral / COVID-19 (Vidro Fosco Periférico)',
      sys: 'Tórax',
      findings: ['Vidro fosco', 'Sinal do halo invertido (Atol)', 'Pavimentação em mosaico (Crazy-paving)'],
      rx: 'Opacidades em vidro fosco/consolidações periféricas bilaterais de predomínio basal.',
      usg: 'Espessamento/irregularidade pleural focal e linhas B multifocais.',
      tc: 'Opacidades em vidro fosco bilaterais, multifocais, arredondadas e de predomínio PERIFÉRICO e posterior/basal, frequentemente acompanhadas de pavimentação em mosaico, espessamento vascular intralesional e consolidações/halo invertido na fase organizante (ausência típica de escavação, árvore em brotamento ou derrame pleural volumoso).',
      rm: 'Sem papel rotineiro.',
      ddx: 'Pneumonia em organização (COP), toxicidade por drogas, influenza/outras pneumonias virais.'
    },
    {
      name: 'Pneumonia Intersticial Não Específica (PINE / NSIP)',
      sys: 'Tórax',
      findings: ['Vidro fosco', 'Faveolamento / Bronquiectasia'],
      rx: 'Reticulação basal bilateral simétrica.',
      usg: 'Linhas B difusas.',
      tc: 'Padrão intersticial mais comum em doenças do colágeno (esclerose sistêmica, polimiosite): vidro fosco e reticulação bilaterais simétricos basais com bronquiectasias de tração, tipicamente com POUPANÇA SUBPLEURAL IMEDIATA e ausência (ou mínimo) faveolamento — diferenciar sempre da PIU/FPI!',
      rm: 'Sem papel.',
      ddx: 'PIU / Fibrose Pulmonar Idiopática (faveolamento subpleural sem poupança!), pneumonia em organização, pneumonite de hipersensibilidade.'
    },
    {
      name: 'Embolia Séptica Pulmonar (Sinal do Vaso Nutridor)',
      sys: 'Tórax',
      findings: ['Sinal do alvo / halo', 'Sinal do vaso hiperdenso / falha enchimento'],
      rx: 'Múltiplos nódulos periféricos mal definidos, alguns escavados.',
      usg: 'Pesquisar vegetação valvar tricúspide (eco) ou tromboflebite séptica jugular (síndrome de Lemierre).',
      tc: 'Múltiplos nódulos periféricos e subpleurais em diferentes estágios evolutivos (sólidos + escavados de paredes variáveis), consolidações triangulares subpleurais (infartos) e o clássico "Sinal do Vaso Nutridor" ("feeding vessel sign" = ramo arterial levando direto ao nódulo).',
      rm: 'Sem papel.',
      ddx: 'Metástases pulmonares escavadas, granulomatose com poliangiíte (GPA), aspergilose angioinvasiva.'
    },
    {
      name: 'Silicose & Pneumoconiose (Calcificação em Casca de Ovo)',
      sys: 'Tórax',
      findings: ['Calcificação periférica / casca de ovo', 'Linfonodomegalia hilar/mediastinal'],
      rx: 'Micronódulos difusos predominando nos lobos superiores; na forma complicada, grandes massas bilaterais simétricas ("asas de anjo" / fibrose maciça progressiva).',
      usg: 'Não aplicável.',
      tc: 'Múltiplos micronódulos bem definidos centrolobulares e subpleurais (distribuição perilinfática) de predomínio nos lobos superiores/posteriores + pseudoconglomerados (fibrose maciça progressiva migrando para os hilos com enfisema cicatricial periférico) + linfonodos hilares/mediastinais com calcificação periférica em CASCA DE OVO.',
      rm: 'Massas de fibrose maciça progressiva são tipicamente hipointensas em T2 (ajuda a diferenciar de câncer de pulmão enxertado!).',
      ddx: 'Sarcoidose (também pode dar casca de ovo!), tuberculose miliar, neoplasia pulmonar associada.'
    },
    {
      name: 'Pneumonia Lipoídica Exógena',
      sys: 'Tórax',
      findings: ['Gordura macroscópica', 'Consolidação com broncograma aéreo', 'Pavimentação em mosaico (Crazy-paving)'],
      rx: 'Consolidação persistente ou massa nos lobos inferiores/lobo médio (história de óleo mineral/laxante ou aspiração crônica).',
      usg: 'Não aplicável.',
      tc: 'ACHADO PATOGNOMÔNICO: consolidação ou massa pulmonar nas porções dependentes contendo áreas de ATENUAÇÃO DE GORDURA NEGATIVA (−30 a −150 UH) na janela de mediastino! Pode cursar com pavimentação em mosaico.',
      rm: 'Hipersinal T1 com queda de sinal em T1 Fat-Sat.',
      ddx: 'Carcinoma pulmonar (pode captar FDG no PET-TC!), pneumonia bacteriana arrastada, hamartoma (nódulo bem delimitado).'
    },
    {
      name: 'Hipertensão Arterial Pulmonar (HAP)',
      sys: 'Tórax',
      findings: ['Sinal do vaso hiperdenso / falha enchimento', 'Atenuação em mosaico / aprisionamento aéreo'],
      rx: 'Abaulamento do tronco da artéria pulmonar, dilatação das artérias hilares com afinamento súbito periférico ("poda vascular") e aumento do VD.',
      usg: 'Ecocardiograma estima PSAP e função do VD.',
      tc: 'Diâmetro do tronco da artéria pulmonar > 29 mm (ou > 31 mm) e relação AP / Aorta ascendente > 1,0; retificação/abaulamento do septo interventricular para o VE, hipertrofia do VD, refluxo de contraste para a VCI/veias hepáticas e perfusão em mosaico (no TEP crônico — HPTEC).',
      rm: 'RM cardíaca quantifica com precisão volume/fração de ejeção do VD e fibrose nos pontos de inserção.',
      ddx: 'TEP agudo, HPTEC (trombos murais excêntricos/teias e artérias brônquicas hipertrofiadas), doença pulmonar crônica.'
    },
    {
      name: 'Hérnia Diafragmática de Bochdalek & Morgagni',
      sys: 'Tórax',
      findings: ['Gordura macroscópica', 'Variação anatômica / pseudolesão'],
      rx: 'Opacidade retrocardíaca posterior (Bochdalek) ou no ângulo cardiofrênico anterior direito (Morgagni), às vezes com alças contendo gás.',
      usg: 'Não aplicável no adulto.',
      tc: 'Bochdalek (mais comum em adultos, posterolateral e à ESQUERDA — "Back & Left"): defeito diafragmático posterior com herniação de gordura retroperitoneal ou rim/baço. Morgagni (anteromedial e à DIREITA): herniação de omento/cólon transverso pelo espaço de Larrey.',
      rm: 'Reconstruções sagitais/coronais mostram claramente a descontinuidade do diafragma.',
      ddx: 'Lipoma intratorácico, cisto pericárdico (no ângulo cardiofrênico), eventração diafragmática.'
    },
    {
      name: 'Pneumomediastino & Síndrome de Boerhaave',
      sys: 'Tórax',
      findings: ['Gás intralesional / Pneumatose', 'Derrame pleural / pericárdico'],
      rx: 'Linhas radiolucentes contornando a silhueta cardíaca/aorta, "sinal do diafragma contínuo" e enfisema subcutâneo cervical; na síndrome de Boerhaave, derrame pleural à ESQUERDA (tríade de Mackler).',
      usg: 'Artefato aéreo subcutâneo/mediastinal.',
      tc: 'Gás dissecando planos mediastinais; na rotura esofágica espontânea (Boerhaave — emergência cirúrgica!), observa-se espessamento/defeito da parede posterolateral esquerda do esôfago distal, coleções periesofágicas, hidropneumotórax esquerdo e extravasamento de contraste oral hidrossolúvel.',
      rm: 'Sem papel na emergência.',
      ddx: 'Pneumomediastino espontâneo benigno (efeito Macklin em asma/tosse), pneumopericárdio, perfuração traqueobrônquica.'
    },

    // =========================================================================
    // 4. NEURO & C/P (+12)
    // =========================================================================
    {
      name: 'Angiopatia Amiloide Cerebral (AAC)',
      sys: 'Neuro & C/P',
      findings: ['Micro-hemorragias (SWI / T2*)', 'Hemorragia / Hiperatenuação aguda'],
      rx: 'Não aplicável.',
      usg: 'Não aplicável.',
      tc: 'Hematoma intraparenquimatoso LOBAR (frequentemente parieto-occipital) em idoso (> 55 anos) normotenso, podendo apresentar hemorragia subaracnoidea focal da convexidade (diferente da HAS que sangra em núcleos da base/tálamo/ponte!).',
      rm: 'CRITÉRIOS DE BOSTON v2.0 (SWI / T2*): múltiplas MICRO-HEMORRAGIAS estritamente LOBARES/CORTICOSUBCORTICAIS + SIDEROSA SUPERFICIAL cortical + espaços perivasculares aumentados no centro semioval (poupando núcleos da base e tronco!).',
      ddx: 'Microangiopatia hipertensiva (micro-hemorragias profundas em núcleos da base/ponte), lesão axonal difusa, cavernomas múltiplos.'
    },
    {
      name: 'Lesão Axonal Difusa (LAD — TCE)',
      sys: 'Neuro & C/P',
      findings: ['Micro-hemorragias (SWI / T2*)', 'Restrição à difusão (DWI)'],
      rx: 'Não aplicável.',
      usg: 'Não aplicável.',
      tc: 'Frequentemente NORMAL ou subestima drasticamente a gravidade clínica! Pode mostrar pequenos focos hemorrágicos puntiformes na transição córtico-subcortical ou esplênio do corpo caloso.',
      rm: 'Padrão-ouro (SWI + DWI + FLAIR): múltiplos focos puntiformes de micro-hemorragia (SWI) e restrição à difusão (DWI) na transição córtico-subcortical frontotemporal (Grau I), corpo caloso — sobretudo esplênio (Grau II) e tronco encefálico dorsolateral (Grau III).',
      ddx: 'Contusões hemorrágicas corticais, embolia gordurosa cerebral ("campo de estrelas" na DWI), angiopatia amiloide.'
    },
    {
      name: 'Cisto Aracnoide Intracraniano',
      sys: 'Neuro & C/P',
      findings: ['Sinal liquórico (FLAIR suprime)', 'Variação anatômica / pseudolesão'],
      rx: 'Eventual afilamento focal da calota craniana (fossa média).',
      usg: 'Cisto anecoico extra-axial em lactentes.',
      tc: 'Coleção extra-axial bem delimitada com densidade exatamente igual ao líquor (0–15 UH), sem calcificações e sem realce, mais frequente na fossa craniana média (50%) e cisterna do APC/fossa posterior.',
      rm: 'Segue o líquor em TODAS as sequências — SUPRIME COMPLETAMENTE NO FLAIR e NÃO restringe na DWI (chave absoluta para diferenciar do cisto epidermoide!).',
      ddx: 'Cisto epidermoide (FLAIR sujo e BRILHANTE na DWI!), higroma subdural, mega cisterna magna.'
    },
    {
      name: 'Cisto Coloide do Terceiro Ventrículo',
      sys: 'Neuro & C/P',
      findings: ['Hipersinal T1 (sem contraste)', 'Dilatação ventricular / hidrocefalia'],
      rx: 'Não aplicável.',
      usg: 'Não aplicável.',
      tc: 'Nódulo arredondado bem circunscrito tipicamente HIPERDENSO (conteúdo mucinoso/colesterol espesso) localizado exatamente no teto anterior do 3º ventrículo junto aos forames de Monro — risco de hidrocefalia obstrutiva aguda e morte súbita!',
      rm: 'Classicamente HIPERINTENSO em T1 (2/3 dos casos), sinal variável em T2 (frequentemente hipointenso central), sem realce interno e sem restrição à DWI.',
      ddx: 'Artefato de fluxo liquórico nos forames de Monro, neurocisticerco intraventricular, subependimoma.'
    },
    {
      name: 'Craniofaringioma (Região Selar / Suprasselar)',
      sys: 'Neuro & C/P',
      findings: ['Calcificações periventriculares / parenquimatosas', 'Hipersinal T1 (sem contraste)', 'Cisto com nódulo mural'],
      rx: 'Calcificações suprasselares e erosão do dorso da sela.',
      usg: 'Não aplicável.',
      tc: 'Regra dos 90% (subtipo adamantinomatoso pediátrico/bimodal): 90% CÍSTICO + 90% CALCIFICADO + 90% com REALCE parietal/nodular na cisterna suprasselar.',
      rm: 'Massa multilobulada selar/suprasselar com cistos de sinal variável (frequentemente HIPER T1 por óleo de máquina / colesterol), componente sólido com realce heterogêneo e compressão do quiasma óptico.',
      ddx: 'Macroadenoma hipofisário (raramente calcifica!), cisto da bolsa de Rathke (sem calcificação e sem realce sólido), meningioma suprasselar.'
    },
    {
      name: 'Neurotoxoplasmose Cerebral (Sinal do Alvo Excêntrico)',
      sys: 'Neuro & C/P',
      findings: ['Realce em anel', 'Sinal do alvo / halo', 'Desvio da linha média / Efeito de massa'],
      rx: 'Não aplicável.',
      usg: 'Não aplicável.',
      tc: 'Múltiplas lesões hipoatenuantes com realce anelar e edema vasogênico acentuado nos núcleos da base, tálamos e transição córtico-subcortical em imunossuprimidos (HIV CD4 < 100).',
      rm: 'Sinal do "Alvo Excêntrico" ("eccentric target sign" — anel com pequeno nódulo excêntrico realçado na parede, altamente específico!) e sinal do alvo concêntrico em T2; perfusão rCBV BAIXA (diferente de linfoma/GBM) e geralmente SEM restrição intensa central na DWI (diferente de abscesso bacteriano!).',
      ddx: 'Linfoma primário do SNC (periventricular/subependimário, restrição DWI e rCBV mais alta), abscesso piogênico, tuberculoma.'
    },
    {
      name: 'Mielinólise Pontina Central (Desmielinização Osmótica)',
      sys: 'Neuro & C/P',
      findings: ['Restrição à difusão (DWI)', 'Hipersinal T2/FLAIR em núcleos da base'],
      rx: 'Não aplicável.',
      usg: 'Não aplicável.',
      tc: 'Hipoatenuação central na ponte (frequentemente tardia/sutil).',
      rm: 'Hipersinal simétrico em T2/FLAIR no centro da ponte em formato de "tridente / morcego" POUPANDO a periferia pontina e os tratos corticoespinhais, com restrição precoce à DWI (em 24h) após correção rápida de hiponatremia; forma extrapontina acomete núcleos da base/tálamos simetricamente.',
      ddx: 'Infarto pontino (geralmente assimétrico respeitando a linha média), glioma pontino, encefalite.'
    },
    {
      name: 'Encefalopatia de Wernicke',
      sys: 'Neuro & C/P',
      findings: ['Hipersinal T2/FLAIR em núcleos da base', 'Restrição à difusão (DWI)'],
      rx: 'Não aplicável.',
      usg: 'Não aplicável.',
      tc: 'Frequentemete normal.',
      rm: 'Hipersinal SIMÉTRICO em T2/FLAIR (e DWI) nos tálamos mediais, corpos mamilares, placa tectal e substância cinzenta periaquedutal, podendo haver realce nos corpos mamilares (sobretudo em etilistas; em não etilistas pode acometer também córtex/cerebelo — emergência tratável com tiamina IV!).',
      ddx: 'Infarto da artéria de Percheron, trombose venosa profunda, doença de Creutzfeldt-Jakob.'
    },
    {
      name: 'Doença de Moyamoya ("Fumaça de Cigarro")',
      sys: 'Neuro & C/P',
      findings: ['Estenose / oclusão arterial', 'Flow-voids vasculares / nidus', 'Realce leptomeníngeo / paquimeníngeo'],
      rx: 'Não aplicável.',
      usg: 'Doppler transcraniano detecta estenose carotídea distal.',
      tc: 'Angio-TC: estenose progressiva/oclusão das artérias carótidas internas supraclinoideas e ACM/ACA proximais com rica rede de colaterais lenticuloestriadas.',
      rm: 'Múltiplos "flow-voids" proeminentes nos núcleos da base ("nuvem de fumaça de cigarro" na angiografia) + "Sinal da Hera" ("ivy sign" = hipersinal/realce leptomeníngeo difuso nos sulcos no FLAIR por fluxo lento colateral pial) + infartos em zonas de fronteira ("watershed").',
      ddx: 'Vasculite do SNC, aterosclerose intracraniana severa, anemia falciforme (síndrome de moyamoya).'
    },
    {
      name: 'Tumores da Parótida: Adenoma Pleomórfico vs. Tumor de Warthin',
      sys: 'Neuro & C/P',
      findings: ['T2 muito hiperintenso', 'Washout', 'Realce tardio / progressivo'],
      rx: 'Não aplicável.',
      usg: 'Adenoma pleomórfico: nódulo lobulado hipoecoico bem delimitado com reforço posterior. Warthin: nódulo ovalado na cauda da parótida com áreas císticas/septos (homem tabagista, frequentemente bilateral/multifocal!).',
      tc: 'Define lobo superficial vs. profundo (relação com veia retromandibular / nervo facial).',
      rm: 'ADENOMA PLEOMÓRFICO (~75%): MUITO HIPERINTENSO em T2 ("lâmpada"), ADC ALTO (> 1,5), realce progressivo tardio (curva tipo A). WARTHIN: sinal intermediário/baixo em T2, ADC BAIXO, realce arterial rápido com WASHOUT (curva tipo B).',
      ddx: 'Carcinoma mucoepidermoide / adenoide cístico (margens infiltrativas, baixo T2 e invasão perineural).'
    },
    {
      name: 'Cisto do Ducto Tireoglosso & Cisto de Fenda Branquial',
      sys: 'Neuro & C/P',
      findings: ['T2 muito hiperintenso', 'Sinal do alvo / halo'],
      rx: 'Não aplicável.',
      usg: 'Cisto bem delimitado anecoico ou com finos debris (pseudossólido se proteico/infectado) sem fluxo interno.',
      tc: 'DUCTO TIREOGLOSSO: sempre na LINHA MÉDIA (ou paramediano < 2 cm), intimamente aderido ao osso hioide/músculos pré-tireoidianos (sobe à deglutição). 2ª FENDA BRANQUIAL (95% dos branquiais): LATERAL no pescoço, anterior ao ECM, lateral aos vasos carotídeos e posterior à glândula submandibular — "sinal do bico" insinuando-se entre ACI e ACE!',
      rm: 'Hipo T1 (ou hiper se proteico), hiper T2, parede fina (espessa com realce se infectado).',
      ddx: 'Linfonodo cervical necrótico (metástase de CEC / papilífero de tireoide em adultos > 40 anos — obrigatória cautela!), cisto dermoide.'
    },
    {
      name: 'Paraganglioma Cervical (Corpo Carotídeo — "Sal e Pimenta")',
      sys: 'Neuro & C/P',
      findings: ['Flow-voids vasculares / nidus', 'Washout'],
      rx: 'Não aplicável.',
      usg: 'Massa sólida intensamente hipervascular ao Doppler colorido na bifurcação carotídea abrindo os ramos.',
      tc: 'Angio-TC: massa hipervascular de intenso realce arterial precoce abrindo a bifurcação carotídea ("sinal da lira" — afasta ACI e ACE!).',
      rm: 'Clássico aspecto em "SAL E PIMENTA" ("salt-and-pepper"): pimenta = múltiplos "flow-voids" vasculares serpiginosos; sal = pequenos focos de hipersinal T1 (hemorragia subaguda/fluxo lento).',
      ddx: 'Schwannoma vagal (desloca ACI e ACE juntos anteriormente sem abrir a bifurcação!), linfonodo hipervascular.'
    },

    // =========================================================================
    // 5. MSK (+10)
    // =========================================================================
    {
      name: 'Lipo-hemartrose (Fratura Intra-articular Oculta)',
      sys: 'MSK',
      findings: ['Nível fluido-gordura / lipo-hemartrose', 'Derrame articular / Sinovite'],
      rx: 'Incidência com RAIO HORIZONTAL (perfil de joelho em decúbito dorsal ou ombro) demonstra nível reto gordura-líquido no recesso suprapatelar/articulação — SINAL INDIRETO PATOGNOMÔNICO de fratura intra-articular (ex.: platô tibial) liberando medula gordurosa!',
      usg: 'Camada ecogênica anterior (gordura flutuante) sobre camada hipoecoica posterior (sangue).',
      tc: 'Nível líquido-gordura nítido (camada anterior com UH negativa −60 a −100) + identifica exatamente a fratura subcondral/cortical.',
      rm: 'Três camadas (gordura hiper T1 que suprime no Fat-Sat + soro + hemácias sedimentadas) + edema medular de fratura.',
      ddx: 'Hemartrose simples (sem camada de gordura sobrenadante), sinovite vilonodular pigmentada.'
    },
    {
      name: 'Lesão em Alça de Balde do Menisco (Sinal do Duplo LCP)',
      sys: 'MSK',
      findings: ['Sinal do duplo contorno / duplo LCP', 'Derrame articular / Sinovite'],
      rx: 'Normal ou derrame articular (bloqueio mecânico em flexão do joelho).',
      usg: 'Sensibilidade limitada.',
      tc: 'Artro-TC evidencia fragmento meniscal deslocado na fossa intercondilar.',
      rm: 'Rotura longitudinal extensa com fragmento meniscal deslocado para o intercôndilo: "Sinal do Duplo LCP" (no sagital, fragmento do menisco medial paralelo e inferior ao LCP!), "Sinal do Duplo Corno Anterior" ("flipped meniscus"), ausência do sinal da gravata-borboleta (< 2 cortes) e fragmento visível no intercôndilo no coronal.',
      ddx: 'Ligamento de Humphry/Wrisberg proeminente, corpo livre intra-articular.'
    },
    {
      name: 'Fratura de Segond (Avulsão Capsular Lateral → Rotura do LCA)',
      sys: 'MSK',
      findings: ['Avulsão óssea / fragmento cortical', 'Edema da medula óssea', 'Derrame articular / Sinovite'],
      rx: 'Pequeno fragmento ósseo elíptico avulsionado verticalmente na margem lateral do platô tibial proximal (logo distal à interlinha articular) — associação de 75–100% com ROTURA DO LCA!',
      usg: 'Fragmento cortical avulsionado na inserção do ligamento anterolateral/cápsula.',
      tc: 'Define tamanho e deslocamento do fragmento avulsionado.',
      rm: 'Confirma edema na margem tibial anterolateral + rotura completa do LCA + contusões ósseas por pivô-shift (côndilo femoral lateral + platô tibial posterolateral) e lesão meniscal.',
      ddx: 'Fratura de Segond reversa (margem medial → associada à rotura do LCP!), avulsão da cabeça da fíbula (sinal do arqueado).'
    },
    {
      name: 'Condrossarcoma Convencional (vs. Encondroma)',
      sys: 'MSK',
      findings: ['Matriz condroide (arcos e anéis)', 'Lesão lítica / destruição cortical', 'Edema da medula óssea'],
      rx: 'Lesão lítica intramedular com matriz condroide calcificada ("arcos e anéis / pipoca") apresentando sinais de malignidade: recorte endosteal profundo (> 2/3 da espessura cortical), expansão/destruição cortical, reação periosteal e massa de partes moles (comum em pelve, fêmur proximal, úmero e costelas).',
      usg: 'Avalia apenas componente extraósseo.',
      tc: 'Padrão-ouro para quantificar recorte endosteal profundo, erosão cortical e calcificações condroides.',
      rm: 'Lobulado, alto sinal T2 (matriz hialina), realce septal/periférico ("em arcos e anéis") + edema perilesional, dor clínica e capa cartilaginosa > 1,5–2,0 cm (se secundário a osteocondroma!).',
      ddx: 'Encondroma (sem dor, sem recorte endosteal > 2/3, sem edema ou massa de partes moles), infarto ósseo.'
    },
    {
      name: 'Osteocondroma (Exostose Osteocartilaginosa)',
      sys: 'MSK',
      findings: ['Variação anatômica / pseudolesão', 'Matriz condroide (arcos e anéis)'],
      rx: 'Tumor ósseo benigno mais comum: projeção óssea séssil ou pediculada na metáfise de ossos longos apontando PARA LONGE da articulação, com CONTINUIDADE OBRIGATÓRIA da cortical e da medular do osso hospedeiro!',
      usg: 'Mede com precisão a espessura da capa cartilaginosa hipoecoica e bursite adventicial.',
      tc: 'Confirma continuidade córtico-medular em regiões complexas (escápula, pelve, coluna).',
      rm: 'Mede a capa cartilaginosa hiperintensa em T2: em adultos (esqueleto maduro), capa > 1,5–2,0 cm alerta para transformação maligna em condrossarcoma secundário!',
      ddx: 'Osteossarcoma parosteal (NÃO tem continuidade medular!), exostose subungueal, miosite ossificante.'
    },
    {
      name: 'Displasia Fibrosa Óssea (Matriz em Vidro Fosco)',
      sys: 'MSK',
      findings: ['Vidro fosco', 'Espessamento cortical / hiperostose'],
      rx: 'Lesão intramedular expansiva bem delimitada com matriz homogênea em "VIDRO FOSCO", borda de esclerose espessa ("sinal do anel / rind sign") e deformidades clássicas (fêmur em "cajado de pastor", assimetria craniofacial — monostótica 75% ou poliostótica / McCune-Albright).',
      usg: 'Sem papel diagnóstico.',
      tc: 'Confirma matriz em vidro fosco e integridade cortical (essencial na base do crânio para avaliar canais ópticos!).',
      rm: 'Sinal intermediário/baixo T1, variável em T2 (frequentemente intermediário/baixo por fibrose; pode ter áreas císticas/COA secundário) e realce heterogêneo intenso (cuidado para não confundir com malignidade na RM — sempre correlacionar com RX/TC!).',
      ddx: 'Encondroma, fibroma não ossificante, doença de Paget, osteossarcoma de baixo grau.'
    },
    {
      name: 'Espondilite Anquilosante (Sacroileíte & Coluna em Bambu)',
      sys: 'MSK',
      findings: ['Edema da medula óssea', 'Espessamento cortical / hiperostose', 'Erosão articular / sinal da gaivota'],
      rx: 'Sacroileíte BILATERAL e SIMÉTRICA (erosões, pseudoalargamento, esclerose e anquilose) + quadratura vertebral ("cantos brilhantes" / lesão de Romanus) + sindesmófitos finos verticais formando a "coluna em bambu" e sinal da adaga (ossificação interespinhosa).',
      usg: 'Avalia entesite periférica (Aquiles, fáscia plantar).',
      tc: 'Detecta erosões sacroilíacas e fraturas transversas instáveis em "barra de giz" (trauma mínimo na coluna anquilosada!).',
      rm: 'Padrão-ouro para diagnóstico precoce (critérios ASAS): EDEMA DA MEDULA ÓSSEA subcondral (STIR) nas sacroilíacas (inflamação ativa) + erosões e metaplasia gordurosa (T1) nos cantos vertebrais.',
      ddx: 'DISH (hiperostose esquelética difusa — pontes ósseas espessas fluidas à direita, POUPA as sacroilíacas!), osteíte condensante do ilíaco, sacroileíte infecciosa (unilateral).'
    },
    {
      name: 'Artrite Reumatoide vs. Osteoartrite Erosiva (Sinal da Gaivota)',
      sys: 'MSK',
      findings: ['Erosão articular / sinal da gaivota', 'Cisto subcondral / geodo & osteófito', 'Derrame articular / Sinovite'],
      rx: 'ARTRITE REUMATOIDE: acometimento simétrico proximal (MCFs, IFPs, punhos — poupa IFDs!), osteopenia periarticular, estreitamento articular uniforme e EROSÕES MARGINAIS (sem osteófitos!). OSTEOARTRITE EROSIVA: acomete IFDs/IFPs em mulheres pós-menopausa com erosões CENTRAIS + osteófitos marginais = clássico "Sinal da Asa de Gaivota" ("gull-wing sign")!',
      usg: 'Doppler de potência detecta sinovite ativa (pannus hipervascular) e erosões precoces.',
      tc: 'Define erosões e subluxações cárpicas/atlantoaxiais.',
      rm: 'Detecta precocemente sinovite com realce, tenossinovite e osteíte (edema medular — preditor de erosão!).',
      ddx: 'Artrite psoriásica (distribuição em raio, proliferação óssea, IFDs, "lápis na xícara"), gota.'
    },
    {
      name: 'Gota Tofácea (Erosão em Saca-Bocado com Borda Pendente)',
      sys: 'MSK',
      findings: ['Erosão articular / sinal da gaivota', 'Calcificação distrófica / vascular'],
      rx: 'Acometimento assimétrico (clássico na 1ª MTF — podagra): erosões justarticulares bem delimitadas "em saca-bocado" com BORDA CORTICAL PENDENTE ("overhanging edge"), espaço articular e densidade óssea PRESERVADOS até fases tardias e nódulos densos de partes moles (tofos).',
      usg: 'SINAL DO DUPLO CONTORNO hiperecogênico na superfície da cartilagem hialina (depósito de urato monossódico) + tofos heterogêneos ("tempestade de neve").',
      tc: 'TC de Dupla Energia (DECT) colore especificamente os cristais de ácido úrico (verde) confirmando o diagnóstico sem punção!',
      rm: 'Tofos hipointensos T1, sinal variável T2 (frequentemente intermediário/baixo) com realce periférico.',
      ddx: 'Artrite reumatoide (osteopenia + perda precoce do espaço articular), pseudogota / CPPD (condrocalcinose).'
    },
    {
      name: 'Síndrome do Impacto Femoroacetabular (IFA — CAM & Pincer)',
      sys: 'MSK',
      findings: ['Cisto subcondral / geodo & osteófito', 'Edema da medula óssea'],
      rx: 'Tipo CAM (homens jovens atletas): proeminência óssea na junção cabeça-colo femoral anterossuperior ("deformidade em cabo de pistola", ângulo alfa > 55–60°). Tipo PINCER (mulheres meia-idade): sobrecobertura acetabular (coxa profunda, protrusão ou retroversão acetabular — "sinal do cruzamento").',
      usg: 'Limitado para avaliação labral/condral profunda.',
      tc: 'Mapeamento 3D da junção cabeça-colo, ângulo alfa e versão femoral/acetabular para planejamento artroscópico.',
      rm: 'Artro-RM / RM 3T: confirma ângulo alfa aumentado, cisto de herniação sinovial no colo femoral (pit), rotura do lábio acetabular anterossuperior e delaminação condral acetabular.',
      ddx: 'Displasia acetabular (subcobertura — ângulo de Wiberg < 20°), necrose avascular, artrose primária.'
    },

    // =========================================================================
    // 6. MAMA & GINECO (+5)
    // =========================================================================
    {
      name: 'Tumor Filoides da Mama',
      sys: 'Mama & Gineco',
      findings: ['Massa cística multiloculada', 'Pseudocápsula / efeito de massa sem invasão'],
      rx: 'Mamografia: massa volumosa (> 3–4 cm), oval/lobulada, hiperdensa e bem circunscrita, de crescimento rápido em mulheres 40–55 anos.',
      usg: 'Massa sólida lobulada bem delimitada, heterogênea, contendo FENDAS CÍSTICAS intralesionais (achado mais sugestivo em relação ao fibroadenoma!) e vascularização interna ao Doppler.',
      tc: 'Massa mamária volumosa hipervascular (útil para estadiamento torácico na variante maligna).',
      rm: 'Massa lobulada bem definida com fendas internas hiperintensas em T2, septos sem realce e realce heterogêneo rápido; requer excisão cirúrgica com margens amplas (biópsia por agulha grossa pode subestimar!).',
      ddx: 'Fibroadenoma gigante/juvenil (indistinguível apenas pela imagem em muitos casos), carcinoma medular/mucinoso.'
    },
    {
      name: 'Papiloma Intraductal Mamário',
      sys: 'Mama & Gineco',
      findings: ['Hiperemia / anel de fogo ao Doppler'],
      rx: 'Mamografia geralmente normal (pode mostrar ducto retroareolar dilatado ou pequeno nódulo circunscrito com microcalcificações grosseiras).',
      usg: 'Causa mais comum de descarga papilar sanguinolenta/serossanguinolenta: ducto subareolar dilatado contendo nódulo sólido mural intraductal com pedículo vascular característico ao Doppler colorido!',
      tc: 'Não aplicável.',
      rm: 'Ducto dilatado (frequentemente hiperintenso T1 por sangue) com pequeno foco/massa intraductal de realce rápido precoce.',
      ddx: 'Carcinoma ductal in situ (CDIS) / carcinoma papilífero, ectasia ductal com debris móveis (sem fluxo ao Doppler!).'
    },
    {
      name: 'Hidrossalpinge & Hematossalpinge (Sinal da Roda Dentada)',
      sys: 'Mama & Gineco',
      findings: ['Massa cística multiloculada', 'Hipersinal T1 (sem contraste)'],
      rx: 'Histerossalpingografia mostra tuba dilatada sem passagem de contraste para a cavidade peritoneal.',
      usg: 'Estrutura cística TUBULAR e tortuosa extraovariana (ovário normal identificado separado!) com septos INCOMPLETOS ("sinal da cintura") e dobras mucosas espessadas em corte axial ("sinal da roda dentada" / "cogwheel" na aguda; "colar de contas" na crônica).',
      tc: 'Estrutura tubular líquida pélvica anexial.',
      rm: 'Tuba dilatada em formato de "C" ou "S" com septos incompletos; na HEMATOSSALPINGE (endometriose/ectópica), conteúdo apresenta HIPERSINAL EM T1 Fat-Sat!',
      ddx: 'Cistoadenoma ovariano (septo completo dentro do ovário), abscesso tubo-ovariano, cisto paraovariano.'
    },
    {
      name: 'Síndrome dos Ovários Policísticos (SOP)',
      sys: 'Mama & Gineco',
      findings: ['Variação anatômica / pseudolesão'],
      rx: 'Não aplicável.',
      usg: 'Critério USG atual (Consenso Internacional — transdutor ≥ 8 MHz): ≥ 20 folículos antrais (2–9 mm) por ovário (ou volume ovariano ≥ 10 mL em pelo menos um ovário), frequentemente em distribuição periférica ("colar de pérolas") com estroma central hiperecogênico — sempre correlacionar com hiperandrogenismo e anovulação (Critérios de Rotterdam)!',
      tc: 'Ovários discretamente aumentados com múltiplos pequenos folículos periféricos.',
      rm: 'Múltiplos folículos periféricos hiperintensos em T2 com estroma central hipointenso abundante.',
      ddx: 'Ovários multifoliculares fisiológicos em adolescentes, hiperestimulação ovariana.'
    },
    {
      name: 'Rotura de Implante Mamário (Intracapsular "Linguine" vs. Extracapsular)',
      sys: 'Mama & Gineco',
      findings: ['Sinal do duplo contorno / duplo LCP'],
      rx: 'Mamografia detecta apenas rotura EXTRACAPSULAR (silicone livre denso nos tecidos/linfonodos axilares); baixa sensibilidade para intracapsular.',
      usg: 'Intracapsular: sinal da "escada" ("stepladder sign"). Extracapsular: clássico artefato em "TEMPESTADE DE NEVE" ("snowstorm") no parênquima mamário ou linfonodos axilares!',
      tc: 'Menor sensibilidade que a RM.',
      rm: 'Padrão-ouro (sequências específicas silicone-only / silicone-suppressed): ROTURA INTRACAPSULAR = "Sinal do Linguine" (linhas hipointensas onduladas da membrana colabada flutuando no silicone — mais específico!), "Sinal da Lágrima / Buraco de Fechadura" (rotura precoce). EXTRACAPSULAR = silicone livre fora da cápsula fibrosa.',
      ddx: 'Dobras radiais fisiológicas do implante (estendem-se até a periferia sem cruzar todo o implante — normais!).'
    },

    // =========================================================================
    // 7. PEDIATRIA (+5)
    // =========================================================================
    {
      name: 'Epifisiólise Proximal do Fêmur (SCFE — Linha de Klein)',
      sys: 'Pediatria',
      findings: ['Avulsão óssea / fragmento cortical', 'Edema da medula óssea'],
      rx: 'Incidência AP e rã (Lauenstein) em adolescente (10–15 anos, obeso): alargamento/borramento da fise, deslizamento posteromedial da epífise femoral ("sorvete caindo da casquinha") e SINAL DE TRETHOWAN (Linha de Klein tangente à borda superior do colo femoral NÃO intercepta a epífise lateral!).',
      usg: 'Detecta derrame articular e degrau metafisário-epifisário anterior.',
      tc: 'Quantifica ângulo de deslizamento e planejamento cirúrgico.',
      rm: 'Detecta forma pré-deslizamento ("pre-slip"): edema medular perifizário e alargamento da fise antes de qualquer alteração radiográfica!',
      ddx: 'Doença de Legg-Calvé-Perthes (criança mais nova 4–8 anos), sinovite transitória, artrite séptica.'
    },
    {
      name: 'Malformação Congênita das Vias Aéreas Pulmonares (CPAM / CCAM)',
      sys: 'Pediatria',
      findings: ['Massa cística multiloculada', 'Cistos pulmonares de paredes finas'],
      rx: 'Massa pulmonar multicística contendo ar (ou sólida/opaca nas primeiras horas de vida) podendo desviar o mediastino.',
      usg: 'Pré-natal: massa pulmonar hiperecogênica com macrocistos (Tipo 1) ou microcistos (Tipo 3) sem vaso nutridor sistêmico (diferente do sequestro!).',
      tc: 'Angio-TC define exatamente os cistos (Tipo 1 > 2 cm; Tipo 2 0,5–2 cm; Tipo 3 microcística), lobo acometido e exclui suprimento arterial sistêmico da aorta (ou confirma lesão híbrida CPAM + sequestro).',
      rm: 'RM fetal avalia volume pulmonar residual e razão CVR.',
      ddx: 'Hérnia diafragmática congênita (alças abdominais no tórax!), sequestro pulmonar (artéria sistêmica), enfisema lobar congênito.'
    },
    {
      name: 'Hérnia Diafragmática Congênita (Neonatal)',
      sys: 'Pediatria',
      findings: ['Desvio da linha média / Efeito de massa', 'Gás intralesional / Pneumatose'],
      rx: 'Recém-nascido com desconforto respiratório e abdome escavado: múltiplas imagens císticas/tubulares cheias de ar (alças intestinais) ocupando o hemitórax ESQUERDO (~85%, Bochdalek), desvio mediastinal contralateral, ponta da sonda nasogástrica no tórax e escassez de gás abdominal!',
      usg: 'Pré-natal identifica estômago/fígado no tórax e estima razão pulmão-cabeça (LHR).',
      tc: 'Reservada para casos tardios ou dúvidas diagnósticas.',
      rm: 'RM fetal quantifica volume pulmonar total observado/esperado e posição hepática (fator prognóstico).',
      ddx: 'CPAM (abdome com gás normal e sonda gástrica abaixo do diafragma!), eventração diafragmática.'
    },
    {
      name: 'Síndrome de Aspiração de Mecônio (SAM)',
      sys: 'Pediatria',
      findings: ['Consolidação com broncograma aéreo', 'Atenuação em mosaico / aprisionamento aéreo'],
      rx: 'Recém-nascido a termo ou pós-termo: pulmões HIPERINSUFLADOS (diferente da DMH que tem baixo volume!) com opacidades grosseiras nodulares/em placas bilaterais assimétricas ("aspecto em corda"), áreas focais de aprisionamento aéreo e alta incidência de pneumotórax/pneumomediastino!',
      usg: 'Consolidações subpleurais irregulares + linhas B confluentes.',
      tc: 'Não utilizada na rotina neonatal.',
      rm: 'Não aplicável.',
      ddx: 'Pneumonia neonatal, taquipneia transitória do RN (resolve em 48–72h), doença da membrana hialina (prematuro com pulmões hipoinsuflados).'
    },
    {
      name: 'Doença de Hirschsprung (Megacólon Agangliônico)',
      sys: 'Pediatria',
      findings: ['Espessamento parietal intestinal', 'Sinal do bico / saca-rolhas'],
      rx: 'Sinais de obstrução intestinal baixa no neonato (múltiplas alças dilatadas e ausência de gás no reto; atraso na eliminação de mecônio > 48h).',
      usg: 'Papel limitado.',
      tc: 'Enema opaco contrastado (sem preparo prévio!) é o exame-chave: zona de transição em funil entre o retossigmoide distal estreitado/espástico (agangliônico) e o cólon proximal dilatado, INVERSÃO DA RELAÇÃO RETO/SIGMOIDE (< 1,0!) e contrações "em dente de serra" no segmento agangliônico.',
      rm: 'Sem papel inicial; confirmação definitiva por biópsia retal.',
      ddx: 'Síndrome do tampão meconial, íleo meconial (fibrose cística), síndrome do cólon esquerdo pequeno.'
    },

    // =========================================================================
    // 8. GAMUTS & DIAGNÓSTICOS DIFERENCIAIS (+6)
    // =========================================================================
    {
      name: 'DDx: Pavimentação em Mosaico (Crazy-Paving no Tórax)',
      sys: 'Gamuts & DDx',
      findings: ['Pavimentação em mosaico (Crazy-paving)', 'Vidro fosco', 'Espessamento septal interlobular'],
      rx: 'Inespecífica (opacidades difusas ou focais).',
      usg: 'Não aplicável.',
      tc: 'Vidro fosco + espessamento septal interlobular/intralobular sobreposto. Principais causas: 1) INFECÇÃO (COVID-19, PJP, pneumonias virais/bacterianas — causa mais comum na prática!); 2) EDEMA pulmonar / SDRA; 3) HEMORRAGIA alveolar difusa; 4) PROTEINOSE alveolar pulmonar (PAP — clássico de prova!); 5) NEOPLASIA (adenocarcinoma mucinoso invasivo); 6) PNEUMONIA LIPOÍDICA e pneumonia em organização.',
      rm: 'Não aplicável.',
      ddx: 'Correlacionar sempre com tempo de evolução (agudo = infecção/edema/hemorragia vs. crônico = PAP/adenocarcinoma/lipoídica).'
    },
    {
      name: 'DDx: Sinal do Halo Invertido (Atol) na TC de Tórax',
      sys: 'Gamuts & DDx',
      findings: ['Sinal do halo invertido (Atol)', 'Vidro fosco'],
      rx: 'Não caracteriza o sinal.',
      usg: 'Não aplicável.',
      tc: 'Área central de vidro fosco circundada por anel completo ou incompleto de consolidação: 1) NÃO INFECCIOSAS: Pneumonia em organização (COP — mais clássica!), infarto pulmonar (periférico triangular com reticulado interno), sarcoidose (parede nodular), radioterapia; 2) INFECCIOSAS: Mucormicose (imunossuprimido grave — parede espessa > 1 cm + derrame!), Tuberculose, Paracoccidioidomicose e COVID-19 em resolução.',
      rm: 'Não aplicável.',
      ddx: 'Em imunossuprimido neutropênico febril, Halo Invertido = pensar IMEDIATAMENTE em Mucormicose invasiva!'
    },
    {
      name: 'DDx: Lesões da Região Selar / Suprasselar (SATCHMO)',
      sys: 'Gamuts & DDx',
      findings: ['Cisto com nódulo mural', 'Hipersinal T1 (sem contraste)', 'Cauda dural'],
      rx: 'Aumento ou erosão da sela túrcica.',
      usg: 'Não aplicável.',
      tc: 'Define calcificações (craniofaringioma/meningioma/aneurisma) e erosão óssea.',
      rm: 'Mnemônico SATCHMO: S = Sarcoidose / Selar (Macroadenoma hipofisário — mais comum em adultos, "boneco de neve", raramente calcifica!); A = Aneurisma (ACI supraclinoidea — flow-void!); T = Teratoma / Germinoma; C = Craniofaringioma (cístico + calcificado + realce); H = Hamartoma hipotalâmico / Histiocitose; M = Meningioma (cauda dural + hiperostose) / Metástase; O = Glioma do nervo/quiasma Óptico (NF1) & Cisto de Rathke (sem realce sólido).',
      ddx: 'Sempre checar flow-void / angio antes de biopsiar qualquer massa selar para excluir aneurisma!'
    },
    {
      name: 'DDx: Calcificações Intracranianas (Fisiológicas vs. Patológicas)',
      sys: 'Gamuts & DDx',
      findings: ['Calcificações periventriculares / parenquimatosas', 'Calcificação distrófica / vascular'],
      rx: 'Visualização limitada.',
      usg: 'Focos hiperecogênicos com sombra em neonatos.',
      tc: 'FISIOLÓGICAS: pineal (normal > 6 anos; patológica se > 1 cm), habênula, plexos coroides, foice/tentório, ligamentos petroclinoides e globos pálidos (idosos). PATOLÓGICAS: 1) Infecções TORCH (CMV = periventricular; Toxoplasmose = difusa/núcleos da base; Neurocisticercose = puntiformes corticais); 2) Tumores (Oligodendroglioma = giriforme cortical, Craniofaringioma, Meningioma, Ependimoma); 3) Vasculares (MAV, cavernoma, Sturge-Weber = "trilho de trem" cortical); 4) Metabólicas (Doença de Fahr = núcleos da base/tálamo/denteados simétricos).',
      rm: 'SWI com imagem de fase diferencia cálcio (diamagnético) de sangue (paramagnético)!',
      ddx: 'Sempre comparar localização, simetria e idade do paciente.'
    },
    {
      name: 'DDx: Lesões Císticas do Pâncreas (Regra Prática)',
      sys: 'Gamuts & DDx',
      findings: ['Massa cística multiloculada', 'Cicatriz central', 'Dilatação de vias biliares / ureter'],
      rx: 'Não aplicável.',
      usg: 'Triagem inicial; caracterização exige TC/RM-CPRM.',
      tc: '1) PSEUDOCISTO: história de pancreatite, parede uniforme, sem septos/nódulos; 2) CISTOADENOMA SEROSO ("avó" ~65F): microcistos em favo de mel + cicatriz central calcificada, NÃO comunica com Wirsung (benigno!); 3) NEOPLASIA MUCINOSA ("mãe" ~45F): corpo/cauda, macrocistos + calcificação periférica, NÃO comunica com Wirsung (potencial maligno!); 4) IPMN ("avô" ~65M): COMUNICA COM O WIRSUNG! (ducto principal > 10 mm ou nódulo mural com realce = alto risco!); 5) FRANTZ ("filha" ~25F): sólido-cístico encapsulado com hemorragia T1.',
      rm: 'CPRM é o padrão-ouro para provar comunicação com o ducto pancreático (IPMN) e detectar nódulos murais com realce.',
      ddx: 'TNE pancreático cístico (anel hipervascular!), linfangioma, cisto linfoepitelial.'
    },
    {
      name: 'DDx: Lesões Ósseas Epifisárias / Subarticulares',
      sys: 'Gamuts & DDx',
      findings: ['Lesão lítica / destruição cortical', 'Cisto subcondral / geodo & osteófito', 'Edema da medula óssea'],
      rx: 'Lista curta e poderosa (depende da IDADE / FISE): 1) FISE ABERTA (criança/adolescente): Condroblastoma (edema medular acentuado na RM + calcificações condroides!), Osteomielite / Abscesso de Brodie, Displasia epifisária; 2) FISE FECHADA (adulto 20–40 anos): Tumor de Células Gigantes — TCG (lítica excêntrica, sem halo esclerótico, toca a placa subcondral!), Cisto subcondral (geodo em artrose); 3) ADULTO > 40 ANOS: Metástase, Mieloma, Condrossarcoma de células claras e Infarto/NAV.',
      usg: 'Sem papel diagnóstico.',
      tc: 'Avalia matriz condroide (condroblastoma) e integridade da placa subcondral (TCG).',
      rm: 'Condroblastoma causa edema medular desproporcional ("flare"); TCG mostra áreas císticas/níveis líquido-líquido (COA secundário).',
      ddx: 'Idade + estado da fise resolvem quase toda lesão epifisária!'
    },

    // =========================================================================
    // 4. EXPANSÃO V6 — GAMUTS & DDx (+14)
    // =========================================================================
    {
      name: 'DDx: Nódulos Pulmonares na TCAR (Centrolobular vs. Perilinfático vs. Aleatório)',
      sys: 'Gamuts & DDx',
      findings: ['Árvore em brotamento', 'Espessamento septal interlobular', 'Linfonodomegalia hilar/mediastinal'],
      rx: 'Baixa sensibilidade para definir distribuição no lóbulo secundário.',
      usg: 'Não aplicável.',
      tc: '1) PERILINFÁTICO (toca fissuras/pleura/septos): Sarcoidose, Silicose, Linfangite carcinomatosa; 2) ALEATÓRIO (uniforme tocando pleura): Metástases hematogênicas, TB miliar, micoses disseminadas; 3) CENTROLOBULAR (POUPA a pleura em ~5–10 mm): com árvore em brotamento = infecção endobrônquica (TB/bronquiolite/NTM); em vidro fosco mal definido = Pneumonite de hipersensibilidade (PH) ou bronquiolite respiratória (RB-ILD).',
      rm: 'Não aplicável.',
      ddx: 'Passo 1 obrigatório na TCAR: checar se há nódulos NA FISSURA/PLEURA (se NÃO toca a pleura = centrolobular!).',
      report: 'Achado: Múltiplos micronódulos pulmonares de distribuição [centrolobular / perilinfática / aleatória] na TCAR.\nImpressão: Padrão micronodular favorecendo [processo inflamatório/infeccioso de pequenas vias aéreas / sarcoidose ou linfangite / disseminação hematogênica (miliar ou metastática)], correlacionar clinicamente.'
    },
    {
      name: 'DDx: Massas do Mediastino Médio e Posterior (ITMIG)',
      sys: 'Gamuts & DDx',
      findings: ['Linfonodomegalia hilar/mediastinal', 'T2 muito hiperintenso'],
      rx: 'Sinal da sobreposição hilar, sinal cervicotorácico e deslocamento das linhas paravertebrais/paraesofágicas.',
      usg: 'Ecoendoscopia avalia lesões paraesofágicas e subcarinais.',
      tc: 'VISCERAL (Médio): linfonodomegalias (linfoma, metástase, sarcoidose, TB), cistos de duplicação (broncogênico — carina, líquido/hiperdenso sem realce; esofágico), lesões esofágicas e aneurismas aórticos. PARAVERTEBRAL (Posterior): 70–80% são TUMORES NEUROGÊNICOS (criança = neuroblastoma/ganglioneuroblastoma; adulto = schwannoma/neurofibroma com alargamento foraminal!), hematopoiese extramedular (anemia hemolítica crônica), meningocele lateral e abscesso paravertebral.',
      rm: 'Padrão-ouro para tumores neurogênicos (extensão intraespinal em "ampulheta") e cistos de duplicação (T2 muito alto sem realce).',
      ddx: 'Mediastino médio = linfonodo/cisto/vaso/esôfago; posterior = tumor neurogênico / hematopoiese extramedular.',
      report: 'Impressão: Lesão expansiva no compartimento mediastinal [visceral (médio) / paravertebral (posterior)]; considerar entre os principais diferenciais [linfonodomegalia ou cisto de duplicação / lesão de origem neurogênica].'
    },
    {
      name: 'DDx: Lesões do Corpo Caloso (Esplênio / Boomerang & Corpo)',
      sys: 'Gamuts & DDx',
      findings: ['Restrição à difusão (DWI)', 'Desvio da linha média / Efeito de massa'],
      rx: 'Não aplicável.',
      usg: 'USTF avalia agenesia/disgenesia calosa em neonatos.',
      tc: 'Massa em "asa de borboleta" (GBM/linfoma) ou hipodensidade no esplênio.',
      rm: '1) MASSA CRUZANDO O CORPO CALOSO ("borboleta"): Glioblastoma (necrose + realce anelar) vs. Linfoma primário (DWI restrita + realce homogêneo) vs. Desmielinização tumefativa; 2) LESÃO FOCAL NO ESPLÊNIO COM RESTRIÇÃO REVERSÍVEL (CLOCC / "Sinal do Boomerang"): retirada de anticonvulsivantes, infecção viral, hipoglicemia, epilepsia; 3) OUTRAS: Esclerose Múltipla (dedos de Dawson na interface calososeptal), Síndrome de Susac ("bolas de neve" centrais no corpo caloso), LAD (trauma no esplênio com micro-hemorragia SWI) e Marchiafava-Bignami (alcoolismo).',
      ddx: 'Diferenciar lesão expansiva (GBM/linfoma) de lesão citotóxica transitória do esplênio (CLOCC — sem realce e regressão em semanas!).',
      report: 'Achado: Alteração de sinal envolvendo o [joelho/corpo/esplênio] do corpo caloso, [com/sem] restrição à difusão e efeito expansivo.\nImpressão: Correlacionar com quadro clínico para diferenciar [lesão citotóxica do esplênio (CLOCC) / doença desmielinizante / lesão axonal difusa / processo neoplásico infiltrativo].'
    },
    {
      name: 'DDx: Lesões Bilaterais dos Núcleos da Base (T1/T2/DWI)',
      sys: 'Gamuts & DDx',
      findings: ['Hipersinal T2/FLAIR em núcleos da base', 'Hipersinal T1 (sem contraste)', 'Restrição à difusão (DWI)'],
      rx: 'Não aplicável.',
      usg: 'Não aplicável.',
      tc: 'Hipodensidade simétrica (intoxicação CO/metanol/hipóxia) ou hiperdensidade simétrica (calcificação de Fahr/hipoparatireoidismo).',
      rm: '1) HIPERSINAL T1 BILATERAL: Encefalopatia hepática (manganês nos globos pálidos!), nutrição parenteral, hiperglicemia não cetótica (estriado unilateral/bilateral); 2) HIPERSINAL T2/DWI SIMÉTRICO AGUDO: Encefalopatia hipóxico-isquêmica, hipoglicemia grave, intoxicação por CO (globos pálidos!), metanol (putâmens com hemorragia!), trombose venosa cerebral profunda (tálamos bilaterais!), encefalite viral (flavivírus) e Doença de Creutzfeldt-Jakob (estriado + tálamo); 3) CRÔNICAS/METABÓLICAS: Doença de Wilson ("face do panda gigante" no mesencéfalo) e Leigh.',
      ddx: 'Checar glicemia, função hepática, história de hipóxia/intoxicação e venografia cerebral profunda.',
      report: 'Achado: Alteração de sinal simétrica comprometendo [globos pálidos / estriado / tálamos] bilateralmente em [T1 / T2-FLAIR / DWI].\nImpressão: Padrão inespecífico sugerindo etiologia tóxico-metabólica, hipóxico-isquêmica ou vascular venosa profunda; correlacionar com exames laboratoriais e história clínica.'
    },
    {
      name: 'DDx: Lesões Císticas Renais & Massas Renais Sólidas (Bosniak / ccLS)',
      sys: 'Gamuts & DDx',
      findings: ['Massa cística multiloculada', 'Gordura macroscópica', 'Washout'],
      rx: 'Não aplicável.',
      usg: 'Diferencia cisto simples anecoico (Bosniak I) de lesão complexa/sólida.',
      tc: 'CÍSTICAS: aplicar Bosniak 2019 (I/II benigno; IIF acompanhar; III/IV alto risco). SÓLIDAS: 1) GORDURA MACROSCÓPICA = Angiomiolipoma (AML clássico); 2) HIPERVASCULAR COM WASHOUT = CCR de células claras (mais comum ~75%) vs. Oncocitoma (cicatriz central/SEI); 3) HIPOVASCULAR HOMOGÊNEO = CCR papilar (T2 escuro!) vs. Linfoma / Metástase; 4) INFILTRATIVO SEM DISTORCER CONTORNO = Carcinoma urotelial / Pielonefrite / Linfoma.',
      rm: 'ccLS v2.0 estratifica probabilidade de CCR células claras (T2 alto + realce intenso + gordura microscópica = ccLS 5; T2 escuro + realce leve = papilar, ccLS 1; T2 escuro + realce intenso + DWI restrita = AML pobre em gordura, ccLS 2).',
      ddx: 'Sempre checar gordura macroscópica antes de chamar qualquer massa renal sólida de CCR!',
      report: 'Achado: Lesão renal [cística / sólida] no [polo/terço] do rim [direito/esquerdo], medindo [ ] cm, com comportamento de realce [ ].\nImpressão: Correlacionar com classificação [Bosniak 2019 / ccLS v2.0] para definição de conduta urológica.'
    },
    {
      name: 'DDx: Lesões Esplênicas Focais (Císticas vs. Sólidas)',
      sys: 'Gamuts & DDx',
      findings: ['T2 muito hiperintenso', 'Realce tardio / progressivo'],
      rx: 'Não aplicável.',
      usg: 'Cisto simples anecoico vs. hemangioma hiperecoico vs. lesões hipoecoicas múltiplas (linfoma/metástase/abscesso).',
      tc: 'CÍSTICAS: Cisto epitelial verdadeiro vs. Pseudocisto pós-traumático (parede calcificada) vs. Abscesso/Hidático vs. Linfangioma. SÓLIDAS BENIGNAS: Hemangioma (mais comum; realce progressivo), Hamartoma (isoatenuante com realce tardio), SANT ("roda de raios" hipointensa em T2!). MALIGNAS: Linfoma (mais comum maligna: esplenomegalia + nódulos hipovasculares + linfonodomegalias), Metástases (melanoma/mama/pulmão/ovário) e Angiossarcoma (raro, hemorrágico).',
      rm: 'Cisto (T2 brilhante sem realce); Hemangioma (T2 alto + realce centrípeto); SANT (hipossinal T2 + realce radial em "raios").',
      ddx: 'Em paciente sem neoplasia/imunossupressão com lesão incidental < 1 cm bem definida, maioria é benigna (cisto/hemangioma).',
      report: 'Achado: Lesão esplênica focal medindo [ ] cm, de aspecto [cístico simples / sólido com realce progressivo / hipovascular].\nImpressão: Aspecto favorecendo [cisto esplênico benigno / hemangioma / lesão indeterminada — correlacionar com contexto oncológico ou infeccioso].'
    },
    {
      name: 'DDx: Massas Adrenais Bilaterais',
      sys: 'Gamuts & DDx',
      findings: ['Queda de sinal out-of-phase', 'Hemorragia / Hiperatenuação aguda', 'Washout'],
      rx: 'Calcificações adrenais bilaterais sugerem TB/histoplasmose ou hemorragia prévia.',
      usg: 'Útil em neonatos (hemorragia adrenal bilateral).',
      tc: 'Principais causas bilaterais: 1) METÁSTASES (pulmão, mama, melanoma, rim — causa maligna mais comum!); 2) ADENOMAS BILATERAIS / Hiperplasia macronodular (≤ 10 UH pré ou washout positivo); 3) LINFOMA (massas volumosas homogêneas preservando formato adreniforme); 4) HEMORRAGIA ADRENAL BILATERAL (sepse/Waterhouse-Friderichsen, anticoagulação, SAF — hiperdensa 50–90 UH sem realce!); 5) INFECÇÕES GRANULOMATOSAS (TB, histoplasmose, paracoccidioidomicose — necrose + calcificação); 6) FEOCROMOCITOMA BILATERAL (NEM 2, VHL, NF1).',
      rm: 'Chemical shift confirma adenoma (queda Out-of-Phase); T1 brilhante sem realce na subtração confirma hemorragia; T2 muito alto ("lâmpada") alerta para feocromocitoma.',
      ddx: 'Metástases, adenomas, linfoma, hemorragia, infecção granulomatosa (TB/fungos) e feocromocitoma sindrômico.',
      report: 'Achado: Aumento/massas adrenais bilaterais medindo [ ] cm à direita e [ ] cm à esquerda, com atenuação pré-contraste de [ ] UH.\nImpressão: Considerar entre os diagnósticos diferenciais [adenomas bilaterais / implantes secundários / processo granulomatoso / linfoma / hemorragia adrenal], conforme contexto clínico.'
    },
    {
      name: 'DDx: Tumores da Fossa Posterior na Infância (Meduloblastoma, Pilocítico, Ependimoma)',
      sys: 'Gamuts & DDx',
      findings: ['Cisto com nódulo mural', 'Restrição à difusão (DWI)', 'Dilatação ventricular / hidrocefalia'],
      rx: 'Não aplicável.',
      usg: 'Não aplicável após fechamento das fontanelas.',
      tc: 'Hiperdensidade pré-contraste = Meduloblastoma (alta celularidade!); Cisto + nódulo = Astrocitoma pilocítico; Calcificações (50%) no IV ventrículo = Ependimoma.',
      rm: 'Tríade clássica pediátrica: 1) ASTROCITOMA PILOCÍTICO: hemisfério cerebelar/verme, cisto + nódulo mural com intenso realce, SEM restrição na DWI (ADC ALTO!); 2) MEDULOBLASTOMA: linha média/teto do IV ventrículo, hiperdenso na TC, RESTRIÇÃO MARCADA na DWI (ADC MUITO BAIXO!) — pesquisar disseminação liquórica ("drop mets" na coluna!); 3) EPENDIMOMA: assoalho do IV ventrículo, tumor "plástico" que se espreme pelos forames de Luschka e Magendie, calcificações/hemorragia; 4) GLIOMA DIFUSO DE PONTE (DIPG): alarga a ponte englobando a artéria basilar.',
      ddx: 'Chave rápida na DWI/ADC: ADC baixo + linha média = Meduloblastoma; ADC alto + cisto/nódulo = Pilocítico; Espreme pelos forames = Ependimoma.',
      report: 'Impressão: Lesão expansiva na fossa posterior determinando hidrocefalia obstrutiva; pela localização e comportamento na difusão, considerar principalmente [astrocitoma pilocítico / meduloblastoma / ependimoma], recomendando-se complemento com RM de neuroeixo completo.'
    },
    {
      name: 'DDx: Lesões Ósseas Escleróticas / Blásticas (Múltiplas vs. Solitárias)',
      sys: 'Gamuts & DDx',
      findings: ['Espessamento cortical / hiperostose'],
      rx: 'SOLITÁRIA: Ilha óssea / Enostose (margens espiculadas em "pincel" acompanhando trabéculas, < 2 cm, sem dor/captura cintilográfica!), Osteoma, Osteoma osteoide (nidus central!), Osteossarcoma, Infarto ósseo. MÚLTIPLAS: 1) METÁSTASES BLÁSTICAS (próstata, mama, carcinoide, linfoma, meduloblastoma); 2) OSTEOPOIQUILOSE (múltiplas ilhas ósseas simétricas periarticulares — benigna "don\'t touch"!); 3) ESCLEROSE TUBEROSA; 4) MASTOCITOSE / MIELOFIBROSE / DOENÇA DE PAGET (osso expandido + cortical espessa!).',
      usg: 'Não aplicável.',
      tc: 'Atenuação média ≥ 885 UH (ou máx ≥ 1.060 UH) na TC favorece fortemente Enostose benigna sobre metástase blástica!',
      rm: 'Enostose = hipossinal acentuado em T1 e T2 sem halo de edema; metástase blástica frequentemente exibe halo hiperintenso em T2/STIR ("halo sign") e realce.',
      ddx: 'Ilha óssea (enostose) vs. Metástase blástica (próstata/mama) vs. Osteopoiquilose vs. Doença de Paget.',
      report: 'Achado: Lesão(ões) óssea(s) esclerótica(s) [bem delimitada(s) com margens em pincel e alta atenuação / heterogênea(s)] localizada(s) em [ ].\nImpressão: Aspecto favorecendo [enostose (ilha óssea) / implante(s) osteoblástico(s) — correlacionar com neoplasia primária e cintilografia/RM].'
    },
    {
      name: 'DDx: Reação Periosteal (Benigna Contínua vs. Agressiva Interrompida)',
      sys: 'Gamuts & DDx',
      findings: ['Reação periosteal agressiva', 'Espessamento cortical / hiperostose'],
      rx: 'NÃO AGRESSIVA (crescimento lento): Sólida espessa e ondulada contínua (osteoma osteoide, calo de fratura, osteomielite crônica, osteoartropatia hipertrófica). AGRESSIVA (crescimento rápido): 1) LAMELADA ("casca de cebola"): Sarcoma de Ewing, osteomielite aguda, histiocitose (LCH); 2) ESPICULADA ("raios de sol" / "cabelos em pé"): Osteossarcoma, Ewing, metástase; 3) TRIÂNGULO DE CODMAN (elevação focal interrompida): Osteossarcoma, osteomielite agressiva, hematoma subperiosteal.',
      usg: 'Pode identificar elevação periosteal e coleção subperiosteal em crianças.',
      tc: 'Melhor definição de calcificação da matriz e interrupção cortical.',
      rm: 'Avalia extensão intramedular ("skip lesions") e invasão do compartimento neurovascular.',
      ddx: 'Lembrar: reação periosteal agressiva significa VELOCIDADE de crescimento (não apenas malignidade — osteomielite aguda e LCH também simulam tumor!).',
      report: 'Achado: Reação periosteal de padrão [sólido contínuo (não agressivo) / lamelado em casca de cebola / espiculado em raios de sol / triângulo de Codman] no [osso].\nImpressão: Achado indicando processo de [evolução lenta / comportamento agressivo], recomendando-se complemento com RM.'
    },
    {
      name: 'DDx: Massas Retroperitoneais Primárias (Sinal do Bico / Órgão Fantasma)',
      sys: 'Gamuts & DDx',
      findings: ['Gordura macroscópica', 'Pseudocápsula / efeito de massa sem invasão'],
      rx: 'Apagamento da linha do psoas.',
      usg: 'Detecta massa profunda, mas TC/RM definem compartimento e órgão de origem.',
      tc: 'Regra para definir origem: "Sinal do bico/garra" = nasce NO órgão; "Órgão embutido" = nasce NO órgão; "Órgão deslocado" = massa retroperitoneal primária! Principais: 1) LIPOSSARCOMA (massa volumosa com gordura + septos espessos/componentes sólidos — mais comum sarcoma retroperitoneal!); 2) LEIOMIOSSARCOMA (necrótico, frequentemente nasce da VCI!); 3) LINFOMA (engloba aorta/VCI deslocando-os da coluna — "floating aorta"); 4) SCHWANNOMA / PARAGANGLIOMA (hipervascular na bifurcação/órgão de Zuckerkandl); 5) FIBROSE RETROPERITONEAL (placa periaórtica que puxa ureteres medialmente).',
      rm: 'Identifica gordura macroscópica/microscópica (lipossarcoma), invasão da parede da VCI e relação com raízes nervosas.',
      ddx: 'Lipossarcoma, leiomiossarcoma, linfoma, schwannoma, paraganglioma e metástase linfonodal (testículo!).',
      report: 'Achado: Volumosa massa retroperitoneal medindo [ ] cm, deslocando [órgãos adjacentes], apresentando [componente adiposo / necrose central / englobamento vascular].\nImpressão: Achados sugestivos de neoplasia retroperitoneal primária (considerar [lipossarcoma / leiomiossarcoma / doença linfoproliferativa / tumor neurogênico]).'
    },
    {
      name: 'DDx: Espessamento Parietal Intestinal (Benigno Estratificado vs. Neoplásico)',
      sys: 'Gamuts & DDx',
      findings: ['Espessamento parietal intestinal', 'Sinal do alvo / halo'],
      rx: 'Sinal das impressões digitais ("thumbprinting") na colite isquêmica/infecciosa.',
      usg: 'Avalia estratificação das camadas parietais e hiperemia ao Doppler.',
      tc: 'BENIGNO (inflamatório / infeccioso / isquêmico): segmento LONGO (> 10 cm), espessamento SIMÉTRICO circunferencial (< 1,5 cm), realce ESTRATIFICADO em "alvo/duplo halo" (mucosa realçando + submucosa edematosa escura!), ingurgitamento dos vasos retos ("sinal do pente"). NEOPLÁSICO (adenocarcinoma): segmento CURTO (< 5 cm), espessamento ASSIMÉTRICO/excêntrico (> 2 cm), perda da estratificação (realce heterogêneo), "ombros" abruptos ("maçã mordida") e linfonodos regionais. EXCEÇÃO: Linfoma intestinal pode ser longo, espesso e gerar dilatação aneurismática SEM obstruir!',
      rm: 'Entero-RM diferencia inflamação ativa (DWI↑ + realce mucoso) de fibrose crônica.',
      ddx: 'Doença inflamatória intestinal (Crohn/RCU), colite infecciosa/pseudomembranosa, colite isquêmica, adenocarcinoma e linfoma.',
      report: 'Achado: Espessamento parietal [simétrico estratificado de longo segmento / assimétrico focal de segmento curto] envolvendo [segmento intestinal], associado a [densificação adiposa / linfonodomegalias].\nImpressão: Padrão favorecendo processo [inflamatório/infeccioso ou isquêmico / neoplásico primário — indicar correlação endoscópica].'
    },
    {
      name: 'DDx: Realce Leptomeníngeo vs. Paquimeníngeo (Dural)',
      sys: 'Gamuts & DDx',
      findings: ['Realce leptomeníngeo / paquimeníngeo', 'Cauda dural'],
      rx: 'Não aplicável.',
      usg: 'Não aplicável.',
      tc: 'Sensibilidade baixa; pode mostrar realce cisternal basal na meningite tuberculosa.',
      rm: '1) PAQUIMENÍNGEO (Dural — segue tábua interna, foice e tentório, NÃO entra nos sulcos!): Hipotensão liquórica espontânea (difuso liso + "sagging"!), pós-craniotomia/punção lombar, metástases durais (mama/próstata), meningioma em placa, neurosarcoidose, doença relacionada a IgG4 e paquimeningite hipertrófica; 2) LEPTOMENÍNGEO (Pial/Aracnoide — INSINUA-SE NO FUNDO DOS SULCOS E CISTERNAS!): Meningite infecciosa (bacteriana = convexidades; TB/fúngica = cisternas da base!), carcinomatose meníngea ("sugar coating"), linfoma/leucemia e neurosarcoidose.',
      ddx: 'Diferenciar pela anatomia: entra no fundo dos sulcos = Leptomeníngeo; contorna a calota/foice sem entrar nos sulcos = Paquimeníngeo.',
      report: 'Achado: Espessamento e realce [paquimeníngeo difuso liso / leptomeníngeo sulcal e cisternal] após administração de gadolínio.\nImpressão: Considerar entre os diagnósticos diferenciais [hipotensão liquórica / metástase dural / meningite infecciosa ou carcinomatose leptomeníngea], correlacionar com clínica e análise liquórica.'
    },
    {
      name: 'DDx: Causas de Pneumoperitônio Benigno vs. Cirúrgico',
      sys: 'Gamuts & DDx',
      findings: ['Pneumoperitônio / Gás livre', 'Gás intralesional / Pneumatose'],
      rx: 'Crescente aéreo subdiafragmático em ortostase; em decúbito dorsal buscar sinal de Rigler (ambas as faces da parede da alça visíveis) e sinal do ligamento falciforme.',
      usg: 'Reverberação gasosa anterior ao fígado que se move com decúbito.',
      tc: 'Padrão-ouro (detecta até 1–2 mL de gás na janela de pulmão!). CIRÚRGICO (~90%): úlcera péptica perfurada (gás supramesocólico + líquido), diverticulite perfurada (QIE), apendicite/neoplasia perfurada, isquemia/trauma. NÃO CIRÚRGICO (~10% — "pneumoperitônio benigno"): pós-operatório abdominal recente (normal até ~5–7 dias, devendo REDUZIR em controles!), pós-colonoscopia/PEG, diálise peritoneal, ventilação mecânica/barotrauma (pneumomediastino dissecando) e pneumatose cistoide benigna.',
      rm: 'Não aplicável na urgência.',
      ddx: 'Pseudopneumoperitônio: Sinal de Chilaiditi (interposição do cólon entre fígado e diafragma!), gordura subdiafragmática e atelectasia linear basal.',
      report: 'Achado: Presença de [pequena/moderada/volumosa] quantidade de gás livre na cavidade peritoneal (pneumoperitônio), predominando em [topografia], [associado/não associado] a líquido livre e foco de perfuração.\nImpressão: Pneumoperitônio — correlacionar imediatamente com quadro clínico e antecedente cirúrgico/procedimento recente para afastar perfuração de víscera oca.'
    },

    // =========================================================================
    // 5. EXPANSÃO V6 — MAMA & GINECO (+12)
    // =========================================================================
    {
      name: 'Cicatriz Radial / Lesão Esclerosante Complexa',
      sys: 'Mama & Gineco',
      findings: ['Retração / redução volumétrica'],
      rx: 'Mamografia / DBT: distorção arquitetural com centro radiolucente ("estrela negra") e longas espículas finas, frequentemente visível em apenas uma incidência e sem massa densa central proporcional (BI-RADS 4 — requer biópsia!).',
      usg: 'Área hipoecoica mal definida com distorção arquitetural e sombra acústica posterior (frequentemente sutil).',
      tc: 'Sem papel diagnóstico.',
      rm: 'Aparência variável: desde ausência de realce (alto valor preditivo negativo para malignidade associada) até realce focal/não-massa simulando carcinoma.',
      ddx: 'Carcinoma ductal invasivo (espiculado com centro denso — "estrela branca"), carcinoma tubular, cicatriz pós-cirúrgica.',
      report: 'Achado: Área de distorção arquitetural na mama [ ], [quadrante], medindo [ ] cm, com centro relativamente radiolucente.\nImpressão: Achado suspeito (BI-RADS 4) — entre os diferenciais incluem-se cicatriz radial/lesão esclerosante complexa e neoplasia mamária invasiva; indicada avaliação histopatológica.'
    },
    {
      name: 'Adenose Esclerosante & Calcificações Mamárias Suspeitas (CDIS)',
      sys: 'Mama & Gineco',
      findings: ['Calcificação distrófica / vascular'],
      rx: 'Mamografia (padrão-ouro): CDIS manifesta-se em ~75–85% por microcalcificações pleomórficas finas, lineares finas ou lineares ramificadas em distribuição SEGMENTAR ou LINEAR (BI-RADS 4B–4C/5); adenose esclerosante produz microcalcificações amorfas agrupadas ou distorção simulando neoplasia.',
      usg: 'Pode mostrar realce ductal, microcalcificações em fundo hipoecoico ou lesão não-massa (descritor BI-RADS v2025!).',
      tc: 'Sem papel diagnóstico.',
      rm: 'CDIS apresenta classicamente realce não-massa (NME) de distribuição SEGMENTAR ou LINEAR com padrão interno em "pedras de calçamento" (clustered ring / clumped).',
      ddx: 'Hiperplasia ductal atípica, alterações fibrocísticas (leite de cálcio em xícara de chá), carcinoma ductal invasivo.',
      report: 'Achado: Agrupamento de microcalcificações [amorfas / pleomórficas finas / lineares ramificadas] com distribuição [agrupada / linear / segmentar] na mama [ ], [quadrante].\nImpressão: Achado suspeito (BI-RADS [4A/4B/4C]) — indicada biópsia percutânea estereotáxica (mamotomia) para afastar carcinoma ductal in situ (CDIS).'
    },
    {
      name: 'Linfonodo Intramamário (Benigno vs. Suspeito)',
      sys: 'Mama & Gineco',
      findings: ['Gordura macroscópica'],
      rx: 'Mamografia: nódulo ovalado/reniforme circunscrito (< 1 cm), típico no quadrante superolateral (QSL), contendo hilo adiposo central radiolucente ("aspecto em feijão" — BI-RADS 2 quando típico!).',
      usg: 'Nódulo ovalado circunscrito com córtex fino hipoecoico uniforme (< 3 mm) e hilo gorduroso central hiperecogênico com vascularização hilar ao Doppler.',
      tc: 'Pequeno linfonodo oval com centro gorduroso no QSL/prolongamento axilar.',
      rm: 'Sinal de gordura no hilo em T1 sem saturação, T2 hiperintenso, realce precoce intenso com washout (cuidado: linfonodo normal tem curva tipo III — avaliar morfologia!).',
      ddx: 'Fibroadenoma, cisto complicado, metástase linfonodal (córtex espessado ≥ 3 mm, abaulamento focal ou perda do hilo gorduroso!).',
      report: 'Achado: Imagem nodular ovalada circunscrita no quadrante superolateral da mama [ ], medindo [ ] mm, com hilo adiposo central preservado.\nImpressão: Aspecto típico de linfonodo intramamário benigno (BI-RADS 2).'
    },
    {
      name: 'Cistoadenoma Seroso vs. Mucinoso Ovariano ("Vitral")',
      sys: 'Mama & Gineco',
      findings: ['Massa cística multiloculada', 'T2 muito hiperintenso', 'Hipersinal T1 (sem contraste)'],
      rx: 'Não aplicável.',
      usg: 'SEROSO: cisto unilocular simples de paredes finas (geralmente < 10 cm, frequentemente bilateral). MUCINOSO: grande massa multiloculada (> 10 cm, geralmente unilateral) com dezenas de lóculos de ecogenicidades diferentes e ecos finos móveis ("vidro moído" variável), sem projeções papilares sólidas.',
      tc: 'Múltiplos lóculos com atenuações diferentes ("efeito vitral" no mucinoso), sem nódulos murais sólidos.',
      rm: 'CISTOADENOMA MUCINOSO clássico: "aspecto em vitral" (stained-glass appearance) — múltiplos lóculos com diferentes intensidades de sinal em T1 e T2 pela variação de mucina/proteína, com septos finos lisos e SEM tecido sólido com realce (O-RADS MRI 3).',
      ddx: 'Tumor borderline / Cistoadenocarcinoma (projeções papilares sólidas com realce / curva tipo 2–3!), endometrioma, cisto funcional.',
      report: 'Achado: Formação cística anexial [unilocular simples / multiloculada de paredes e septos finos com sinal heterogêneo nos lóculos em aspecto em vitral], medindo [ ] cm, sem componentes sólidos com realce.\nImpressão: Aspecto favorecendo cistoadenoma [seroso / mucinoso] ovariano (classificar segundo O-RADS).'
    },
    {
      name: 'Cistoadenocarcinoma Ovariano & Carcinomatose Peritoneal',
      sys: 'Mama & Gineco',
      findings: ['Massa cística multiloculada', 'Restrição à difusão (DWI)', 'Realce tardio / progressivo'],
      rx: 'Pode mostrar ascite volumosa ou calcificações psamomatosas.',
      usg: 'Massa cístico-sólida complexa com projeções papilares (≥ 4), paredes/septos espessos irregulares com intenso fluxo ao Doppler (CS 3–4) e ascite (O-RADS 5).',
      tc: 'Estadiamento cirúrgico (FIGO): massa anexial sólido-cística + ascite + espessamento/nódulos no omento ("omental cake") + implantes peritoneais subdiafragmáticos/goteiras e linfonodomegalias para-aórticas.',
      rm: 'Tecido sólido com restrição à difusão e curva DCE tipo 3 (ascensão mais rápida que o miométrio = O-RADS MRI 5) + implantes peritoneais brilhantes na DWI.',
      ddx: 'Tumor ovariano borderline, metástase ovariana (Krukenberg), abscesso tubo-ovariano, tuberculose peritoneal.',
      report: 'Achado: Volumosa lesão expansiva anexial sólido-cística com projeções papilares/componentes sólidos de realce precoce intenso, associada a ascite e espessamento nodular omental ("omental cake").\nImpressão: Achados altamente suspeitos para neoplasia epitelial ovariana maligna com sinais de carcinomatose peritoneal (O-RADS 5).'
    },
    {
      name: 'Fibroma & Tecoma Ovariano ("Dark T2 / Dark DWI")',
      sys: 'Mama & Gineco',
      findings: ['Pseudocápsula / efeito de massa sem invasão'],
      rx: 'Derrame pleural direito + ascite + massa pélvica = Síndrome de Meigs (benigna!).',
      usg: 'Massa sólida anexial hipoecoica bem circunscrita com marcante sombra acústica posterior em faixas ("aspecto em persiana") e vascularização discreta (CS 1–2 — O-RADS 3).',
      tc: 'Massa sólida anexial homogênea com realce tardio discreto e eventuais calcificações.',
      rm: 'Patognomônico (O-RADS MRI 2 — quase certamente benigno!): massa sólida anexial bem delimitada com MARCADO HIPOSSINAL EM T2 e BAIXO SINAL EM DWI alto b ("dark T2 / dark DWI") devido ao denso estroma fibroso, com realce lento e tardio.',
      ddx: 'Leiomioma uterino subseroso pediculado ("sinal dos vasos em ponte" vindos do útero!), tumor de Brenner, metástase fibrosa.',
      report: 'Achado: Lesão sólida anexial [direita/esquerda] bem delimitada, medindo [ ] cm, exibindo marcado hipossinal em T2 e baixo sinal na DWI ("dark T2 / dark DWI"), com realce tardio discreto.\nImpressão: Aspecto característico de fibroma/fibrotecoma ovariano (ACR O-RADS MRI 2).'
    },
    {
      name: 'Tumor de Krukenberg (Metástase Ovariana Bilateral)',
      sys: 'Mama & Gineco',
      findings: ['Restrição à difusão (DWI)', 'Massa cística multiloculada'],
      rx: 'Sem papel diagnóstico.',
      usg: 'Massas ovarianas sólidas ou sólido-císticas BILATERAIS, lobuladas, geralmente hipervasculares ao Doppler ("sinal do vaso condutor" — lead vessel).',
      tc: 'Massas anexiais bilaterais sólido-císticas com realce heterogêneo + ascite — pesquisar ativamente tumor primário no estômago (células em anel de sinete), cólon, apêndice, mama ou via biliar!',
      rm: 'Massas bilaterais com áreas hipointensas em T2 (estroma desmoplásico/mucina) alternadas com áreas císticas hiperintensas em T2, intenso realce sólido e restrição na DWI.',
      ddx: 'Cistoadenocarcinoma ovariano primário bilateral, fibromas bilaterais, linfoma ovariano.',
      report: 'Achado: Volumosas massas anexiais bilaterais sólido-císticas heterogêneas com restrição à difusão e realce intenso, associadas a ascite.\nImpressão: Achados altamente suspeitos para implantes secundários ovarianos (tumor de Krukenberg) — recomendada pesquisa de neoplasia primária gastrointestinal/mamária.'
    },
    {
      name: 'Pólipo Endometrial vs. Hiperplasia Endometrial',
      sys: 'Mama & Gineco',
      findings: ['Hiperemia / anel de fogo ao Doppler'],
      rx: 'Sem papel diagnóstico.',
      usg: 'USTV: PÓLIPO = lesão focal hiperecogênica intracavitária bem delimitada com "sinal do pedículo vascular único" (artéria nutridora) ao Doppler (melhor visto na histerossonografia); HIPERPLASIA = espessamento endometrial DIFUSO (> 4–5 mm na pós-menopausa com sangramento) frequentemente com microcistos.',
      tc: 'Espessamento endometrial inespecífico.',
      rm: 'Pólipo: massa intracavitária com eixo fibroso hipointenso em T2, cistos intralesionais e realce precoce do pedículo, SEM invasão da zona juncional (diferencia do câncer endometrial!).',
      ddx: 'Carcinoma de endométrio (restrição marcada na DWI e invasão miometrial!), mioma submucoso (hipossinal T2), retenção de coágulo.',
      report: 'Achado: Formação focal hiperecogênica na cavidade endometrial medindo [ ] mm, demonstrando pedículo vascular único ao Doppler colorido.\nImpressão: Aspecto sugestivo de pólipo endometrial (correlacionar com histeroscopia).'
    },
    {
      name: 'Doença Trofoblástica Gestacional (Mola Hidatiforme — "Tempestade de Neve")',
      sys: 'Mama & Gineco',
      findings: ['Massa cística multiloculada', 'Hiperemia / anel de fogo ao Doppler'],
      rx: 'RX de tórax obrigatório no estadiamento para rastrear metástases pulmonares ("em bola de canhão")!',
      usg: 'Exame de escolha (com beta-hCG muito elevado!): massa intrauterina ecogênica complexa repleta de inúmeros microcistos anecoicos ("aspecto em tempestade de neve" / "cachos de uva"), sem embrião na mola completa, frequentemente associada a cistos tecaluteínicos ovarianos bilaterais volumosos ("roda de carroça").',
      tc: 'Estadiamento toracoabdominal na neoplasia trofoblástica gestacional (mola invasora / coriocarcinoma).',
      rm: 'Massa heterogênea hiperintensa em T2 com múltiplos cistos e "flow-voids" hipervasculares — avalia invasão miometrial (mola invasora).',
      ddx: 'Abortamento retido com degeneração hidrópica, gestação gemelar com mola, coriocarcinoma.',
      report: 'Achado: Cavidade uterina distendida por material heterogêneo hiperecogênico contendo múltiplos pequenos cistos anecoicos ("aspecto em tempestade de neve"), sem embrião caracterizado, associado a cistos ovarianos multiloculados bilaterais.\nImpressão: Achados altamente sugestivos de doença trofoblástica gestacional (mola hidatiforme) — correlacionar com dosagem sérica de beta-hCG.'
    },
    {
      name: 'Síndrome de Congestão Pélvica (Varizes Pélvicas)',
      sys: 'Mama & Gineco',
      findings: ['Compressão vascular (Nutcracker / May-Thurner)', 'Flow-voids vasculares / nidus'],
      rx: 'Flebólitos pélvicos ocasionais.',
      usg: 'USTV com Doppler + Valsalva: múltiplas estruturas tubulares anecoicas tortuosas parauterinas/peri-ovarianas com calibre ≥ 5–6 mm, fluxo venoso lento e REFLUXO venoso à manobra de Valsalva (e veias arqueadas dilatadas cruzando o miométrio).',
      tc: 'Veia gonadal esquerda dilatada (> 6–8 mm) com opacificação precoce retrógrada na fase arterial/portal e varizes parauterinas — pesquisar sempre síndrome de Nutcracker ou May-Thurner associadas!',
      rm: 'Angio-RM dinâmica (TRICKS/TWIST) demonstra refluxo na veia ovariana esquerda e varizes pélvicas sem radiação.',
      ddx: 'Hidrossalpinge (sem fluxo ao Doppler!), endometriose, doença inflamatória pélvica.',
      report: 'Achado: Múltiplas estruturas vasculares venosas tortuosas e dilatadas na região anexial/parauterina (calibre até [ ] mm), apresentando fluxo venoso de baixa velocidade com refluxo à manobra de Valsalva.\nImpressão: Varizes pélvicas — correlacionar clinicamente para síndrome de congestão pélvica (avaliar veia renal esquerda / Nutcracker).'
    },
    {
      name: 'Cisto de Bartholin & Cisto de Gartner',
      sys: 'Mama & Gineco',
      findings: ['T2 muito hiperintenso', 'Hipersinal T1 (sem contraste)'],
      rx: 'Não aplicável.',
      usg: 'Formação cística bem delimitada; localização anatômica define o diagnóstico.',
      tc: 'Cisto de paredes finas na topografia vaginal/vulvar.',
      rm: 'Regra anatômica clássica na RM pélvica: 1) CISTO DE GARTNER (remanescente ducto mesonéfrico): parede ANTEROLATERAL da vagina SUPERIOR (acima do nível da sínfise púbica — associado a anomalias renais/müllerianas!); 2) CISTO DE BARTHOLIN: parede POSTEROLATERAL do vestíbulo/vagina INFERIOR (no nível ou abaixo da sínfise púbica; parede espessa com realce = abscesso de Bartholin).',
      ddx: 'Divertículo uretral (envolve a uretra média em "ferradura/sela"!), cisto da glândula de Skene (parauretral distal), cisto de inclusão epitelial.',
      report: 'Achado: Formação cística bem delimitada de paredes finas localizada na parede [anterolateral superior / posterolateral inferior] da vagina, medindo [ ] cm, sem realce sólido.\nImpressão: Aspecto compatível com cisto de [ducto de Gartner / glândula de Bartholin].'
    },
    {
      name: 'Hematocolpo / Hímen Imperfurado & Cisto de Naboth',
      sys: 'Mama & Gineco',
      findings: ['Hipersinal T1 (sem contraste)', 'T2 muito hiperintenso'],
      rx: 'Massa pélvica de partes moles na linha média em adolescente.',
      usg: 'HEMATOCOLPO: canal vaginal (e eventualmente cavidade uterina = hematometrocolpo) acentuadamente distendido por conteúdo hipoecoico espesso com ecos finos móveis (sangue retido) em adolescente com amenorreia primária e dor cíclica. CISTO DE NABOTH: cistos anecoicos simples (< 2 cm) no estroma do colo uterino (achado benigno rotineiro).',
      tc: 'Distensão vaginal com conteúdo hiperatenuante.',
      rm: 'Hematocolpo: conteúdo vaginal marcadamente hiperintenso em T1 (sangue subagudo) com T2 shading; define com precisão o nível da obstrução (hímen imperfurado vs. septo vaginal transverso vs. síndrome OHVIRA/Herlyn-Werner-Wunderlich com agenesia renal ipsilateral!).',
      ddx: 'Septo vaginal transverso, síndrome OHVIRA (útero didelfo + hemivagina obstruída + agenesia renal ipsilateral!), adenoma maligno (cistos cervicais profundos com componente sólido).',
      report: 'Achado: Acentuada distensão da cavidade vaginal por conteúdo hemático (hipersinal T1 / ecos espessos ao USG), medindo [ ] cm, com [preservação/distensão] da cavidade uterina.\nImpressão: Hematocolpo [hematometrocolpo] — correlacionar clinicamente para hímen imperfurado ou septo vaginal (avaliar rins e anatomia mülleriana).'
    },

    // =========================================================================
    // 6. EXPANSÃO V6 — PEDIATRIA (+14)
    // =========================================================================
    {
      name: 'Meduloblastoma (Tumor Embrionário da Fossa Posterior)',
      sys: 'Pediatria',
      findings: ['Restrição à difusão (DWI)', 'Dilatação ventricular / hidrocefalia', 'Realce leptomeníngeo / paquimeníngeo'],
      rx: 'Sinais indiretos de hipertensão intracraniana (diástase de suturas).',
      usg: 'Sem papel após fechamento da fontanela.',
      tc: 'Massa sólida bem delimitada na linha média cerebelar (teto do IV ventrículo), tipicamente HIPERDENSA pré-contraste (alta relação núcleo/citoplasma), com realce intenso e hidrocefalia obstrutiva.',
      rm: 'Iso/hipointensa em T2, realce heterogêneo/intenso e MARCANTE RESTRIÇÃO À DIFUSÃO (ADC muito baixo — principal diferencial com astrocitoma pilocítico!). Obrigatório realizar RM de coluna total com contraste para rastrear disseminação liquórica ("drop metastases" em ~30%).',
      ddx: 'Astrocitoma pilocítico (ADC alto!), ependimoma (plástico pelos forames), tumor teratoide rabdoide atípico (ATRT em < 2 anos).',
      report: 'Achado: Lesão expansiva sólida na linha média da fossa posterior ocupando o IV ventrículo, com marcada restrição à difusão e hidrocefalia supratentorial obstrutiva.\nImpressão: Aspecto altamente sugestivo de meduloblastoma — obrigatória complementação com RM de todo o neuroeixo com contraste para estadiamento liquórico.'
    },
    {
      name: 'Astrocitoma Pilocítico (Cisto com Nódulo Mural Cerebelar)',
      sys: 'Pediatria',
      findings: ['Cisto com nódulo mural', 'Dilatação ventricular / hidrocefalia', 'T2 muito hiperintenso'],
      rx: 'Sem papel diagnóstico.',
      usg: 'Não aplicável.',
      tc: 'Volumosa lesão cística no hemisfério cerebelar/verme com nódulo mural sólido hipo/isodenso que realça intensamente e provoca hidrocefalia.',
      rm: 'Clássico tumor grau 1 da OMS (melhor prognóstico!): grande componente cístico hiperintenso em T2 + nódulo mural sólido com realce ávido, SEM restrição à difusão (ADC ALTO!) e mínimo edema perilesional (na NF1 acomete classicamente vias ópticas!).',
      ddx: 'Hemangioblastoma (adultos / VHL — apresenta flow-voids proeminentes!), meduloblastoma (ADC baixo!), ganglioglioma.',
      report: 'Achado: Lesão expansiva cística no hemisfério cerebelar [ ] apresentando nódulo mural sólido com intenso realce pós-contraste e difusão facilitada (ADC elevado), determinando hidrocefalia obstrutiva.\nImpressão: Aspecto característico de astrocitoma pilocítico.'
    },
    {
      name: 'Ependimoma do Quarto Ventrículo ("Plástico" pelos Forames)',
      sys: 'Pediatria',
      findings: ['Dilatação ventricular / hidrocefalia', 'Calcificações periventriculares / parenquimatosas'],
      rx: 'Não aplicável.',
      usg: 'Não aplicável.',
      tc: 'Massa heterogênea no assoalho do IV ventrículo contendo CALCIFICAÇÕES em ~50% dos casos, áreas císticas e hemorrágicas.',
      rm: 'Tumor "plástico" que molda o IV ventrículo e se insinua pelos forames de Luschka (ângulo pontocerebelar) e Magendie (cisterna magna/canal cervical superior), com sinal heterogêneo T2, realce variável e difusão intermediária (menos restrita que meduloblastoma).',
      ddx: 'Meduloblastoma (origina-se do teto, hiperdenso e ADC muito baixo), papiloma do plexo coroide, astrocitoma pilocítico.',
      report: 'Achado: Lesão expansiva heterogênea centrada no IV ventrículo com focos de calcificação e extensão plástica através dos forames de [Luschka / Magendie], causando hidrocefalia.\nImpressão: Achados altamente sugestivos de ependimoma infratentorial — complementar com RM de neuroeixo.'
    },
    {
      name: 'Hemorragia da Matriz Germinativa / HPIV Neonatal (Papile I–IV)',
      sys: 'Pediatria',
      findings: ['Hemorragia / Hiperatenuação aguda', 'Dilatação ventricular / hidrocefalia'],
      rx: 'Não aplicável.',
      usg: 'USTF (padrão-ouro em prematuros < 32 sem / < 1.500 g): Grau I = foco hiperecogênico restrito ao sulco caudotalâmico (matriz germinativa); Grau II = sangue intraventricular sem dilatação; Grau III = HIV ocupando > 50% com dilatação ventricular aguda; Grau IV = área hiperecogênica em leque na substância branca periventricular (infarto hemorrágico venoso periventricular — Volpe).',
      tc: 'Evitada pela radiação (substituída por USTF/RM).',
      rm: 'Define extensão parenquimatosa, micro-hemorragias cerebelares (SWI) e prognóstico neurológico na idade equivalente ao termo.',
      ddx: 'Plexo coroide normal (termina posteriormente ao sulco caudotalâmico e não se estende anteriormente ao forame de Monro!), cisto germinolítico.',
      report: 'Achado: Ultrassonografia transfontanelar evidenciando foco hiperecogênico no sulco caudotalâmico [ ] [com extensão intraventricular e dilatação / extensão parenquimatosa periventricular].\nImpressão: Hemorragia da matriz germinativa / intraventricular grau [I/II/III/IV] de Papile-Volpe.'
    },
    {
      name: 'Leucomalácia Periventricular (LPV) Neonatal',
      sys: 'Pediatria',
      findings: ['Dilatação ventricular / hidrocefalia', 'Retração / redução volumétrica'],
      rx: 'Não aplicável.',
      usg: 'USTF em prematuros: inicialmente hiperecogenicidade periventricular persistente (> 7–14 dias, mais brilhante que o plexo coroide) nos trígonos/centros semiovais, evoluindo em 2–4 semanas para cistos periventriculares (LPV cística).',
      tc: 'Baixa sensibilidade na fase precoce.',
      rm: 'Padrão-ouro (especialmente na LPV não cística e sequela tardia): focos hiperintensos puntiformes em T1 na fase subaguda; na fase crônica, redução da substância branca periventricular posterior, afilamento do corpo caloso, gliose hiperintensa em FLAIR e contornos ventriculares irregulares/angulados ("ex-vacuo").',
      ddx: 'Halo hiperecogênico periventricular fisiológico transitório (< 7 dias, menos brilhante que o plexo coroide), infarto hemorrágico venoso (Papile IV — assimétrico).',
      report: 'Achado: Redução volumétrica da substância branca periventricular com hipersinal em T2/FLAIR (gliose), afilamento posterior do corpo caloso e dilatação ventricular de contornos irregulares.\nImpressão: Achados compatíveis com sequela de leucomalácia periventricular (LPV).'
    },
    {
      name: 'Esclerose Tuberosa (Complexo de Bourneville)',
      sys: 'Pediatria',
      findings: ['Calcificações periventriculares / parenquimatosas', 'Gordura macroscópica'],
      rx: 'Cistos ósseos falangeanos ou ilhas escleróticas na calota/coluna.',
      usg: 'Rastreia angiomiolipomas renais bilaterais múltiplos e rabdomiomas cardíacos fetais/neonatais.',
      tc: 'Nódulos subependimários CALCIFICADOS margeando os ventrículos laterais ("pingos de vela").',
      rm: 'Tríade intracraniana: 1) Túberes corticais/subcorticais (hiperintensos em T2/FLAIR, alargando o giro) + bandas de migração radial na substância branca; 2) Nódulos subependimários; 3) SEGA (astrocitoma subependimário de células gigantes) no FORAME DE MONRO (> 1 cm, crescimento progressivo e realce intenso → causa hidrocefalia!). No corpo: AMLs renais bilaterais + LAM pulmonar!',
      ddx: 'Infecção congênita por CMV (calcificações periventriculares sem túberes/AMLs!), heterotopia nodular subependimária (mesmo sinal do córtex e não calcifica).',
      report: 'Achado: Múltiplos túberes córtico-subcorticais hiperintensos em T2/FLAIR, bandas de migração radial e nódulos subependimários calcificados [com/sem lesão expansiva no forame de Monro sugestiva de SEGA].\nImpressão: Achados característicos do complexo esclerose tuberosa.'
    },
    {
      name: 'Síndrome de Sturge-Weber (Angiomatose Encefalotrigeminal)',
      sys: 'Pediatria',
      findings: ['Realce leptomeníngeo / paquimeníngeo', 'Calcificações periventriculares / parenquimatosas', 'Retração / redução volumétrica'],
      rx: 'Clássicas calcificações corticais giriformes paralelas em "trilho de trem" (tram-track) em crianças maiores.',
      usg: 'Sem papel diagnóstico.',
      tc: 'Atrofia hemisférica ipsilateral (tipicamente parieto-occipital), calcificações corticais/subcorticais em "trilho de trem" e hiperostose compensatória da calota craniana (síndrome de Dyke-Davidoff-Masson).',
      rm: 'Padrão-ouro precoce (mesmo antes das calcificações!): intenso REALCE LEPTOMENÍNGEO (angioma pial) no hemisfério acometido + atrofia cortical progressiva + hipertrofia e realce intenso do PLEXO COROIDE ipsilateral + veias medulares profundas proeminentes.',
      ddx: 'Meningite/carcinomatose (agudas, sem atrofia/plexo hipertrofiado), doença celíaca (calcificações occipitais bilaterais).',
      report: 'Achado: Atrofia do hemisfério cerebral [ ] associada a calcificações corticais giriformes, realce leptomeníngeo pial acentuado e hipertrofia do plexo coroide ipsilateral.\nImpressão: Achados característicos de síndrome de Sturge-Weber (angiomatose encefalotrigeminal).'
    },
    {
      name: 'Refluxo Vesicoureteral (RVU — Uretrocistografia Miccional)',
      sys: 'Pediatria',
      findings: ['Dilatação de vias biliares / ureter'],
      rx: 'UCM (padrão-ouro — Classificação Internacional I–V): Grau I = apenas ureter não dilatado; Grau II = ureter + pelve/cálices sem dilatação; Grau III = dilatação leve/moderada com apagamento mínimo dos fórnices; Grau IV = dilatação moderada com apagamento dos ângulos caliciais (papilas ainda visíveis); Grau V = dilatação grosseira + tortuosidade ureteral + perda das impressões papilares.',
      usg: 'USG renal pode ser normal em RVU de baixo grau; pesquisa hidronefrose (UTD), espessamento urotelial, cicatrizes corticais e duplicidade ureteral (regra de Weigert-Meyer: polo inferior reflui!).',
      tc: 'Não indicado.',
      rm: 'Uro-RM avalia cicatrizes renais e anatomia complexa (substitui cintilografia DMSA em centros especializados).',
      ddx: 'Estenose de JUP (sem refluxo na UCM), megaureter primário obstrutivo, válvula de uretra posterior (RVU secundário em meninos!).',
      report: 'Achado: À uretrocistografia miccional observa-se refluxo vesicoureteral à [direita/esquerda/bilateral] atingindo [ureter / sistema pielocalicial com/sem dilatação e tortuosidade].\nImpressão: Refluxo vesicoureteral grau [I–V] à [ ].'
    },
    {
      name: 'Atresia de Vias Biliares Neonatal (Sinal do Cordão Triangular)',
      sys: 'Pediatria',
      findings: ['Variação anatômica / pseudolesão'],
      rx: 'Não aplicável.',
      usg: 'Exame inicial obrigatório na icterícia colestática neonatal (> 2 semanas!): 1) "Sinal do Cordão Triangular" (tecido fibroso hiperecogênico espesso ≥ 4 mm anterior à bifurcação portal = altíssima especificidade!); 2) Vesícula biliar ausente, atrófica (< 1,5–1,9 cm), irregular ou sem contração pós-mamada; 3) Hipertrofia da artéria hepática (> 1,5 mm) e fluxo subcapsular hepático ao Doppler (NÃO esperar dilatação biliar — raramente há dilatação!).',
      tc: 'Não indicado.',
      rm: 'CPRM complementar (baixa visualização de ductos extra-hepáticos; diagnóstico definitivo frequentemente requer colangiografia intraoperatória / cirurgia de Kasai precoce < 60 dias!).',
      ddx: 'Hepatite neonatal (vesícula normal que contrai e sem cordão triangular), cisto de colédoco, síndrome de Alagille.',
      report: 'Achado: Vesícula biliar de dimensões reduzidas e contornos irregulares (sem contração pós-prandial) associada a imagem hiperecogênica espessa anterior à bifurcação da veia porta ("sinal do cordão triangular" medindo [ ] mm).\nImpressão: Achados ultrassonográficos altamente sugestivos de atresia de vias biliares — recomendada avaliação cirúrgica pediátrica urgente.'
    },
    {
      name: 'Trauma Não Acidental (Síndrome da Criança Espancada — Fratura em Alça de Balde)',
      sys: 'Pediatria',
      findings: ['Avulsão óssea / fragmento cortical', 'Hemorragia / Hiperatenuação aguda'],
      rx: 'Inventário esquelético (skeletal survey) — FRATURAS DE ALTA ESPECIFICIDADE: 1) Lesão metafisária clássica ("alça de balde" ou "canto metafisário" — quase patognomônica!); 2) Fraturas de ARCOS COSTAIS POSTERIORES (compressão torácica); 3) Fraturas de escápula, esterno ou processos espinhosos; 4) Fraturas em DIFERENTES ESTÁGIOS DE CONSOLIDAÇÃO em criança < 2 anos que não deambula.',
      usg: 'Sem papel primário ósseo.',
      tc: 'TC de crânio obrigatória em < 2 anos: hematomas subdurais bilaterais/inter-hemisféricos de diferentes idades, encefalopatia hipóxico-isquêmica e fraturas cranianas complexas/diastasadas.',
      rm: 'RM de encéfalo + coluna cervical: detecta hematomas subdurais laminares, lesão axonal difusa, hemorragia retiniana e lesão ligamentar cervical.',
      ddx: 'Osteogênese imperfeita (ossos osteopênicos + ossos wormianos), raquitismo (alargamento/taça metafisária), doença de Menkes, trauma acidental compatível.',
      report: 'Achado: Fratura [metafisária clássica em alça de balde / de arcos costais posteriores / em múltiplos estágios evolutivos] acometendo [ ].\nImpressão: Achados de alta especificidade para trauma não acidental — recomendada correlação clínica imediata, inventário esquelético completo e notificação conforme protocolo institucional.'
    },
    {
      name: 'Teratoma Sacrococcígeo (Classificação de Altman)',
      sys: 'Pediatria',
      findings: ['Gordura macroscópica', 'Calcificação distrófica / vascular', 'Massa cística multiloculada'],
      rx: 'Massa pré-sacral/glútea com calcificações amorfas/dentárias.',
      usg: 'Pré-natal/neonatal: massa heterogênea cístico-sólida na região sacrococcígea; Doppler avalia hipervascularização (risco de insuficiência cardíaca fetal de alto débito / hidropisia!).',
      tc: 'Define calcificações, gordura macroscópica e extensão pélvica.',
      rm: 'Padrão-ouro (fetal e pós-natal) — Classificação de Altman: Tipo I = predominantemente externo (mais comum, menor risco maligno); Tipo II = externo + intrapélvico significativo; Tipo III = predominantemente intrapélvico/abdominal com pequena porção externa; Tipo IV = totalmente interno pré-sacral (diagnóstico tardio, MAIOR risco de malignidade!).',
      ddx: 'Meningocele anterior (comunica com saco tecal, sinal liquórico puro), linfangioma, rabdomiossarcoma, cordoma (adultos).',
      report: 'Achado: Volumosa lesão expansiva heterogênea sacrococcígea contendo componentes císticos, sólidos, adiposos e calcificações, apresentando distribuição [predominantemente externa / externa e intrapélvica / predominantemente intrapélvica] (Altman tipo [I–IV]).\nImpressão: Aspecto compatível com teratoma sacrococcígeo.'
    },
    {
      name: 'Sarcoma de Ewing (Reação em "Casca de Cebola")',
      sys: 'Pediatria',
      findings: ['Reação periosteal agressiva', 'Lesão lítica / destruição cortical', 'Edema da medula óssea'],
      rx: 'Criança/adolescente (5–20 anos): lesão lítica permeativa/"roída por traças" na DIÁFISE ou metadiáfise de ossos longos (fêmur/tíbia) ou pelve, com reação periosteal agressiva LAMELADA ("casca de cebola") ou espiculada e grande massa de partes moles (SEM matriz osteoide!).',
      usg: 'Massa de partes moles hipervascular ao redor da cortical.',
      tc: 'Define destruição cortical permeativa e estadiamento pulmonar obrigatório.',
      rm: 'Padrão-ouro local: extensa substituição medular (T1 baixo, T2 alto), volumosa massa circunferencial de partes moles desproporcional à destruição cortical e pesquisa de "skip lesions" em todo o osso.',
      ddx: 'Osteomielite aguda (principal simulador clínico e radiológico!), osteossarcoma (matriz osteoide!), linfoma ósseo, granuloma eosinofílico.',
      report: 'Achado: Lesão óssea permeativa de limites mal definidos na [diáfise/pelve], associada a reação periosteal agressiva lamelada ("casca de cebola") e volumosa massa de partes moles circunferencial.\nImpressão: Aspecto altamente suspeito para lesão neoplásica agressiva de pequenas células redondas (considerar sarcoma de Ewing; correlacionar com osteomielite).'
    },
    {
      name: 'Histiocitose de Células de Langerhans Óssea (Granuloma Eosinofílico — Vértebra Plana)',
      sys: 'Pediatria',
      findings: ['Lesão lítica / destruição cortical', 'Edema da medula óssea', 'Reação periosteal agressiva'],
      rx: 'O grande "camaleão" ósseo pediátrico: 1) Calota craniana = lesão lítica em "saca-bocado" com "borda biselada" (tábua externa mais destruída que interna) e "sequestro em botão"; 2) Coluna = colapso extremo simétrico do corpo vertebral preservando discos ("VÉRTEBRA PLANA" de Calvé!); 3) Osso longo = lesão lítica diafisária com reação periosteal lamelada simulando Ewing/osteomielite.',
      usg: 'Avalia partes moles do couro cabeludo.',
      tc: 'Demonstra borda biselada craniana e integridade dos elementos posteriores na vértebra plana.',
      rm: 'Extenso edema medular e de partes moles na fase ativa (que regride na fase de cicatrização); na neuro-hipófise, pesquisar espessamento da haste hipofisária + ausência do ponto brilhante posterior (diabetes insípido!).',
      ddx: 'Sarcoma de Ewing, osteomielite, leucemia/linfoma, metástase de neuroblastoma.',
      report: 'Achado: [Lesão lítica bem delimitada de bordas biseladas na calota craniana / Colapso acentuado simétrico do corpo vertebral de [ ] ("vértebra plana") com preservação dos discos adjacentes].\nImpressão: Aspecto altamente sugestivo de histiocitose de células de Langerhans (granuloma eosinofílico).'
    },
    {
      name: 'Laringotraqueíte Aguda (Crupe — "Sinal da Torre") & Epiglotite ("Sinal do Polegar")',
      sys: 'Pediatria',
      findings: ['Variação anatômica / pseudolesão'],
      rx: 'CRUPE (viral, 6m–3a, tosse ladrante): no RX AP cervical observa-se estreitamento simétrico subglótico com perda dos "ombros" subglóticos normais = clássico "Sinal da Torre / Ponta de Lápis" (steeple sign), com epiglote normal no perfil. EPIGLOTITE AGUDA (emergência via aérea!): no RX Perfil cervical há espessamento acentuado da epiglote ("Sinal do Polegar" — thumbprint sign) e pregas ariepiglóticas espessadas (NUNCA forçar decúbito se suspeita clínica!).',
      usg: 'Sem papel na urgência.',
      tc: 'Não indicada na suspeita de obstrução aguda de via aérea.',
      rm: 'Não indicada.',
      ddx: 'Traqueíte bacteriana (membranas endotraqueais irregulares), corpo estranho radiopaco/radiolucente, abscesso retrofaríngeo (espaço pré-vertebral > espessura do corpo vertebral em C2!).',
      report: 'Achado: [Estreitamento simétrico da coluna aérea subglótica na incidência AP ("sinal da torre") com epiglote preservada / Espessamento acentuado da epiglote ("sinal do polegar") e pregas ariepiglóticas].\nImpressão: Achados compatíveis com [laringotraqueíte aguda (crupe) / epiglotite aguda — correlação clínica imediata para segurança de via aérea].'
    },

    // =========================================================================
    // 7. EXPANSÃO V6 — ABDOME & PELVE (+10)
    // =========================================================================
    {
      name: 'Colangite Aguda Ascendente (Tríade de Charcot)',
      sys: 'Abdome & Pelve',
      findings: ['Dilatação de vias biliares / ureter', 'Realce em anel', 'Restrição à difusão (DWI)'],
      rx: 'Aerobilia se fístula/papilotomia prévia.',
      usg: 'Dilatação de vias biliares intra e extra-hepáticas + identificação do fator obstrutivo (coledocolitíase, estenose, massa), espessamento parietal ductal e debris biliares.',
      tc: 'Dilatação biliar com espessamento e REALCE PARIETAL das paredes biliares + realce parenquimatoso hepático transitório heterogêneo (THAD) na fase arterial + pesquisa de microabscessos colangiolíticos agrupados e causa obstrutiva.',
      rm: 'CPRM identifica com máxima acurácia cálculo impactado/estenose + realce peribiliar arterial e restrição na DWI em abscessos hepáticos associados.',
      ddx: 'Colangite esclerosante primária, colangiocarcinoma, hepatite aguda, síndrome de Mirizzi.',
      report: 'Achado: Dilatação das vias biliares intra e extra-hepáticas associada a espessamento/hiperrealce parietal ductal, alterações perfusionais transitórias hepáticas na fase arterial e [cálculo obstrutivo / estenose] no colédoco distal.\nImpressão: Achados compatíveis com colangite aguda ascendente secundária à obstrução biliar.'
    },
    {
      name: 'Colecistite Enfisematosa & Colecistite Xantogranulomatosa',
      sys: 'Abdome & Pelve',
      findings: ['Gás intralesional / Pneumatose', 'Espessamento parietal intestinal'],
      rx: 'Na enfisematosa: halo radiolucente de gás delineando a parede da vesícula biliar ou nível hidroaéreo no QSD.',
      usg: 'ENFISEMATOSA: artefato de reverberação ("anel sujo" / "sinal do champanhe" de bolhas subindo) na parede/luz vesicular sem sombra limpa! XANTOGRANULOMATOSA: espessamento parietal difuso acentuado com nódulos intramurais hipoecoicos e cálculos.',
      tc: 'ENFISEMATOSA (idoso diabético — emergência cirúrgica!): GÁS NA PAREDE e/ou luz da vesícula (sem fístula/CPRE prévia!), alto risco de gangrena/perfuração. XANTOGRANULOMATOSA: espessamento parietal difuso com NÓDULOS INTRAMURAIS HIPOATENUANTES (abscessos/xantomas) e MUCOSA CONTÍNUA preservada (simula carcinoma de vesícula!).',
      rm: 'Na xantogranulomatosa, nódulos intramurais mostram queda de sinal em Out-of-Phase (macrófagos carregados de lipídios!) e preservação da mucosa.',
      ddx: 'Carcinoma de vesícula biliar (infiltra fígado e rompe a mucosa!), íleo biliar / aerobilia pós-CPRE, adenomiomatose.',
      report: 'Achado: [Distensão vesicular associada a focos gasosos na parede e luz da vesícula biliar, sem histórico de manipulação biliar / Espessamento parietal vesicular difuso contendo nódulos intramurais hipoatenuantes com preservação do realce mucoso contínuo].\nImpressão: Achados sugestivos de [colecistite enfisematosa — emergência cirúrgica / colecistite xantogranulomatosa (diagnóstico diferencial com neoplasia vesicular)].'
    },
    {
      name: 'Cistoadenoma Mucinoso Pancreático ("Mãe" — Corpo/Cauda)',
      sys: 'Abdome & Pelve',
      findings: ['Massa cística multiloculada', 'Calcificação periférica / casca de ovo'],
      rx: 'Calcificação curvilínea periférica no quadrante superior esquerdo (raro).',
      usg: 'Lesão cística bem delimitada no corpo/cauda pancreáticos com septos espessos e conteúdo espesso.',
      tc: 'Mulher de meia-idade (~40–55 anos — "tumor da mãe"): lesão cística unilocular ou oligolocular de paredes espessas no CORPO ou CAUDA do pâncreas, frequentemente com CALCIFICAÇÃO PERIFÉRICA em "casca de ovo" (20–25%), SEM comunicação com o ducto de Wirsung (potencial maligno → ressecção cirúrgica!).',
      rm: 'CPRM confirma ausência de comunicação com o ducto pancreático principal; sinal variável em T1/T2 (mucina); pesquisar nódulos murais com realce (indicam degeneração para cistoadenocarcinoma!).',
      ddx: 'IPMN de ramo secundário (COMUNICA com o Wirsung!), cistoadenoma seroso (microcistos + cicatriz central!), pseudocisto pancreático (história de pancreatite).',
      report: 'Achado: Formação cística [unilocular/oligolocular] de paredes espessas localizada no [corpo/cauda] do pâncreas, medindo [ ] cm, [com calcificações periféricas], sem comunicação evidente com o ducto pancreático principal.\nImpressão: Aspecto compatível com neoplasia cística mucinosa pancreática — recomendada avaliação cirúrgica.'
    },
    {
      name: 'Hérnia Interna (Pós-Bypass Gástrico — Espaço de Petersen)',
      sys: 'Abdome & Pelve',
      findings: ['Sinal do redemoinho', 'Espessamento parietal intestinal'],
      rx: 'Aglomerado de alças dilatadas em topografia atípica (baixa sensibilidade).',
      usg: 'Limitado para diagnóstico definitivo.',
      tc: 'Principal causa de dor abdominal aguda grave pós-bypass em Y-de-Roux (emergência cirúrgica!): 1) "SINAL DO REDEMOINHO MESENTÉRICO" (whirlpool sign — giro > 90–180° dos vasos mesentéricos superiores = sinal mais sensível e específico!); 2) "Sinal do cogumelo" (mesentério herniado entre a AMS e a alça alimentar); 3) Aglomerado de alças de delgado no QSE/flanco esquerdo sem gordura omental anterior; 4) Deslocamento da enteroanastomose para a direita e ingurgitamento venoso mesentérico ("sinal do furacão").',
      rm: 'Alternativa em gestantes pós-bariátrica (evitar atraso diagnóstico!).',
      ddx: 'Brida/aderência, intussuscepção jejunojejunal pós-bypass, estenose de enteroanastomose.',
      report: 'Achado: Rotação dos vasos mesentéricos superiores ("sinal do redemoinho mesentérico") associada a aglomerado de alças de delgado no quadrante superior esquerdo, ingurgitamento venoso e distensão de alças a montante.\nImpressão: Achados altamente sugestivos de hérnia interna pós-bypass gástrico (emergência cirúrgica — avaliar sofrimento de alças).'
    },
    {
      name: 'Torção Testicular Aguda vs. Orquiepididimite (Doppler Escrotal)',
      sys: 'Abdome & Pelve',
      findings: ['Sinal do redemoinho', 'Hiperemia / anel de fogo ao Doppler'],
      rx: 'Não aplicável.',
      usg: 'Exame de escolha ("buddy view" comparativo bilateral): TORÇÃO TESTICULAR (emergência < 6h!): ausência ou redução acentuada do fluxo intratesticular ao Doppler colorido/espectral + "sinal do redemoinho" (whirlpool sign) no cordão espermático + testículo aumentado/heterogêneo (isquemia/infarto tardio). ORQUIEPIDIDIMITE: epidídimo espessado e hipoecoico + HIPEREMIA DIFUSA ao Doppler + espessamento cutâneo escrotal e hidrocele reacional.',
      tc: 'Não indicado.',
      rm: 'Uso excepcional em casos subagudos equívocos (ausência de realce testicular pós-contraste).',
      ddx: 'Torção de apêndice testicular (nódulo avascular no polo superior com fluxo testicular preservado!), hérnia inguinoescrotal estrangulada, trauma testicular.',
      report: 'Achado: [Ausência de fluxo vascular intratesticular ao Doppler colorido/espectral no testículo [ ] associada a sinal do redemoinho no cordão espermático / Espessamento do epidídimo [ ] com hiperemia difusa ao Doppler e fluxo intratesticular preservado].\nImpressão: Achados compatíveis com [torção testicular aguda — EMERGÊNCIA CIRÚRGICA / orquiepididimite aguda].'
    },
    {
      name: 'Carcinoma Colorretal (RM Reto: CRM, EMVI & "Maçã Mordida")',
      sys: 'Abdome & Pelve',
      findings: ['Espessamento parietal intestinal', 'Invasão vascular / trombo tumoral', 'Restrição à difusão (DWI)'],
      rx: 'Enema opaco clássico: estenose anular com "ombros" abruptos ("sinal da maçã mordida").',
      usg: 'Ultrassom endorretal útil para estadiamento T1 vs. T2 precoce.',
      tc: 'Estadiamento sistêmico (tórax/abdome) e detecção de obstrução/perfuração ou espessamento concêntrico curto colônico.',
      rm: 'Padrão-ouro no câncer de reto (T2 alta resolução oblíquo-axial perpendicular ao tumor!): 1) Altura em relação à borda anal e invasão esfincteriana; 2) Estadiamento T (T3a–T3d pela extensão extramural na gordura mesorretal); 3) MARGEM DE RESSECÇÃO CIRCUNFERENCIAL (CRM ameaçada/positiva se ≤ 1 mm da fáscia mesorretal!); 4) INVASÃO VASCULAR EXTRAMURAL (EMVI+ = vaso mesorretal expandido preenchido por sinal tumoral intermediário!); 5) Linfonodos mesorretais (critérios ESGAR) e depósitos tumorais (N1c).',
      ddx: 'Diverticulite aguda (segmento longo com preservação da mucosa), endometriose retal (hipossinal T2 + focos T1), linfoma retal.',
      report: 'Achado: Lesão expansiva infiltrativa retal distando [ ] cm da borda anal, com extensão extramural de [ ] mm (T[ ]), distando [ ] mm da fáscia mesorretal (CRM [livre/ameaçada]), EMVI [negativo/positivo] e [ ] linfonodos mesorretais suspeitos.\nImpressão: Estadiamento local por RM compatível com neoplasia retal cT[ ] N[ ] CRM[−/+] EMVI[−/+].'
    },
    {
      name: 'Infarto Omental',
      sys: 'Abdome & Pelve',
      findings: ['Gordura macroscópica'],
      rx: 'Normal.',
      usg: 'Massa de gordura hiperecogênica ovalada, não compressível, dolorosa sob o transdutor, localizada no QSD/flanco direito entre a parede abdominal anterior e o cólon ascendente.',
      tc: 'Diagnóstico definitivo (manejo CONSERVADOR — evita cirurgia desnecessária!): massa adiposa bem ou mal delimitada (> 3–5 cm, geralmente MAIOR que na apendagite epiploica!) com estriações densas ("redemoinho adiposo") no omento maior à DIREITA (anterior ao cólon ascendente/transverso), sem espessamento significativo do cólon ou apêndice normal.',
      rm: 'Alternativa em gestantes: massa adiposa edemaciada no omento direito com hipersinal em T2 Fat-Sat.',
      ddx: 'Apendagite epiploica (< 3 cm, anel hiperatenuante + ponto central, geralmente à esquerda!), apendicite aguda, colecistite aguda, diverticulite.',
      report: 'Achado: Área focal de densificação e heterogeneidade da gordura do omento maior no quadrante superior/flanco direito, medindo [ ] cm, anterior ao cólon, sem alteração inflamatória primária do apêndice ou vesícula biliar.\nImpressão: Achados compatíveis com infarto omental (manejo clínico conservador).'
    },
    {
      name: 'Pielonefrite Enfisematosa & Pielonefrite Xantogranulomatosa ("Pata de Urso")',
      sys: 'Abdome & Pelve',
      findings: ['Gás intralesional / Pneumatose', 'Dilatação de vias biliares / ureter'],
      rx: 'Enfisematosa: gás desenhando o parênquima renal; Xantogranulomatosa: cálculo coraliforme grande + aumento renal.',
      usg: 'Enfisematosa: focos ecogênicos com sombra suja/reverberação; Xantogranulomatosa: rim aumentado com cálculo coraliforme e múltiplas áreas hipoecoicas.',
      tc: 'ENFISEMATOSA (diabético descompensado — urgência!): GÁS NO PARÊNQUIMA RENAL (e eventualmente espaço perirrenal — Huang-Tseng classes 1–4) com necrose parenquimatosa. XANTOGRANULOMATOSA (infecção crônica destrutiva): tríade clássica = 1) CÁLCULO CORALIFORME central obstrutivo; 2) Rim aumentado e excluso/não funcionante; 3) Múltiplas coleções/cálices dilatados substituindo o parênquima ("SINAL DA PATA DE URSO" — bear paw sign) com extensão perirrenal.',
      rm: 'Raramente necessária; TC é o padrão-ouro.',
      ddx: 'Pielite enfisematosa (gás restrito ao sistema coletor — melhor prognóstico!), carcinoma de células renais (simulado pela xantogranulomatosa focal), pionefrose.',
      report: 'Achado: [Presença de gás dissecando o parênquima renal [ ] com extensão perirrenal / Rim [ ] aumentado, com cálculo coraliforme central e substituição do parênquima por múltiplas cavidades hipoatenuantes em aspecto de "pata de urso"].\nImpressão: Achados compatíveis com [pielonefrite enfisematosa — urgência urológica / pielonefrite xantogranulomatosa].'
    },
    {
      name: 'Oncocitoma Renal (Cicatriz Central & Inversão Segmentar de Realce)',
      sys: 'Abdome & Pelve',
      findings: ['Cicatriz central', 'Realce tardio / progressivo'],
      rx: 'Não aplicável.',
      usg: 'Massa renal sólida homogênea bem delimitada (indistinguível de CCR ao USG).',
      tc: 'Massa cortical renal sólida bem circunscrita, hipervascular na fase corticomedular, com CICATRIZ CENTRAL ESTRELADA hipoatenuante (presente em ~30%) e possível "Inversão Segmentar de Realce" (SEI — áreas que realçam menos na corticomedular passam a realçar mais na excretora!).',
      rm: 'Sinal intermediário/alto em T2, cicatriz central hiperintensa em T2 com realce tardio, sem gordura microscópica e SEI — porém sobrepõe-se ao CCR de células claras (ccLS 3–4; frequentemente exige biópsia ou vigilância!).',
      ddx: 'Carcinoma de células renais de células claras (principal diferencial — necrose central simula cicatriz!), CCR cromófobo.',
      report: 'Achado: Nódulo renal sólido cortical bem delimitado no rim [ ], medindo [ ] cm, com realce corticomedular intenso, área central estrelada de realce tardio e inversão segmentar de realce.\nImpressão: Lesão renal sólida hipervascular — considerar oncocitoma renal e carcinoma de células renais entre os diagnósticos diferenciais.'
    },
    {
      name: 'Trauma Vesical (Ruptura Extraperitoneal "Dente Molar" vs. Intraperitoneal)',
      sys: 'Abdome & Pelve',
      findings: ['Hemorragia / Hiperatenuação aguda'],
      rx: 'Cistografia convencional: contraste livre entre alças (intraperitoneal) vs. "chama" pré-vesical (extraperitoneal).',
      usg: 'Líquido livre intraperitoneal e coágulo intravesical (não descarta ruptura!).',
      tc: 'Cisto-TC retrógrada (300–350 mL contraste diluído — padrão-ouro no trauma pélvico + hematúria macroscópica!): 1) EXTRAPERITONEAL (~85%, associada a fratura pélvica; manejo CONSERVADOR com sonda Foley!): contraste extravasa para o espaço de Retzius moldando a bexiga em "SINAL DO DENTE MOLAR" (molar tooth sign); 2) INTRAPERITONEAL (~15%, cúpula vesical cheia; CIRÚRGICA!): contraste delineia alças intestinais e goteiras paracólicas!',
      rm: 'Não indicado no trauma agudo.',
      ddx: 'Lesão combinada (extra + intraperitoneal — sempre checar cúpula!), lesão uretral (fazer uretrografia retrógrada ANTES da sonda se sangue no meato!).',
      report: 'Achado: À cistotomografia retrógrada observa-se extravasamento de contraste [confinado ao espaço perivesical/Retzius em aspecto de "dente molar" / para a cavidade peritoneal delineando alças intestinais e goteiras paracólicas].\nImpressão: Ruptura vesical traumática [extraperitoneal / intraperitoneal].'
    },

    // =========================================================================
    // 8. EXPANSÃO V6 — TÓRAX (+8)
    // =========================================================================
    {
      name: 'Carcinoma de Pequenas Células (CPPC) & Síndrome da Veia Cava Superior',
      sys: 'Tórax',
      findings: ['Linfonodomegalia hilar/mediastinal', 'Invasão vascular / trombo tumoral'],
      rx: 'Volumosa massa hilar/perihilar central com alargamento mediastinal ipsilateral.',
      usg: 'Pesquisa trombose venosa jugular/subclávia associada.',
      tc: 'Volumosa massa hilar/mediastinal central infiltrativa (tabagista pesado!) com linfonodomegalias coalescentes que comprimem/invadem brônquios centrais e a VEIA CAVA SUPERIOR (síndrome da VCS: falha de enchimento/estenose grave da VCS + exuberante circulação colateral venosa torácica, ázigos e mamária interna + "hot quadrate" no segmento IV hepático!).',
      rm: 'Auxilia na avaliação de invasão cardíaca/pericárdica ou metástases cerebrais (muito frequentes!).',
      ddx: 'Linfoma mediastinal (geralmente desloca em vez de obstruir completamente vasos/brônquios!), carcinoma escamoso central, mediastinite fibrosante.',
      report: 'Achado: Volumosa massa infiltrativa hilar/mediastinal [ ] coalescente com linfonodomegalias mediastinais, determinando compressão/obliteracão acentuada da veia cava superior e exuberante circulação colateral venosa.\nImpressão: Achados altamente sugestivos de neoplasia pulmonar central agressiva (considerar CPPC) cursando com síndrome da veia cava superior.'
    },
    {
      name: 'Tumor Carcinoide Brônquico ("Iceberg" Hipervascular)',
      sys: 'Tórax',
      findings: ['Calcificação distrófica / vascular', 'Retração / redução volumétrica'],
      rx: 'Atelectasia lobar/segmentar recorrente ou nódulo hilar bem delimitado em adulto jovem não tabagista.',
      usg: 'Sem papel diagnóstico.',
      tc: 'Nódulo ou massa endobrônquica bem delimitada com componente extraluminal maior ("aspecto em ponta de iceberg"), REALCE ARTERIAL INTENSO e homogêneo (neoplasia neuroendócrina!), frequentemente com calcificações excêntricas (~30%), causando atelectasia distal, impactação mucoide ("dedo de luva") ou pneumonia pós-obstrutiva recorrente.',
      rm: 'T2 hiperintenso com realce arterial precoce intenso (PET-TC com 68Ga-DOTATATE é altamente sensível para estadiamento!).',
      ddx: 'Hamartoma endobrônquico (gordura!), carcinoma mucoepidermoide, carcinoma adenoide cístico, metástase endobrônquica (CCR/melanoma).',
      report: 'Achado: Lesão nodular bem delimitada de componente endobrônquico e extraluminal ("aspecto em iceberg") no brônquio [ ], apresentando intenso realce pós-contraste [e focos de calcificação], associada a atelectasia distal.\nImpressão: Aspecto altamente sugestivo de tumor carcinoide brônquico.'
    },
    {
      name: 'Histiocitose Pulmonar de Células de Langerhans (PLCH — Cistos Bizarros)',
      sys: 'Tórax',
      findings: ['Cistos pulmonares de paredes finas'],
      rx: 'Opacidades reticulonodulares nos campos superiores/médios com volumes pulmonares preservados ou aumentados.',
      usg: 'Sem papel diagnóstico.',
      tc: 'Adulto jovem TABAGISTA: coexistência de nódulos centrolobulares (alguns escavados) + CISTOS PULMONARES DE FORMATOS BIZARROS/IRREGULARES (bilobulados, em "trevo", confluentes) predominando nos LOBOS SUPERIORES e MÉDIOS e POUPANDO OS SEIOS COSTOFRÊNICOS E BASES! Alto risco de pneumotórax espontâneo recorrente.',
      rm: 'Não aplicável.',
      ddx: 'LAM (mulher, cistos redondos uniformes que acometem ATÉ AS BASES!), enfisema centrolobular (sem parede definida + vaso central), síndrome de Birt-Hogg-Dubé (bases!).',
      report: 'Achado: Múltiplos cistos pulmonares de paredes finas e morfologias irregulares/bizarros associados a micronódulos centrolobulares, com franco predomínio nos campos superiores e médios e preservação relativa dos seios costofrênicos.\nImpressão: Achados característicos de histiocitose pulmonar de células de Langerhans (correlacionar com tabagismo).'
    },
    {
      name: 'Síndrome de Birt-Hogg-Dubé (Cistos Basais Lentiformes)',
      sys: 'Tórax',
      findings: ['Cistos pulmonares de paredes finas'],
      rx: 'Frequentemente normal ou pneumotórax espontâneo recorrente.',
      usg: 'Avalia rins (associação com tumores renais cromófobos/oncocitomas!).',
      tc: 'Múltiplos cistos pulmonares de paredes finas, de formato OVALADO / LENTIFORME / POLIGONAL, frequentemente margeando septos interlobulares e vasos, com predomínio nas BASES PULMONARES, regiões SUBPLEURAIS e PARAMEDIASTINAIS (parênquima adjacente normal — pesquisar tumores renais bilaterais e fibrofoliculomas cutâneos!).',
      rm: 'RM abdominal recomendada para rastreamento de neoplasias renais (risco ~15–30%).',
      ddx: 'LAM (cistos redondos uniformes difusos), PLCH (lobos superiores poupando bases), LIP (vidro fosco + doença autoimune).',
      report: 'Achado: Cistos pulmonares de paredes finas e morfologia ovalada/lentiforme distribuídos predominantemente nas regiões basais, subpleurais e paramediastinais, com parênquima adjacente preservado.\nImpressão: Padrão cístico sugestivo de síndrome de Birt-Hogg-Dubé — recomendada correlação clínica/genética e rastreamento renal.'
    },
    {
      name: 'Sinal da Silhueta & Sinais Clássicos no RX de Tórax (Golden S, Luftsichel)',
      sys: 'Tórax',
      findings: ['Retração / redução volumétrica', 'Consolidação com broncograma aéreo'],
      rx: '1) SINAL DA SILHUETA (Felson): apaga borda cardíaca D = Lobo Médio; apaga borda cardíaca E = Língula; apaga botão aórtico = LSE; apaga hemicúpula diafragmática = Lobo Inferior; 2) SINAL DO "S" DE GOLDEN: fissura menor elevada formando "S" invertido por massa hilar central causando atelectasia do LSD (alta suspeita de câncer broncogênico!); 3) SINAL DE LUFTSICHEL ("foice aérea"): crescente aéreo paramediastinal ao redor do arco aórtico na atelectasia do LSE (hiperinsuflação compensatória do segmento superior do LIE).',
      usg: 'Não aplicável.',
      tc: 'TC de tórax com contraste obrigatória diante de sinal do S de Golden ou Luftsichel para excluir massa obstrutiva central.',
      rm: 'Sem papel rotineiro.',
      ddx: 'Atelectasia lobar obstrutiva por neoplasia central vs. rolha mucosa / corpo estranho.',
      report: 'Achado: Perda volumétrica e opacidade em [lobo], determinando [sinal da silhueta / elevação fissural em "S" de Golden / crescente aéreo para-aórtico (sinal de Luftsichel)].\nImpressão: Atelectasia do lobo [ ] — recomendada TC de tórax com contraste para exclusão de lesão endobrônquica obstrutiva.'
    },
    {
      name: 'Bronquiolite Obliterante / Síndrome de Swyer-James-MacLeod',
      sys: 'Tórax',
      findings: ['Atenuação em mosaico / aprisionamento aéreo', 'Faveolamento / Bronquiectasia'],
      rx: 'Pulmão hipertransparente unilateral (Swyer-James-MacLeod) com volume normal ou reduzido, hilo/vasos pulmonares hipoplásicos e aprisionamento aéreo na expiração.',
      usg: 'Não aplicável.',
      tc: 'TCAR em inspiração + EXPIRAÇÃO: padrão de ATENUAÇÃO EM MOSAICO com áreas hipoatenuantes (vasos reduzidos de calibre) que ACENTUAM NA EXPIRAÇÃO (aprisionamento aéreo!), frequentemente com bronquiectasias e espessamento brônquico (pós-infecciosa viral na infância, pós-transplante pulmonar/TMO ou artrite reumatoide).',
      rm: 'Sem papel rotineiro.',
      ddx: 'Hipertensão pulmonar tromboembólica crônica — TEPC (mosaico vascular sem aprisionamento aéreo na expiração e artérias centrais dilatadas!), síndrome de Poland, pneumotórax.',
      report: 'Achado: Áreas geográficas de atenuação em mosaico com redução do calibre vascular que se acentuam nas aquisições em expiração (aprisionamento aéreo), associadas a [bronquiectasias / pulmão unilateral hipertransparente].\nImpressão: Achados compatíveis com bronquiolite constritiva/obliterante [síndrome de Swyer-James-MacLeod].'
    },
    {
      name: 'Pericardite Constritiva (Calcificação Pericárdica & "Septal Bounce")',
      sys: 'Tórax',
      findings: ['Calcificação distrófica / vascular', 'Derrame pleural / pericárdico'],
      rx: 'Calcificação pericárdica linear densa (melhor vista no perfil sobre o sulco atrioventricular / face anterior do VD!).',
      usg: 'Ecocardiografia: movimento paradoxal septal ("septal bounce"), variação respiratória transmitral > 25% e VCI dilatada sem colapso.',
      tc: 'Espessamento pericárdico (> 4 mm) e/ou CALCIFICAÇÃO PERICÁRDICA (50%), ventrículos tubulares/cônicos, átrios dilatados, VCI/veias hepáticas dilatadas com refluxo de contraste e ascite/derrame pleural (atenção: até 20% têm espessura pericárdica normal!).',
      rm: 'Padrão-ouro funcional: cine em tempo real durante inspiração profunda demonstra achatamento/abaulamento septal para o VE ("septal bounce" / interdependência ventricular) e realce tardio pericárdico identifica inflamação ativa reversível!',
      ddx: 'Cardiomiopatia restritiva (pericárdio normal e sem interdependência ventricular à inspiração!), tamponamento cardíaco.',
      report: 'Achado: Espessamento e calcificação pericárdica medindo até [ ] mm, associados a dilatação biatrial, ectasia da veia cava inferior e [abaulamento septal inspiratório / derrame pleural].\nImpressão: Achados compatíveis com pericardite constritiva — correlacionar com ecocardiografia / RM cardíaca.'
    },
    {
      name: 'Asbestose & Placas Pleurais Calcificadas',
      sys: 'Tórax',
      findings: ['Calcificação periférica / casca de ovo', 'Faveolamento / Bronquiectasia', 'Espessamento pleural / sinal da pleura dividida'],
      rx: 'Placas pleurais calcificadas em "folha de azevinho" (holly-leaf) na pleura parietal lateral e cúpulas diafragmáticas.',
      usg: 'Espessamento pleural focal hipoecoico com sombra acústica se calcificado.',
      tc: '1) PLACAS PLEURAIS (marcador de exposição ao asbesto, benignas!): espessamento focal bem delimitado em platô na pleura PARIETAL bilateral (6ª–9ª costelas e cúpulas diafragmáticas, poupando ápices e seios costofrênicos!), frequentemente calcificadas; 2) ASBESTOSE (fibrose pulmonar): linhas curvilíneas subpleurais, bandas parenquimatosas, reticulação basal posterior e faveolamento (padrão PIU-like) + risco aumentado de atelectasia redonda, carcinoma broncogênico e mesotelioma!',
      rm: 'Sem papel rotineiro.',
      ddx: 'Mesotelioma pleural (espessamento circunferencial nodular acometendo pleura mediastinal!), fibrotórax pós-empiema/hemotórax (unilateral), FPI (sem placas pleurais).',
      report: 'Achado: Placas pleurais focais [parcialmente calcificadas] na pleura parietal bilateral e cúpulas diafragmáticas, [associadas/não associadas] a reticulado subpleural basal e bandas parenquimatosas.\nImpressão: Achados compatíveis com exposição prévia ao asbesto [com sinais de asbestose pulmonar].'
    },

    // =========================================================================
    // 9. EXPANSÃO V6 — NEURO & C/P (+8)
    // =========================================================================
    {
      name: 'Meningioma do Sulco Olfatório vs. Estesioneuroblastoma',
      sys: 'Neuro & C/P',
      findings: ['Cauda dural', 'Espessamento cortical / hiperostose', 'Lesão lítica / destruição cortical'],
      rx: 'Sem papel diagnóstico.',
      usg: 'Não aplicável.',
      tc: 'MENINGIOMA: massa hiperdensa na fossa anterior com HIPEROSTOSE da lâmina crivosa e calcificações (sem destruição nasal). ESTESIONEUROBLASTOMA (neuroblastoma olfatório): massa centrada no teto da fossa nasal que DESTRÓI a lâmina crivosa e invade a fossa craniana anterior ("em ampulheta").',
      rm: 'Estesioneuroblastoma clássico: massa em "ampulheta" cruzando a lâmina crivosa com CISTOS PERITUMORAIS NA INTERFACE TUMOR-CÉREBRO (sinal altamente específico!) e realce intenso. Meningioma: base dural larga, cauda dural e fenda liquórica preservada.',
      ddx: 'Carcinoma nasossinusal indiferenciado (SNUC), linfoma nasossinusal, papiloma invertido, encefalocele.',
      report: 'Achado: Lesão expansiva na região do [sulco olfatório / teto etmoidal-fossa anterior em ampulheta], apresentando [cauda dural e hiperostose / erosão da lâmina crivosa e cistos marginais na interface encefálica].\nImpressão: Achados sugestivos de [meningioma do sulco olfatório / estesioneuroblastoma].'
    },
    {
      name: 'Oligodendroglioma (Calcificações Corticais-Subcorticais Frontais)',
      sys: 'Neuro & C/P',
      findings: ['Calcificações periventriculares / parenquimatosas'],
      rx: 'Calcificações intracranianas grosseiras (raramente vistas no RX).',
      usg: 'Não aplicável.',
      tc: 'Exame-chave para calcificação: massa córtico-subcortical no LOBO FRONTAL (mais comum!) contendo CALCIFICAÇÕES GROSSEIRAS GIRIFORMES (~70–90% — tumor supratentorial que mais calcifica em adultos!) e eventual remodelamento/afilamento da tábua interna adjacente.',
      rm: 'Lesão expansiva córtico-subcortical heterogênea hiperintensa em T2/FLAIR (sem "T2-FLAIR mismatch", ao contrário do astrocitoma IDH-mutado!), focos de queda de sinal no SWI (calcificação), mínimo edema e realce ausente ou discreto (realce/rCBV elevado sugerem grau 3 — definição molecular OMS exige IDH-mutado + codeleção 1p/19q).',
      ddx: 'Astrocitoma difuso IDH-mutado (sinal do T2-FLAIR mismatch!), ganglioglioma (temporal/jovens), DNET (bolhas corticais), glioblastoma.',
      report: 'Achado: Lesão expansiva córtico-subcortical no lobo [frontal], contendo calcificações grosseiras giriformes e discreto/ausente realce pós-contraste.\nImpressão: Aspecto sugestivo de glioma difuso de baixo grau — considerar oligodendroglioma (IDH-mutado, 1p/19q codeletado) como principal hipótese.'
    },
    {
      name: 'Esclerose Mesial Temporal (Epilepsia do Lobo Temporal)',
      sys: 'Neuro & C/P',
      findings: ['Retração / redução volumétrica'],
      rx: 'Não aplicável.',
      usg: 'Não aplicável.',
      tc: 'Insensível para diagnóstico.',
      rm: 'Protocolo epilepsia (CORONAL T2 e FLAIR de alta resolução perpendicular ao eixo longo do hipocampo!): sinais primários = 1) ATROFIA HIPOCAMPAL (redução volumétrica + perda das digitações da cabeça hipocampal); 2) HIPERSINAL EM T2/FLAIR do hipocampo; 3) Perda da arquitetura laminar interna. Sinais secundários: alargamento do corno temporal, atrofia do fórnix e corpo mamilar ipsilaterais (checar sempre "patologia dual" — ex.: displasia cortical focal!).',
      ddx: 'Encefalite límbica/herpética (hipocampo AUMENTADO e agudo!), tumor glial temporal de baixo grau, status epiléptico transitório.',
      report: 'Achado: Redução volumétrica e perda da arquitetura interna do hipocampo [direito/esquerdo] associadas a hipersinal em T2/FLAIR e discreto alargamento compensatório do corno temporal ipsilateral.\nImpressão: Achados compatíveis com esclerose mesial temporal à [ ].'
    },
    {
      name: 'Doença de Creutzfeldt-Jakob ("Cortical Ribboning" & Pulvinar na DWI)',
      sys: 'Neuro & C/P',
      findings: ['Restrição à difusão (DWI)', 'Hipersinal T2/FLAIR em núcleos da base'],
      rx: 'Não aplicável.',
      usg: 'Não aplicável.',
      tc: 'Habitualmente normal ou atrofia rapidamente progressiva.',
      rm: 'DWI é a sequência MAIS SENSÍVEL (> 90%) na demência rapidamente progressiva + mioclonias: 1) HIPERSINAL CORTICAL EM FITA ("cortical ribboning" — DWI > FLAIR, geralmente assimétrico nos córtices frontal/parietal/ínsula, poupando giro pré-central!); 2) Hipersinal/restrição nos núcleos da base (caudado e putâmen anterior) e tálamos dorsomediais ("sinal do taco de hóquei" / pulvinar na variante vDCJ), SEM realce ou efeito de massa!',
      ddx: 'Status epiléptico (correlacionar EEG — geralmente reverte!), encefalite autoimune, hipoglicemia/hiperamonemia grave, encefalopatia hipóxico-isquêmica.',
      report: 'Achado: Hipersinal cortical assimétrico em faixa ("cortical ribboning") e acometimento do estriado/tálamo medial muito mais evidente na sequência DWI (com queda no ADC) do que no FLAIR, sem realce pós-contraste.\nImpressão: Achados altamente sugestivos de doença priônica (doença de Creutzfeldt-Jakob) no contexto de demência rapidamente progressiva.'
    },
    {
      name: 'Síndrome de Guillain-Barré & Síndrome da Cauda Equina (RM Lombar)',
      sys: 'Neuro & C/P',
      findings: ['Compressão / espessamento neural', 'Realce leptomeníngeo / paquimeníngeo'],
      rx: 'Não aplicável.',
      usg: 'Não aplicável.',
      tc: 'Pode mostrar hérnia discal volumosa ou fratura comprimindo o canal, mas não avalia raízes da cauda equina.',
      rm: '1) SÍNDROME DA CAUDA EQUINA (emergência neurocirúrgica!): volumosa extrusão discal central (L4–L5 / L5–S1), hematoma ou tumor obliterando o saco tecal e comprimindo gravemente as raízes da cauda equina (anestesia em sela + retenção urinária!); 2) GUILLAIN-BARRÉ (polirradiculoneuropatia aguda): espessamento liso e REALCE INTENSO DAS RAÍZES DA CAUDA EQUINA (predominando nas raízes ANTERIORES/motoras!) sem lesão expansiva ou compressão.',
      ddx: 'Carcinomatose/linfomatose leptomeníngea (realce NODULAR "em contas de rosário"!), aracnoidite adesiva (raízes coladas à periferia — "saco tecal vazio"!), CIDP, CMV/polirradiculite.',
      report: 'Achado: [Volumosa extrusão discal central em [ ] obliterando o canal vertebral e comprimindo severamente as raízes da cauda equina / Realce liso e simétrico das raízes da cauda equina (predominando nas raízes anteriores) sem lesão compressiva].\nImpressão: Achados compatíveis com [compressão grave da cauda equina — correlação urgente / polirradiculopatia inflamatória (síndrome de Guillain-Barré)].'
    },
    {
      name: 'Fístula Arteriovenosa Dural Espinal (FAVd)',
      sys: 'Neuro & C/P',
      findings: ['Flow-voids vasculares / nidus', 'Edema da medula óssea'],
      rx: 'Não aplicável.',
      usg: 'Não aplicável.',
      tc: 'Angio-TC espinal pode auxiliar na localização do nível do shunt.',
      rm: 'Homem > 50 anos com paraparesia progressiva (mielopatia congestiva — diagnóstico muito esquecido!): 1) Edema centromedular extenso hiperintenso em T2 envolvendo o CONE MEDULAR e medula torácica baixa (frequentemente com realce medular focal); 2) Múltiplos "FLOW-VOIDS" SERPIGINOSOS PERIMEDULARES na superfície dorsal da medula em T2 (veias perimedulares arterializadas e dilatadas!) que realçam intensamente pós-contraste (confirmar nível por angiografia medular!).',
      ddx: 'Mielite transversa (NÃO tem flow-voids perimedulares — cuidado: corticoide piora a FAVd!), ependimoma/astrocitoma medular, infarto medular.',
      report: 'Achado: Extensa área de hipersinal centromedular em T2 envolvendo a medula torácica inferior e cone medular, associada a múltiplos flow-voids serpiginosos perimedulares dorsais com intenso realce pós-contraste.\nImpressão: Achados altamente sugestivos de fístula arteriovenosa dural espinal (FAVd) com mielopatia congestiva — indicada angiografia espinal.'
    },
    {
      name: 'Celulite Pré-septal vs. Pós-septal (Orbitária) & Trombose do Seio Cavernoso',
      sys: 'Neuro & C/P',
      findings: ['Realce em anel', 'Sinal do cordão / trombo intraluminal'],
      rx: 'Velamento de seios paranasais (não diferencia celulite pré de pós-septal!).',
      usg: 'Pode identificar dilatação da veia oftálmica superior.',
      tc: 'TC de órbitas/seios com contraste (emergência oftalmológica!): PRÉ-SEPTAL = edema e borramento restrito às pálpebras, anterior ao septo orbitário (gordura pós-septal preservada!). PÓS-SEPTAL (ORBITÁRIA) = densificação da gordura retrobulbar/extraconal frequentemente secundária à etmoidite + pesquisa de ABSCESSO SUBPERIOSTEAL (coleção biconvexa com realce periférico junto à lâmina papirácea!), proptose e TROMBOSE DO SEIO CAVERNOSO (abaulamento lateral + falhas de enchimento no seio cavernoso + dilatação da veia oftálmica superior!).',
      rm: 'Padrão-ouro para avaliar extensão intracraniana, nervo óptico e trombose de seio cavernoso.',
      ddx: 'Pseudotumor orbitário (mialgia/miosite sem sinusite), rabdomiossarcoma (crianças), linfoma orbitário.',
      report: 'Achado: [Espessamento e densificação de partes moles palpebrais restritos ao compartimento pré-septal / Densificação da gordura orbitária pós-septal secundária à sinusopatia etmoidal, associada a coleção subperiosteal junto à lâmina papirácea medindo [ ] mm].\nImpressão: Achados compatíveis com [celulite pré-septal / celulite orbitária pós-septal complicada com abscesso subperiosteal].'
    },
    {
      name: 'Otomastoidite Aguda Coalescente & Petrosite',
      sys: 'Neuro & C/P',
      findings: ['Lesão lítica / destruição cortical', 'Realce em anel', 'Sinal do cordão / trombo intraluminal'],
      rx: 'Insensível — não utilizar para complicações.',
      usg: 'Avalia apenas abscesso subperiosteal retroauricular superficial.',
      tc: 'TC de ossos temporais com contraste (emergência!): diferencia otomastoidite simples (apenas líquido nas células mastóideas) de MASTOIDITE COALESCENTE (EROSÃO/DESTRUIÇÃO DOS SEPTOS ÓSSEOS INTERCELULARES e da cortical mastóidea!), permitindo rastrear complicações: abscesso subperiosteal/de Bezold (pescoço!), empiema epidural/subdural, abscesso temporal/cerebelar e TROMBOSE DO SEIO SIGMOIDE! Extensão ao ápice petroso = petrosite (síndrome de Gradenigo).',
      rm: 'Padrão-ouro para complicações intracranianas (DWI detecta empiema/abscesso e venografia confirma trombose de seio sigmoide).',
      ddx: 'Colesteatoma (sem febre aguda, erosão do esporão de Chaussé), rabdomiossarcoma, histiocitose de células de Langerhans.',
      report: 'Achado: Velamento completo das células da mastoide [ ] associado à erosão dos septos ósseos intercelulares e deiscência cortical [com coleção subperiosteal / sem sinais de trombose do seio sigmoide].\nImpressão: Achados compatíveis com otomastoidite aguda coalescente.'
    },

    // =========================================================================
    // 10. EXPANSÃO V6 — MSK (+7)
    // =========================================================================
    {
      name: 'Sinovite Vilonodular Pigmentada / Tumor Tenossinovial de Células Gigantes (PVNS)',
      sys: 'MSK',
      findings: ['Derrame articular / Sinovite', 'Micro-hemorragias (SWI / T2*)', 'Erosão articular / sinal da gaivota'],
      rx: 'Derrame articular denso, erosões marginais bem delimitadas com esclerose fina em ambos os lados da articulação ("erosões em espelho"), com espaço articular e mineralização preservados (SEM calcificações!).',
      usg: 'Espessamento sinovial nodular hipoecoico hipervascular + derrame articular.',
      tc: 'Define erosões subcondrais/cistos e ausência de calcificações (diferencia da condromatose sinovial!).',
      rm: 'Patognomônico: proliferação sinovial nodular/difusa com MARCADO HIPOSSINAL EM T1 E T2 (depósito de hemossiderina!), apresentando o clássico ARTEFATO DE "BLOOMING" (expansão do hipossinal) nas sequências gradiente-eco (T2* / GRE), associado a derrame articular e erosões ósseas.',
      ddx: 'Artropatia hemofílica (história clínica, crianças), condromatose sinovial (corpos calcificados e SEM blooming!), amiloidose, gota.',
      report: 'Achado: Proliferação sinovial [focal/difusa] na articulação [ ] exibindo marcado hipossinal em T1 e T2 com efeito "blooming" na sequência gradiente-eco (T2*), associada a derrame articular e erosões ósseas marginais.\nImpressão: Achados característicos de tumor tenossinovial de células gigantes / sinovite vilonodular pigmentada (PVNS).'
    },
    {
      name: 'Condromatose Sinovial Primária',
      sys: 'MSK',
      findings: ['Derrame articular / Sinovite', 'Matriz condroide (arcos e anéis)'],
      rx: 'Múltiplos corpos livres intra-articulares calcificados (70–95%) de TAMANHO SEMELHANTE ("em anel e arco" / "pipoca") distribuídos por toda a articulação (joelho/quadril/cotovelo), com espaço articular inicialmente preservado e erosões por pressão.',
      usg: 'Múltiplos corpos hiperecogênicos intra-articulares móveis com sombra acústica posterior + derrame.',
      tc: 'Excelente para quantificar corpos calcificados intra-articulares e planejar remoção artroscópica.',
      rm: 'Indispensável nos ~20% NÃO calcificados: múltiplos nódulos intra-articulares lobulados isointensos em T1 e hiperintensos em T2 (cartilagem hialina) com realce periférico e SEM artefato blooming.',
      ddx: 'Condromatose sinovial secundária (poucos corpos de tamanhos DIFERENTES + osteoartrite avançada!), PVNS (sem calcificação + blooming!), osteocondrite dissecante.',
      report: 'Achado: Múltiplos corpos intra-articulares [calcificados/cartilaginosos] de dimensões uniformes distribuídos nos recessos da articulação [ ], associados a derrame articular e erosões extrínsecas.\nImpressão: Achados compatíveis com condromatose sinovial primária.'
    },
    {
      name: 'Artropatia por Cristais de Pirofosfato de Cálcio (CPPD / Pseudogota)',
      sys: 'MSK',
      findings: ['Calcificação distrófica / vascular', 'Cisto subcondral / geodo & osteófito'],
      rx: '1) CONDROCALCINOSE: calcificação linear fina da fibrocartilagem (meniscos do joelho, complexo da fibrocartilagem triangular do punho — CFCT!, sínfise púbica) e cartilagem hialina; 2) ARTROPATIA POR CPPD: aspecto "OA-like" (osteófitos em gancho, esclerose, grandes cistos subcondrais), porém em LOCALIZAÇÕES ATÍPICAS para artrose primária: articulação radiocarpal (SLAC wrist!), 2ª e 3ª MCFs (osteófitos em gancho!), patelofemoral isolada e glenoumeral!',
      usg: 'Depósitos hiperecogênicos lineares DENTRO da camada de cartilagem hialina (diferente da gota, onde o duplo contorno fica na SUPERFÍCIE da cartilagem!).',
      tc: 'Sensível para calcificação do ligamento transverso do atlas ("síndrome do dente coroado" — crowned dens syndrome!).',
      rm: 'Focos de hipossinal em T1/T2 nos meniscos/CFCT (cuidado para não confundir condrocalcinose com rotura meniscal!).',
      ddx: 'Hemocromatose (osteófitos em gancho nas 2ª–5ª MCFs — idêntica!), osteoartrite primária, gota (duplo contorno superficial!).',
      report: 'Achado: Calcificações lineares na fibrocartilagem/cartilagem hialina (condrocalcinose) em [ ], associadas a alterações degenerativas [radiocarpais / 2ª–3ª MCFs / patelofemorais] com cistos subcondrais e osteófitos.\nImpressão: Achados compatíveis com artropatia por deposição de cristais de pirofosfato de cálcio (CPPD).'
    },
    {
      name: 'Artropatia Neuropática (Articulação de Charcot — 6 Ds)',
      sys: 'MSK',
      findings: ['Lesão lítica / destruição cortical', 'Edema da medula óssea', 'Derrame articular / Sinovite'],
      rx: 'Mnemônico dos "6 Ds" (pé diabético no mediopé/Lisfranc, ombro na siringomielia!): 1) Densidade óssea preservada/esclerótica; 2) Destruição articular grave; 3) Debris ósseos intra-articulares; 4) Distensão articular (derrame volumoso); 5) Desorganização; 6) Deslocamento/luxação (pé em "mata-borrão" — rocker-bottom!).',
      usg: 'Derrame e fragmentação superficial.',
      tc: 'Mapeia colapso do mediopé, subluxações e fragmentação para planejamento ortopédico.',
      rm: 'Desafio clássico — CHARCOT AGUDO vs. OSTEOMIELITE: Charcot = acomete articulações do MEDIOPÉ (Lisfranc/Chopart), edema poliarticular subcondral simétrico, cistos subcondrais, corpos livres e SEM úlcera/trajeto fistuloso contíguo! Osteomielite = acomete pontos de pressão (calcâneo, cabeças metatarsais, dedos), úlcera cutânea + trajeto fistuloso levando direto ao osso + "ghost sign" (ossos desaparecem no T1 e reaparecem no T2/pós-contraste).',
      ddx: 'Osteomielite (frequentemente coexistem — procurar úlcera/fístula e abscesso!), osteoartrite grave, artrite séptica.',
      report: 'Achado: Acentuada desorganização, fragmentação óssea, subluxação e esclerose comprometendo as articulações do [mediopé/Lisfranc], com preservação relativa da mineralização e [sem/com] trajeto fistuloso cutâneo adjacente.\nImpressão: Achados compatíveis com neuroartropatia de Charcot.'
    },
    {
      name: 'Osteocondrite Dissecante (Joelho / Tálus / Capítulo)',
      sys: 'MSK',
      findings: ['Edema da medula óssea', 'Avulsão óssea / fragmento cortical'],
      rx: 'Lesão osteocondral subcondral bem delimitada com halo radiolucente — topografias clássicas: face LATERAL DO CÔNDILO FEMORAL MEDIAL (75%!), cúpula medial/lateral do tálus e capítulo umeral (adolescentes esportistas).',
      usg: 'Limitado para estabilidade profunda.',
      tc: 'Define tamanho do fragmento ósseo, esclerose da base e corpos livres.',
      rm: 'Padrão-ouro para definir ESTABILIDADE (critérios de De Smet — determinam cirurgia!): lesão INSTÁVEL apresenta: 1) Linha de HIPERSINAL EM T2 (líquido articular) dissecando completamente a interface entre o fragmento e o osso hospedeiro; 2) Cisto subcondral > 5 mm sob o fragmento; 3) Descontinuidade focal da cartilagem articular sobrejacente; 4) Fragmento deslocado (corpo livre intra-articular).',
      ddx: 'Variação normal da ossificação epifisária (crianças < 10 anos, posterior, sem edema!), fratura subcondral por insuficiência (SIFK — adultos mais velhos), osteonecrose espontânea.',
      report: 'Achado: Lesão osteocondral na [face lateral do côndilo femoral medial / cúpula talar], medindo [ ] mm, [sem/com] linha de hipersinal em T2 na interface osteocondral, cistos subcondrais ou descontinuidade da cartilagem.\nImpressão: Osteocondrite dissecante com sinais de [estabilidade / instabilidade].'
    },
    {
      name: 'Capsulite Adesiva do Ombro (Ombro Congelado)',
      sys: 'MSK',
      findings: ['Espessamento tendíneo / fascial', 'Derrame articular / Sinovite'],
      rx: 'Normal ou osteopenia por desuso (exclui artrose e tendinite calcária).',
      usg: 'Espessamento do ligamento coracoumeral (> 2–3 mm), hiperemia no intervalo rotador e restrição dinâmica do deslizamento do subescapular.',
      tc: 'Sem papel diagnóstico.',
      rm: 'Critérios diagnósticos na RM sem/com contraste: 1) Espessamento (≥ 4 mm) e hipersinal em T2/realce da cápsula no RECESSO AXILAR; 2) Espessamento do LIGAMENTO CORACOUMERAL (> 3–4 mm); 3) Obliteração da gordura normal do triângulo subcoracoide / INTERVALO DOS ROTADORES com realce inflamatório (sempre correlacionar com restrição clínica ativa e passiva da rotação externa!).',
      ddx: 'Sinovite inflamatória / artrite, rotura do manguito rotador, osteoartrite glenoumeral.',
      report: 'Achado: Espessamento (medindo [ ] mm) e edema/realce da cápsula articular no recesso axilar, associados a espessamento do ligamento coracoumeral e borramento da gordura do intervalo dos rotadores.\nImpressão: Achados de RM compatíveis com capsulite adesiva do ombro (correlacionar clinicamente).'
    },
    {
      name: 'Tendinopatia / Rotura do Tendão Tibial Posterior & Lesão de Lisfranc',
      sys: 'MSK',
      findings: ['Espessamento tendíneo / fascial', 'Avulsão óssea / fragmento cortical', 'Edema da medula óssea'],
      rx: 'TIBIAL POSTERIOR: pé plano adquirido no RX com carga (Meary < −4°, pitch < 20°). LISFRANC (RX AP/Oblíqua com carga!): perda do alinhamento entre a borda medial da base do 2º metatarso e o cuneiforme medial (diástase > 2 mm entre 1º e 2º metatarsos!) + "SINAL DA MANCHA" (fleck sign = pequeno fragmento de avulsão óssea no espaço C1–M2 = patognomônico!).',
      usg: 'Avalia tendinopatia, tenossinovite e rotura longitudinal/completa do tibial posterior atrás do maléolo medial.',
      tc: 'Padrão-ouro ósseo na lesão de Lisfranc (detecta avulsão plantar do ligamento de Lisfranc e subluxação sutil).',
      rm: 'TIBIAL POSTERIOR: hipertrofia (> 2× o diâmetro do flexor longo dos dedos — tipo I), afinamento (tipo II) ou rotura completa com retração (tipo III) + avaliar lesão associada do ligamento mola (spring ligament!). LISFRANC: descontinuidade e edema do ligamento de Lisfranc (cuneiforme medial → base plantar do 2º metatarso).',
      ddx: 'Entorse simples do mediopé (nunca liberar sem descartar Lisfranc em trauma axial!), coalizão tarsal, artropatia de Charcot.',
      report: 'Achado: [Espessamento/afinamento e rotura [parcial/completa] do tendão tibial posterior no trajeto retromaleolar/inframaleolar / Descontinuidade do ligamento de Lisfranc com diástase C1–M2 e fragmento de avulsão ("fleck sign")].\nImpressão: Achados compatíveis com [disfunção do tendão tibial posterior / lesão do complexo ligamentar de Lisfranc].'
    },

    // =========================================================================
    // 11. EXPANSÃO V6 — VARIAÇÕES ANATÔMICAS (+6)
    // =========================================================================
    {
      name: 'Veia Cava Superior Esquerda Persistente (VCSEP)',
      sys: 'Variações Anatômicas',
      findings: ['Variação anatômica / pseudolesão'],
      rx: 'Alargamento paramediastinal esquerdo sutil ou cateter venoso central descendo pela borda esquerda do mediastino (não confundir com posicionamento arterial ou extravascular!).',
      usg: 'Ecocardiografia mostra seio coronário dilatado (confirmado por teste de bolhas em membro superior esquerdo).',
      tc: 'Anomalia venosa torácica mais comum (~0,3–0,5%): vaso vertical descendo à esquerda do arco aórtico (anterior ao hilo esquerdo) drenando no SEIO CORONÁRIO DILATADO (~90%) — geralmente associada à VCS direita normal (dupla VCS), podendo haver ausência da veia braquiocefálica esquerda.',
      rm: 'Mesmo trajeto anatômico sem radiação (avaliar drenagem anômala no átrio esquerdo nos ~10% com shunt D→E!).',
      ddx: 'Cateter mal posicionado em aorta/pleura/mediastino, drenagem venosa pulmonar anômala parcial (veia vertical sobe para braquiocefálica!), linfonodomegalia mediastinal.',
      report: 'Achado: Identifica-se veia cava superior esquerda persistente descendo lateralmente ao arco aórtico e drenando no seio coronário (discretamente ectasiado), coexistindo com veia cava superior direita habitual.\nImpressão: Variação anatômica vascular (veia cava superior esquerda persistente).'
    },
    {
      name: 'Divertículo de Kommerell & Arco Aórtico à Direita',
      sys: 'Variações Anatômicas',
      findings: ['Variação anatômica / pseudolesão', 'Compressão vascular (Nutcracker / May-Thurner)'],
      rx: 'Botão aórtico à direita da traqueia com indentação traqueal direita e ausência do botão aórtico esquerdo.',
      usg: 'Ecocardiografia fetal/pediátrica avalia associação com cardiopatias congênitas (tetralogia de Fallot/truncus no tipo imagem em espelho!).',
      tc: 'Arco aórtico cruzando sobre o brônquio principal DIREITO: 1) Com artéria subclávia esquerda aberrante (mais comum em adultos, raro cardiopatia): a origem dilatada aneurismática da subclávia retroesofágica constitui o DIVERTÍCULO DE KOMMERELL (pode formar anel vascular com ligamento arterioso causando disfagia/dispneia!); 2) Tipo "imagem em espelho" (sem vaso retroesofágico — > 90% associado a cardiopatia congênita cianótica!).',
      rm: 'Angio-RM define o anel vascular e o grau de compressão traqueoesofágica sem radiação.',
      ddx: 'Duplo arco aórtico (anel vascular completo sintomático em lactentes), massa mediastinal direita, aneurisma sacular aórtico.',
      report: 'Achado: Arco aórtico situado à direita da traqueia associado a artéria subclávia esquerda aberrante de trajeto retroesofágico, com dilatação focal em sua origem compatível com divertículo de Kommerell (medindo [ ] mm).\nImpressão: Variação anatômica do arco aórtico (avaliar compressão traqueoesofágica).'
    },
    {
      name: 'Cisto de Tornwaldt (Nasofaringe — Linha Média)',
      sys: 'Variações Anatômicas',
      findings: ['Variação anatômica / pseudolesão', 'T2 muito hiperintenso', 'Hipersinal T1 (sem contraste)'],
      rx: 'Sem papel diagnóstico.',
      usg: 'Não aplicável.',
      tc: 'Pequena lesão hipoatenuante bem delimitada na linha média da parede posterior da nasofaringe (entre os músculos longos da cabeça), sem erosão óssea do clivo.',
      rm: 'Achado incidental benigno clássico (~2–4% das RMs de crânio): formação ovalada bem circunscrita exatamente na LINHA MÉDIA da parede posterior da nasofaringe (bursa faríngea / remanescente notocordal), hiperintensa em T2 e frequentemente hiperintensa em T1 (conteúdo proteico!), SEM realce sólido interno e sem invasão dos músculos pré-vertebrais ou clivo.',
      ddx: 'Cisto de retenção mucoso (geralmente fora da linha média!), hipertrofia adenoideana (estrias com realce), carcinoma nasofaríngeo (realce sólido, invasivo e linfonodomegalias!).',
      report: 'Achado: Pequena formação cística bem delimitada na linha média da parede posterior da nasofaringe, medindo [ ] mm, com hipersinal em T2 [e T1] e sem realce interno ou erosão óssea.\nImpressão: Achado incidental benigno compatível com cisto de Tornwaldt.'
    },
    {
      name: 'Artéria Carótida Interna Aberrante & Bulbo Jugular Alto / Deiscente',
      sys: 'Variações Anatômicas',
      findings: ['Variação anatômica / pseudolesão'],
      rx: 'Não aplicável.',
      usg: 'Não aplicável.',
      tc: 'TC de ossos temporais (armadilhas "DON\'T BIOPSY!" em pacientes com massa pulsátil retrotimpânica!): 1) ACI ABERRANTE: ausência do segmento vertical do canal carotídeo com vaso entrando na cavidade timpânica pela parede posterior/inferior (sobre o promontório coclear); 2) BULBO JUGULAR ALTO / DEISCENTE: teto do bulbo jugular ultrapassando o nível do assoalho do CAI / janela redonda, com ausência da lâmina óssea (deiscência) projetando-se na orelha média (risco de hemorragia catastrófica em miringotomia/biópsia!).',
      rm: 'Angio-RM confirma continuidade vascular com a ACI ou veia jugular interna.',
      ddx: 'Paraganglioma timpânico / jugulotimpânico (glomus — massa sólida com erosão permeativa "em roído de traça"!), artéria estapediana persistente.',
      report: 'Achado: [Trajeto aberrante da artéria carótida interna intratimpânica com deiscência da placa carotídea / Bulbo jugular [direito/esquerdo] alto com deiscência focal de sua placa óssea projetando-se na cavidade timpânica].\nImpressão: Variação anatômica vascular crítica ("não biopsiar") — correlacionar com otoscopia.'
    },
    {
      name: 'Músculo Sóleo Acessório & Ossículo Supratroclear / Supracondilar',
      sys: 'Variações Anatômicas',
      findings: ['Variação anatômica / pseudolesão'],
      rx: 'SÓLEO ACESSÓRIO: obliteração da gordura do triângulo de Kager (anterior ao tendão de Aquiles) simulando massa de partes moles no perfil do tornozelo! PROCESSO SUPRACONDILAR DO ÚMERO: esporão ósseo na face anteromedial do úmero distal apontando PARA O COTOVELO (diferente de osteocondroma, que aponta LONGE da articulação!).',
      usg: 'Sóleo acessório mostra ecotextura muscular fibrilar típica idêntica ao músculo adjacente.',
      tc: 'Processo supracondilar não apresenta continuidade medular de osteocondroma.',
      rm: 'Músculo sóleo acessório: massa no triângulo de Kager com sinal idêntico ao músculo esquelético normal em TODAS as sequências, sem realce anômalo (pode causar dor/síndrome compartimental ao esforço!).',
      ddx: 'Sarcoma de partes moles (sinal diferente do músculo e realce!), lipoma, rotura/hematoma do Aquiles, osteocondroma (no cotovelo).',
      report: 'Achado: Estrutura de partes moles localizada no triângulo de Kager exibindo sinal idêntico ao parênquima muscular adjacente em todas as sequências.\nImpressão: Variação anatômica benigna compatível com músculo sóleo acessório.'
    },
    {
      name: 'Situs Inversus Totalis & Heterotaxia (Poliesplenia vs. Asplenia)',
      sys: 'Variações Anatômicas',
      findings: ['Variação anatômica / pseudolesão'],
      rx: 'Situs inversus totalis: imagem completa em espelho (dextrocardia + botão aórtico à direita + bolha gástrica à direita + fígado à esquerda — atenção: 20–25% têm Síndrome de Kartagener com bronquiectasias e sinusite!).',
      usg: 'Define posição cardíaca, hepática, esplênica e relação aorta/VCI.',
      tc: 'HETEROTAXIA (situs ambiguus): 1) POLIESPLENIA (isomerismo esquerdo): múltiplos pequenos baços à direita/esquerda, fígado na linha média, INTERRUPÇÃO DA VCI com continuação pela veia ázigos/hemiázigos, ambos pulmões bilobados (brônquios hiparteriais) e má rotação intestinal; 2) ASPLENIA (isomerismo direito): ausência de baço, ambos pulmões trilobados (brônquios eparteriais), aorta e VCI justapostas do mesmo lado e cardiopatia congênita complexa grave!',
      rm: 'RM cardíaca define drenagem venosa sistêmica/pulmonar e conexões atrioventriculares.',
      ddx: 'Dextrocardia isolada com situs solitus (alto risco de cardiopatia congênita!), baço acessório/esplenose pós-trauma.',
      report: 'Achado: [Inversão completa em espelho das vísceras torácicas e abdominais (dextrocardia, fígado à esquerda, baço e estômago à direita) / Achados de heterotaxia com múltiplos baços, fígado mediano e interrupção da VCI com continuação pela ázigos].\nImpressão: [Situs inversus totalis / Síndrome de heterotaxia (poliesplenia)].'
    }
  ];

  // Evita qualquer duplicata por nome normalizado e garante template de laudo em 100% dos itens
  const norm = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  const existingNames = new Set(glossaryData.map(g => norm(g.name)));
  extraEntries.forEach(entry => {
    if (!entry.report) {
      const bestMod = (entry.tc && !/^não|^sem papel/i.test(entry.tc))
        ? entry.tc
        : ((entry.rm && !/^não|^sem papel/i.test(entry.rm)) ? entry.rm : (entry.usg || entry.rx || ''));
      entry.report = `Achado: ${bestMod}\nImpressão: Aspecto de imagem compatível com ${entry.name} (correlacionar com dados clínicos e exames prévios).`;
    }
    if (!existingNames.has(norm(entry.name))) {
      glossaryData.push(entry);
      existingNames.add(norm(entry.name));
    }
  });
})();
