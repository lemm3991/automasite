const fs = require('fs');
const path = require('path');
const { validate } = require('./lib/builder-implementation.cjs');

const rootDir = path.resolve(__dirname, '..');
const slug = 'luiz-fernando-matias-advocacia';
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
    text: 'Luiz Fernando Matias Advocacia',
    sourceExcerpt: 'Luiz Fernando Matias Advocacia',
    sourcePath: `leads/${slug}/referencias/site-baixado/index.html`,
    usedIn: ['hero', 'solutions', 'credibility', 'contact', 'footer']
  },
  {
    id: 'claim-lawyer',
    factIds: ['lawyer-name'],
    text: 'Luiz Fernando Iladi Matias',
    sourceExcerpt: 'Luiz Fernando Iladi Matias',
    sourcePath: `leads/${slug}/referencias/site-baixado/index.html`,
    usedIn: ['hero', 'credibility', 'footer']
  },
  {
    id: 'claim-tagline',
    factIds: ['tagline-hero'],
    text: 'Respeito. Resultados. Humanizado',
    sourceExcerpt: 'Respeito. Resultados. Humanizado',
    sourcePath: `leads/${slug}/referencias/site-baixado/index.html`,
    usedIn: ['hero', 'security']
  },
  {
    id: 'claim-oab',
    factIds: ['oab-registration'],
    text: 'OAB&#x2F;SC 57.323',
    sourceExcerpt: 'OAB&#x2F;SC 57.323',
    sourcePath: `leads/${slug}/referencias/site-baixado/index.html`,
    usedIn: ['hero', 'credibility', 'footer']
  },
  {
    id: 'claim-phone',
    factIds: ['phone-contact'],
    text: '48 98809-4141',
    sourceExcerpt: '48 98809-4141',
    sourcePath: `leads/${slug}/referencias/site-baixado/index.html`,
    usedIn: ['hero', 'contact', 'faq']
  },
  {
    id: 'claim-email',
    factIds: ['email-contact'],
    text: 'luiz.fermatias@hotmail.com',
    sourceExcerpt: 'luiz.fermatias@hotmail.com',
    sourcePath: `leads/${slug}/referencias/site-baixado/index.html`,
    usedIn: ['contact', 'footer']
  },
  {
    id: 'claim-promise',
    factIds: ['consulting-promise'],
    text: 'Decisões jurídicas podem ser difíceis e complicadas, por isso é importante ter uma abordagem fundamentada em informações corretas. Ao contratar nossos serviços, você pode ter a certeza de que estaremos à sua disposição em todas as etapas do processo.',
    sourceExcerpt: 'Decisões jurídicas podem ser difíceis e complicadas, por isso é importante ter uma abordagem fundamentada em informações corretas. Ao contratar nossos serviços, você pode ter a certeza de que estaremos à sua disposição em todas as etapas do processo.',
    sourcePath: `leads/${slug}/referencias/site-baixado/index.html`,
    usedIn: ['identification', 'solutions', 'security', 'faq']
  },
  {
    id: 'claim-areas',
    factIds: ['practice-areas'],
    text: '- Cível - Trabalhista - Previdenciário - Extrajudiciais (Divórcio - Inventário) - Regularização de imóveis',
    sourceExcerpt: 'Regularização de imóveis',
    sourcePath: `leads/${slug}/referencias/site-baixado/index.html`,
    usedIn: ['identification', 'solutions']
  }
];

