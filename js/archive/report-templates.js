/* ==========================================================================
   RADREF — BIBLIOTECA DE MÁSCARAS DE LAUDO ESTRUTURADO & FRASES PESSOAIS
   - 18 máscaras estruturadas prontas (TC, RM, USG, Doppler, Frases de Plantão)
   - Edição rápida inline antes de copiar + 1 clique para copiar para o laudo
   - Máscaras e frases próprias do usuário sincronizadas na conta Firebase
   ========================================================================== */
(function initRadRefTemplates() {
  const BASE_TEMPLATES = [
    {
      id: 'base_tc_cranio',
      builtin: true,
      title: 'TC de Crânio sem Contraste (Normal — Emergência)',
      modality: 'TC',
      sys: 'Neuro & C/P',
      category: 'Máscara Completa',
      body: `TOMOGRAFIA COMPUTADORIZADA DO CRÂNIO SEM CONTRASTE

TÉCNICA: Cortes axiais helicoidais sem administração de meio de contraste iodado endovenoso, com reconstruções multiplanares.

ACHADOS:
• Ausência de coleções hemorrágicas intra ou extra-axiais agudas.
• Parênquima encefálico com coeficientes de atenuação preservados, mantendo diferenciação córtico-subcortical habitual, sem áreas evidentes de hipoatenuação isquêmica aguda ou lesões expansivas.
• Estruturas da linha média centradas.
• Sistema ventricular supratentorial e quarto ventrículo de morfologia e dimensões preservadas.
• Sulcos corticais, fissuras encefálicas e cisternas da base compatíveis com a faixa etária.
• Seios paranasais e células da mastoide com aeração preservada.
• Estruturas ósseas da calota craniana íntegras.

IMPRESSÃO:
Exame dentro dos limites da normalidade para o método.`
    },
    {
      id: 'base_tc_torax',
      builtin: true,
      title: 'TC de Tórax sem Contraste (Normal)',
      modality: 'TC',
      sys: 'Tórax',
      category: 'Máscara Completa',
      body: `TOMOGRAFIA COMPUTADORIZADA DO TÓRAX SEM CONTRASTE

TÉCNICA: Aquisição volumétrica em inspiração máxima sem contraste venoso, com reconstruções de alta resolução.

ACHADOS:
• Parênquima pulmonar com coeficientes de atenuação preservados, sem consolidações, opacidades em vidro fosco, nódulos suspeitos ou massas.
• Traqueia e brônquios principais pérvios e de calibre habitual.
• Ausência de derrame pleural, espessamento pleural ou pneumotórax.
• Mediastino centrado, sem linfonodomegalias hilares ou mediastinais.
• Área cardíaca e grandes vasos torácicos de dimensões preservadas. Ausência de derrame pericárdico.
• Transição toracoabdominal e arcabouço ósseo torácico sem alterações dignas de nota.

IMPRESSÃO:
Tomografia computadorizada do tórax sem alterações significativas.`
    },
    {
      id: 'base_angiotc_tep',
      builtin: true,
      title: 'Angio-TC de Tórax — Protocolo TEP',
      modality: 'TC',
      sys: 'Tórax',
      category: 'Máscara Completa',
      body: `ANGIOTOMOGRAFIA COMPUTADORIZADA DE ARTÉRIAS PULMONARES (PROTOCOLO TEP)

TÉCNICA: Aquisição helicoidal dirigida ao leito arterial pulmonar após injeção endovenosa de contraste iodado.

ACHADOS:
• Satisfatória opacificação do tronco da artéria pulmonar, ramos principais, lobares, segmentares e subsegmentares, sem falhas de enchimento intraluminais sugestivas de tromboembolismo pulmonar agudo.
• Tronco da artéria pulmonar de calibre normal (< 29 mm; relação AP/Ao < 1,0).
• Relação VD/VE preservada (< 1,0), sem retificação ou abaulamento do septo interventricular.
• Aorta torácica de calibre e contornos regulares.
• Parênquima pulmonar sem consolidações, infartos periféricos ou derrame pleural.

IMPRESSÃO:
Ausência de sinais de tromboembolismo pulmonar agudo.`
    },
    {
      id: 'base_tc_abdome_c',
      builtin: true,
      title: 'TC de Abdome Total e Pelve com Contraste',
      modality: 'TC',
      sys: 'Abdome & Pelve',
      category: 'Máscara Completa',
      body: `TOMOGRAFIA COMPUTADORIZADA DO ABDOME TOTAL E PELVE COM CONTRASTE

TÉCNICA: Estudo helicoidal pré e pós-administração endovenosa de meio de contraste iodado (fase portal).

ACHADOS:
• Fígado de dimensões, contornos e atenuação preservados, sem lesões focais suspeitas. Veia porta e veias hepáticas pérvias.
• Vesícula biliar normodistendida, paredes finas, sem cálculos radiodensos. Vias biliares intra e extra-hepáticas não dilatadas.
• Pâncreas de morfologia e realce homogêneos, sem dilatação do ducto principal.
• Baço e glândulas adrenais sem alterações.
• Rins tópicos, de dimensões preservadas, com nefrográfico simétrico, sem cálculos ou dilatação do sistema coletor.
• Alças intestinais de calibre e espessura parietal habituais. Apêndice cecal [visualizado, de calibre normal / sem sinais inflamatórios].
• Aorta abdominal e veia cava inferior de calibre preservado. Ausência de linfonodomegalias retroperitoneais ou líquido livre na cavidade.
• Bexiga com enchimento satisfatório, paredes finas. [Útero e anexos / Próstata e vesículas seminais] sem alterações significativas.

IMPRESSÃO:
Estudo tomográfico do abdome e pelve sem alterações agudas significativas.`
    },
    {
      id: 'base_tc_litiase',
      builtin: true,
      title: 'TC de Abdome — Protocolo Litíase (Sem Contraste)',
      modality: 'TC',
      sys: 'Abdome & Pelve',
      category: 'Máscara Completa',
      body: `TOMOGRAFIA COMPUTADORIZADA DO ABDOME TOTAL (PROTOCOLO LITÍASE)

TÉCNICA: Cortes finos de baixa dose sem administração de contraste oral ou endovenoso.

ACHADOS:
• Rins tópicos, de dimensões e contornos preservados.
• Ausência de cálculos radiodensos nos sistemas pielocalicinais, ureteres ou bexiga.
• Ausência de dilatação pielocalicinal ou ureteral, assim como de densificação da gordura perirrenal.
• [Caso haja cálculo: Cálculo radiodenso no [terço proximal/médio/distal/JUV] do ureter [direito/esquerdo], medindo [ ] mm, com atenuação de [ ] UH, determinando [discreta/moderada] ureterohidronefrose a montante e estriação da gordura perirrenal.]
• Demais órgãos abdominais e apêndice cecal sem alterações agudas evidentes ao estudo sem contraste.

IMPRESSÃO:
Ausência de urolitíase ou sinais obstrutivos do trato urinário.`
    },
    {
      id: 'base_angiotc_aorta',
      builtin: true,
      title: 'Angio-TC de Aorta Torácica e Abdominal',
      modality: 'TC',
      sys: 'Tórax',
      category: 'Máscara Completa',
      body: `ANGIOTOMOGRAFIA COMPUTADORIZADA DA AORTA TORÁCICA E ABDOMINAL

TÉCNICA: Fases pré-contraste (pesquisa de hematoma intramural) e angiográfica arterial sincronizada.

ACHADOS:
• Aorta torácica e abdominal de trajeto habitual e calibres preservados:
  - Raiz da aorta (seios de Valsalva): [ ] mm | Aorta ascendente: [ ] mm
  - Arco aórtico: [ ] mm | Aorta torácica descendente: [ ] mm
  - Aorta abdominal infrarrenal: [ ] mm
• Ausência de sinais de síndrome aórtica aguda (dissecção, hematoma intramural ou úlcera aterosclerótica penetrante).
• Tronco braquiocefálico, carótida comum esquerda, subclávia esquerda, tronco celíaco, artérias mesentéricas, renais e ilíacas comuns pérvias.

IMPRESSÃO:
Aorta torácica e abdominal pérvias, de calibres preservados, sem sinais de síndrome aórtica aguda.`
    },
    {
      id: 'base_rm_encefalo',
      builtin: true,
      title: 'RM de Encéfalo (Normal — Estruturado)',
      modality: 'RM',
      sys: 'Neuro & C/P',
      category: 'Máscara Completa',
      body: `RESSONÂNCIA MAGNÉTICA DO ENCÉFALO

TÉCNICA: Sequências multiplanares ponderadas em T1, T2, FLAIR, SWI/T2* e DWI/ADC [sem / com contraste paramagnético].

ACHADOS:
• Parênquima encefálico com morfologia e intensidade de sinal preservadas, sem lesões focais, áreas de restrição à difusão (DWI) ou focos de micro-hemorragia (SWI).
• Corpo caloso, tronco encefálico, cerebelo e transição craniocervical sem alterações.
• Estruturas da linha média centradas. Sistema ventricular e sulcos corticais compatíveis com a faixa etária.
• Ausência de coleções extra-axiais ou realce anômalo [se contraste utilizado].
• Fluxo preservado (flow-voids) nos principais ramos do polígono de Willis e seios venosos durais.

IMPRESSÃO:
Ressonância magnética do encéfalo dentro dos limites da normalidade.`
    },
    {
      id: 'base_rm_lombar',
      builtin: true,
      title: 'RM de Coluna Lombar (Estruturado L1–S1)',
      modality: 'RM',
      sys: 'MSK',
      category: 'Máscara Completa',
      body: `RESSONÂNCIA MAGNÉTICA DA COLUNA LOMBOSSACRA

ACHADOS:
• Alinhamento posterior dos corpos vertebrais preservado, sem listeses. Altura e sinal da medula óssea preservados.
• Cone medular tópico (nível de [T12-L1 / L1]), com morfologia e sinal normais. Raízes da cauda equina com distribuição habitual.
• Análise segmentar:
  - L1-L2 e L2-L3: Discos intervertebrais com altura e hidratação preservadas, sem abaulamentos ou compressões neurais.
  - L3-L4: [Sem alterações significativas / Discreto abaulamento discal difuso sem compressão radicular.]
  - L4-L5: [Desidratação discal (Pfirrmann [ ]) com [abaulamento/protrusão] [mediana/paramediana], determinando [ ] sobre o saco dural / recessos laterais.]
  - L5-S1: [Sem alterações significativas / Artrose interfacetária leve; forames neurais pérvios.]
• Musculatura paravertebral preservada.

IMPRESSÃO:
[Descrever principais achados degenerativos / Exame sem hérnias discais ou estenose significativa do canal vertebral.]`
    },
    {
      id: 'base_rm_joelho',
      builtin: true,
      title: 'RM de Joelho (Estruturado Completo)',
      modality: 'RM',
      sys: 'MSK',
      category: 'Máscara Completa',
      body: `RESSONÂNCIA MAGNÉTICA DO JOELHO [DIREITO / ESQUERDO]

ACHADOS:
• Menisco medial e menisco lateral de morfologia, contornos e intensidade de sinal preservados, sem sinais de rotura.
• Ligamentos cruzados anterior (LCA) e posterior (LCP) íntegros, com trajeto e sinal habituais.
• Ligamentos colaterais medial (LCM) e lateral / canto posterolateral preservados.
• Mecanismo extensor (tendão quadricipital, patela e tendão patelar) sem roturas ou tendinopatia significativa.
• Cartilagem articular femoropatelar e femorotibial medial/lateral com espessura e sinal preservados.
• Medula óssea sem áreas de edema ou lesões focais.
• Ausência de derrame articular significativo ou cisto de Baker.

IMPRESSÃO:
Ressonância magnética do joelho dentro dos limites da normalidade.`
    },
    {
      id: 'base_rm_ombro',
      builtin: true,
      title: 'RM de Ombro (Manguito, Lábio & Bíceps)',
      modality: 'RM',
      sys: 'MSK',
      category: 'Máscara Completa',
      body: `RESSONÂNCIA MAGNÉTICA DO OMBRO [DIREITO / ESQUERDO]

ACHADOS:
• Tendões do manguito rotador (supraespinal, infraespinal, subescapular e redondo menor) íntegros, sem tendinopatia significativa ou roturas.
• Ventres musculares do manguito com trofismo preservado, sem lipossubstituição (Goutallier grau 0).
• Tendão da cabeça longa do bíceps tópico no sulco intertubercular, de calibre e sinal normais.
• Articulação acromioclavicular preservada; acrômio tipo [I / II] de Bigliani. Espaço subacromial preservado, sem bursite subacromial-subdeltoidea significativa.
• Complexo labroligamentar glenoidal e cartilagem glenoumeral sem lesões evidentes.

IMPRESSÃO:
Estudo por ressonância magnética do ombro sem alterações significativas.`
    },
    {
      id: 'base_rm_prostata',
      builtin: true,
      title: 'RM Multiparamétrica da Próstata (PI-RADS v2.1)',
      modality: 'RM',
      sys: 'Abdome & Pelve',
      category: 'Máscara Completa',
      body: `RESSONÂNCIA MAGNÉTICA MULTIPARAMÉTRICA DA PRÓSTATA (PI-RADS v2.1)

BIOMETRIA:
• Próstata medindo [ ] × [ ] × [ ] cm (volume estimado: [ ] mL; PSAD: [ ] ng/mL/mL).

ACHADOS:
• Zona periférica (ZP): sinal homogêneo em T2, sem focos de restrição à difusão (DWI/ADC) ou realce precoce suspeito (PI-RADS 1–2).
• Zona de transição (ZT): alterações de hiperplasia prostática benigna (nódulos encapsulados bem delimitados), sem lesão dominante suspeita.
• Cápsula prostática regular, sem extensão extraprostática; feixes neurovasculares preservados.
• Vesículas seminais simétricas e de sinal habitual.
• Ausência de linfonodomegalias pélvicas ou lesões ósseas suspeitas no campo estudado.

IMPRESSÃO:
Próstata [de dimensões normais / aumentada por HPB], sem lesões clinicamente significativas suspeitas — PI-RADS [1 / 2].`
    },
    {
      id: 'base_usg_abdome',
      builtin: true,
      title: 'USG de Abdome Total (Normal)',
      modality: 'USG',
      sys: 'Abdome & Pelve',
      category: 'Máscara Completa',
      body: `ULTRASSONOGRAFIA DO ABDOME TOTAL

• Fígado de dimensões normais, contornos regulares e ecotextura homogênea, sem lesões focais. Veia porta e vias biliares intra/extra-hepáticas de calibre preservado.
• Vesícula biliar normodistendida, paredes finas, conteúdo anecoico, sem cálculos.
• Pâncreas (nos segmentos acessíveis) e baço de dimensões e ecotextura habituais.
• Rins tópicos, de dimensões normais, relação córtico-medular preservada, sem cálculos ou dilatação pielocalicinal.
• Aorta abdominal de calibre preservado. Ausência de líquido livre na cavidade peritoneal.
• Bexiga com boa repleção, paredes finas e conteúdo anecoico.

IMPRESSÃO:
Ultrassonografia do abdome total dentro dos limites da normalidade.`
    },
    {
      id: 'base_usg_tireoide',
      builtin: true,
      title: 'USG de Tireoide (Estruturado ACR TI-RADS)',
      modality: 'USG',
      sys: 'USG & Doppler',
      category: 'Máscara Completa',
      body: `ULTRASSONOGRAFIA DA TIREOIDE

DIMENSÕES E VOLUMES:
• Lobo direito: [ ] × [ ] × [ ] cm (Vol: [ ] mL)
• Lobo esquerdo: [ ] × [ ] × [ ] cm (Vol: [ ] mL)
• Istmo: [ ] cm | Volume tireoidiano total: [ ] mL (ref. adultos: 6–15 mL).

PARÊNQUIMA:
• Contornos regulares, ecotextura homogênea e vascularização habitual ao Doppler colorido.
• [Sem nódulos / Nódulo no terço [ ] do lobo [ ], medindo [ ] × [ ] × [ ] cm: [sólido/misto], [iso/hipoecoico], mais largo que alto, margens regulares, sem focos ecogênicos suspeitos — ACR TI-RADS [ ] ([ ] pontos).]
• Ausência de linfonodomegalias cervicais suspeitas.

IMPRESSÃO:
Tireoide de dimensões e ecotextura preservadas [ou resumo TI-RADS + recomendação PAAF/seguimento].`
    },
    {
      id: 'base_doppler_carotidas',
      builtin: true,
      title: 'Doppler Colorido de Carótidas e Vertebrais',
      modality: 'Doppler',
      sys: 'USG & Doppler',
      category: 'Máscara Completa',
      body: `ULTRASSONOGRAFIA COM DOPPLER COLORIDO DE ARTÉRIAS CARÓTIDAS E VERTEBRAIS

• Espessura médio-intimal (EMI) das artérias carótidas comuns preservada (< 0,9 mm).
• Artérias carótidas comuns, bulbos, carótidas internas e externas bilateralmente pérvias, com fluxo laminar anterógrado e velocidades sistólicas/diastólicas dentro da normalidade, sem placas ateromatosas hemodinamicamente significativas (estenose < 50% — NASCET).
  - ACI Direita: VPS [ ] cm/s | VDF [ ] cm/s | Razão ACI/ACC: [ ]
  - ACI Esquerda: VPS [ ] cm/s | VDF [ ] cm/s | Razão ACI/ACC: [ ]
• Artérias vertebrais bilateralmente pérvias, com fluxo anterógrado (cefálico) e simétrico.

IMPRESSÃO:
Estudo Doppler de carótidas e vertebrais sem estenoses hemodinamicamente significativas.`
    },
    {
      id: 'base_doppler_tvp',
      builtin: true,
      title: 'Doppler Venoso de Membros Inferiores (Pesquisa TVP)',
      modality: 'Doppler',
      sys: 'USG & Doppler',
      category: 'Máscara Completa',
      body: `ULTRASSONOGRAFIA COM DOPPLER VENOSO PROFUNDO DE MEMBRO INFERIOR [DIREITO / ESQUERDO / BILATERAL]

• Veias femorais comum, profunda e femoral, poplítea, tibiais posteriores, fibulares e musculares (gastrocnêmias e soleares) pérvias, com compressibilidade total preservada à manobra com o transdutor, sem material ecogênico intraluminal.
• Fluxo venoso espontâneo, fásico com a respiração e com aumento adequado à compressão distal.
• Junção safeno-femoral e veia safena magna pérvias e compressíveis, sem sinais de tromboflebite superficial.

IMPRESSÃO:
Ausência de sinais ultrassonográficos de trombose venosa profunda (TVP) no(s) membro(s) avaliado(s).`
    },
    {
      id: 'base_frases_plantao',
      builtin: true,
      title: 'Banco de Frases Rápidas de Plantão (Achados Comuns)',
      modality: 'TC',
      sys: 'Geral',
      category: 'Frases Rápidas',
      body: `• ESTEATOSE HEPÁTICA: Redução difusa da atenuação do parênquima hepático (inferior à esplênica), compatível com esteatose hepática.
• CISTO RENAL SIMPLES: Formação cística cortical no rim [ ], paredes imperceptíveis, conteúdo homogêneo sem realce, medindo [ ] cm (Bosniak I).
• MICROANGIOPATIA (FAZEKAS): Focos de hipersinal em T2/FLAIR na substância branca periventricular e subcortical profunda, inespecíficos, compatíveis com microangiopatia crônica (Fazekas [1 / 2 / 3]).
• DOENÇA DIVERTICULAR NÃO COMPLICADA: Divertículos colônicos esparsos predominando no sigmoide, sem sinais inflamatórios agudos.
• DERRAME PLEURAL: Pequeno/moderado derrame pleural [direito/esquerdo/bilateral] associado a atelectasia passiva do parênquima pulmonar adjacente.`
    }
  ];

  let customTemplates = [];
  let formOpen = false;
  let editingId = null;

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function toast(msg) {
    if (typeof showToast === 'function') showToast(msg);
  }

  function copyText(txt, msg = 'Máscara copiada para o laudo!') {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(() => toast(msg)).catch(() => fallbackCopy(txt, msg));
      } else {
        fallbackCopy(txt, msg);
      }
    } catch (_) { fallbackCopy(txt, msg); }
  }

  function fallbackCopy(txt, msg) {
    const ta = document.createElement('textarea');
    ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    document.execCommand('copy'); document.body.removeChild(ta);
    toast(msg);
  }

  async function syncFromAccount() {
    if (window.RadRefStore && typeof window.RadRefStore.listCustomTemplates === 'function') {
      try {
        customTemplates = await window.RadRefStore.listCustomTemplates();
      } catch (_) { customTemplates = []; }
    }
    updateBadge();
    render();
  }

  function updateBadge() {
    const b = document.getElementById('templatesNavCount');
    if (b) b.textContent = String(BASE_TEMPLATES.length + customTemplates.length);
  }

  function getAllTemplates() {
    return [...customTemplates.map(t => Object.assign({ builtin: false }, t)), ...BASE_TEMPLATES];
  }

  function toggleForm(open, tplId = null) {
    formOpen = open;
    editingId = tplId;
    render();
    if (open) setTimeout(() => document.getElementById('tplFormCard')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  }

  async function submitForm(ev) {
    ev.preventDefault();
    const title = document.getElementById('tplTitleIn').value.trim();
    const modality = document.getElementById('tplModIn').value;
    const sys = document.getElementById('tplSysIn').value;
    const category = document.getElementById('tplCatIn').value;
    const body = document.getElementById('tplBodyIn').value.trim();
    const btn = document.getElementById('tplSaveBtn');
    btn.disabled = true;
    try {
      await window.RadRefStore.saveCustomTemplate({ id: editingId || undefined, title, modality, sys, category, body });
      formOpen = false;
      editingId = null;
      toast('Máscara salva e sincronizada na sua conta!');
      await syncFromAccount();
    } catch (err) {
      toast(err.message || 'Erro ao salvar máscara.');
    } finally {
      btn.disabled = false;
    }
  }

  async function removeTemplate(id) {
    if (!window.confirm('Excluir esta máscara personalizada?')) return;
    await window.RadRefStore.deleteCustomTemplate(id);
    toast('Máscara removida.');
    await syncFromAccount();
  }

  function duplicateToMine(baseId) {
    const t = BASE_TEMPLATES.find(x => x.id === baseId);
    if (!t) return;
    formOpen = true;
    editingId = null;
    render();
    setTimeout(() => {
      document.getElementById('tplTitleIn').value = t.title + ' (Minha Versão)';
      document.getElementById('tplModIn').value = t.modality;
      document.getElementById('tplSysIn').value = t.sys;
      document.getElementById('tplCatIn').value = t.category;
      document.getElementById('tplBodyIn').value = t.body;
      document.getElementById('tplFormCard')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  }

  function copyCardTextarea(id) {
    const ta = document.getElementById('tpl_ta_' + id);
    if (ta) copyText(ta.value, 'Laudo copiado para a área de transferência!');
  }

  function render() {
    const root = document.getElementById('templatesAppRoot');
    if (!root) return;
    const sess = window.RadRefStore?.getSession();
    const prevQ = document.getElementById('tplSearchIn')?.value || '';
    const prevMod = document.getElementById('tplModFilter')?.value || 'all';
    const prevScope = document.getElementById('tplScopeFilter')?.value || 'all';

    const editObj = editingId ? customTemplates.find(x => x.id === editingId) : null;
    const mods = ['TC', 'RM', 'USG', 'Doppler', 'RX', 'Mamografia'];
    const syss = ['Abdome & Pelve', 'Tórax', 'Neuro & C/P', 'MSK', 'USG & Doppler', 'Mama & Gineco', 'Pediatria', 'Geral'];

    root.innerHTML = `
      <div class="fav-sync-bar card">
        <div class="fav-sync-left">
          <span class="arch-mode-pill ${sess ? 'cloud' : 'local'}">${sess ? '☁️ Sincronizado na conta' : '💾 Local neste dispositivo'}</span>
          <span><strong>${BASE_TEMPLATES.length}</strong> modelos prontos · <strong>${customTemplates.length}</strong> máscara(s)/frase(s) sua(s)</span>
        </div>
        <div class="fav-sync-right">
          <button type="button" class="arch-btn-primary" onclick="window.RadRefTemplates.toggleForm(true)">+ Nova Máscara / Frase</button>
          ${!sess ? `<button type="button" class="arch-btn-ghost" onclick="window.RadRefArchive && window.RadRefArchive.openAuthModal('login')">Entrar para sincronizar</button>` : ''}
        </div>
      </div>

      ${formOpen ? `
        <article id="tplFormCard" class="card arch-form-card">
          <div class="card-head">
            <div class="card-title-group">
              <h3>${editObj ? '✏️ Editar Minha Máscara' : '➕ Criar Nova Máscara ou Frase-Padrão'}</h3>
              <div class="card-sub">Fica salva na sua conta e pronta para copiar em 1 clique em qualquer plantão</div>
            </div>
            <button type="button" class="btn-clear" onclick="window.RadRefTemplates.toggleForm(false)">Fechar</button>
          </div>
          <form onsubmit="window.RadRefTemplates.submitForm(event)">
            <div class="form-grid-3">
              <div class="field" style="grid-column:span 2;">
                <label for="tplTitleIn">Título da máscara / frase *</label>
                <input id="tplTitleIn" class="input" type="text" required value="${esc(editObj?.title || '')}" placeholder="Ex.: TC Crânio Plantão — Minha Máscara"/>
              </div>
              <div class="field">
                <label for="tplModIn">Modalidade</label>
                <select id="tplModIn" class="select">
                  ${mods.map(m => `<option value="${m}"${(editObj?.modality || 'TC') === m ? ' selected' : ''}>${m}</option>`).join('')}
                </select>
              </div>
            </div>
            <div class="form-grid-2" style="margin-top:10px;">
              <div class="field">
                <label for="tplSysIn">Área</label>
                <select id="tplSysIn" class="select">
                  ${syss.map(s => `<option value="${s}"${(editObj?.sys || 'Geral') === s ? ' selected' : ''}>${s}</option>`).join('')}
                </select>
              </div>
              <div class="field">
                <label for="tplCatIn">Tipo</label>
                <select id="tplCatIn" class="select">
                  <option value="Máscara Completa"${(editObj?.category || '') === 'Máscara Completa' ? ' selected' : ''}>Máscara Completa</option>
                  <option value="Frases Rápidas"${(editObj?.category || '') === 'Frases Rápidas' ? ' selected' : ''}>Frases Rápidas</option>
                  <option value="Conclusão / Impressão"${(editObj?.category || '') === 'Conclusão / Impressão' ? ' selected' : ''}>Conclusão / Impressão</option>
                </select>
              </div>
            </div>
            <div class="field" style="margin-top:10px;">
              <label for="tplBodyIn">Texto do Laudo *</label>
              <textarea id="tplBodyIn" class="input arch-textarea" rows="8" required placeholder="Cole ou digite sua máscara de laudo aqui...">${esc(editObj?.body || '')}</textarea>
            </div>
            <div class="arch-form-footer">
              <button type="button" class="arch-btn-ghost" onclick="window.RadRefTemplates.toggleForm(false)">Cancelar</button>
              <button type="submit" id="tplSaveBtn" class="arch-btn-primary">${editObj ? 'Salvar Alterações' : 'Salvar na Minha Conta'}</button>
            </div>
          </form>
        </article>
      ` : ''}

      <div class="card arch-filter-card">
        <div class="tpl-filter-grid">
          <div class="field">
            <label for="tplSearchIn">Buscar máscara ou frase</label>
            <input id="tplSearchIn" class="input" type="text" value="${esc(prevQ)}" placeholder="Ex.: crânio, TEP, PI-RADS, lombar, joelho, Doppler..." oninput="window.RadRefTemplates.renderGrid()"/>
          </div>
          <div class="field">
            <label for="tplModFilter">Modalidade</label>
            <select id="tplModFilter" class="select" onchange="window.RadRefTemplates.renderGrid()">
              <option value="all">Todas</option>
              ${mods.map(m => `<option value="${m}"${prevMod === m ? ' selected' : ''}>${m}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label for="tplScopeFilter">Origem</label>
            <select id="tplScopeFilter" class="select" onchange="window.RadRefTemplates.renderGrid()">
              <option value="all"${prevScope === 'all' ? ' selected' : ''}>Todas (${BASE_TEMPLATES.length + customTemplates.length})</option>
              <option value="mine"${prevScope === 'mine' ? ' selected' : ''}>Minhas Máscaras (${customTemplates.length})</option>
              <option value="builtin"${prevScope === 'builtin' ? ' selected' : ''}>Biblioteca RadRef (${BASE_TEMPLATES.length})</option>
            </select>
          </div>
        </div>
      </div>

      <div id="tplCardsGrid" class="tpl-cards-grid"></div>
    `;

    renderGrid();
  }

  function renderGrid() {
    const grid = document.getElementById('tplCardsGrid');
    if (!grid) return;
    const norm = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
    const q = norm(document.getElementById('tplSearchIn')?.value || '');
    const mod = document.getElementById('tplModFilter')?.value || 'all';
    const scope = document.getElementById('tplScopeFilter')?.value || 'all';

    const list = getAllTemplates().filter(t => {
      if (scope === 'mine' && t.builtin) return false;
      if (scope === 'builtin' && !t.builtin) return false;
      if (mod !== 'all' && t.modality !== mod) return false;
      if (q && !norm(`${t.title} ${t.modality} ${t.sys} ${t.category} ${t.body}`).includes(q)) return false;
      return true;
    });

    if (list.length === 0) {
      grid.innerHTML = `<div class="card fav-empty-state"><h4>Nenhuma máscara encontrada</h4><p>Tente outro termo ou clique em <strong>+ Nova Máscara / Frase</strong> para criar a sua.</p></div>`;
      return;
    }

    grid.innerHTML = list.map(t => `
      <article class="card tpl-card">
        <div class="tpl-card-head">
          <div>
            <div class="fav-card-badges" style="margin-bottom:6px;">
              <span class="arch-media-mod" style="position:static;">${esc(t.modality)}</span>
              <span class="gloss-sys">${esc(t.sys)}</span>
              ${!t.builtin ? '<span class="arch-mode-pill cloud">★ Minha Máscara</span>' : `<span class="ref-badge">${esc(t.category)}</span>`}
            </div>
            <h4>${esc(t.title)}</h4>
          </div>
          <div class="tpl-card-actions">
            <button type="button" class="btn-copy" onclick="window.RadRefTemplates.copyCardTextarea('${esc(t.id)}')">Copiar Laudo</button>
            ${t.builtin
              ? `<button type="button" class="btn-mini" onclick="window.RadRefTemplates.duplicateToMine('${esc(t.id)}')" title="Personalizar e salvar na sua conta">Personalizar</button>`
              : `<button type="button" class="btn-mini" onclick="window.RadRefTemplates.toggleForm(true, '${esc(t.id)}')">Editar</button>
                 <button type="button" class="btn-mini arch-del-mini" onclick="window.RadRefTemplates.removeTemplate('${esc(t.id)}')">Excluir</button>`
            }
          </div>
        </div>
        <textarea id="tpl_ta_${esc(t.id)}" class="tpl-editor-box" rows="7" spellcheck="false" aria-label="Texto editável da máscara ${esc(t.title)}">${esc(t.body)}</textarea>
      </article>
    `).join('');
  }

  function init() {
    syncFromAccount();
  }

  window.RadRefTemplates = {
    init,
    syncFromAccount,
    getAllTemplates,
    toggleForm,
    submitForm,
    removeTemplate,
    duplicateToMine,
    copyCardTextarea,
    renderGrid
  };
})();
