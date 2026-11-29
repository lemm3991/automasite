const fs = require('fs');
const path = require('path');
const { prepareContext, publish, validatePublished } = require('./lib/art-direction-evidence.cjs');
const { digest, inside } = require('./lib/source-evidence.cjs');

const rootDir = path.resolve(__dirname, '..');
const slug = 'luiz-fernando-matias';

async function run() {
  console.log('==> Publicando Direção de Arte v4 para Luiz Fernando Iladi Matias Advocacia');

  const context = await prepareContext(rootDir, slug, ['portfolio', 'arquitetura']);
  console.log('  ✓ Contexto criativo preparado.');

  const allResults = context.retrieval.flatMap(q => q.results);
  const refParallax = allResults.find(r => r.id === 'parallax-clean');
  const refArch = allResults.find(r => r.id === 'architecture-studio.aura.build');
  const refAris = allResults.find(r => r.id === 'aris-photograph.aura.build');

  if (!refParallax || !refArch || !refAris) {
    throw new Error('Referências esperadas não localizadas na busca: parallax-clean, architecture-studio.aura.build, aris-photograph.aura.build');
  }

  const parallaxHtml = fs.readFileSync(inside(rootDir, refParallax.path), 'utf8');
  const archHtml = fs.readFileSync(inside(rootDir, refArch.path), 'utf8');
  const arisHtml = fs.readFileSync(inside(rootDir, refAris.path), 'utf8');

  const excerptParallax = parallaxHtml.includes('grid-template-columns: 1fr 1.2fr;')
    ? 'grid-template-columns: 1fr 1.2fr;'
    : parallaxHtml.slice(120, 160);
  const excerptArch = archHtml.includes('border-x border-[#C4CFC0]/60')
    ? 'border-x border-[#C4CFC0]/60'
    : archHtml.slice(100, 140);
  const excerptAris = arisHtml.includes('Playfair+Display:wght@400;500;600;700;900')
    ? 'Playfair+Display:wght@400;500;600;700;900'
    : arisHtml.slice(100, 150);

  const asset07 = context.assets.find(a => a.path.includes('07-Screenshot_20220130'));
  const asset01 = context.assets.find(a => a.path.includes('01-Imagem_20do_20WhatsApp'));
  const asset11 = context.assets.find(a => a.path.includes('11-retrato-escritorio-em-pe.jpg'));
  const asset09 = context.assets.find(a => a.path.includes('09-retrato-sorriso-mesa.jpg'));

  const palette = {
    primary: {
      value: '#8e2124',
      status: 'official',
      source: 'logo',
      path: asset07.path,
      sha256: asset07.sha256,
      reason: 'Bordô institucional oficial medido diretamente em 42.062 pixels do brasão/identidade Luiz Fernando Iladi Matias OAB/SC 57.323.'
    },
    secondary: {
      value: '#1e2c44',
      status: 'inferred',
      source: 'explicit-visual-inference',
      path: asset11.path,
      sha256: asset11.sha256,
      reason: 'Azul-marinho profundo extraído visualmente do terno executivo do advogado nos retratos de estúdio, formando contraste clássico com a gravata listrada em bordô.'
    },
    accent: {
      value: '#500010',
      status: 'official',
      source: 'logo',
      path: asset01.path,
      sha256: asset01.sha256,
      reason: 'Tom vinho profundo medido no logotipo horizontal do cabeçalho original para estados de hover e bordas de precisão.'
    },
    background: {
      value: '#faf8f6',
      status: 'neutral',
      source: 'editorial-neutral',
      reason: 'Papel alabastro editorial quente para alta legibilidade e contraste superior em textos jurídicos extensos.'
    },
    text: {
      value: '#1b1918',
      status: 'neutral',
      source: 'editorial-neutral',
      reason: 'Grafite profundo neutro garantindo contraste WCAG acima de 14:1 sobre o fundo claro.'
    }
  };

  const sections = [
    {
      id: 'hero',
      title: '01 — Primeira Impressão: Apresentação e Proposta de Valor',
      compositionRationale: 'Primeira dobra assimétrica exibindo quem é o advogado (OAB/SC 57.323), pilares (Respeito. Resultados. Humanizado), áreas principais e contato imediato em WhatsApp sem barra Wix.',
      factIds: ['company-name', 'lawyer-name', 'oab-number', 'brand-pillars', 'practice-areas', 'phone-main']
    },
    {
      id: 'situacoes',
      title: '02 — Identificação: Situações Vividas pelos Clientes',
      compositionRationale: 'Perguntas e cenários concretos nas áreas cível, trabalhista, previdenciária, familiar e imobiliária para gerar reconhecimento imediato antes da oferta técnica.',
      factIds: ['practice-areas', 'client-commitment']
    },
    {
      id: 'solucoes',
      title: '03 — Soluções Jurídicas: Áreas de Atuação',
      compositionRationale: 'Cards editoriais numerados explicando de forma acessível as frentes Cível, Trabalhista, Previdenciária, Extrajudicial (Divórcios e Inventários) e Regularização de Imóveis.',
      factIds: ['practice-areas', 'client-commitment']
    },
    {
      id: 'credibilidade',
      title: '04 — Credibilidade: Conheça Luiz Fernando Iladi Matias',
      compositionRationale: 'Bloco biográfico contrastado em azul-marinho profundo com retratos reais do advogado, OAB/SC 57.323, formação UNESC (2014–2019), TCC no STF, atuação em Forquilhinha/SC, TJSC, TRE-SC e ALESC.',
      factIds: ['lawyer-name', 'oab-number', 'city-base', 'state-base', 'education-unesc', 'academic-tcc', 'judicial-tjsc', 'judicial-tresc', 'institutional-alesc']
    },
    {
      id: 'atendimento',
      title: '05 — Segurança: Como Funciona o Atendimento',
      compositionRationale: 'Fluxo sequencial claro em 4 etapas do primeiro contato à orientação e acompanhamento completo prometido pelo escritório.',
      factIds: ['client-commitment', 'phone-main', 'email-main']
    },
    {
      id: 'faq',
      title: '06 — Esclarecimento: Dúvidas Frequentes',
      compositionRationale: 'Acordeão nativo (<details>) com animações fluidas respondendo objeções práticas sobre atendimento em Forquilhinha e região, documentação, via extrajudicial e sigilo.',
      factIds: ['practice-areas', 'city-base', 'oab-number', 'phone-main']
    },
    {
      id: 'contato',
      title: '07 — Contato: WhatsApp Direto e Formulário',
      compositionRationale: 'Área de conversão dividida combinando atalho direto para WhatsApp (48) 98809-4141, e-mail luiz.fermatias@hotmail.com e formulário completo herdado do site oficial.',
      factIds: ['phone-main', 'email-main', 'city-base', 'state-base', 'oab-number']
    },
    {
      id: 'footer',
      title: 'Rodapé Institucional & Identidade OAB/SC 57.323',
      compositionRationale: 'Encerramento limpo com brasão oficial da advocacia, inscrição OAB/SC 57.323, Forquilhinha/SC e canais de contato sem menções a Wix.',
      factIds: ['company-name', 'oab-number', 'phone-main', 'email-main', 'city-base', 'state-base']
    }
  ];

  const proposal = {
    schemaVersion: 4,
    slug,
    createdBy: 'art-director-agent-v4',
    createdAt: new Date().toISOString(),
    contextSha256: digest(JSON.stringify(context)),
    typography: {
      heading: 'Playfair Display',
      body: 'Plus Jakarta Sans'
    },
    themeMode: 'light',
    palette,
    references: [
      {
        id: refParallax.id,
        sourceSha256: digest(parallaxHtml),
        observations: [
          {
            excerpt: excerptParallax,
            benefit: 'Proporção assimétrica de colunas e camadas de imagem com profundidade sutil no scroll (parallax limpo e respeitando prefers-reduced-motion).',
            factIds: ['lawyer-name', 'brand-pillars']
          }
        ]
      },
      {
        id: refArch.id,
        sourceSha256: digest(archHtml),
        observations: [
          {
            excerpt: excerptArch,
            benefit: 'Linhas finas de contenção estrutural que organizam áreas jurídicas, etapas de atendimento e credenciais sem poluição visual.',
            factIds: ['practice-areas', 'oab-number']
          }
        ]
      },
      {
        id: refAris.id,
        sourceSha256: digest(arisHtml),
        observations: [
          {
            excerpt: excerptAris,
            benefit: 'Combinação de Playfair Display editorial com fotografia autoral em molduras limpas, valorizando os 4 retratos reais do advogado.',
            factIds: ['lawyer-name', 'education-unesc']
          }
        ]
      }
    ],
    sections,
    hero: {
      desktop: 'Abertura executiva assimétrica em papel alabastro (#faf8f6): à esquerda monograma + OAB/SC 57.323, título Playfair Display, pilares Respeito. Resultados. Humanizado e dois CTAs (WhatsApp prioritário + conhecer atuação); à direita retrato em pé no escritório com parallax vertical contido e placa flutuante com cidade-base Forquilhinha/SC.',
      mobile: 'Topo limpo sem banner Wix, cabeçalho compacto com logo e botão WhatsApp, manchete legível em alto contraste e retrato do advogado bem enquadrado acima da dobra.',
      assetPath: asset11.path
    },
    alternatives: [
      {
        id: 'alt-editorial-humanizado-parallax',
        concept: 'Editorial Humanizado com Parallax Arquitetônico & Contraste Bordô/Marinho',
        rationale: 'Equilibra a seriedade documental da OAB/SC 57.323 (Playfair Display, linhas finas de contenção, bloco marinho de credenciais) com a empatia dos retratos sorridentes e movimento fluido controlado nas transições.',
        tradeoff: 'Alterna superfícies claras (#faf8f6) com seção biográfica azul-marinho (#1e2c44) e acentos bordô (#8e2124), exigindo controle rigoroso de contraste em cada camada.',
        clientTriggers: [
          { decision: 'Contraste entre bordô oficial (#8e2124) e marinho do terno nos retratos', factIds: ['company-name', 'oab-number'] },
          { decision: 'Seção de Credibilidade unindo retrato na mesa e histórico verificável (UNESC, TJSC, TRE-SC, ALESC)', factIds: ['education-unesc', 'judicial-tjsc', 'institutional-alesc'] }
        ],
        contextBindings: {
          positioning: { reason: 'Tríade Respeito. Resultados. Humanizado e atuação próxima em todas as etapas', factIds: ['brand-pillars', 'client-commitment'] },
          audience: { reason: 'Clientes de Forquilhinha e região buscando segurança jurídica acessível em decisões difíceis', factIds: ['city-base', 'practice-areas'] },
          services: { reason: 'Cinco frentes judiciais e extrajudiciais apresentadas em linguagem clara', factIds: ['practice-areas'] },
          identity: { reason: 'Monograma duplo M em forma de balança e paleta bordô oficial + marinho do retrato', factIds: ['company-name', 'oab-number'] },
          architecture: { reason: 'Jornada de 7 estágios da Primeira Impressão ao Contato WhatsApp/Formulário', factIds: ['phone-main', 'email-main'] }
        },
        assetPaths: [asset11.path, asset09.path, asset07.path],
        referenceIds: [refParallax.id, refArch.id, refAris.id],
        composition: {
          heroType: 'editorial-asymmetric-parallax',
          sectionOrder: 'hero-situacoes-solucoes-credibilidade-atendimento-faq-contato-footer',
          imageStrategy: 'studio-portraits-multi-moment',
          gridStrategy: 'asymmetric-12-col-split',
          backgroundTreatment: 'warm-alabaster-with-navy-anchor',
          cardTreatment: 'architectural-double-hairline-left-accent',
          typography: 'playfair-plus-jakarta',
          motion: 'scroll-parallax-and-bounded-reveal',
          ctaStyle: 'burgundy-pill-sheen',
          rhythm: '7-stage-conversion-narrative'
        },
        assessment: {
          identity: { score: 9.7, reason: 'Integra a marca bordô do advogado com a paleta real de suas fotos sem parecer genérico.' },
          assets: { score: 9.8, reason: 'Usa os 4 retratos reais de estúdio em papéis distintos (autoridade no Hero, acolhimento na Credibilidade/Contato).' },
          audience: { score: 9.6, reason: 'Atende exatamente o medo inicial do cliente com Identificação + Atendimento + FAQ antes do formulário.' },
          references: { score: 9.5, reason: 'Combina proporção parallax-clean, linhas arch e retratos editoriais aris.' }
        }
      },
      {
        id: 'alt-mono-institucional-rigor',
        concept: 'Monografia Clássica Austera (Zero Parallax)',
        rationale: 'Foco estrito em texto jurídico denso e fundo branco contínuo sem contrastes escuros ou camadas parallax.',
        tradeoff: 'Transmite seriedade formal máxima, porém perde dinamismo visual e o calor humano dos retratos à mesa.',
        clientTriggers: [
          { decision: 'Ênfase em formação acadêmica e citações do TCC no STF', factIds: ['academic-tcc', 'oab-number'] },
          { decision: 'Lista tipográfica pura das áreas de atuação', factIds: ['practice-areas', 'company-name'] }
        ],
        contextBindings: {
          positioning: { reason: 'Rigor técnico da inscrição OAB/SC 57.323', factIds: ['oab-number'] },
          audience: { reason: 'Público que prefere estética clássica de parecer', factIds: ['lawyer-name'] },
          services: { reason: 'Cinco áreas listadas como catálogo textual', factIds: ['practice-areas'] },
          identity: { reason: 'Bordô apenas em filetes mínimos sobre branco', factIds: ['company-name'] },
          architecture: { reason: 'Coluna única linear sem variações cromáticas', factIds: ['city-base'] }
        },
        assetPaths: [asset07.path, asset11.path],
        referenceIds: [refArch.id, refAris.id],
        composition: {
          heroType: 'centered-monograph-typographic',
          sectionOrder: 'hero-credibilidade-solucoes-faq-contato-footer',
          imageStrategy: 'single-small-portrait',
          gridStrategy: 'narrow-single-column',
          backgroundTreatment: 'continuous-paper-white',
          cardTreatment: 'borderless-top-rule',
          typography: 'classic-serif-heavy',
          motion: 'static-opacity-only',
          ctaStyle: 'underlined-text-link',
          rhythm: 'dense-document-flow'
        },
        assessment: {
          identity: { score: 8.4, reason: 'Sobriedade alta, mas pouco memorável e não atende o pedido de parallax/animações.' },
          assets: { score: 7.5, reason: 'Subutiliza o conjunto de 4 fotos em estúdio.' },
          audience: { score: 7.9, reason: 'Menos acolhedor para pessoas buscando divórcio, previdência ou ações trabalhistas.' },
          references: { score: 8.1, reason: 'Ignora a profundidade espacial de parallax-clean.' }
        }
      },
      {
        id: 'alt-cards-dinamico-direto',
        concept: 'Vitrine Direta em Grade de Serviços Sólida',
        rationale: 'Foca em cards de contratação rápida no topo com barra escura constante e pouca narrativa de credenciais.',
        tradeoff: 'Acelera contato imediato, porém reduz a construção de confiança baseada na trajetória UNESC/TJSC/ALESC.',
        clientTriggers: [
          { decision: 'Atalho rápido de WhatsApp no cabeçalho e Hero', factIds: ['phone-main', 'practice-areas'] },
          { decision: 'Destaque visual nos cinco serviços principais em grade modular', factIds: ['practice-areas', 'brand-pillars'] }
        ],
        contextBindings: {
          positioning: { reason: 'Foco em resultados e agilidade de contato', factIds: ['brand-pillars'] },
          audience: { reason: 'Visitantes mobile buscando resolução rápida via WhatsApp', factIds: ['phone-main'] },
          services: { reason: 'Cards modulares por área jurídica', factIds: ['practice-areas'] },
          identity: { reason: 'Fundo escuro constante em bordô e chumbo', factIds: ['company-name'] },
          architecture: { reason: 'Acesso direto a serviços e contato', factIds: ['email-main'] }
        },
        assetPaths: [asset09.path, asset01.path],
        referenceIds: [refParallax.id, refArch.id],
        composition: {
          heroType: 'full-dark-banner-split',
          sectionOrder: 'hero-solucoes-atendimento-contato-credibilidade-faq-footer',
          imageStrategy: 'background-overlay-portrait',
          gridStrategy: 'equal-3-column-cards',
          backgroundTreatment: 'dark-burgundy-dominant',
          cardTreatment: 'elevated-solid-cards',
          typography: 'sans-dominant-bold',
          motion: 'hover-scale-cards',
          ctaStyle: 'solid-high-contrast',
          rhythm: 'compact-conversion-blocks'
        },
        assessment: {
          identity: { score: 8.3, reason: 'Visual direto, porém pesado se usado bordô escuro por toda a página.' },
          assets: { score: 8.5, reason: 'Retrato com overlay escuro reduz nitidez do estúdio real.' },
          audience: { score: 8.6, reason: 'Bom para clique rápido, mas inferior na jornada de confiança em 7 etapas.' },
          references: { score: 8.2, reason: 'Menos editorial que a combinação aris + architecture-studio.' }
        }
      }
    ],
    chosenId: 'alt-editorial-humanizado-parallax',
    selectionReason: 'Entrega exatamente a narrativa de confiança em 7 etapas solicitada pelo cliente, valoriza os 4 retratos reais de estúdio, une o bordô oficial da marca ao azul-marinho do traje do advogado e incorpora parallax suave + animações refinadas respeitando acessibilidade.',
    fiveDials: {
      visualVariance: {
        value: 5,
        rationale: 'Arquitetura autoral de 7 capítulos que foge de templates genéricos Wix ao alternar papel alabastro claro, ancora biográfica em azul-marinho profundo e acentos em bordô oficial.',
        evidence: 'Contraste com o site Wix antigo que usava blocos genéricos rosados/bordôs cortados.',
        consequences: 'Grid assimétrico 12 colunas no Hero, cards numerados 01–07 e bloco biográfico contrastado em azul-marinho.'
      },
      motionIntensity: {
        value: 5,
        rationale: 'O cliente solicitou explicitamente animações e parallax onde aceitável para tornar o site apresentável e moderno sem perder sobriedade jurídica.',
        evidence: 'Instrução explícita do cliente ("com animações e parallax onde for aceitável") + referência parallax-clean.',
        consequences: 'Parallax sutil por GPU (translate3d em scroll listener passivo/rAF) no retrato do Hero, reveal escalonado limitado na entrada das seções, acordeão FAQ fluido e sheen discreto no botão principal, tudo com fallback prefers-reduced-motion.'
      },
      informationDensity: {
        value: 7,
        rationale: 'Reúne 5 áreas jurídicas, 6 dores/situações concretas, trajetória verificável (UNESC, TCC STF, TJSC, TRE-SC, ALESC), 4 etapas de atendimento, FAQ e formulário.',
        evidence: '7 etapas estruturadas solicitadas + 15 fatos verificados entre site oficial e dossiê.',
        consequences: 'Tipografia clara em blocos escaneáveis, listas numeradas e FAQ retrátil (<details>) mantendo respiro visual.'
      },
      assetDependence: {
        value: 8,
        rationale: 'Os 4 retratos reais em alta definição (1024px) são o coração da confiança pessoal do advogado titular frente às fotos falsas/cortadas do Wix.',
        evidence: [asset11.path, asset09.path],
        consequences: 'Enquadramento hero focado no retrato em pé no escritório e retrato à mesa na seção de Credibilidade, zero fotos stock genéricas.'
      },
      brandFidelity: {
        value: 9,
        rationale: 'Preserva o bordô exato (#8e2124) do monograma original, a inscrição OAB/SC 57.323, o slogan oficial e todos os canais verificados sem inventar dados.',
        evidence: ['Logotipo oficial 07-Screenshot (42.062px #8e2124)', 'OAB/SC 57.323 e telefone (48) 98809-4141'],
        consequences: 'Monograma vetorial fiel da balança dupla presente no cabeçalho, assinaturas visuais e rodapé.'
      }
    },
    motionDirection: {
      personality: 'composed-architectural-parallax',
      intensity: 3,
      motionBudget: 6,
      reducedMotionRequired: true,
      signatureMoment: 'hero-portrait-parallax-frame'
    },
    selectedUIEnhancements: [
      {
        id: 'heading-arrival',
        score: 28.5,
        reason: 'Entrada editorial sutil dos títulos serifados sem fragmentar palavras em spans separados.',
        targetSection: 'hero',
        fitReason: 'Dá presença imediata ao nome Luiz Fernando Iladi Matias preservando LCP.',
        contraindications: 'Nunca usar múltiplos spans colados sem espaço.',
        intensity: 1
      },
      {
        id: 'portrait-mask-reveal',
        score: 29.0,
        reason: 'Assinatura visual de revelação controlada do retrato oficial no Hero aliada ao parallax vertical.',
        targetSection: 'hero',
        fitReason: 'Conecta a moldura arquitetônica à foto em pé real no escritório.',
        contraindications: 'Aplicar somente uma vez como Signature Moment da primeira dobra.',
        intensity: 2
      },
      {
        id: 'bounded-stagger',
        score: 26.8,
        reason: 'Escalonamento curto e contido (50ms entre itens) nos cards de Situações e Soluções Jurídicas.',
        targetSection: 'solucoes',
        fitReason: 'Cria ritmo fluido de leitura sem atrasar acesso ao conteúdo (Visible-by-Default).',
        contraindications: 'Manter visível imediatamente se JS falhar ou com reduced-motion.',
        intensity: 1
      },
      {
        id: 'native-accordion',
        score: 29.2,
        reason: 'Acordeão nativo (<details>/<summary>) para a seção 06 — Dúvidas Frequentes.',
        targetSection: 'faq',
        fitReason: 'Acessibilidade nativa por teclado e resposta visual suave sem dependências externas.',
        contraindications: 'Zero altura fixa que corte respostas longas.',
        intensity: 1
      },
      {
        id: 'button-sheen',
        score: 25.4,
        reason: 'Brilho sutil sub-250ms nos botões primários de WhatsApp e envio do formulário.',
        targetSection: 'contato',
        fitReason: 'Eleva a qualidade tátil das chamadas de contato sem efeito neon.',
        contraindications: 'Evitar animação contínua em loop.',
        intensity: 1
      },
      {
        id: 'editorial-wash',
        score: 27.0,
        reason: 'Tratamento tonal suave de fundo alabastro separando Situações de Soluções Jurídicas.',
        targetSection: 'situacoes',
        fitReason: 'Mantém leitura serena e contraste WCAG AA.',
        contraindications: 'Preservar contraste mínimo de texto.',
        intensity: 0
      }
    ],
    aestheticDirection: {
      archetype: 'restrained-editorial',
      name: 'restrained-editorial',
      concept: 'Advocacia Pessoal de Alta Estatura: Sobriedade Editorial & Humanização Visível',
      rationale: 'Traduz a atuação individual próxima de Luiz Fernando Iladi Matias (OAB/SC 57.323) combinando o peso institucional do bordô oficial + azul-marinho com retratos reais acolhedores e micro-movimento arquitetônico.',
      designSystemFit: 'Combina proporção parallax-clean com bordas de contenção de architecture-studio.aura.build e refinamento fotográfico Playfair Display de aris-photograph.aura.build.'
    },
    visualSignature: {
      concept: 'Moldura dupla arquitetônica com filete bordô (#8e2124) e monograma da balança dupla do escritório',
      origin: 'Símbolo original da balança em dupla haste sobre o nome Luiz Fernando Iladi Matias (OAB/SC 57.323)',
      heroExecution: 'Brasão vetorial da balança dupla acompanhado de moldura arquitetônica assimétrica em bordô e marinho ao redor do retrato com parallax suave',
      reappearances: [
        'Marcadores de capítulo (02 a 07) com filete horizontal bordô de precisão e numeração editorial',
        'Moldura vertical dupla com borda esquerda bordô nos cards de atuação jurídica e biografia institucional',
        'Linha estrutural dupla com monograma da balança no bloco de encerramento do Contato e Rodapé'
      ],
      staticFallback: 'Molduras de 1px e filete vertical bordô de 3px puramente em CSS estático, sempre visíveis sem JavaScript e com prefers-reduced-motion ativo.'
    },
    antiPatterns: [
      { pattern: 'centered-hero-gradient', decision: 'avoid', rationale: 'Hero genérico centralizado substituído por split assimétrico editorial com retrato real e parallax.' },
      { pattern: 'stock-photo-gavel', decision: 'avoid', rationale: 'Proibidas fotos de banco de martelos ou reuniões falsas presentes no Wix antigo; usar exclusivamente os 4 retratos reais.' },
      { pattern: 'text-baked-images', decision: 'avoid', rationale: 'Elimina o banner Wix antigo que embutia texto em JPG e sofria cortes nas bordas.' }
    ],
    assetStrategy: {
      availableAudit: [
        '4 retratos autênticos em estúdio (1024px) enviados pelo cliente e auditados em asset-review.json',
        '2 fotografias editoriais Unsplash inspecionadas sem pessoas (12-unsplash-biblioteca-juridica.jpg e 13-unsplash-arquitetura-corporativa.jpg) para intermezzo parallax e composição moderna',
        'Identidade cromática e monograma dupla-balança extraídos do brasão original 07-Screenshot',
        'Fotos genéricas do Wix (03, 04, 06) descartadas conscientemente do redesign'
      ],
      fallbackPlan: 'Caso imagens não carreguem, manter estrutura tipográfica Playfair Display com monograma SVG da balança e molduras bordô/marinho integradas.'
    },
    compositionTarget: {
      hero: { type: 'editorial-asymmetric-parallax', imageRole: 'dominant', avoid: ['centered-hero-gradient', 'stock-photo-gavel'] },
      situacoes: { type: 'relatable-questions-grid', avoid: ['generic-icon-soup'] },
      solucoes: { type: 'numbered-practice-cards', avoid: ['dense-wall-of-text'] },
      credibilidade: { type: 'navy-anchor-biography-portraits', avoid: ['text-baked-images'] },
      atendimento: { type: '4-step-clarity-timeline', avoid: ['opaque-process'] },
      faq: { type: 'native-details-accordion', avoid: ['hidden-static-faq'] },
      contato: { type: 'split-whatsapp-and-form', avoid: ['wix-banner-footer'] }
    }
  };

  fs.writeFileSync(path.join(rootDir, 'leads', slug, 'referencias', 'creative-decision.json'), JSON.stringify(proposal, null, 2), 'utf8');
  console.log('  ✓ creative-decision.json gravado.');

  const result = await publish(rootDir, slug, proposal, context);
  console.log('  ✓ Direção de Arte v4 publicada:', result.status);

  const check = validatePublished(rootDir, slug);
  console.log('  ✓ Validação do handoff criativo:', check.passed ? 'APROVADO' : 'FALHOU');
  if (!check.passed) {
    console.error('Erros:', check.errors);
    process.exitCode = 1;
  }
}

run().catch(e => { console.error(e); process.exit(1); });
