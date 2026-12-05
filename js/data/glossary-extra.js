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
      rm: 'CPRM (padrão-ouro): estenoses curtas multifocais intra e extra-hepáticas alternando com dilatações saculares ("aspecto em contas de rosário" / *beaded appearance*) e aspecto em "árvore podada" na fase avançada.',
      ddx: 'Colangite secundária (IgG4, isquêmica, recorrente), colangiocarcinoma hilar (Klatskin).'
    },
    {
      name: 'Doença de Caroli (Sinal do Ponto Central)',
      sys: 'Abdome & Pelve',
      findings: ['Dilatação de vias biliares / ureter', 'T2 muito hiperintenso'],
      rx: 'Não aplicável.',
      usg: 'Múltiplas formações císticas intra-hepáticas comunicantes com a árvore biliar e eventuais cálculos intraluminais.',
      tc: 'Dilatações saculares/fusiformes dos ductos biliares intra-hepáticos contendo no centro um pequeno foco com realce vascular — o clássico "Sinal do Ponto Central" (*central dot sign* = ramo portal envolvido pelo ducto dilatado!).',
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
      tc: 'Protótipo clássico do padrão de PAVIMENTAÇÃO EM MOSAICO (*crazy-paving*): áreas geográficas bem delimitadas de vidro fosco com superposição de espessamento septal interlobular e linhas intralobulares, poupando frequentemente ângulos costofrênicos (dissociação clínico-radiológica: TC muito alterada com paciente relativamente pouco dispneico!).',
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
      tc: 'Múltiplos nódulos periféricos e subpleurais em diferentes estágios evolutivos (sólidos + escavados de paredes variáveis), consolidações triangulares subpleurais (infartos) e o clássico "Sinal do Vaso Nutridor" (*feeding vessel sign* = ramo arterial levando direto ao nódulo).',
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
      rm: 'Sinal do "Alvo Excêntrico" (*eccentric target sign* — anel com pequeno nódulo excêntrico realçado na parede, altamente específico!) e sinal do alvo concêntrico em T2; perfusão rCBV BAIXA (diferente de linfoma/GBM) e geralmente SEM restrição intensa central na DWI (diferente de abscesso bacteriano!).',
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
      rm: 'Múltiplos *flow-voids* proeminentes nos núcleos da base ("nuvem de fumaça de cigarro" na angiografia) + "Sinal da Hera" (*ivy sign* = hipersinal/realce leptomeníngeo difuso nos sulcos no FLAIR por fluxo lento colateral pial) + infartos em zonas de fronteira (*watershed*).',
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
      rm: 'Clássico aspecto em "SAL E PIMENTA" (*salt-and-pepper*): pimenta = múltiplos *flow-voids* vasculares serpiginosos; sal = pequenos focos de hipersinal T1 (hemorragia subaguda/fluxo lento).',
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
      rm: 'Rotura longitudinal extensa com fragmento meniscal deslocado para o intercôndilo: "Sinal do Duplo LCP" (no sagital, fragmento do menisco medial paralelo e inferior ao LCP!), "Sinal do Duplo Corno Anterior" (*flipped meniscus*), ausência do sinal da gravata-borboleta (< 2 cortes) e fragmento visível no intercôndilo no coronal.',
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
      rx: 'ARTRITE REUMATOIDE: acometimento simétrico proximal (MCFs, IFPs, punhos — poupa IFDs!), osteopenia periarticular, estreitamento articular uniforme e EROSÕES MARGINAIS (sem osteófitos!). OSTEOARTRITE EROSIVA: acomete IFDs/IFPs em mulheres pós-menopausa com erosões CENTRAIS + osteófitos marginais = clássico "Sinal da Asa de Gaivota" (*gull-wing sign*)!',
      usg: 'Doppler de potência detecta sinovite ativa (pannus hipervascular) e erosões precoces.',
      tc: 'Define erosões e subluxações cárpicas/atlantoaxiais.',
      rm: 'Detecta precocemente sinovite com realce, tenossinovite e osteíte (edema medular — preditor de erosão!).',
      ddx: 'Artrite psoriásica (distribuição em raio, proliferação óssea, IFDs, "lápis na xícara"), gota.'
    },
    {
      name: 'Gota Tofácea (Erosão em Saca-Bocado com Borda Pendente)',
      sys: 'MSK',
      findings: ['Erosão articular / sinal da gaivota', 'Calcificação distrófica / vascular'],
      rx: 'Acometimento assimétrico (clássico na 1ª MTF — podagra): erosões justarticulares bem delimitadas "em saca-bocado" com BORDA CORTICAL PENDENTE (*overhanging edge*), espaço articular e densidade óssea PRESERVADOS até fases tardias e nódulos densos de partes moles (tofos).',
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
      usg: 'Estrutura cística TUBULAR e tortuosa extraovariana (ovário normal identificado separado!) com septos INCOMPLETOS ("sinal da cintura") e dobras mucosas espessadas em corte axial ("sinal da roda dentada" / *cogwheel* na aguda; "colar de contas" na crônica).',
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
      usg: 'Intracapsular: sinal da "escada" (*stepladder sign*). Extracapsular: clássico artefato em "TEMPESTADE DE NEVE" (*snowstorm*) no parênquima mamário ou linfonodos axilares!',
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
      rm: 'Detecta forma pré-deslizamento (*pre-slip*): edema medular perifizário e alargamento da fise antes de qualquer alteração radiográfica!',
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
    }
  ];

  // Evita qualquer duplicata por nome normalizado
  const norm = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  const existingNames = new Set(glossaryData.map(g => norm(g.name)));
  extraEntries.forEach(entry => {
    if (!existingNames.has(norm(entry.name))) {
      glossaryData.push(entry);
      existingNames.add(norm(entry.name));
    }
  });
})();
