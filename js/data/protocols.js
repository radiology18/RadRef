/* ==========================================================================

   RADREF — PROTOCOLOS DE EXAMES UNIFICADOS (TC, RM, RX, DXA, MMG, USG)

   ========================================================================== */

    /* ==========================================================================
       PROTOCOLOS ADICIONAIS: RX, DENSITOMETRIA (DXA), MAMOGRAFIA (MMG) & USG
       ========================================================================== */
    const extraModalitiesProtocols = [
      // ==================== RADIOGRAFIA (RX) ====================
      {
        title: 'RX de Tórax (PA e Perfil)',
        modality: 'RX',
        region: 'Tórax',
        contrast: 'sem',
        duration: '5 min',
        indications: 'Triagem cardiopulmonar, pneumonia, derrame pleural, pneumotórax, ICC, dispositivos (COT, CVC, marcapasso).',
        technique: [
          'Incidências padrão: PA em ortostase (distância foco-filme 1,80 m para evitar magnificação cardíaca) + Perfil esquerdo em inspiração profunda.',
          'Complementares: Decúbito lateral com raios horizontais (Laurell — confirma derrame pleural livre > 10–15 mL ou pneumotórax), Ápico-lordótica (ápices pulmonares e lobo médio) e Expiração forçada (pequeno pneumotórax / aprisionamento aéreo).'
        ],
        criteria: [
          'Rotação: processos espinhosos equidistantes das bordas mediais das clavículas.',
          'Inspiração: visualizar 9–10 arcos costais posteriores (ou 6 anteriores) acima da hemicúpula direita.',
          'Penetração/Exposição: corpos vertebrais torácicos discretamente visíveis através da silhueta cardíaca; escápulas fora dos campos pulmonares.',
          'Armadilhas (AP no leito): magnifica a área cardíaca (não laudar cardiomegalia por ICT > 0,50), alarga o mediastino e reduz a sensibilidade para derrame pleural laminar e pneumotórax anterior (buscar sinal do sulco profundo).'
        ]
      },
      {
        title: 'RX de Abdome Agudo (Rotina Completa)',
        modality: 'RX',
        region: 'Abdome e Pelve',
        contrast: 'sem',
        duration: '10 min',
        indications: 'Suspeita de obstrução intestinal, perfuração de víscera oca (pneumoperitônio), corpo estranho radiopaco, volvo.',
        technique: [
          'Três incidências clássicas: Abdome AP em decúbito dorsal, Abdome AP em ortostase e Tórax PA em ortostase (melhor incidência para pneumoperitônio subdiafragmático).',
          'Se paciente acamado: substituir ortostase por decúbito lateral esquerdo com raios horizontais (aguardar 5–10 min na posição antes do disparo para o ar livre subir entre fígado e parede abdominal).'
        ],
        criteria: [
          'Cobertura: incluir obrigatoriamente cúpulas diafragmáticas (na ortostase) até a sínfise púbica/região inguinal (no decúbito — pesquisar hérnia encarcerada).',
          'Regra 3–6–9 cm (diâmetro máximo normal): delgado ≤ 3 cm, cólon ≤ 6 cm, ceco ≤ 9 cm.',
          'Checklist crítico: ar livre subdiafragmático, sinal de Rigler (dupla parede), sinal do ligamento falciforme, níveis hidroaéreos escalonados (> 2,5 cm ou em alturas diferentes na mesma alça), pneumobilia vs. gás portal periférico e sinal do grão de café (volvo de sigmoide).'
        ]
      },
      {
        title: 'RX de Coluna (Cervical, Torácica e Lombar)',
        modality: 'RX',
        region: 'Musculoesquelético',
        contrast: 'sem',
        duration: '10 min',
        indications: 'Lombalgia/cervicalgia mecânica, escoliose (panorâmica com carga), instabilidade (dinâmicas), rastreio de fratura osteoporótica.',
        technique: [
          'Cervical: AP, Perfil e Transoral (odontoide C1–C2). Complementares: Nadador (se C7–T1 encoberta) e Flexão/Extensão (apenas se paciente consciente, sem déficit e sem fratura aguda).',
          'Lombar/Torácica: AP e Perfil em ortostase; Oblíquas (avaliação da pars interarticularis — "Scotty dog") e Dinâmicas (flexão/extensão) para espondilolistese instável.'
        ],
        criteria: [
          'Cervical adequada: deve visualizar da base do crânio até a transição C7–T1. Checar as 4 linhas de alinhamento (vertebral anterior, vertebral posterior, espinolaminar e ponta dos processos espinhosos) e espaço pré-vertebral (≤ 6 mm em C2; ≤ 22 mm em C6).',
          'Instabilidade lombar/cervical: translação > 3,5 mm ou angulação > 11° entre vértebras adjacentes.',
          'Atenção: em trauma de alta energia ou dor cervical pós-trauma com critérios NEXUS/Canadian positivos, o exame de escolha é a TC (não RX).'
        ]
      },
      {
        title: 'RX Musculoesquelético — Incidências Especiais (Ombro, Joelho, Quadril e Pé)',
        modality: 'RX',
        region: 'Musculoesquelético',
        contrast: 'sem',
        duration: '10 min',
        indications: 'Trauma osteoarticular, osteoartrite, impacto femoroacetabular (IFA), instabilidade patelofemoral e deformidades do pé.',
        technique: [
          'Ombro (série trauma): AP verdadeiro (Grashey — espaço glenoumeral livre), Perfil escapular (Y) e Axilar (ou Velpeau se dor intensa — essencial para não perder luxação posterior!).',
          'Joelho: AP com carga, Perfil a 30°, Axial de patela (Merchant/Sunrise) e Rosenberg (PA com carga a 45° de flexão — mais sensível para redução do espaço articular).',
          'Quadril/Bacia: AP panorâmica com rotação interna de 15° dos pés (corrige anteversão femoral) + Dunn 45°/90° (morfologia CAM) ou Lauenstein.',
          'Pé: AP, Oblíqua e Perfil COM CARGA (obrigatório para medir HVA, IMA, Meary e Calcaneal Pitch).'
        ],
        criteria: [
          'Regra de ouro no trauma: mínimo de 2 incidências ortogonais (90°), incluindo articulação proximal e distal em ossos longos.',
          'Sinais indiretos obrigatórios: sinal do coxim adiposo posterior no cotovelo (sempre patológico — sugere fratura oculta), nível lipo-hemático (lipo-hemartrose) no perfil com raios horizontais do joelho e arcos de Gilula no punho.'
        ]
      },

      // ==================== DENSITOMETRIA ÓSSEA (DXA) ====================
      {
        title: 'Densitometria Óssea (DXA) — Coluna, Fêmur e Antebraço (ISCD)',
        modality: 'DXA',
        region: 'Densitometria / Ósseo',
        contrast: 'sem',
        duration: '15–20 min',
        indications: 'Rastreamento de osteoporose (mulheres ≥ 65a, homens ≥ 70a ou fatores de risco), fratura por fragilidade, corticoterapia crônica, hiperparatireoidismo e monitorização terapêutica.',
        technique: [
          'Preparo: suspender suplementos de cálcio no dia do exame; adiar 7–14 dias após exames com contraste baritado/iodado ou radioisótopos; medir peso e estatura reais no dia.',
          'Sítios padrão: Coluna lombar (L1–L4) + Fêmur proximal (colo femoral e fêmur total).',
          'Rádio 33% (1/3 distal do antebraço não dominante): obrigatório em hiperparatireoidismo, obesidade acima do limite da mesa ou quando coluna/fêmur não são interpretáveis.'
        ],
        criteria: [
          'Qualidade de posicionamento: coluna reta e centralizada (visualizar T12 com costelas e cristas ilíacas no nível L4–L5 para contagem correta); fêmur com rotação interna de 15–25° (trocanter menor oculto ou minimamente visível) e diáfise paralela à borda.',
          'Exclusão vertebral (ISCD): excluir vértebra com fratura, esclerose/artrose focal grave, laminectomia, implante ou diferença de T-score > 1,0 DP em relação à vértebra adjacente. Requer mínimo de 2 vértebras avaliáveis (não laudar coluna com apenas 1 vértebra).',
          'Critérios OMS/ISCD: Mulheres pós-menopausa e homens ≥ 50a → usar T-score (Normal ≥ −1,0 | Osteopenia −1,1 a −2,4 | Osteoporose ≤ −2,5; classificar pelo menor T-score válido). Pré-menopausa, homens < 50a e crianças → usar Z-score (≤ −2,0 = "abaixo da faixa esperada para a idade").',
          'Seguimento: comparar sempre a DMO absoluta em g/cm² (NUNCA o T-score) no mesmo equipamento e verificar se a diferença excede a Mínima Variação Significativa (LSC).'
        ]
      },
      {
        title: 'DXA — Avaliação de Fraturas Vertebrais (VFA) & Composição Corporal',
        modality: 'DXA',
        region: 'Densitometria / Ósseo',
        contrast: 'sem',
        duration: '15 min',
        indications: 'VFA: perda de estatura (≥ 4 cm histórica ou ≥ 2 cm prospectiva), uso crônico de corticoide, T-score < −1,0 em idosos. Composição corporal: sarcopenia, obesidade, medicina esportiva e bariátrica.',
        technique: [
          'VFA: imagem lateral de baixa radiação de T4 a L4 em decúbito dorsal ou lateral.',
          'Composição Corporal Total: jejum mínimo de 4h, bexiga vazia, evitar exercício intenso nas 12–24h prévias; posicionar paciente centralizado com mãos em posição neutra (ou espelhamento se largura exceder a mesa).'
        ],
        criteria: [
          'VFA (Método Semiquantitativo de Genant): Grau 1 (leve: redução de altura 20–25%), Grau 2 (moderada: 25–40%), Grau 3 (grave: > 40%). Fratura por fragilidade Grau ≥ 2 confirma diagnóstico clínico de osteoporose mesmo com T-score na faixa de osteopenia.',
          'Composição Corporal: avaliar índice de massa magra apendicular (ALMI = MME/h² para sarcopenia), tecido adiposo visceral (VAT), percentual de gordura total e relação androide/ginoide.'
        ]
      },

      // ==================== MAMOGRAFIA (MMG) ====================
      {
        title: 'Mamografia Digital / Tomossíntese — Rastreamento & Diagnóstica',
        modality: 'MMG',
        region: 'Mama',
        contrast: 'sem',
        duration: '15 min',
        indications: 'Rastreamento populacional anual/bienal (CBR: a partir dos 40 anos) e investigação diagnóstica de nódulos, secreção papilar, dor focal ou controle BI-RADS 3.',
        technique: [
          'Incidências padrão: Craniocaudal (CC) e Médio-Lateral Oblíqua (MLO) bilaterais.',
          'Complementares diagnósticas: Compressão Seletiva (desfaz sobreposição de assimetria e define margens de nódulo), Magnificação (obrigatória para morfologia e distribuição de microcalcificações), Perfil absoluto 90° (leite de cálcio / localização espacial), XCCL (tecido lateral extremo) e Cleavage (região medial profunda).'
        ],
        criteria: [
          'Critérios de qualidade MLO: músculo peitoral bem incluído até o nível da linha do mamilo (PNL) com borda anterior convexa/reta, ângulo inframamário aberto, mamilo em perfil e sem dobras cutâneas.',
          'Critérios de qualidade CC: mamilo em perfil centralizado, inclusão do tecido medial, gordura retromamária visível e distância PNL com diferença ≤ 1 cm em relação à MLO.',
          'Checklist do radiologista (BI-RADS v2025): definir densidade mamária (A–D), comparar obrigatoriamente com exames prévios (assimetria nova/aumentada; termo "em desenvolvimento" removido na v2025), checar zonas cegas (retroareolar, medial profunda, retroglandular e cauda axilar) e correlacionar com DBT/CEM ou USG em mamas densas (C/D).'
        ]
      },
      {
        title: 'Mamografia com Implantes Mamários (Manobra de Eklund)',
        modality: 'MMG',
        region: 'Mama',
        contrast: 'sem',
        duration: '20 min',
        indications: 'Rastreamento e avaliação diagnóstica em pacientes portadoras de próteses mamárias (subglandulares ou submusculares).',
        technique: [
          'Protocolo de 8 incidências: 4 padrão (CC e MLO bilaterais com o implante) + 4 com deslocamento posterior do implante (Manobra de Eklund — empurra a prótese contra a parede torácica e traciona o parênquima mamário anteriormente).',
          'Atenção: não forçar Eklund se houver contratura capsular intensa (risco de dor/rotura).'
        ],
        criteria: [
          'As incidências com implante avaliam o tecido posterior, o contorno da prótese e calcificações capsulares; as incidências de Eklund oferecem compressão e contraste adequados para detectar microcalcificações e nódulos no parênquima anterior.',
          'Limitação crítica: a mamografia NÃO exclui rotura intracapsular (sensibilidade baixa — indicar RM sem contraste se suspeita de rotura); detecta sinais de rotura extracapsular (silicone livre no parênquima ou linfonodos axilares densos).'
        ]
      },

      // ==================== ULTRASSONOGRAFIA (USG) ====================
      {
        title: 'USG de Abdome Total (Rotina & Urgência)',
        modality: 'USG',
        region: 'Abdome e Pelve',
        contrast: 'sem',
        duration: '15–20 min',
        indications: 'Dor abdominal, icterícia, cólica biliar/renal, hepatopatia/esteatose, rastreamento de CHC e AAA, hematúria.',
        technique: [
          'Preparo: jejum de 6–8h (vesícula distendida e redução de gás intestinal) + bexiga moderadamente repleta.',
          'Transdutores: Convexo (2–5 MHz) para varredura geral + Linear de alta frequência (7–15 MHz) para avaliar superfície hepática (cirrose), parede da vesícula, apêndice cecal (compressão graduada) e parede abdominal.'
        ],
        criteria: [
          'Checklist de medidas: fígado (LHD ≤ 15–16 cm), colédoco (≤ 6 mm), veia porta (≤ 12–13 mm), parede vesicular (≤ 3 mm), baço (≤ 12–13 cm), rins (9–12 cm), aorta (< 3,0 cm), próstata (≤ 30 cm³) e resíduo pós-miccional (< 50 mL).',
          'Manobras que salvam o laudo: mudar decúbito (diferenciar cálculo móvel de pólipo fixo), pesquisar sinal de Murphy ultrassonográfico, artefato de cintilação (twinkling) para litíase renal/ureteral e pesquisa de líquido livre (Morrison, esplenorrenal e pelve).'
        ]
      },
      {
        title: 'USG de Tireoide & Pescoço (Cadeias Cervicais)',
        modality: 'USG',
        region: 'Pescoço / Tireoide',
        contrast: 'sem',
        duration: '15 min',
        indications: 'Nódulos tireoidianos, bócio, hipotireoidismo/tireoidite, seguimento pós-tireoidectomia, linfonodomegalias e glândulas salivares.',
        technique: [
          'Transdutor linear de alta frequência (10–15 MHz); paciente em decúbito dorsal com leve hiperextensão cervical (coxim sob os ombros).',
          'Varredura transversal e longitudinal completa de ambos os lobos, istmo, leito tireoidiano e obrigatoriamente cadeias linfonodais cervicais (níveis I a VI).'
        ],
        criteria: [
          'Volumetria: fórmula de Brunn (L × A × P × 0,479 por lobo; total normal 6–15 mL; istmo ≤ 4 mm).',
          'Nódulos: medir nos 3 eixos, localizar (terço superior/médio/inferior) e estratificar pelo ACR TI-RADS 2017 (não confundir artefato em cauda de cometa grande com focos puntiformes suspeitos).',
          'Linfonodos suspeitos (obrigatório checar em nódulos TR4/TR5 ou pós-op): forma arredondada, perda do hilo gorduroso, microcalcificações, áreas císticas, hiperecogenicidade semelhante à tireoide e vascularização periférica.'
        ]
      },
      {
        title: 'USG Pélvica Transvaginal (USTV) & Ginecológica',
        modality: 'USG',
        region: 'Gineco / Obstetrícia',
        contrast: 'sem',
        duration: '15–20 min',
        indications: 'Sangramento uterino anormal, dor pélvica aguda (torção/ectópica/DIP), massas anexiais, miomas, adenomiose e rastreio de endometriose.',
        technique: [
          'Via suprapúbica (bexiga repleta) quando há grandes massas pélvicas/abdominais ou pacientes virgens.',
          'Via transvaginal (bexiga vazia, transdutor endocavitário 5–9 MHz): avaliação em planos sagital e coronal + Doppler colorido + avaliação dinâmica de mobilidade ("sliding sign" no fundo de saco posterior).'
        ],
        criteria: [
          'Endométrio: medir dupla camada no plano sagital médio (correlacionar com fase do ciclo ou pós-menopausa ≤ 4–5 mm sem TRH; se líquido intracavitário, subtrair a lâmina líquida).',
          'Ovários e Anexos: volume (menacme ≤ 10 cm³; pós-menopausa ≤ 3–5 cm³), classificar lesões pelo ACR O-RADS USG v2022 informando Doppler Color Score (1 a 4).',
          'Urgências: na dor aguda, excluir gravidez ectópica (β-hCG + útero vazio + anel tubário/hemoperitônio) e torção ovariana (lembrar que fluxo presente ao Doppler NÃO exclui torção!).'
        ]
      },
      {
        title: 'USG de Mamas & Axilas',
        modality: 'USG',
        region: 'Mama',
        contrast: 'sem',
        duration: '15–20 min',
        indications: 'Complementação de mamas densas, caracterização de nódulos palpáveis ou mamográficos, pacientes jovens (< 35–40a) / gestantes, próteses e second-look pós-RM.',
        technique: [
          'Transdutor linear de alta frequência (12–18 MHz); decúbito dorsal com braço ipsilateral atrás da cabeça (oblíquo posterior contralateral para quadrantes laterais e mamas volumosas).',
          'Varredura sistemática (radial/antirradial e transversal/longitudinal), incluindo obrigatoriamente região retroareolar (manobra de inclinação do transdutor para evitar sombra mamilar) e axila.'
        ],
        criteria: [
          'Localização padronizada: indicar sempre posição horária (ex: 2h), distância do mamilo (cm) e profundidade (anterior/média/posterior).',
          'Descritores ACR BI-RADS v2025: forma (oval/redonda/lobulada/irregular), orientação (paralela vs. não paralela), margens (circunscritas vs. não circunscritas — "microlobulada" removida na v2025), ecogenicidade, lesão não-massa (NML) e efeito acústico posterior.',
          'Axila: avaliar espessura cortical linfonodal (normal < 3 mm, hilo gorduroso preservado).'
        ]
      },
      {
        title: 'USG Obstétrica & Doppler Fetal',
        modality: 'USG',
        region: 'Gineco / Obstetrícia',
        contrast: 'sem',
        duration: '20–30 min',
        indications: 'Datação (1º trim.), rastreamento de aneuploidias/PE, morfológico (20–24s), avaliação de crescimento fetal, líquido amniótico e vitalidade/Doppler.',
        technique: [
          '1º trimestre: USTV preferencial para embrião precoce, CCN (plano sagital neutro), BCF (modo M — evitar Doppler pulsado desnecessário antes de 11s) e colo uterino.',
          '2º/3º trimestre: transdutor convexo para biometria (DBP, CC, CA, CF), ILA/MBV e Doppler; USTV com bexiga vazia para colo uterino (18–24s) e distância placenta-OI.'
        ],
        criteria: [
          'Biometria rigorosa: DBP/CC no plano transtalâmico (cavum do septo pelúcido e tálamos, sem cerebelo); CA em corte circular com estômago e seio portal ("J") sem rins; CF medindo apenas diáfise ossificada horizontal.',
          'Qualidade no Doppler: ângulo de insonação < 30° (para PVS da ACM, alinhar o mais próximo possível de 0° sem compressão excessiva da calota craniana); AU em alça livre; DV no plano sagital/oblíquo com aliasing característico.'
        ]
      },
      {
        title: 'USG Musculoesquelética (Ombro, Joelho, Punho/Tornozelo) & Partes Moles',
        modality: 'USG',
        region: 'Musculoesquelético',
        contrast: 'sem',
        duration: '15–20 min',
        indications: 'Tendinopatias/roturas (manguito, Aquiles, patelar), bursites, síndrome do túnel do carpo, fascite plantar, hérnias de parede e nódulos superficiais.',
        technique: [
          'Transdutor linear de alta frequência (10–18 MHz; "taco de hóquei" para dedos/nervos superficiais), foco ajustado à profundidade da estrutura e gel abundante (ou standoff) para lesões muito superficiais.',
          'Incluir sempre comparação contralateral e manobras dinâmicas (abdução no ombro, dorsiflexão no Aquiles, Valsalva em hérnias).'
        ],
        criteria: [
          'Controle de Anisotropia (principal armadilha MSK): manter o feixe a 90° em relação às fibras tendíneas/neurais; se uma área hipoecoica desaparecer ao angular o transdutor ("heel-toe"), trata-se de artefato e não de rotura.',
          'Partes moles: definir plano anatômico (cutâneo, subcutâneo, fascial ou intramuscular), compressibilidade, relação com vasos/nervos e vascularização ao Power Doppler (ajustar PRF baixo e sem pressionar o transdutor para não colabar vasos).'
        ]
      }
    ];

    (function hookExtraProtocols() {
      if (window.__extraProtocolsHooked) return;
      window.__extraProtocolsHooked = true;

      let currentExtMode = 'all';
      const origSetMode = typeof window.setProtocolMode === 'function' ? window.setProtocolMode : null;
      const origRender = typeof window.renderProtocols === 'function' ? window.renderProtocols : null;

      window.setProtocolMode = function(mode, btn) {
        currentExtMode = mode;
        if (origSetMode) {
          origSetMode(mode, btn);
        } else {
          document.querySelectorAll('.protocol-tab').forEach(b => b.classList.toggle('active', b === btn || b.dataset.mode === mode));
          window.renderProtocols();
        }
      };

      function buildExtraProtocolCard(pr) {
        const modLower = pr.modality.toLowerCase();
        const contrastLabel = pr.contrast === 'com' ? 'Com contraste' : (pr.contrast === 'variavel' ? 'Conforme indicação' : 'Sem contraste');
        return `
          <div class="protocol-card extra-protocol-card">
            <h3>${pr.title}</h3>
            <div class="protocol-meta">
              <span class="protocol-badge ${modLower}">${pr.modality}</span>
              <span class="protocol-badge">${pr.region}</span>
              <span class="protocol-badge">${contrastLabel}</span>
              <span class="protocol-badge">${pr.duration}</span>
            </div>
            <div class="protocol-block">
              <strong>Indicações principais</strong>
              <ul class="protocol-list"><li>${pr.indications}</li></ul>
            </div>
            <div class="protocol-block">
              <strong>Técnica &amp; Incidências / Preparo</strong>
              <ul class="protocol-list">${pr.technique.map(t => `<li>${t}</li>`).join('')}</ul>
            </div>
            <div class="protocol-block">
              <strong>Critérios de Qualidade &amp; Pontos-Chave do Radiologista</strong>
              <ul class="protocol-list">${pr.criteria.map(c => `<li>${c}</li>`).join('')}</ul>
            </div>
          </div>
        `;
      }

      window.renderProtocols = function() {
        if (origRender) origRender();
        const grid = document.getElementById('protocolGrid');
        if (!grid) return;

        // Remove cards extras antigos caso origRender nao tenha limpado
        grid.querySelectorAll('.extra-protocol-card').forEach(el => el.remove());

        const q = normText((document.getElementById('protocolQuery')?.value || '').trim());
        const reg = document.getElementById('protocolRegion')?.value || 'all';
        const con = document.getElementById('protocolContrast')?.value || 'all';

        const matchedExtras = extraModalitiesProtocols.filter(pr => {
          if (currentExtMode !== 'all' && pr.modality !== currentExtMode) return false;
          if (reg !== 'all' && pr.region !== reg) return false;
          if (con !== 'all' && pr.contrast !== con) return false;
          if (q) {
            const blob = normText(`${pr.title} ${pr.modality} ${pr.region} ${pr.indications} ${pr.technique.join(' ')} ${pr.criteria.join(' ')}`);
            if (!blob.includes(q)) return false;
          }
          return true;
        }).sort((a, b) => (a.title || '').localeCompare(b.title || '', 'pt-BR', { sensitivity: 'base', numeric: true }));

        if (matchedExtras.length > 0) {
          grid.querySelectorAll('.protocol-empty').forEach(e => e.remove());
          grid.insertAdjacentHTML('beforeend', matchedExtras.map(buildExtraProtocolCard).join(''));
        }

        const totalShown = grid.querySelectorAll('.protocol-card').length;
        if (totalShown === 0 && !grid.querySelector('.protocol-empty')) {
          grid.innerHTML = '<div class="protocol-empty">Nenhum protocolo encontrado com esses filtros.</div>';
        }

        // Atualiza status mantendo botao Expandir/Recolher todos
        const statusBox = document.getElementById('protocolStatus');
        if (statusBox) {
          const toggleBtn = statusBox.querySelector('.btn-toggle-all');
          statusBox.innerHTML = `<div class="result-metrics"><span class="metric-main" style="font-size:16px;">${totalShown} ${totalShown === 1 ? 'protocolo exibido' : 'protocolos exibidos'}</span><span class="metric-pill">Modalidade: ${currentExtMode === 'all' ? 'Todas' : currentExtMode}</span></div>`;
          if (toggleBtn) statusBox.querySelector('.result-metrics').appendChild(toggleBtn);
          else if (typeof addToggleAllToStatus === 'function') addToggleAllToStatus('protocolStatus', 'protocolGrid', '.protocol-card');
          setBoxStatus('protocolStatus', totalShown > 0 ? 'ok' : 'warn');
        }

        if (typeof applyDynamicGridCollapse === 'function') {
          applyDynamicGridCollapse('protocolGrid', '.protocol-card', true);
        }
      };

    })();


    /* ==========================================================================
       PADRONIZAÇÃO DOS PROTOCOLOS DE TC & RM NO NOVO FORMATO (UNIFICADO)
       ========================================================================== */
    const unifiedTcRmProtocols = [
      // ==================== TOMOGRAFIA (TC) ====================
      {
        title: 'TC de Crânio sem Contraste (Urgência / AVC / Trauma)',
        modality: 'TC',
        region: 'Neuro',
        contrast: 'sem',
        duration: '5 min',
        indications: 'Suspeita de AVC (excluir hemorragia), TCE, rebaixamento do nível de consciência, cefaleia súbita (HSA) e hidrocefalia.',
        technique: [
          'Aquisição helicoidal sem contraste da base do crânio ao vértex, alinhada à linha orbitomeatal (reduz dose no cristalino).',
          'Reconstruções obrigatórias: parênquima cerebral (3–5 mm, janela padrão e janela estreita "AVC" WL 35–40 / WW 35–40) + osso (≤ 1 mm) + MPR coronal e sagital.'
        ],
        criteria: [
          'AVC agudo: avaliar na janela estreita o sinal da ACM hiperdensa, apagamento da ínsula/núcleo lentiforme e calcular ASPECTS.',
          'TCE / HSA: checar cisternas da base, fissuras sylvianas, cornos occipitais (nível hemático), linha média (desvio ≥ 5 mm) e janela óssea fina para fraturas de base de crânio e seios da face.',
          'Armadilha: artefato de endurecimento do feixe na fossa posterior pode simular isquemia ou hemorragia; sempre checar MPR.'
        ]
      },
      {
        title: 'AngioTC de Crânio e Pescoço (AVC / Aneurisma / Dissecção)',
        modality: 'TC',
        region: 'Vascular',
        contrast: 'com',
        duration: '10 min',
        indications: 'AVC isquêmico agudo (oclusão de grande vaso para trombectomia), HSA (aneurisma roto), suspeita de dissecção carotídea/vertebral e estenose carotídea (NASCET).',
        technique: [
          'Acesso calibroso (18–20G em fossa antecubital), 60–80 mL de contraste iodado (350–370 mgI/mL) a 4–5 mL/s + flush de 30–40 mL de SF 0,9%.',
          'Bolus tracking no arco aórtico (gatilho ~100–120 UH), cobrindo do arco aórtico até o vértex; cortes finos (0,6–1,0 mm) + MIP fino/espesso e 3D VR.'
        ],
        criteria: [
          'Qualidade técnica: opacificação arterial intensa (> 250–300 UH) com mínima contaminação venosa; se AVC agudo, fase tardia/multifásica ajuda a graduar colaterais piais.',
          'Checklist do radiologista: arco aórtico (tipo I–III), bifurcações carotídeas (NASCET), segmentos cervicais (hematoma intramural/dissecção), polígono de Willis e ramos M1/M2.'
        ]
      },
      {
        title: 'TC de Tórax (Rotina & TCAR Intersticial)',
        modality: 'TC',
        region: 'Tórax',
        contrast: 'variavel',
        duration: '5–10 min',
        indications: 'Nódulos pulmonares (Fleischner 2017 / Lung-RADS v2026), infecções, estadiamento oncológico (TNM 9ª Ed.), doenças intersticiais (PIU/PH) e DPOC.',
        technique: [
          'Aquisição volumétrica em inspiração profunda (apneia) dos ápices aos seios costofrênicos; cortes finos ≤ 1,0–1,25 mm com filtro de alta resolução (pulmão) e filtro de partes moles (mediastino).',
          'TCAR intersticial: acrescentar aquisição em EXPIRAÇÃO (pesquisa de aprisionamento aéreo) e em DECÚBITO VENTRAL/PRONA (diferencia atelectasia gravitacional de fibrose subpleural inicial).'
        ],
        criteria: [
          'Inspiração adequada: traqueia arredondada (na expiração a parede posterior abaula anteriormente — "sinal do sorriso").',
          'Contraste IV: dispensável para nódulos/doença intersticial; indicado para massas hilares/mediastinais, estadiamento oncológico, empiema ou suspeita vascular.'
        ]
      },
      {
        title: 'AngioTC de Tórax (Protocolo TEP)',
        modality: 'TC',
        region: 'Vascular',
        contrast: 'com',
        duration: '10 min',
        indications: 'Suspeita de tromboembolismo pulmonar agudo (PE-RADS) ou crônico (TEPC).',
        technique: [
          'Acesso 18–20G, 60–80 mL de contraste iodado a 4–5 mL/s + flush salino; bolus tracking no tronco da artéria pulmonar (gatilho ~100–120 UH).',
          'Orientar inspiração suave/suspensão respiratória SEM manobra de Valsalva (evita interrupção transitória do contraste por influxo de sangue não opacificado da VCI).'
        ],
        criteria: [
          'Qualidade técnica: atenuação no tronco da AP ≥ 250 UH; se < 200 UH ou artefato respiratório em ramos centrais/lobares, classificar como PE-RADS N ou 0L.',
          'Checklist obrigatório: local mais proximal do êmbolo (PE-RADS 1–4), relação VD/VE axial/4C (≥ 1,0 = RV+), trombo em AD/VD (T+), infarto pulmonar e diagnósticos alternativos (dissecção/pneumonia).'
        ]
      },
      {
        title: 'AngioTC de Aorta Toracoabdominal (Dissecção / Aneurisma)',
        modality: 'TC',
        region: 'Vascular',
        contrast: 'com',
        duration: '15 min',
        indications: 'Síndrome aórtica aguda (dissecção, hematoma intramural, úlcera penetrante), aneurisma de aorta (AAA/torácico) e controle pós-endoprótese (endoleaks).',
        technique: [
          'Fase pré-contraste (baixa dose): OBRIGATÓRIA na síndrome aórtica aguda para detectar hematoma intramural hiperatenuante e deslocamento intimal de calcificações.',
          'Fase arterial: 90–120 mL a 4–5 mL/s com bolus tracking na aorta descendente (ECG-gated no tórax reduz artefato de pulsação na raiz aórtica).',
          'Fase tardia (2–3 min): obrigatória no pós-op de endoprótese (detecta endoleak tipo II) e para avaliar perfusão de falsa luz / órgãos-alvo.'
        ],
        criteria: [
          'Medidas: sempre perpendiculares ao eixo central do vaso (reconstrução multiplanar / centerline), medindo de parede externa a externa.',
          'Dissecção: definir Stanford A vs. B, porta de entrada, luz verdadeira vs. falsa, origem dos ramos viscerais (tronco celíaco, AMS, renais) e sinais de má perfusão ou rotura.'
        ]
      },
      {
        title: 'TC de Abdome e Pelve (Rotina Portal / Abdome Agudo)',
        modality: 'TC',
        region: 'Abdome e Pelve',
        contrast: 'com',
        duration: '10 min',
        indications: 'Abdome agudo (apendicite, diverticulite, obstrução, abscesso), estadiamento oncológico geral e trauma abdominal.',
        technique: [
          'Fase venosa portal (65–75s após início da injeção; 1,5–2 mL/kg de contraste a 2,5–3,5 mL/s) das cúpulas diafragmáticas à sínfise púbica.',
          'Contraste oral/retal: em geral dispensável no abdome agudo de urgência (acelera o exame e evita mascarar sangramento/apendicolito); reservar para pesquisa de fístulas/deiscências pós-operatórias.'
        ],
        criteria: [
          'No trauma abdominal (AAST 2018 / Rim 2025): associar fase arterial (detecta blush arterial/pseudoaneurisma — grau IV/V esplênico e hepático) e fase excretora tardia (5–10 min) se houver lesão renal/hematúria ou líquido livre perirrenal.',
          'Checklist de plantão: pneumoperitônio (janela pulmonar!), vasos mesentéricos, apêndice, vesícula, pâncreas, retroperitônio, bases pulmonares e janela óssea.'
        ]
      },
      {
        title: 'TC de Fígado / Pâncreas Trifásica (LI-RADS / Estadiamento)',
        modality: 'TC',
        region: 'Abdome e Pelve',
        contrast: 'com',
        duration: '15 min',
        indications: 'Caracterização de nódulos hepáticos (LI-RADS/hemangioma/HNF), pesquisa de metástases hipervasculares (CCR, TNE, melanoma) e estadiamento de adenocarcinoma pancreático.',
        technique: [
          'Pré-contraste (opcional/selecionado): útil para hemorragia, gordura, calcificações e atenuação basal (adenoma adrenal ≤ 10 UH).',
          'Arterial tardia (35–40s ou 15–20s pós-gatilho aórtico): ideal para APHE no fígado e fase pancreatográfica (40–45s) para tumor de pâncreas.',
          'Portal (65–75s) + Tardia/Equilíbrio (3 min): essenciais para washout, cápsula (LI-RADS) e preenchimento centrípeto (hemangioma/colangiocarcinoma).'
        ],
        criteria: [
          'Arterial tardia adequada: artéria hepática e veia porta já opacificadas, mas veias hepáticas AINDA sem realce anterógrado.',
          'No pâncreas: descrever obrigatoriamente o grau de contato tumoral (< 180° vs. > 180°) com tronco celíaco, AMS, artéria hepática comum, veia porta e VMS (critérios de ressecabilidade NCCN).'
        ]
      },
      {
        title: 'Uro-TC (Litíase Baixa Dose vs. Protocolo Hematúria)',
        modality: 'TC',
        region: 'Abdome e Pelve',
        contrast: 'variavel',
        duration: '10–20 min',
        indications: 'Litíase urinária (TC sem contraste baixa dose) ou hematúria macroscópica / tumor urotelial / lesão de via excretora (Uro-TC completa).',
        technique: [
          'Protocolo Litíase: apenas fase SEM contraste de baixa dose, dos polos renais superiores à sínfise púbica (em decúbito ventral se dúvida de cálculo na JUV vs. bexiga).',
          'Protocolo Hematúria (Split-Bolus ou 3 fases): Pré-contraste + Nefrográfica (90–100s — melhor para massas renais) + Excretora tardia (8–12 min, com hidratação prévia / furosemida opcional para distender ureteres).'
        ],
        criteria: [
          'Litíase: informar tamanho nos 3 eixos, localização exata, distância pele-cálculo, densidade média (UH — ajuda a prever dureza para LECO) e sinais secundários de obstrução.',
          'Hematúria: revisar os ureteres em MIP coronal e cortes finos axiais na janela larga (óssea/vascular) para não perder pequenos tumores uroteliais.'
        ]
      },

      // ==================== RESSONÂNCIA MAGNÉTICA (RM) ====================
      {
        title: 'RM de Encéfalo (Rotina / AVC / Tumor / Desmielinizante)',
        modality: 'RM',
        region: 'Neuro',
        contrast: 'variavel',
        duration: '20–35 min',
        indications: 'AVC isquêmico/hemorrágico, cefaleia com sinais de alarme, epilepsia, demência (MTA/Fazekas), esclerose múltipla e neoplasias.',
        technique: [
          'Sequências base: T1 sagital/3D (MPRAGE), T2 axial, FLAIR axial (ou 3D), DWI/ADC (b=0/1000) e SWI/T2* (sangue/calcificação/veias).',
          'Complementos: Coronal T2 fino perpendicular ao hipocampo (epilepsia/demência), AngioRM TOF (vasos) e T1+C (3D/axial) + Perfusão (rCBV) em tumores ou infecções.'
        ],
        criteria: [
          'AVC agudo: avaliar mismatch DWI-FLAIR (DWI positivo + FLAIR negativo sugere < 4,5h de evolução).',
          'Esclerose múltipla: usar FLAIR 3D sagital/axial para identificar lesões periventriculares ("dedos de Dawson"), justacorticais, infratentoriais e realce em anel incompleto.',
          'Abscesso vs. GBM: abscesso restringe intensamente no centro necrótico; GBM restringe na borda celular sólida com rCBV elevado.'
        ]
      },
      {
        title: 'RM de Sela Turca / Hipófise',
        modality: 'RM',
        region: 'Neuro',
        contrast: 'com',
        duration: '25 min',
        indications: 'Hiperprolactinemia, síndrome de Cushing, acromegalia, suspeita de micro/macroadenoma hipofisário e alterações visuais (quiasma).',
        technique: [
          'FOV pequeno focado na sela turca, cortes finos (2–3 mm sem gap): T1 e T2 coronal + sagital pré-contraste.',
          'Estudo Dinâmico Coronal T1 pós-gadolínio (múltiplas aquisições nos primeiros 2–3 min — essencial para detectar microadenomas < 10 mm) + T1 coronal/sagital tardio.'
        ],
        criteria: [
          'Microadenoma: aparece como foco de hiporrealce relativo precoce no estudo dinâmico (frequentemente isointenso nas fases tardias!).',
          'Macroadenoma: descrever obrigatoriamente compressão/deslocamento do quiasma óptico, extensão ao seio esfenoidal e invasão do seio cavernoso (classificação de Knosp — relação com a ACI intracavernosa).'
        ]
      },
      {
        title: 'RM de Coluna Lombar / Cervical',
        modality: 'RM',
        region: 'Musculoesquelético',
        contrast: 'sem',
        duration: '20–25 min',
        indications: 'Lombociatalgia/cervicobraquialgia, hérnia discal, estenose de canal/foraminal, mielopatia, trauma e suspeita de espondilodiscite/metástase.',
        technique: [
          'Sequências base: Sagital T1, Sagital T2, Sagital STIR (ou T2 Fat-Sat — indispensável para edema medular ósseo, Modic I e lesões ligamentares) e Axial T2 nos níveis discais.',
          'Gadolínio: desnecessário na doença degenerativa sem cirurgia; indicado em pós-operatório recente (diferenciar fibrose epidural de recidiva discal), infecção (espondilodiscite/abscesso) e tumores.'
        ],
        criteria: [
          'Contagem vertebral: confirmar sempre a transição lombossacra (vértebra de transição) usando localizador de coluna inteira para evitar erro de nível cirúrgico.',
          'Checklist do radiologista: graduar estenose central (Schizas A–D) e foraminal (Lee 0–3), alterações de Modic, Pfirrmann, cone medular (nível habitual T12–L2) e partes moles paravertebrais.'
        ]
      },
      {
        title: 'RM de Abdome Superior / Fígado & Colangio-RM',
        modality: 'RM',
        region: 'Abdome e Pelve',
        contrast: 'com',
        duration: '30–40 min',
        indications: 'Caracterização de lesões hepáticas (LI-RADS/hemangioma/HNF/adenoma), nódulos renais (ccLS/Bosniak), cistos pancreáticos (IPMN), coledocolitíase e adenomas adrenais.',
        technique: [
          'Preparo: jejum de 4–6h (reduz peristalse e distende vesícula); antiperistáltico (hioscina/glucagon) conforme rotina.',
          'Sequências base: T1 In-Phase e Out-of-Phase (esteatose/gordura microscópica), T2 axial (com e sem Fat-Sat), DWI/ADC, Colangio-RM 3D/2D (T2 fortemente ponderado) e T1 3D Fat-Sat dinâmico (pré, arterial tardia, portal, tardia 3–5 min; + fase hepatobiliar 20 min se ácido gadoxético).'
        ],
        criteria: [
          'Qualidade crítica: subtração pós-contraste é obrigatória para avaliar realce verdadeiro em lesões já hiperintensas em T1 pré-contraste (hemorragia/proteína).',
          'Chemical shift: queda de sinal na Out-of-Phase confirma gordura intracelular (adenoma adrenal, adenoma hepático HNF1α, esteatose focal ou ccLS).'
        ]
      },
      {
        title: 'RM de Pelve Feminina (O-RADS MRI / Endometriose / Estadiamento)',
        modality: 'RM',
        region: 'Gineco / Obstetrícia',
        contrast: 'variavel',
        duration: '30–40 min',
        indications: 'Caracterização de massas anexiais (O-RADS MRI), mapeamento de endometriose profunda, miomas/adenomiose e estadiamento de câncer de endométrio ou colo uterino (FIGO).',
        technique: [
          'Preparo: jejum de 4h, bexiga semirrepleta, antiperistáltico IV/IM; gel vaginal (e retal se protocolo de endometriose) para distensão de fórnices.',
          'Sequências: T2 alta resolução em 3 planos (sagital, axial e coronal oblíquo ao útero), T1 axial com e sem Fat-Sat (diferencia sangue de gordura!), DWI/ADC e T1 dinâmico pós-contraste (curva vs. miométrio para O-RADS MRI).'
        ],
        criteria: [
          'T1 vs. T1 Fat-Sat: hipersinal T1 que CAI no Fat-Sat = gordura (teratoma); hipersinal T1 que PERMANECE brilhante no Fat-Sat = sangue/mucina (endometrioma — confirmar T2 shading).',
          'Endométrio/Colo: plano axial oblíquo perpendicular ao canal endocervical/cavidade uterina é obrigatório para avaliar corretamente invasão miometrial e anel estromal cervical.'
        ]
      },
      {
        title: 'RM de Próstata Multiparamétrica (PI-RADS v2.1)',
        modality: 'RM',
        region: 'Abdome e Pelve',
        contrast: 'com',
        duration: '25–35 min',
        indications: 'PSA elevado / suspeita de câncer de próstata (pré-biópsia), vigilância ativa, estadiamento local e pesquisa de recidiva bioquímica.',
        technique: [
          'Preparo: esvaziamento retal prévio (reduz artefato de gás na DWI), bexiga confortavelmente vazia e antiperistáltico opcional; bobina de superfície (3T preferencial ou 1,5T bem otimizado).',
          'Sequências PI-RADS v2.1: T2 alta resolução (3 mm sem gap) em 3 planos, DWI com alto valor de b (≥ 1400 s/mm²) + mapa ADC e DCE dinâmico (resolução temporal ≤ 15s) + T1 pelve ampla (linfonodos e ossos).'
        ],
        criteria: [
          'Qualidade (PI-QUAL): checar se há artefato de suscetibilidade por gás retal ou prótese de quadril degradando a DWI.',
          'Relatório estruturado: calcular volume elipsoide (× 0,52) e PSAD, pontuar T2/DWI/DCE por zona (ZP vs. ZT), informar extensão extraprostática (EPE), vesículas seminais e linfonodos.'
        ]
      },
      {
        title: 'RM de Mamas (Rastreamento Alto Risco / Estadiamento / Próteses)',
        modality: 'RM',
        region: 'Mama',
        contrast: 'com',
        duration: '25–35 min',
        indications: 'Rastreamento em alto risco (BRCA/história familiar), estadiamento pré-operatório (extensão/CLI), resposta à quimioterapia neoadjuvante, tumor oculto e avaliação de integridade de implantes (sem contraste).',
        technique: [
          'Bobina dedicada de mama em decúbito ventral; em mulheres na menacme, agendar preferencialmente entre o 7º e 14º dia do ciclo menstrual (reduz realce parenquimatoso de fundo — BPE).',
          'Sequências: T2/STIR, T1 pré-contraste, DWI/ADC e T1 3D Fat-Sat dinâmico (pré + 4–5 fases pós-gadolínio a cada 60–90s) com subtrações e MIP. Para próteses: sequências silicone-only e water-only (sem contraste).'
        ],
        criteria: [
          'Checklist BI-RADS v2025 RM: informar composição fibroglandular (A–D), realce parenquimatoso de fundo (BPE: mínimo a acentuado), morfologia (massa ou realce não-massa — termo "foco" removido na v2025), cinética (fase precoce + curvas I/II/III) e axilas/cadeia mamária interna.',
          'Próteses: pesquisar "sinal do linguine" (rotura intracapsular) e silicone fora da cápsula fibrosa (rotura extracapsular).'
        ]
      },
      {
        title: 'RM de Joelho & Ombro (Rotina Articular MSK)',
        modality: 'RM',
        region: 'Musculoesquelético',
        contrast: 'sem',
        duration: '20–25 min',
        indications: 'Lesões meniscais/ligamentares (LCA), condromalácia, rotura do manguito rotador, instabilidade glenoumeral (Bankart/Hill-Sachs) e dor articular.',
        technique: [
          'Bobina dedicada (joelho/ombro); rotação neutra/discreta externa no ombro.',
          'Sequências base: DP Fat-Sat (ou T2 Fat-Sat) nos 3 planos (axial, coronal e sagital) + T1 sem saturação de gordura (sagital ou coronal — essencial para medula óssea, fraturas ocultas e lipossubstituição de Goutallier no ombro).'
        ],
        criteria: [
          'Joelho: regra dos dois cortes para rotura meniscal, avaliar edema pivot-shift no LCA, distância TT-TG e cartilagem (Outerbridge).',
          'Ombro: avaliar tendão do supraespinal (rotura parcial vs. transfixante, retração de Patte), trofismo muscular no sagital T1 oblíquo (Goutallier), bíceps longo, lábio glenoidal e perda óssea (Glenoid Track).'
        ]
      }
    ];

    (function unifyAllProtocolCards() {
      if (window.__allProtocolsUnified) return;
      window.__allProtocolsUnified = true;

      let activeProtMode = 'all';

      function getAllUnifiedProtocols() {
        const extras = (typeof extraModalitiesProtocols !== 'undefined' && Array.isArray(extraModalitiesProtocols))
          ? extraModalitiesProtocols
          : [];
        return [...unifiedTcRmProtocols, ...extras];
      }

      // Atualiza protocolData global para a Busca Unificada (Ctrl+K) encontrar os novos cards
      window.protocolData = getAllUnifiedProtocols();

      function renderSingleUnifiedCard(pr) {
        const modLower = (pr.modality || '').toLowerCase();
        const contrastLabel = pr.contrast === 'com' ? 'Com contraste' : (pr.contrast === 'variavel' ? 'Conforme indicação' : 'Sem contraste');
        return `
          <div class="protocol-card">
            <h3>${pr.title}</h3>
            <div class="protocol-meta">
              <span class="protocol-badge ${modLower}">${pr.modality}</span>
              <span class="protocol-badge">${pr.region}</span>
              <span class="protocol-badge">${contrastLabel}</span>
              <span class="protocol-badge">${pr.duration}</span>
            </div>
            <div class="protocol-block">
              <strong>Indicações principais</strong>
              <ul class="protocol-list"><li>${pr.indications}</li></ul>
            </div>
            <div class="protocol-block">
              <strong>Técnica, Fases / Sequências &amp; Preparo</strong>
              <ul class="protocol-list">${pr.technique.map(t => `<li>${t}</li>`).join('')}</ul>
            </div>
            <div class="protocol-block">
              <strong>Critérios de Qualidade &amp; Pontos-Chave do Radiologista</strong>
              <ul class="protocol-list">${pr.criteria.map(c => `<li>${c}</li>`).join('')}</ul>
            </div>
          </div>
        `;
      }

      window.setProtocolMode = function(mode, btn) {
        activeProtMode = mode;
        document.querySelectorAll('.protocol-tab').forEach(b => {
          b.classList.toggle('active', b === btn || b.dataset.mode === mode);
        });
        window.renderProtocols();
      };

      window.renderProtocols = function() {
        const grid = document.getElementById('protocolGrid');
        if (!grid) return;

        const allList = getAllUnifiedProtocols();
        window.protocolData = allList;

        const q = normText((document.getElementById('protocolQuery')?.value || '').trim());
        const reg = document.getElementById('protocolRegion')?.value || 'all';
        const con = document.getElementById('protocolContrast')?.value || 'all';

        const filtered = allList.filter(pr => {
          if (activeProtMode !== 'all' && pr.modality !== activeProtMode) return false;
          if (reg !== 'all' && pr.region !== reg) return false;
          if (con !== 'all' && pr.contrast !== con) return false;
          if (q) {
            const blob = normText(`${pr.title} ${pr.modality} ${pr.region} ${pr.indications} ${pr.technique.join(' ')} ${pr.criteria.join(' ')}`);
            if (!blob.includes(q)) return false;
          }
          return true;
        }).sort((a, b) => (a.title || '').localeCompare(b.title || '', 'pt-BR', { sensitivity: 'base', numeric: true }));

        if (filtered.length === 0) {
          grid.innerHTML = '<div class="protocol-empty">Nenhum protocolo encontrado com esses filtros.</div>';
        } else {
          grid.innerHTML = filtered.map(renderSingleUnifiedCard).join('');
        }

        const statusBox = document.getElementById('protocolStatus');
        if (statusBox) {
          statusBox.innerHTML = `<div class="result-metrics"><span class="metric-main" style="font-size:16px;">${filtered.length} ${filtered.length === 1 ? 'protocolo exibido' : 'protocolos exibidos'}</span><span class="metric-pill">Modalidade: ${activeProtMode === 'all' ? 'Todas' : activeProtMode}</span></div>`;
          if (typeof addToggleAllToStatus === 'function') {
            addToggleAllToStatus('protocolStatus', 'protocolGrid', '.protocol-card');
          }
          setBoxStatus('protocolStatus', filtered.length > 0 ? 'ok' : 'warn');
        }

        const navCount = document.getElementById('protocolNavCount');
        if (navCount) navCount.textContent = allList.length;

        if (typeof applyDynamicGridCollapse === 'function') {
          applyDynamicGridCollapse('protocolGrid', '.protocol-card', true);
        }
      };

    })();

