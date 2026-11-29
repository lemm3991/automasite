const fs = require('fs');
const path = require('path');
const { validate } = require('./lib/builder-implementation.cjs');

const rootDir = path.resolve(__dirname, '..');
const slug = 'luiz-fernando-matias';
const base = path.join(rootDir, 'leads', slug, 'redesign');
fs.mkdirSync(base, { recursive: true });

const assetReview = JSON.parse(fs.readFileSync(path.join(rootDir, 'leads', slug, 'referencias', 'asset-review.json'), 'utf8'));

const planAssets = assetReview.assets.map(a => ({
  path: a.path,
  description: a.description,
  inspection: {
    method: 'image-view',
    observed: a.observableDetails?.join(', ') || a.description
  }
}));

const planClaims = [
  {
    id: 'claim-company',
    factIds: ['company-name'],
    text: 'Luiz Fernando Iladi Matias Advocacia',
    sourceExcerpt: 'Luiz Fernando Iladi Matias Advocacia',
    sourcePath: `leads/${slug}/referencias/site-baixado/index.html`,
    usedIn: ['hero', 'footer']
  },
  {
    id: 'claim-lawyer',
    factIds: ['lawyer-name'],
    text: 'Luiz Fernando Iladi Matias',
    sourceExcerpt: 'Luiz Fernando Iladi Matias',
    sourcePath: `leads/${slug}/referencias/site-baixado/dossie-cliente-verificado.html`,
    usedIn: ['hero', 'credibilidade', 'contato']
  },
  {
    id: 'claim-oab',
    factIds: ['oab-number'],
    text: 'Advogado | OAB/SC 57.323',
    sourceExcerpt: 'OAB/SC 57.323',
    sourcePath: `leads/${slug}/referencias/site-baixado/dossie-cliente-verificado.html`,
    usedIn: ['hero', 'credibilidade', 'faq', 'contato', 'footer']
  },
  {
    id: 'claim-pillars',
    factIds: ['brand-pillars'],
    text: 'Respeito. Resultados. Humanizado',
    sourceExcerpt: 'Respeito. Resultados. Humanizado',
    sourcePath: `leads/${slug}/referencias/site-baixado/index.html`,
    usedIn: ['hero', 'credibilidade', 'footer']
  },
  {
    id: 'claim-services',
    factIds: ['practice-areas'],
    text: 'Direito Civil, Trabalhista, Previdenciário, divórcios, inventários e regularização de imóveis',
    sourceExcerpt: 'Direito Civil, Trabalhista, Previdenciário, divórcios, inventários e regularização de imóveis',
    sourcePath: `leads/${slug}/referencias/site-baixado/dossie-cliente-verificado.html`,
    usedIn: ['hero', 'situacoes', 'solucoes', 'faq']
  },
  {
    id: 'claim-commitment',
    factIds: ['client-commitment'],
    text: 'Ao contratar nossos serviços, você pode ter a certeza de que estaremos à sua disposição em todas as etapas do processo.',
    sourceExcerpt: 'estaremos à sua disposição em todas as etapas do processo',
    sourcePath: `leads/${slug}/referencias/site-baixado/index.html`,
    usedIn: ['situacoes', 'solucoes', 'atendimento']
  },
  {
    id: 'claim-phone',
    factIds: ['phone-main'],
    text: '(48) 98809-4141',
    sourceExcerpt: '(48) 98809-4141',
    sourcePath: `leads/${slug}/referencias/site-baixado/dossie-cliente-verificado.html`,
    usedIn: ['hero', 'atendimento', 'faq', 'contato', 'footer']
  },
  {
    id: 'claim-email',
    factIds: ['email-main'],
    text: 'luiz.fermatias@hotmail.com',
    sourceExcerpt: 'luiz.fermatias@hotmail.com',
    sourcePath: `leads/${slug}/referencias/site-baixado/index.html`,
    usedIn: ['atendimento', 'contato', 'footer']
  },
  {
    id: 'claim-city',
    factIds: ['city-base', 'state-base'],
    text: 'Forquilhinha, Santa Catarina',
    sourceExcerpt: 'Forquilhinha, Santa Catarina',
    sourcePath: `leads/${slug}/referencias/site-baixado/dossie-cliente-verificado.html`,
    usedIn: ['credibilidade', 'faq', 'contato', 'footer']
  },
  {
    id: 'claim-unesc',
    factIds: ['education-unesc', 'academic-tcc'],
    text: 'Formado pela UNESC (2014–2019), com TCC em 2018 sobre o Princípio da Insignificância no STF (HC nº 155.920/MG).',
    sourceExcerpt: 'Universidade do Extremo Sul Catarinense (UNESC)',
    sourcePath: `leads/${slug}/referencias/site-baixado/dossie-cliente-verificado.html`,
    usedIn: ['credibilidade']
  },
  {
    id: 'claim-public',
    factIds: ['judicial-tjsc', 'judicial-tresc', 'institutional-alesc'],
    text: 'Atuação registrada no TJSC, TRE-SC e experiência parlamentar na ALESC desde 2019 (Forquilhinha/SC).',
    sourceExcerpt: 'Assembleia Legislativa de Santa Catarina (ALESC)',
    sourcePath: `leads/${slug}/referencias/site-baixado/dossie-cliente-verificado.html`,
    usedIn: ['solucoes', 'credibilidade']
  }
];

