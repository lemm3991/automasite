const fs = require('fs');
const path = require('path');
const { validate } = require('./lib/builder-implementation.cjs');

const rootDir = path.resolve(__dirname, '..');
const slug = 'caputo-bastos-advogados';
const base = path.join(rootDir, 'leads', slug, 'redesign');
fs.mkdirSync(base, { recursive: true });

// Carregar reviews auditados
const assetReview = JSON.parse(fs.readFileSync(path.join(rootDir, 'leads', slug, 'referencias', 'asset-review.json'), 'utf8'));
const sourceReview = JSON.parse(fs.readFileSync(path.join(rootDir, 'leads', slug, 'referencias', 'source-review.json'), 'utf8'));

// Mapear assets rigorosamente conforme inspecionados
const planAssets = assetReview.assets.map(a => ({
  path: a.path,
  description: a.description,
  inspection: {
    method: 'image-view',
    observed: a.observableDetails?.join(', ') || a.description
  }
}));

// Mapear afirmações factuais rigorosas
const planClaims = [
  {
    id: 'claim-name',
    factIds: ['company-name'],
    text: 'Caputo Bastos & Fruet Advogados',
    sourceExcerpt: 'Caputo Bastos & Fruet Advogados',
    sourcePath: `leads/${slug}/referencias/site-baixado/index.html`,
    usedIn: ['hero', 'about', 'sectors', 'team', 'offices', 'footer']
  },
  {
    id: 'claim-tagline',
    factIds: ['tagline-hero'],
    text: 'Especializado na condução global de demandas judiciais com elevado nível de complexidade.',
    sourceExcerpt: 'Especializado na condução global de demandas judiciais com elevado nível de complexidade.',
    sourcePath: `leads/${slug}/referencias/site-baixado/index.html`,
    usedIn: ['hero']
  },
  {
    id: 'claim-foundation',
    factIds: ['foundation-history'],
    text: 'Fundado em 1988 em Brasília, o escritório carrega em sua história a atuação precípua no contencioso estratégico no âmbito dos tribunais superiores.',
    sourceExcerpt: 'Fundado em 1988 em Brasília',
    sourcePath: `leads/${slug}/referencias/site-baixado/index.html`,
    usedIn: ['hero', 'about', 'sectors', 'team']
  },
  {
    id: 'claim-address-sede',
    factIds: ['address-sede'],
    text: 'SHIS QL 12 Conjunto 11 Casa 11 71630-315 Lago Sul',
    sourceExcerpt: 'SHIS QL 12 Conjunto 11 Casa 11',
    sourcePath: `leads/${slug}/referencias/site-baixado/index.html`,
    usedIn: ['offices', 'footer']
  },
  {
    id: 'claim-address-rj',
    factIds: ['address-rj'],
    text: 'Av. Ataulfo de Paiva 1351, 301 22440-034 Leblon',
    sourceExcerpt: 'Av. Ataulfo de Paiva 1351',
    sourcePath: `leads/${slug}/referencias/site-baixado/index.html`,
    usedIn: ['offices']
  },
  {
    id: 'claim-phone',
    factIds: ['phone-sede'],
    text: '+55 (61) 2105-7000',
    sourceExcerpt: '+55 (61) 2105-7000',
    sourcePath: `leads/${slug}/referencias/site-baixado/index.html`,
    usedIn: ['offices']
  },
  {
    id: 'claim-email',
    factIds: ['email-contact'],
    text: 'advocacia.cbef@caputobastos.adv.br',
    sourceExcerpt: 'advocacia.cbef@caputobastos.adv.br',
    sourcePath: `leads/${slug}/referencias/site-baixado/index.html`,
    usedIn: ['offices', 'footer']
  }
];

