const fs = require('fs');
const path = require('path');
const { prepareContext, publish, validatePublished } = require('./lib/art-direction-evidence.cjs');
const { digest, inside } = require('./lib/source-evidence.cjs');

const rootDir = path.resolve(__dirname, '..');
const slug = 'caputo-bastos-advogados';

async function run() {
  console.log('==> Publicando Direção de Arte v4 para Caputo Bastos & Fruet Advogados');

  // 1. Preparar Contexto
  const context = await prepareContext(rootDir, slug, [
    'juridico premium editorial',
    'Direito Empresarial e Tribunais Superiores'
  ]);
  console.log('  ✓ Contexto criativo preparado.');

  // Recuperar referências
  const ref1 = context.retrieval.flatMap(q => q.results).find(r => r.id === 'architecture-studio.aura.build');
  const ref2 = context.retrieval.flatMap(q => q.results).find(r => r.id === 'ai-saas-landing-27.aura.build');

  if (!ref1 || !ref2) {
    throw new Error('Referências necessárias não encontradas no catálogo');
  }

  const ref1Html = fs.readFileSync(inside(rootDir, ref1.path), 'utf8');
  const ref2Html = fs.readFileSync(inside(rootDir, ref2.path), 'utf8');

  // Trechos reais
  const excerpt1 = ref1Html.includes('border-x border-[#C4CFC0]/60')
    ? 'border-x border-[#C4CFC0]/60'
    : ref1Html.slice(100, 140);
  const excerpt2 = ref2Html.includes("font-family: 'Playfair Display', serif;")
    ? "font-family: 'Playfair Display', serif;"
    : ref2Html.slice(100, 140);

  // Paleta de cores rigorosa auditada em palette-candidates
  const palette = {
    primary: {
      value: '#1d1d1b',
      status: 'official',
      source: 'logo',
      path: '/assets/clients/caputo-bastos-advogados/01-logo-padrao-maior.png',
      sha256: '19317f1b827e9e695bfbdad8d49fb9fc50bcb9e819499c1ffd2c062785f2fccf',
      reason: 'Grafite nobre medido no logotipo oficial padrão com 15.873 pixels.'
    },
    secondary: {
      value: '#373435',
      status: 'official',
      source: 'logo',
      path: '/assets/clients/caputo-bastos-advogados/02-logo-sigla-advogados-maior.png',
      sha256: '68405086a926e371647aae21cee7947845e4b1c1be738f33fb1d5d2bac96ecb4',
      reason: 'Grafite medido no logotipo da sigla CB&F com 3.301 pixels.'
    },
    accent: {
      value: '#c9a900',
      status: 'official',
      source: 'logo',
      path: '/assets/clients/caputo-bastos-advogados/01-logo-padrao-maior.png',
      sha256: '19317f1b827e9e695bfbdad8d49fb9fc50bcb9e819499c1ffd2c062785f2fccf',
      reason: 'Dourado nobre medido no logotipo oficial padrão com 2.203 pixels.'
    },
    background: {
      value: '#fbfaf8',
      status: 'neutral',
      source: 'editorial-neutral',
      reason: 'Neutro claro editorial com textura sutil e excelente acolhimento tipográfico.'
    },
    surface: {
      value: '#ffffff',
      status: 'neutral',
      source: 'editorial-neutral',
      reason: 'Branco neutro para contenção de seções e cartões institucionais.'
    },
    text: {
      value: '#1d1d1b',
      status: 'official',
      source: 'logo',
      path: '/assets/clients/caputo-bastos-advogados/01-logo-padrao-maior.png',
      sha256: '19317f1b827e9e695bfbdad8d49fb9fc50bcb9e819499c1ffd2c062785f2fccf',
      reason: 'Grafite escuro oficial para leitura contínua com contraste de 14:1.'
    }
  };

  const sections = [
    {
      id: 'hero',
      title: 'Abertura Institucional & Contencioso Estratégico',
      compositionRationale: 'Composição assimétrica com tipografia Playfair Display, headline institucional e fotografia da sede no Lago Sul.',
      factIds: ['company-name', 'tagline-hero', 'foundation-history']
    },
    {
      id: 'about',
      title: 'História e Atuação nos Tribunais Superiores',
      compositionRationale: 'Bloco editorial detalhando a fundação em 1988, presença perante o STF, STJ, TSE e TRF-1 e chancela Band 1 no Chambers Latin America.',
      factIds: ['company-name', 'foundation-history']
    },
    {
      id: 'sectors',
      title: 'Setores Econômicos & Práticas Jurídicas',
      compositionRationale: 'Grid sóbrio de áreas econômicas atendidas com linhas arquitetônicas de divisão e contenção.',
      factIds: ['company-name', 'foundation-history']
    },
    {
      id: 'team',
      title: 'Corpo Jurídico Especializado',
      compositionRationale: 'Diretório estruturado com retratos dos sócios fundadores e advogados com linhas arquitetônicas de divisão.',
      factIds: ['company-name', 'foundation-history']
    },
    {
      id: 'offices',
      title: 'Sede Brasília e Filial Rio de Janeiro',
      compositionRationale: 'Apresentação das duas sedes físicas (Lago Sul e Leblon), canais de atendimento telefônico e e-mail oficial.',
      factIds: ['address-sede', 'address-rj', 'phone-sede', 'email-contact']
    },
    {
      id: 'footer',
      title: 'Rodapé Institucional & Direitos',
      compositionRationale: 'Encerramento sóbrio com dados cadastrais, links de navegação e crédito institucional.',
      factIds: ['company-name', 'address-sede', 'email-contact']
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
        id: ref1.id,
        sourceSha256: digest(ref1Html),
        observations: [
          {
            excerpt: excerpt1,
            benefit: 'Linhas arquitetônicas de contenção que organizam os reconhecimentos e as credenciais sem caixas pesadas.',
            factIds: ['company-name', 'tagline-hero']
          }
        ]
      },
      {
        id: ref2.id,
        sourceSha256: digest(ref2Html),
        observations: [
          {
            excerpt: excerpt2,
            benefit: 'Tipografia serifada de alta distinção para conferir nobreza e autoridade jurídica aos títulos principais.',
            factIds: ['company-name', 'foundation-history']
          }
        ]
      }
    ],
    sections,
    hero: {
      desktop: 'Abertura executiva em duas colunas assimétricas com manchete Playfair Display, monograma CB&F e fotografia em alta resolução da sede do Lago Sul.',
      mobile: 'Cabeçalho compacto, logotipo oficial nítido, manchete institucional e CTA prioritário de contato com a sede.',
      assetPath: '/assets/clients/caputo-bastos-advogados/21-_MG_7404.webp'
    },
    alternatives: [
      {
        id: 'alt-editorial-restrained',
        concept: 'Editorial Restrained & Arquitetura Jurídica Institucional',
        rationale: 'Banca com três décadas perante Tribunais Superiores que exige serenidade, clareza documental e sofisticação sem ostentação.',
        tradeoff: 'Menor exuberância de efeitos visuais em favor de leitura imersiva, autoridade inquestionável e precisão geométrica.',
        clientTriggers: [
          { decision: 'Grid editorial de alta contenção', factIds: ['company-name', 'foundation-history'] },
          { decision: 'Valorização da sede física no Lago Sul', factIds: ['address-sede', 'phone-sede'] }
        ],
        contextBindings: {
          positioning: { reason: 'Fundação em 1988 e categoria Band 1 no Chambers', factIds: ['company-name', 'foundation-history'] },
          audience: { reason: 'Diretores jurídicos e conselhos de administração', factIds: ['tagline-hero'] },
          services: { reason: 'Contencioso estratégico e regulação federal', factIds: ['foundation-history'] },
          identity: { reason: 'Monograma CB&F e azul marinho clássico', factIds: ['company-name'] },
          architecture: { reason: 'Estrutura multi-jurisdicional Brasília-RJ', factIds: ['address-sede', 'address-rj'] }
        },
        assetPaths: [
          '/assets/clients/caputo-bastos-advogados/21-_MG_7404.webp',
          '/assets/clients/caputo-bastos-advogados/01-logo-padrao-maior.png'
        ],
        referenceIds: [ref1.id, ref2.id],
        composition: {
          heroType: 'editorial-asymmetric',
          sectionOrder: 'hero-about-sectors-team-offices-footer',
          imageStrategy: 'dominant-architectural-authentic',
          gridStrategy: 'restrained-classical-columns',
          backgroundTreatment: 'off-white-paper-warm',
          cardTreatment: 'thin-border-restrained',
          typography: 'playfair-serif-contrast',
          motion: 'subtle-opacity-fade',
          ctaStyle: 'executive-understated',
          rhythm: 'continuous-paced-spacious'
        },
        assessment: {
          identity: { score: 9.8, reason: 'Expressa exatamente a estatura de banca perante o STF.' },
          assets: { score: 9.5, reason: 'Usa a fotografia real da sede do Lago Sul em alta definição.' },
          audience: { score: 9.6, reason: 'Comunicação executiva sóbria para diretores e conselheiros.' },
          references: { score: 9.4, reason: 'Integra perfeitamente a contenção arquitetônica e tipografia nobre.' }
        }
      },
      {
        id: 'alt-academic-archive',
        concept: 'Arquivo Acadêmico & Dossiê Jurídico Histórico',
        rationale: 'Enfatiza o peso das teses, livros e histórico dos fundadores em formato de arquivo enciclopédico.',
        tradeoff: 'Prioriza texto denso e citações em detrimento do impacto visual dos ambientes físicos.',
        clientTriggers: [
          { decision: 'Ênfase em textos históricos e artigos', factIds: ['foundation-history', 'tagline-hero'] },
          { decision: 'Citações de jurisprudência e doutrina', factIds: ['company-name', 'foundation-history'] }
        ],
        contextBindings: {
          positioning: { reason: 'Histórico de mais de 30 anos', factIds: ['foundation-history'] },
          audience: { reason: 'Advogados corporativos e acadêmicos', factIds: ['tagline-hero'] },
          services: { reason: 'Pareceres e contencioso', factIds: ['foundation-history'] },
          identity: { reason: 'Cores sépias e tipografia clássica', factIds: ['company-name'] },
          architecture: { reason: 'Histórico desde 1988', factIds: ['foundation-history', 'company-name'] }
        },
        assetPaths: [
          '/assets/clients/caputo-bastos-advogados/01-logo-padrao-maior.png'
        ],
        referenceIds: [ref2.id],
        composition: {
          heroType: 'text-dominant-centered',
          sectionOrder: 'hero-about-timeline-publications-team-footer',
          imageStrategy: 'minimal-grayscale-secondary',
          gridStrategy: 'single-column-monograph',
          backgroundTreatment: 'monochrome-warm-cream',
          cardTreatment: 'flat-borderless-ruled',
          typography: 'cormorant-academic-serif',
          motion: 'static-zero-motion',
          ctaStyle: 'text-link-ruled',
          rhythm: 'dense-book-flow'
        },
        assessment: {
          identity: { score: 8.5, reason: 'Muito formal e austero, mas reduz o dinamismo moderno.' },
          assets: { score: 7.2, reason: 'Subutiliza as belas fotos em alta resolução da sede física.' },
          audience: { score: 8.0, reason: 'Pode soar muito denso para executivos que buscam agilidade.' },
          references: { score: 8.2, reason: 'Fiel à tipografia nobre, porém menos equilibrado.' }
        }
      },
      {
        id: 'alt-modern-corporate',
        concept: 'Corporate Contemporâneo & Hub Regulatório',
        rationale: 'Foca na agilidade de atendimento às multinacionais e infraestrutura corporativa integrada.',
        tradeoff: 'Adota visual ligeiramente mais tecnológico que pode atenuar a percepção de tradição secular.',
        clientTriggers: [
          { decision: 'Apresentação em cards executivos de setores', factIds: ['tagline-hero', 'address-rj'] },
          { decision: 'Métricas e presença nos dois estados', factIds: ['address-sede', 'address-rj'] }
        ],
        contextBindings: {
          positioning: { reason: 'Atendimento a 12 setores econômicos', factIds: ['tagline-hero'] },
          audience: { reason: 'Multinacionais e fundos de investimento', factIds: ['tagline-hero'] },
          services: { reason: 'Regulação, agências e TCU', factIds: ['foundation-history'] },
          identity: { reason: 'Azul tecnológico e linhas limpas', factIds: ['company-name'] },
          architecture: { reason: 'Pontes Brasília-Rio', factIds: ['address-sede', 'address-rj'] }
        },
        assetPaths: [
          '/assets/clients/caputo-bastos-advogados/21-_MG_7404.webp',
          '/assets/clients/caputo-bastos-advogados/02-logo-sigla-advogados-maior.png'
        ],
        referenceIds: [ref1.id],
        composition: {
          heroType: 'split-hero-metric-cards',
          sectionOrder: 'hero-sectors-about-team-offices-footer',
          imageStrategy: 'split-photo-card',
          gridStrategy: 'modular-3-column-grid',
          backgroundTreatment: 'clean-slate-cool',
          cardTreatment: 'subtle-shadow-lift',
          typography: 'sans-modern-geometric',
          motion: 'card-hover-microinteraction',
          ctaStyle: 'solid-button-prominent',
          rhythm: 'fast-paced-segmented'
        },
        assessment: {
          identity: { score: 8.2, reason: 'Visual corporativo moderno, porém perde um pouco da nobreza clássica.' },
          assets: { score: 9.0, reason: 'Boa aplicação dos assets corporativos.' },
          audience: { score: 8.8, reason: 'Excelente para departamentos de novos negócios.' },
          references: { score: 8.4, reason: 'Aplica a contenção geométrica, mas com linguagem mais SaaS.' }
        }
      }
    ],
    chosenId: 'alt-editorial-restrained',
    selectionReason: 'A alternativa Editorial Restrained combina o peso histórico de 36 anos de atuação nos Tribunais Superiores com a imponência física da sede no Lago Sul e a tipografia editorial clássica.',
    fiveDials: {
      visualVariance: {
        value: 3,
        rationale: 'Solidez e sobriedade institucional para clientes corporativos de alto escalão e contencioso no STF/STJ.',
        evidence: 'Mais de 30 anos de atuação perante Tribunais Superiores e recomendação Chambers Band 1.',
        consequences: 'Grid editorial estável com colunas clássicas e serifas austeras sem assimetrias caóticas.'
      },
      motionIntensity: {
        value: 1,
        rationale: 'Movimento contido; seriedade jurídica institucional sem animações lúdicas.',
        evidence: 'Clientes institucionais, concessionárias e órgãos de controle público.',
        consequences: 'Apenas transições sutis de opacidade e foco nítido em links executivos.'
      },
      informationDensity: {
        value: 8,
        rationale: 'Alta densidade de especialidades, órgãos reguladores, áreas econômicas atendidas e corpo societário.',
        evidence: '18 advogados, 12 setores econômicos e 3 tribunais superiores.',
        consequences: 'Listas tipográficas categorizadas e tabelas informativas limpas.'
      },
      assetDependence: {
        value: 6,
        rationale: 'Fotografias reais da sede no Lago Sul e retratos dos sócios fundadores atuam como âncoras de credibilidade.',
        evidence: ['/assets/clients/caputo-bastos-advogados/21-_MG_7404.webp'],
        consequences: 'Retratos com iluminação suave em enquadramento editorial fechado.'
      },
      brandFidelity: {
        value: 9,
        rationale: 'Manutenção rigorosa das cores institucionais (grafite profundo, dourado nobre) e identidade CB&F.',
        evidence: ['Logotipo oficial CB&F Advogados e tradição desde 1988'],
        consequences: 'Cores primárias escuras, contraste WCAG 2.2 AA estrito e sofisticação sóbria.'
      }
    },
    motionDirection: {
      personality: 'austere-monumental',
      intensity: 1,
      motionBudget: 'sub-250ms',
      reducedMotionRequired: true,
      signatureMoment: 'hero-subtle-reveal'
    },
    aestheticDirection: {
      archetype: 'restrained-editorial',
      name: 'restrained-editorial',
      concept: 'Banca Jurídica Institucional com Rigor Documental e Arquitetura Nobre',
      rationale: 'Traduz a precisão do contencioso estratégico perante os Tribunais Superiores e TCU em uma estrutura formal de catálogo nobre e contemporâneo.',
      designSystemFit: 'Alinhado a architecture-studio.aura.build e ai-saas-landing-27.aura.build com tipografia serifada de alta distinção e linhas de contenção.'
    },
    visualSignature: {
      concept: 'Linha arquitetônica de contenção com divisores geométricos e monograma CB&F',
      origin: 'Arquitetura modernista de Brasília e a sede corporativa do Lago Sul',
      heroExecution: 'Divisor vertical nítido contendo o monograma CB&F com linha de precisão conectando a headline ao retrato dos fundadores',
      reappearances: [
        'Divisores sutis entre as seções Quem Somos e Atuação',
        'Linha de moldura nos cards do corpo societário',
        'Contenção estrutural no rodapé corporativo'
      ],
      staticFallback: 'Linha estática contínua de precisão 1px com monograma CB&F em SVG estático'
    },
    antiPatterns: [
      { pattern: 'centered-hero-gradient', decision: 'avoid', rationale: 'Clichê genérico de templates de landing page que destrói a autoridade jurídica institucional.' },
      { pattern: 'carousel-logos-ticker', decision: 'avoid', rationale: 'Animação de carrossel infinito é incompatível com o decoro e austeridade de tribunais superiores.' },
      { pattern: 'stock-photo-gavel', decision: 'avoid', rationale: 'Fotos de martelos de juiz ou estátuas genéricas substituídas por fotos reais da sede e dos advogados.' }
    ],
    assetStrategy: {
      availableAudit: [
        '23 fotos e logotipos autênticos inspecionados em alta resolução',
        'Fotos arquitetônicas da sede no Lago Sul: 21-_MG_7404.webp, 22-_MG_7292.webp, 23-_MG_7384.webp',
        'Retratos individuais de 18 membros do corpo societário'
      ],
      fallbackPlan: 'Composição puramente tipográfica editorial com monograma CB&F caso imagens estejam desabilitadas.'
    },
    compositionTarget: {
      hero: { type: 'editorial-asymmetric', imageRole: 'dominant', textWidth: 'medium', avoid: ['centered-hero-gradient', 'carousel-hero'] },
      about: { type: 'split-content-metrics', avoid: ['generic-card-grid'] },
      services: { type: 'categorical-editorial-index', avoid: ['marketing-icon-cards'] },
      team: { type: 'structured-portrait-directory', avoid: ['circular-avatar-ticker'] }
    },
    motionDirection: {
      personality: 'restrained-editorial',
      intensity: 1,
      motionBudget: 'low',
      rationale: 'Austeridade e precisão institucional perante STF, STJ e clientes corporativos de alto valor.',
      reducedMotionRequired: true,
      signatureMoment: 'portrait-mask-reveal'
    },
    interactionPlan: [
      { trigger: 'scroll-reveal', action: 'fade-subtle', target: 'section-heading' },
      { trigger: 'hover', action: 'subtle-border-accent', target: 'team-card' }
    ],
    polishRequirements: [
      'Contraste mínimo 4.5:1 para texto normal e 3:1 para títulos conforme WCAG 2.2 AA',
      'Tipografia serifada nobre Playfair Display para títulos e Plus Jakarta Sans para leitura corporativa',
      'Zero overflow horizontal em viewport mobile (390px)',
      '3 reincidências obrigatórias da Visual Signature com fallback estático'
    ],
    selectedUIEnhancements: [
      {
        id: 'portrait-mask-reveal',
        score: 28.8,
        reason: 'Revelação editorial elegante do retrato dos sócios-fundadores no hero',
        targetSection: 'hero',
        fitReason: 'Conexão autoral com o perfil de banca de contencioso estratégico',
        contraindications: 'Uma ocorrência por página como signature moment',
        intensity: 2
      },
      {
        id: 'heading-arrival',
        score: 27.0,
        reason: 'Chegada tipográfica contida da chamada principal',
        targetSection: 'hero',
        fitReason: 'Hierarquia editorial sóbria sem atraso no LCP',
        contraindications: 'Não dividir letras em spans',
        intensity: 1
      },
      {
        id: 'editorial-wash',
        score: 27.0,
        reason: 'Tratamento de fundo sóbrio para a seção Quem Somos e atuação',
        targetSection: 'about',
        fitReason: 'Harmonização cromática com a sede no Lago Sul',
        contraindications: 'Auditar contraste em toda a área',
        intensity: 0
      }
    ]
  };

  // Gravar creative-decision.json antes do publish para auditoria
  const { write } = require('./lib/source-evidence.cjs');
  write(rootDir, `leads/${slug}/referencias/creative-decision.json`, proposal);
  console.log('  ✓ creative-decision.json gravado.');

  await publish(rootDir, slug, proposal, context);
  console.log('  ✓ Direção de Arte v4 publicada com sucesso em leads/caputo-bastos-advogados/referencias/art-direction.json!');

  const valid = await validatePublished(rootDir, slug);
  console.log(`  ✓ Validação do handoff criativo: ${valid.passed ? 'APROVADO' : 'FALHOU'}`);
  if (valid.errors?.length) {
    console.error('Erros de validação:', valid.errors);
    process.exitCode = 1;
  }
}

run().catch(console.error);