const plan = {
  schemaVersion: 2,
  slug,
  concept: 'Editorial Humanizado com Parallax Arquitetônico & Contraste Bordô/Marinho',
  createdBy: 'platform-builder-agent-2b',
  inputs: [
    { path: `leads/${slug}/referencias/creative-brief.md` },
    { path: `leads/${slug}/referencias/art-direction.json` },
    { path: `leads/${slug}/referencias/design-selection.json` },
    { path: `leads/${slug}/visual/visual-handoff.json` },
    { path: `leads/${slug}/referencias/site-atual.md` },
    { path: `leads/${slug}/lead.json` },
    { path: `leads/${slug}/referencias/assets-manifest.json` },
    { path: `leads/${slug}/referencias/source-evidence.json` },
    { path: `leads/${slug}/referencias/source-review.json` },
    { path: `leads/${slug}/referencias/asset-review.json` }
  ],
  hero: {
    sectionId: 'hero',
    direction: 'Primeira dobra assimétrica em papel alabastro (#faf8f6) com monograma vetorial da balança, pilares Respeito/Resultados/Humanizado, CTA direto para WhatsApp (48) 98809-4141 e retrato real em pé com parallax vertical suave.',
    asset: '/assets/clients/luiz-fernando-matias/11-retrato-escritorio-em-pe.jpg',
    baseComponent: `src/clients/components/${slug}/luiz-hero.astro`,
    action: 'adapt',
    changes: [
      'Remoção total da barra Wix e criação de cabeçalho sticky com monograma da balança vetorial',
      'Composição editorial 1.1fr / 0.9fr com headline Playfair Display e CTA prioritário de WhatsApp',
      'Retrato autêntico 11-retrato-escritorio-em-pe.jpg em moldura dupla com parallax GPU suave'
    ],
    desktop: 'Split assimétrico com título, áreas principais e botões à esquerda; retrato em pé no escritório emoldurado em bordô com profundidade parallax à direita.',
    mobile: 'Cabeçalho limpo com logo + botão WhatsApp, título legível em fundo claro e retrato real completo acima ou logo após o CTA sem cortes.',
    selectors: {
      logo: '.lfm-brand-mark',
      message: '.lfm-hero h1',
      cta: '.lfm-btn-primary',
      identity: '.lfm-signature-bar',
      photo: '.lfm-hero-figure img'
    }
  },
  references: [
    {
      id: 'parallax-clean',
      sourcePath: 'Design System/temas_claros/parallax-clean/design-system.html',
      observations: [
        {
          excerpt: 'grid-template-columns: 1fr 1.2fr;',
          element: 'Camada dupla com parallax e proporção assimétrica no Hero',
          appliedTo: ['hero'],
          reinterpretation: 'Moldura de fundo e retrato principal com deslocamento parallax leve controlado por CSS custom property (--lfm-scroll-y) respeitando reduced-motion.'
        }
      ]
    },
    {
      id: 'architecture-studio.aura.build',
      sourcePath: 'Design System/temas_claros/architecture-studio.aura.build/architecture-studio.aura.build/design-system.html',
      stackPath: 'Design System/temas_claros/architecture-studio.aura.build/architecture-studio.aura.build/STACK.md',
      observations: [
        {
          excerpt: 'border-x border-[#C4CFC0]/60',
          element: 'Filetes estruturais de contenção e marcadores numerados',
          appliedTo: ['hero'],
          reinterpretation: 'Marcadores horizontais com borda esquerda bordô (#8e2124) organizando os 7 capítulos da jornada.'
        }
      ]
    },
    {
      id: 'aris-photograph.aura.build',
      sourcePath: 'Design System/temas_claros/aris-photograph.aura.build/aris-photograph.aura.build/design-system.html',
      stackPath: 'Design System/temas_claros/aris-photograph.aura.build/aris-photograph.aura.build/STACK.md',
      observations: [
        {
          excerpt: 'Playfair+Display:wght@400;500;600;700;900',
          element: 'Tipografia Playfair Display integrada à fotografia autoral em moldura limpa',
          appliedTo: ['hero'],
          reinterpretation: 'Playfair Display em escala clara contrastada sobre papel alabastro e legendas discretas sob retratos reais.'
        }
      ]
    }
  ],
  assets: planAssets,
  claims: planClaims,
  sections: [
    {
      id: 'hero',
      variant: 'luiz-hero',
      title: '01 — Primeira Impressão: Apresentação e Proposta de Valor',
      action: 'adapt',
      candidateComponents: ['src/components/hero/Hero01.astro'],
      outputPath: `src/clients/components/${slug}/luiz-hero.astro`,
      reason: 'Materializa primeira dobra personalizada sem barra Wix, com retrato real no escritório, parallax GPU e WhatsApp prioritário.',
      referenceIds: ['parallax-clean', 'architecture-studio.aura.build', 'aris-photograph.aura.build'],
      claimIds: ['claim-company', 'claim-lawyer', 'claim-oab', 'claim-pillars', 'claim-services', 'claim-phone'],
      assetPaths: ['/assets/clients/luiz-fernando-matias/11-retrato-escritorio-em-pe.jpg'],
      changes: ['Cabeçalho sticky com monograma da balança', 'Hero split 1.1fr / 0.9fr com parallax CSS e fallback', 'CTAs de WhatsApp e navegação rápida']
    },
    {
      id: 'situacoes',
      variant: 'situacoes-section',
      title: '02 — Identificação: Situações Vividas pelos Clientes',
      action: 'adapt',
      candidateComponents: ['src/components/benefits/Benefits01.astro'],
      outputPath: `src/clients/components/${slug}/situacoes-section.astro`,
      reason: 'Apresenta 6 situações concretas vividas pelos clientes em trabalhista, INSS, família, inventário, imóveis e cível.',
      referenceIds: [],
      claimIds: ['claim-services', 'claim-commitment'],
      assetPaths: ['/assets/clients/luiz-fernando-matias/12-unsplash-biblioteca-juridica.jpg'],
      changes: ['Grid editorial em 3 colunas com spotlight de cursor e ondas de entrada', 'Faixa editorial em parallax com fotografia clássica Unsplash de biblioteca jurídica']
    },
    {
      id: 'solucoes',
      variant: 'solucoes-section',
      title: '03 — Soluções Jurídicas: Áreas de Atuação',
      action: 'adapt',
      candidateComponents: ['src/components/services/Services01.astro'],
      outputPath: `src/clients/components/${slug}/solucoes-section.astro`,
      reason: 'Detalha de maneira clara e acessível todas as áreas jurídicas e alternativas extrajudiciais/judiciais.',
      referenceIds: [],
      claimIds: ['claim-services', 'claim-commitment', 'claim-public'],
      assetPaths: ['/assets/clients/luiz-fernando-matias/13-unsplash-arquitetura-corporativa.jpg'],
      changes: ['Painel lateral fixo em parallax-zoom com fotografia arquitetônica Unsplash', 'Cards numerados 01 a 05 com régua expansiva e primeira reincidência da assinatura visual']
    },
    {
      id: 'credibilidade',
      variant: 'credibilidade-section',
      title: '04 — Credibilidade: Conheça Luiz Fernando Matias',
      action: 'adapt',
      candidateComponents: ['src/components/about/About01.astro'],
      outputPath: `src/clients/components/${slug}/credibilidade-section.astro`,
      reason: 'Bloco âncora azul-marinho exibindo fotos reais do advogado e histórico público verificável (UNESC, OAB/SC 57.323, TJSC, TRE-SC, ALESC).',
      referenceIds: [],
      claimIds: ['claim-lawyer', 'claim-oab', 'claim-city', 'claim-unesc', 'claim-public', 'claim-pillars'],
      assetPaths: [
        '/assets/clients/luiz-fernando-matias/09-retrato-sorriso-mesa.jpg',
        '/assets/clients/luiz-fernando-matias/08-retrato-formal-mesa.jpg'
      ],
      changes: ['Fundo azul-marinho contrastado derivado do traje oficial', 'Dupla exibição de retratos reais em estúdio e mini-timeline de credenciais']
    },
    {
      id: 'atendimento',
      variant: 'atendimento-section',
      title: '05 — Segurança: Como Funciona o Atendimento',
      action: 'adapt',
      candidateComponents: ['src/components/process/Process01.astro'],
      outputPath: `src/clients/components/${slug}/atendimento-section.astro`,
      reason: 'Explicita em 4 passos transparentes como ocorre o atendimento do contato inicial à condução do processo.',
      referenceIds: [],
      claimIds: ['claim-commitment', 'claim-phone', 'claim-email'],
      assetPaths: [],
      changes: ['Linha do tempo horizontal responsiva em 4 passos numerados', 'Foco em sigilo, documentação e previsibilidade']
    },
    {
      id: 'faq',
      variant: 'faq-section',
      title: '06 — Esclarecimento: Dúvidas Frequentes',
      action: 'adapt',
      candidateComponents: ['src/components/faq/FAQ01.astro'],
      outputPath: `src/clients/components/${slug}/faq-section.astro`,
      reason: 'Remove objeções comuns antes do contato por meio de acordeão nativo acessível.',
      referenceIds: [],
      claimIds: ['claim-services', 'claim-city', 'claim-oab', 'claim-phone'],
      assetPaths: [],
      changes: ['Acordeão nativo <details>/<summary> com rotação suave de indicador', '6 perguntas práticas adaptadas ao perfil de Forquilhinha/SC']
    },
    {
      id: 'contato',
      variant: 'contato-section',
      title: '07 — Contato: WhatsApp e Formulário',
      action: 'adapt',
      candidateComponents: ['src/components/contact/Contact01.astro'],
      outputPath: `src/clients/components/${slug}/contato-section.astro`,
      reason: 'Combina cartão direto com WhatsApp, e-mail e retrato acolhedor + formulário acessível com envio preparado para WhatsApp.',
      referenceIds: [],
      claimIds: ['claim-lawyer', 'claim-oab', 'claim-phone', 'claim-email', 'claim-city'],
      assetPaths: ['/assets/clients/luiz-fernando-matias/10-retrato-close-acolhedor.jpg'],
      changes: ['Card marinho à esquerda com retrato circular 10-retrato-close-acolhedor.jpg', 'Formulário validado à direita sem promessa falsa de envio automático']
    },
    {
      id: 'footer',
      variant: 'rodape-section',
      title: 'Rodapé Institucional OAB/SC 57.323',
      action: 'adapt',
      candidateComponents: ['src/components/footer/Footer01.astro'],
      outputPath: `src/clients/components/${slug}/rodape-section.astro`,
      reason: 'Encerramento sóbrio com monograma da balança, OAB/SC 57.323 e zero menção à plataforma anterior Wix.',
      referenceIds: [],
      claimIds: ['claim-company', 'claim-oab', 'claim-pillars', 'claim-phone', 'claim-email', 'claim-city'],
      assetPaths: [],
      changes: ['Terceira reincidência da assinatura visual e brasão vetorial da balança']
    }
  ],
  implementationEvidence: [
    {
      referenceId: 'parallax-clean',
      sectionId: 'hero',
      codePath: `src/clients/components/${slug}/luiz-hero.astro`,
      codeExcerpt: 'class="lfm-hero-backdrop-frame"',
      explanation: 'Camada dupla de moldura e imagem em deslocamento vertical parallax controlado por GPU (--lfm-scroll-y) e fallback prefers-reduced-motion.',
      renderCheck: { selector: '.lfm-hero-backdrop-frame' },
      compositionalEvidence: [
        {
          sourceExcerpt: 'grid-template-columns: 1fr 1.2fr;',
          reinterpretation: 'Grid editorial assimétrico com imagem em destaque e profundidade de rolagem sutil.'
        },
        {
          sourceExcerpt: 'transform: translateY(110%);',
          reinterpretation: 'Entrada limpa de manchete sem ocultar conteúdo crítico por JS.'
        }
      ]
    },
    {
      referenceId: 'architecture-studio.aura.build',
      sectionId: 'hero',
      codePath: `src/clients/components/${slug}/luiz-hero.astro`,
      codeExcerpt: 'class="lfm-signature-bar"',
      explanation: 'Marcador tipográfico com borda esquerda bordô delimitando os capítulos 01 a 07.',
      renderCheck: { selector: '.lfm-signature-bar' },
      compositionalEvidence: [
        {
          sourceExcerpt: 'border-x border-[#C4CFC0]/60',
          reinterpretation: 'Linhas finas e filetes estruturais em substituição às caixas pesadas do Wix.'
        }
      ]
    },
    {
      referenceId: 'aris-photograph.aura.build',
      sectionId: 'hero',
      codePath: `src/clients/components/${slug}/luiz-hero.astro`,
      codeExcerpt: 'class="lfm-hero-figure"',
      explanation: 'Moldura limpa integrando Playfair Display e o retrato real 11-retrato-escritorio-em-pe.jpg com legenda institucional.',
      renderCheck: { selector: '.lfm-hero-figure' },
      compositionalEvidence: [
        {
          sourceExcerpt: 'Playfair+Display:wght@400;500;600;700;900',
          reinterpretation: 'Tipografia serifada Playfair Display pareada com fotografia real de estúdio em papel claro.'
        }
      ]
    }
  ],
  uiEnhancements: {
    motionBudget: 6,
    planned: [
      {
        id: 'heading-arrival',
        implementationPath: 'motion/typography/heading-arrival/style.css',
        affectedComponent: `src/clients/components/${slug}/luiz-hero.astro`,
        intensity: 1,
        performanceCost: 'low',
        mobileFallback: 'Título visível imediatamente em 100% de opacidade com keyframe sutil de 480ms.',
        reducedMotion: 'Reseta animação para 0.01ms com transform none.'
      },
      {
        id: 'portrait-mask-reveal',
        implementationPath: 'hero/signature-effects/portrait-mask-reveal/style.css',
        affectedComponent: `src/clients/components/${slug}/luiz-hero.astro`,
        intensity: 2,
        performanceCost: 'medium',
        mobileFallback: 'Moldura dupla estática com retrato visível desde o primeiro paint.',
        reducedMotion: 'Desativa parallax vertical (--lfm-scroll-y) e mantém enquadramento estável.'
      },
      {
        id: 'bounded-stagger',
        implementationPath: 'motion/stagger/bounded-stagger/style.css',
        affectedComponent: `src/clients/components/${slug}/solucoes-section.astro`,
        intensity: 1,
        performanceCost: 'low',
        mobileFallback: 'Grade vertical com transição leve apenas no toque/hover.',
        reducedMotion: 'Desativa transições de hover.'
      },
      {
        id: 'native-accordion',
        implementationPath: 'interactions/accordions/native-accordion/style.css',
        affectedComponent: `src/clients/components/${slug}/faq-section.astro`,
        intensity: 1,
        performanceCost: 'low',
        mobileFallback: 'Elemento HTML nativo <details> funcional sem JavaScript.',
        reducedMotion: 'Rotação instantânea do ícone + para ×.'
      },
      {
        id: 'button-sheen',
        implementationPath: 'interactions/buttons/button-sheen/style.css',
        affectedComponent: `src/clients/components/${slug}/contato-section.astro`,
        intensity: 1,
        performanceCost: 'low',
        mobileFallback: 'Botão sólido bordô #8e2124 com contraste branco > 7:1.',
        reducedMotion: 'Remove efeito sheen no hover.'
      },
      {
        id: 'editorial-wash',
        implementationPath: 'backgrounds/editorial/editorial-wash/style.css',
        affectedComponent: `src/clients/components/${slug}/situacoes-section.astro`,
        intensity: 0,
        performanceCost: 'low',
        mobileFallback: 'Superfície limpa em alabastro e branco alternados.',
        reducedMotion: 'Tratamento estático puro em CSS.'
      }
    ],
    signatureMoment: {
      element: '.lfm-hero-figure e .lfm-hero-backdrop-frame',
      trigger: 'Carregamento inicial + rolagem vertical da página',
      behavior: 'Moldura bordô externa e fotografia em pé respondem com deslocamento diferencial sutil em GPU enquanto texto permanece nítido e imóvel.',
      mobile: 'Exibição limpa e imediata acima/abaixo do título sem risco de recorte lateral.',
      reducedMotion: 'Parallax desligado via @media (prefers-reduced-motion: reduce).'
    },
    compositionTargetCompliance: {
      hero: { avoidedPatterns: ['centered-hero-gradient', 'stock-photo-gavel'] },
      situacoes: { avoidedPatterns: ['generic-icon-soup'] },
      solucoes: { avoidedPatterns: ['dense-wall-of-text'] },
      credibilidade: { avoidedPatterns: ['text-baked-images'] },
      atendimento: { avoidedPatterns: ['opaque-process'] },
      faq: { avoidedPatterns: ['hidden-static-faq'] },
      contato: { avoidedPatterns: ['wix-banner-footer'] }
    }
  },
  creativeExecution: {
    dialsMaterialization: {
      visualVariance: {
        strategy: 'Split assimétrico claro no Hero contrastado pela âncora azul-marinho de Credibilidade e alternância rítmica das 7 etapas.'
      },
      motionIntensity: {
        strategy: 'Parallax vertical em GPU via scroll listener passivo + microinterações sub-260ms e acordeão nativo, preservando conteúdo visível imediatamente.'
      },
      informationDensity: {
        strategy: 'Cards concisos de 6 dores + 5 áreas numeradas + 4 blocos biográficos + 4 etapas + FAQ retrátil.'
      },
      assetDependence: {
        strategy: 'Integração dedicada dos 4 retratos reais enviados pelo advogado em pontos estratégicos da jornada (Hero, Credibilidade e Contato).'
      },
      brandFidelity: {
        strategy: 'Bordô oficial #8e2124 extraído do brasão + azul-marinho #1e2c44 do traje real + monograma vetorial da balança dupla.'
      }
    },
    motionConflictResolution: 'Mantida intensidade 5/10 nos Five Dials com motionDirection 3/4 para entregar o parallax arquitetônico suave e animações fluidas solicitados pelo cliente, mantendo todas as microinterações abaixo de 260ms e conteúdo 100% visível sem bloqueio de opacidade.',
    aestheticDirection: {
      targetArchetype: 'restrained-editorial',
      layoutApproach: 'Grid editorial de 1200px com marcadores de capítulo 01–07, molduras duplas em hairline e alternância entre papel alabastro e marinho profundo.',
      typographyApplication: 'Playfair Display em títulos para autoridade jurídica e Plus Jakarta Sans para leitura objetiva em todas as telas.'
    },
    visualSignature: {
      concept: 'Moldura dupla arquitetônica com filete bordô (#8e2124) e monograma da balança dupla do escritório',
      heroImplementation: {
        selector: '.lfm-hero-backdrop-frame',
        signatureMarker: 'data-visual-signature="hero"',
        description: 'Moldura retangular bordô deslocada em parallax atrás do retrato real do advogado, acompanhada do marcador vertical bordô e brasão da balança.'
      },
      reappearances: [
        {
          sectionId: 'solucoes',
          element: '#solucoes',
          signatureMarker: 'data-visual-signature="reappearance-1"',
          treatment: 'Filete bordô esquerdo de 4px nos cards numerados de Soluções Jurídicas.'
        },
        {
          sectionId: 'credibilidade',
          element: '#credibilidade',
          signatureMarker: 'data-visual-signature="reappearance-2"',
          treatment: 'Borda vertical bordô nos cartões de trajetória UNESC/TJSC/TRE-SC/ALESC e moldura do retrato à mesa.'
        },
        {
          sectionId: 'footer',
          element: 'footer',
          signatureMarker: 'data-visual-signature="reappearance-3"',
          treatment: 'Linha superior bordô e brasão vetorial da balança dupla no encerramento institucional.'
        }
      ],
      staticFallback: 'Molduras retangulares e bordas de precisão em CSS puro, totalmente renderizadas desde o primeiro paint sem dependência de JavaScript.'
    },
    antiPatternsCompliance: {
      'centered-hero-gradient': { status: 'avoided' },
      'stock-photo-gavel': { status: 'avoided' },
      'text-baked-images': { status: 'avoided' }
    },
    assetStrategyCompliance: {
      hasSyntheticStockPeople: false,
      fallbackSummary: '100% dos retratos exibidos pertencem ao advogado titular enviados nesta sessão; todas as fotos stock e recortes antigos do Wix foram descartados.'
    },
    visibleByDefault: true
  }
};