const plan = {
  schemaVersion: 2,
  slug,
  concept: 'Editorial Restrained & Arquitetura Jurídica Institucional',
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
    direction: 'Layout executivo em duas colunas assimétricas com manchete Playfair Display, monograma CB&F e fotografia em alta resolução da sede do Lago Sul.',
    asset: '/assets/clients/caputo-bastos-advogados/21-_MG_7404.webp',
    baseComponent: 'src/clients/components/caputo-bastos-advogados/executive-hero.astro',
    action: 'adapt',
    changes: [
      'Manchete com tipografia nobre Playfair Display',
      'Fotografia arquitetônica em alta resolução da sede no Lago Sul',
      'Assinatura visual com linha de precisão e monograma CB&F'
    ],
    desktop: 'Abertura executiva em duas colunas assimétricas com manchete Playfair Display, monograma CB&F e fotografia em alta resolução da sede do Lago Sul.',
    mobile: 'Cabeçalho compacto, logotipo oficial nítido, manchete institucional e CTA prioritário de contato com a sede.',
    selectors: {
      logo: '.cbf-header img',
      message: '.cbf-hero h1',
      cta: '.cbf-button-primary',
      identity: '.cbf-signature-line',
      photo: '.cbf-hero-photo img'
    }
  },
  references: [
    {
      id: 'architecture-studio.aura.build',
      sourcePath: 'Design System/temas_claros/architecture-studio.aura.build/architecture-studio.aura.build/design-system.html',
      observations: [
        {
          excerpt: 'border-x border-[#C4CFC0]/60',
          benefit: 'Linhas arquitetônicas de contenção que organizam os reconhecimentos e as credenciais sem caixas pesadas.',
          factIds: ['company-name', 'tagline-hero'],
          element: 'linhas de contenção arquitetônica',
          appliedTo: ['hero'],
          reinterpretation: 'Linhas finas discretas de 1px em dourado e cinza sutil para emoldurar seções e dados institucionais.'
        }
      ],
      stackPath: 'Design System/temas_claros/architecture-studio.aura.build/architecture-studio.aura.build/STACK.md'
    },
    {
      id: 'ai-saas-landing-27.aura.build',
      sourcePath: 'Design System/temas_claros/ai-saas-landing-27.aura.build/ai-saas-landing-27.aura.build/design-system.html',
      observations: [
        {
          excerpt: "font-family: 'Playfair Display', serif;",
          benefit: 'Tipografia serifada de alta distinção para conferir nobreza e autoridade jurídica aos títulos principais.',
          factIds: ['company-name', 'foundation-history'],
          element: 'tipografia serifada Playfair Display',
          appliedTo: ['hero'],
          reinterpretation: 'Uso de Playfair Display em escala modular contida para títulos institucionais de autoridade.'
        }
      ],
      stackPath: 'Design System/temas_claros/ai-saas-landing-27.aura.build/ai-saas-landing-27.aura.build/STACK.md'
    }
  ],
  assets: planAssets,
  claims: planClaims,
  sections: [
    {
      id: 'hero',
      variant: 'executive-hero',
      title: 'Abertura Institucional & Contencioso Estratégico',
      action: 'adapt',
      candidateComponents: ['src/components/hero/Hero01.astro'],
      outputPath: 'src/clients/components/caputo-bastos-advogados/executive-hero.astro',
      reason: 'Implementa primeira dobra editorial com foto real da sede e linha de assinatura visual.',
      referenceIds: ['architecture-studio.aura.build', 'ai-saas-landing-27.aura.build'],
      claimIds: ['claim-name', 'claim-tagline', 'claim-foundation'],
      assetPaths: [
        '/assets/clients/caputo-bastos-advogados/01-logo-padrao-maior.png',
        '/assets/clients/caputo-bastos-advogados/21-_MG_7404.webp'
      ],
      changes: [
        'Composição assimétrica em duas colunas editoriais com alinhamento milimétrico',
        'Inclusão do monograma CB&F e linha arquitetônica de contenção',
        'Fotografia nítida da sede no Lago Sul com legenda sóbria'
      ]
    },
    {
      id: 'about',
      variant: 'history-section',
      title: 'História e Atuação nos Tribunais Superiores',
      action: 'adapt',
      candidateComponents: ['src/components/about/About01.astro'],
      outputPath: 'src/clients/components/caputo-bastos-advogados/history-section.astro',
      reason: 'Apresenta a tradição desde 1988 e o selo Chambers Latin America Band 1.',
      referenceIds: [],
      claimIds: ['claim-name', 'claim-foundation'],
      assetPaths: [],
      changes: [
        'Bloco editorial focado na atuação perante STF, STJ, TSE e TRF-1',
        'Badge institucional Chambers Band 1 e marco de fundação em 1988',
        'Primeira reincidência da assinatura visual no cabeçalho'
      ]
    },
    {
      id: 'sectors',
      variant: 'sectors-section',
      title: 'Setores Econômicos & Práticas Jurídicas',
      action: 'adapt',
      candidateComponents: ['src/components/services/Services01.astro'],
      outputPath: 'src/clients/components/caputo-bastos-advogados/sectors-section.astro',
      reason: 'Grid de 6 áreas estratégicas e setores regulados da economia.',
      referenceIds: [],
      claimIds: ['claim-name', 'claim-foundation'],
      assetPaths: [],
      changes: [
        'Grid disciplinado em duas colunas com 6 macro-setores regulados',
        'Linhas de divisão geométricas de 1px sem caixas pesadas',
        'Tipografia sóbria com descrição técnica'
      ]
    },
    {
      id: 'team',
      variant: 'team-section',
      title: 'Corpo Jurídico Especializado',
      action: 'adapt',
      candidateComponents: ['src/components/team/Team01.astro'],
      outputPath: 'src/clients/components/caputo-bastos-advogados/team-section.astro',
      reason: 'Diretório com retratos autênticos dos advogados e sócios-fundadores.',
      referenceIds: [],
      claimIds: ['claim-name'],
      assetPaths: [
        '/assets/clients/caputo-bastos-advogados/05-advogado-01.webp'
      ],
      changes: [
        'Diretório com retratos reais e auditados de 4 membros da banca',
        'Moldura superior dourada como segunda reincidência da assinatura visual',
        'Hierarquia tipográfica clara entre sócios e advogados'
      ]
    },
    {
      id: 'offices',
      variant: 'offices-section',
      title: 'Sedes Físicas & Atendimento Reservado',
      action: 'adapt',
      candidateComponents: ['src/components/contact/Contact01.astro'],
      outputPath: 'src/clients/components/caputo-bastos-advogados/offices-section.astro',
      reason: 'Apresenta a sede de Brasília no Lago Sul e a filial do Rio de Janeiro no Leblon.',
      referenceIds: [],
      claimIds: ['claim-address-sede', 'claim-address-rj', 'claim-phone', 'claim-email'],
      assetPaths: [],
      changes: [
        'Apresentação comparativa das sedes físicas de Brasília (Lago Sul) e Rio de Janeiro (Leblon)',
        'Contatos telefônicos e e-mail oficial com links acessíveis',
        'Botão direto de contato telefônico'
      ]
    },
    {
      id: 'footer',
      variant: 'footer-section',
      title: 'Rodapé Institucional',
      action: 'adapt',
      candidateComponents: ['src/components/footer/Footer01.astro'],
      outputPath: 'src/clients/components/caputo-bastos-advogados/footer-section.astro',
      reason: 'Encerramento com dados cadastrais e terceira reincidência da assinatura.',
      referenceIds: [],
      claimIds: ['claim-name', 'claim-address-sede', 'claim-email'],
      assetPaths: [],
      changes: [
        'Rodapé institucional sóbrio com dados oficiais de Brasília e RJ',
        'Terceira reincidência da assinatura visual de precisão geométrica',
        'Créditos e menção de direitos reservados'
      ]
    }
  ],
  implementationEvidence: [
    {
      referenceId: 'architecture-studio.aura.build',
      sectionId: 'hero',
      codePath: 'src/clients/components/caputo-bastos-advogados/executive-hero.astro',
      codeExcerpt: '<div class="cbf-signature-line">',
      explanation: 'Linha fina vertical de precisão conectando o cabeçalho ao monograma CB&F e à foto arquitetônica.',
      renderCheck: { selector: '.cbf-signature-line' },
      compositionalEvidence: [
        {
          sourceExcerpt: 'border-x border-[#C4CFC0]/60',
          reinterpretation: 'Linhas finas discretas de 1px em cinza sutil para emoldurar seções e dados institucionais.'
        }
      ]
    },
    {
      referenceId: 'ai-saas-landing-27.aura.build',
      sectionId: 'hero',
      codePath: 'src/clients/components/caputo-bastos-advogados/executive-hero.astro',
      codeExcerpt: "font-family: 'Playfair Display', serif;",
      explanation: 'Tipografia serifada clássica Playfair Display aplicada no título principal h1 do Hero.',
      renderCheck: { selector: '.cbf-hero h1' },
      compositionalEvidence: [
        {
          sourceExcerpt: "font-family: 'Playfair Display', serif;",
          reinterpretation: 'Uso de Playfair Display em escala modular contida para títulos institucionais de autoridade.'
        }
      ]
    }
  ],
  creativeExecution: {
    dialsMaterialization: {
      visualVariance: {
        strategy: 'Grid editorial disciplinado com proporções clássicas e alinhamento milimétrico em 1200px.'
      },
      motionIntensity: {
        strategy: 'Intensidade 1/4: animação suave de chegada por opacidade no hero com transição sub-300ms e reduced-motion.'
      },
      informationDensity: {
        strategy: 'Alta densidade organizada através de listas categorizadas de especialidades e cards sóbrios.'
      },
      assetDependence: {
        strategy: 'Fotografia arquitetônica autêntica da sede no Lago Sul com enquadramento editorial.'
      },
      brandFidelity: {
        strategy: 'Paleta rigorosa em grafite nobre (#1d1d1b), ouro velho (#c9a900) e papel acolhedor (#fbfaf8).'
      }
    },
    aestheticDirection: {
      targetArchetype: 'restrained-editorial',
      layoutApproach: 'Composição editorial com linhas de contenção sutis e contraste clássico inspirado em publicações nobres.',
      typographyApplication: 'Playfair Display para títulos expressando autoridade secular e Plus Jakarta Sans para leitura técnica fluida.'
    },
    visualSignature: {
      concept: 'Linha arquitetônica de contenção com divisores geométricos e monograma CB&F',
      heroImplementation: {
        selector: '.cbf-signature-line',
        signatureMarker: 'data-visual-signature="hero"',
        description: 'Linha fina vertical de precisão com monograma CB&F conectando a headline à foto da sede.'
      },
      reappearances: [
        {
          sectionId: 'about',
          element: '#sobre',
          signatureMarker: 'data-visual-signature="reappearance-1"',
          treatment: 'Divisor arquitetônico sutil no cabeçalho da seção História e Reconhecimento.'
        },
        {
          sectionId: 'team',
          element: '#equipe',
          signatureMarker: 'data-visual-signature="reappearance-2"',
          treatment: 'Moldura dourada superior nos cartões individuais dos advogados.'
        },
        {
          sectionId: 'footer',
          element: 'footer',
          signatureMarker: 'data-visual-signature="reappearance-3"',
          treatment: 'Contenção estrutural com linha de 1px no rodapé corporativo.'
        }
      ],
      staticFallback: 'Linha estática contínua de precisão 1px em CSS puro, visível sem JavaScript e com prefers-reduced-motion ativo.'
    },
    antiPatternsCompliance: {
      'centered-hero-gradient': { status: 'avoided' },
      'carousel-logos-ticker': { status: 'avoided' },
      'stock-photo-gavel': { status: 'avoided' }
    },
    assetStrategyCompliance: {
      hasSyntheticStockPeople: false,
      fallbackSummary: '100% dos retratos e fotografias de ambientes são reais e auditados da própria banca.'
    },
    visibleByDefault: true
  }
};

fs.writeFileSync(path.join(base, 'implementation-plan.json'), JSON.stringify(plan, null, 2), 'utf8');
console.log('✓ implementation-plan.json gravado com sucesso.');

// Validar plano (com stamp: true para registrar o receipt gate)
validate(rootDir, slug, 'plan', { stamp: true }).then(rPlan => {
  console.log('Validação do Plano:', rPlan.passed ? 'APROVADO' : 'FALHOU');
  if (rPlan.errors?.length) {
    console.log('Erros do plano:', rPlan.errors);
    return;
  }

  // Se o plano foi aprovado e carimbado, validar a implementação
  validate(rootDir, slug, 'implemented', { stamp: true }).then(rImpl => {
    console.log('Validação da Implementação:', rImpl.passed ? 'APROVADO' : 'FALHOU');
    if (rImpl.errors?.length) {
      console.log('Erros da implementação:', rImpl.errors);
    } else {
      console.log('✓ Implementação aprovada e registrada em implementation-validation.json');
    }
    if (rImpl.warnings?.length) {
      console.log('Avisos:', rImpl.warnings);
    }
  });
}).catch(err => {
  console.error('Erro na execução:', err);
});