const plan = {
  schemaVersion: 2,
  slug,
  concept: 'Editorial Restrained & Advocacia de Confiança Humanizada',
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
    direction: 'Abertura executiva em duas colunas assimétricas com manchete Playfair Display, selo OAB/SC 57.323, retrato autêntico do advogado na mesa de atendimento e rotas de contato direto.',
    asset: '/assets/clients/luiz-fernando-matias-advocacia/01-luiz-fernando-hero.webp',
    baseComponent: 'src/clients/components/luiz-fernando-matias-advocacia/hero-impression.astro',
    action: 'adapt',
    changes: [
      'Manchete com tipografia nobre Playfair Display',
      'Fotografia real de Dr. Luiz Fernando Matias na mesa de atendimento com libros ao fundo',
      'Assinatura visual com linha de autoridade, monograma LFM e selo OAB/SC 57.323'
    ],
    desktop: 'Abertura executiva em duas colunas assimétricas com manchete Playfair Display, selo OAB/SC 57.323 e fotografia em alta definição do Dr. Luiz Fernando.',
    mobile: 'Cabeçalho compacto, logotipo nítido, manchete humanizada e CTA prioritário de contato via WhatsApp.',
    selectors: {
      logo: '.lfm-brand-monogram',
      message: '.lfm-hero h1',
      cta: '.lfm-btn-primary',
      identity: '.lfm-signature-line',
      photo: '.lfm-hero-photo img'
    }
  },
  references: [
    {
      id: 'architecture-studio.aura.build',
      sourcePath: 'Design System/temas_claros/architecture-studio.aura.build/architecture-studio.aura.build/design-system.html',
      observations: [
        {
          excerpt: 'border-x border-[#C4CFC0]/60',
          benefit: 'Linhas arquitetônicas de contenção que organizam áreas de atuação e credenciais sem caixas pesadas.',
          factIds: ['company-name', 'tagline-hero'],
          element: 'linhas de contenção arquitetônica',
          appliedTo: ['hero'],
          reinterpretation: 'Linhas finas discretas de 1px em bordô e cinza sutil para emoldurar seções e dados institucionais.'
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
          factIds: ['company-name', 'oab-registration'],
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
      variant: 'hero-impression',
      title: '01 — Primeira Impressão: Apresentação e Proposta de Valor',
      action: 'adapt',
      candidateComponents: ['src/components/hero/Hero01.astro'],
      outputPath: 'src/clients/components/luiz-fernando-matias-advocacia/hero-impression.astro',
      reason: 'Implementa primeira dobra editorial com foto real do advogado e linha de assinatura visual.',
      referenceIds: ['architecture-studio.aura.build', 'ai-saas-landing-27.aura.build'],
      claimIds: ['claim-name', 'claim-lawyer', 'claim-tagline', 'claim-oab', 'claim-phone'],
      assetPaths: [
        '/assets/clients/luiz-fernando-matias-advocacia/00-logo-original.jpg',
        '/assets/clients/luiz-fernando-matias-advocacia/01-luiz-fernando-hero.webp'
      ],
      changes: [
        'Composição assimétrica em duas colunas com alinhamento milimétrico em 1200px',
        'Inclusão do monograma LFM e selo OAB/SC 57.323',
        'Fotografia real de alta definição no gabinete'
      ]
    },
    {
      id: 'identification',
      variant: 'situations-identification',
      title: '02 — Identificação: As Situações Vividas pelos Clientes',
      action: 'adapt',
      candidateComponents: ['src/components/benefits/Benefits01.astro'],
      outputPath: 'src/clients/components/luiz-fernando-matias-advocacia/situations-identification.astro',
      reason: 'Apresenta as 4 situações concretas do cliente para identificação imediata.',
      referenceIds: [],
      claimIds: ['claim-promise', 'claim-areas'],
      assetPaths: [],
      changes: [
        'Grid de 4 cartões com borda lateral em bordô para destaque',
        'Perguntas de empatia que guiam o visitante na busca pelo seu direito'
      ]
    },
    {
      id: 'solutions',
      variant: 'practice-solutions',
      title: '03 — Soluções Jurídicas: Áreas de Atuação Especializadas',
      action: 'adapt',
      candidateComponents: ['src/components/services/Services01.astro'],
      outputPath: 'src/clients/components/luiz-fernando-matias-advocacia/practice-solutions.astro',
      reason: 'Detalhamento das especialidades jurídicas em Cível, Trabalhista, Previdenciário e Imóveis.',
      referenceIds: [],
      claimIds: ['claim-name', 'claim-areas', 'claim-promise'],
      assetPaths: [],
      changes: [
        'Grid de 6 cartões de soluções jurídicas com ícones refinados',
        'Primeira reincidência da assinatura visual no cabeçalho da seção',
        'Listas de escopo prático para cada especialidade'
      ]
    },
    {
      id: 'credibility',
      variant: 'lawyer-credibility',
      title: '04 — Credibilidade: Conheça Luiz Fernando Matias',
      action: 'adapt',
      candidateComponents: ['src/components/about/About01.astro'],
      outputPath: 'src/clients/components/luiz-fernando-matias-advocacia/lawyer-credibility.astro',
      reason: 'Apresenta a trajetória profissional, formação UNESC e atuação no Sul Catarinense.',
      referenceIds: [],
      claimIds: ['claim-name', 'claim-lawyer', 'claim-oab'],
      assetPaths: [
        '/assets/clients/luiz-fernando-matias-advocacia/03-luiz-fernando-escritorio.webp'
      ],
      changes: [
        'Bloco editorial com retrato institucional de braços cruzados na biblioteca',
        'Quadro de credenciais acadêmicas e registro profissional OAB/SC',
        'Segunda reincidência da assinatura visual'
      ]
    },
    {
      id: 'security',
      variant: 'process-security',
      title: '05 — Segurança: Como Funciona o Atendimento',
      action: 'adapt',
      candidateComponents: ['src/components/benefits/Features01.astro'],
      outputPath: 'src/clients/components/luiz-fernando-matias-advocacia/process-security.astro',
      reason: 'Passo a passo transparente em 3 etapas para transmitir tranquilidade ao cliente.',
      referenceIds: [],
      claimIds: ['claim-tagline', 'claim-promise'],
      assetPaths: [],
      changes: [
        'Sequência linear de 3 etapas com numeração em Playfair Display',
        'Explicação transparente da análise prévia até o acompanhamento'
      ]
    },
    {
      id: 'faq',
      variant: 'faq-clarification',
      title: '06 — Esclarecimento: Dúvidas Frequentes',
      action: 'adapt',
      candidateComponents: ['src/components/benefits/Features02.astro'],
      outputPath: 'src/clients/components/luiz-fernando-matias-advocacia/faq-clarification.astro',
      reason: 'Acordeom interativo com 5 perguntas essenciais para sanar objeções.',
      referenceIds: [],
      claimIds: ['claim-promise', 'claim-phone'],
      assetPaths: [],
      changes: [
        'Componente interativo em HTML/CSS com tag details e summary',
        'Respostas objetivas sobre atendimento online, documentos, prazos e honorários'
      ]
    },
    {
      id: 'contact',
      variant: 'contact-channels',
      title: '07 — Contato: WhatsApp e Atendimento Direto',
      action: 'adapt',
      candidateComponents: ['src/components/contact/Contact01.astro'],
      outputPath: 'src/clients/components/luiz-fernando-matias-advocacia/contact-channels.astro',
      reason: 'Canais descomplicados com destaque para WhatsApp direto e e-mail oficial.',
      referenceIds: [],
      claimIds: ['claim-name', 'claim-phone', 'claim-email'],
      assetPaths: [],
      changes: [
        'Card institucional com telefone, e-mail e localização em Forquilhinha/SC',
        'Box de destaque com botão oficial de WhatsApp'
      ]
    },
    {
      id: 'footer',
      variant: 'footer-legal',
      title: 'Rodapé Institucional & Direitos',
      action: 'adapt',
      candidateComponents: ['src/components/footer/Footer01.astro'],
      outputPath: 'src/clients/components/luiz-fernando-matias-advocacia/footer-legal.astro',
      reason: 'Encerramento institucional com dados de registro OAB/SC e terceira reincidência.',
      referenceIds: [],
      claimIds: ['claim-name', 'claim-lawyer', 'claim-oab'],
      assetPaths: [],
      changes: [
        'Rodapé sóbrio escuro com links rápidos e dados de contato',
        'Terceira reincidência da assinatura visual de precisão geométrica'
      ]
    }
  ],
  implementationEvidence: [
    {
      referenceId: 'architecture-studio.aura.build',
      sectionId: 'hero',
      codePath: 'src/clients/components/luiz-fernando-matias-advocacia/hero-impression.astro',
      codeExcerpt: '<div class="lfm-signature-line">',
      explanation: 'Linha fina horizontal de precisão conectando o cabeçalho ao monograma LFM e à foto do titular.',
      renderCheck: { selector: '.lfm-signature-line' },
      compositionalEvidence: [
        {
          sourceExcerpt: 'border-x border-[#C4CFC0]/60',
          reinterpretation: 'Linhas finas discretas de 1px em bordô e cinza sutil para emoldurar seções e dados institucionais.'
        }
      ]
    },
    {
      referenceId: 'ai-saas-landing-27.aura.build',
      sectionId: 'hero',
      codePath: 'src/clients/components/luiz-fernando-matias-advocacia/hero-impression.astro',
      codeExcerpt: "font-family: 'Playfair Display', serif;",
      explanation: 'Tipografia serifada clássica Playfair Display aplicada no título principal h1 do Hero.',
      renderCheck: { selector: '.lfm-hero h1' },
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
        strategy: 'Intensidade 1/4: microinterações suaves de hover e transição sub-200ms com reduced-motion ativo.'
      },
      informationDensity: {
        strategy: 'Densidade balanceada organizada através da jornada completa em 7 etapas solicitada pelo cliente.'
      },
      assetDependence: {
        strategy: 'Fotografia autêntica em alta definição de Dr. Luiz Fernando Matias no gabinete como âncora visual.'
      },
      brandFidelity: {
        strategy: 'Paleta rigorosa em bordô (#803030), vinho (#902030) e fundo papel acolhedor (#fbfaf8).'
      }
    },
    aestheticDirection: {
      targetArchetype: 'restrained-editorial',
      layoutApproach: 'Composição editorial nobre com linhas de contenção sutis e contraste clássico inspirado em publicações respeitadas.',
      typographyApplication: 'Playfair Display para títulos expressando autoridade e Plus Jakarta Sans para leitura técnica fluida.'
    },
    visualSignature: {
      concept: 'Insígnia Monograma LFM com Linha Arquitetônica e Selo OAB/SC 57.323',
      heroImplementation: {
        selector: '.lfm-signature-line',
        signatureMarker: 'data-visual-signature="hero"',
        description: 'Linha fina vertical de precisão com monograma LFM e selo OAB/SC conectando a identificação à foto do titular.'
      },
      reappearances: [
        {
          sectionId: 'solutions',
          element: '#solucoes',
          signatureMarker: 'data-visual-signature="reappearance-1"',
          treatment: 'Divisor arquitetônico sutil no cabeçalho da seção Soluções Jurídicas.'
        },
        {
          sectionId: 'credibility',
          element: '#sobre',
          signatureMarker: 'data-visual-signature="reappearance-2"',
          treatment: 'Moldura institucional no card de biografia e credenciais do advogado.'
        },
        {
          sectionId: 'footer',
          element: 'footer',
          signatureMarker: 'data-visual-signature="reappearance-3"',
          treatment: 'Contenção estrutural com linha de precisão no rodapé corporativo.'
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
      fallbackSummary: '100% dos retratos são reais e auditados do próprio Dr. Luiz Fernando Matias em seu escritório.'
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