const uiEvidence = {
  schemaVersion: 1,
  slug,
  recordedAt: new Date().toISOString(),
  plannedResources: plan.uiEnhancements.planned.map(p => p.id),
  appliedResources: [
    { id: 'heading-arrival', selector: '.lfm-hero h1', reducedMotion: true, renderedEvidence: 'lfmHeadingEnter em .lfm-hero h1' },
    { id: 'portrait-mask-reveal', selector: '.lfm-hero-figure', reducedMotion: true, renderedEvidence: 'lfmPortraitSettle + --lfm-scroll-y em .lfm-hero-figure' },
    { id: 'bounded-stagger', selector: '.lfm-solucao-card', reducedMotion: true, renderedEvidence: 'cards escalonados em solucoes-section.astro' },
    { id: 'native-accordion', selector: '.lfm-faq-item', reducedMotion: true, renderedEvidence: 'elemento nativo details.lfm-faq-item em faq-section.astro' },
    { id: 'button-sheen', selector: '.lfm-btn-primary', reducedMotion: true, renderedEvidence: 'button-sheen CSS ::after em .lfm-btn-primary' },
    { id: 'editorial-wash', selector: '.lfm-situacao-card', reducedMotion: true, renderedEvidence: 'superfície editorial em situacoes-section.astro' }
  ],
  omittedResources: []
};

fs.writeFileSync(path.join(base, 'implementation-plan.json'), JSON.stringify(plan, null, 2), 'utf8');
fs.writeFileSync(path.join(base, 'ui-enhancement-evidence.json'), JSON.stringify(uiEvidence, null, 2), 'utf8');
console.log('✓ implementation-plan.json e ui-enhancement-evidence.json gravados.');

validate(rootDir, slug, 'plan', { stamp: true }).then(rPlan => {
  console.log('Validação do Plano:', rPlan.passed ? 'APROVADO' : 'FALHOU');
  if (rPlan.errors?.length) console.log('Erros do plano:', rPlan.errors);
  if (rPlan.warnings?.length) console.log('Avisos do plano:', rPlan.warnings);
  if (!rPlan.passed) return;

  validate(rootDir, slug, 'implemented', { stamp: true }).then(rImpl => {
    console.log('Validação da Implementação:', rImpl.passed ? 'APROVADO' : 'FALHOU');
    if (rImpl.errors?.length) console.log('Erros da implementação:', rImpl.errors);
    if (rImpl.warnings?.length) console.log('Avisos da implementação:', rImpl.warnings);
  });
}).catch(err => {
  console.error(err);
  process.exit(1);
});
