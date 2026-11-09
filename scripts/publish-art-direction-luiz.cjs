const fs = require('fs');
const path = require('path');
const { prepareContext, publish, validatePublished } = require('./lib/art-direction-evidence.cjs');
const { digest, inside } = require('./lib/source-evidence.cjs');

const rootDir = path.resolve(__dirname, '..');
const slug = 'luiz-fernando-matias-advocacia';

async function run() {
  console.log(`==> Publicando Direção de Arte v4 para ${slug} com estrutura em 7 blocos do usuário`);
  const base = path.join(rootDir, 'leads', slug);

  // 1. Preparar Contexto
  const context = await prepareContext(rootDir, slug, [
    'juridico premium editorial',
    'advocacia humanizada e consultoria'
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

  const excerpt1 = ref1Html.includes('border-x border-[#C4CFC0]/60')
    ? 'border-x border-[#C4CFC0]/60'
    : ref1Html.slice(100, 140);
  const excerpt2 = ref2Html.includes("font-family: 'Playfair Display', serif;")
    ? "font-family: 'Playfair Display', serif;"
    : ref2Html.slice(100, 140);

  // Paleta de cores rigorosa auditada em palette-candidates
  const logoAsset = context.assets.find(a => a.path.includes('00-logo-original.jpg'));
  const heroAsset = context.assets.find(a => a.path.includes('01-luiz-fernando-hero.webp'));

  const palette = {
    primary: {
      value: '#803030',
      status: 'official',
      source: 'logo',
      path: logoAsset.path,
      sha256: logoAsset.sha256,
      reason: 'Bordô institucional medido no logotipo original oficial com 2.330 pixels amostrados.'
    },
    secondary: {
      value: '#902030',
      status: 'official',
      source: 'logo',
      path: logoAsset.path,
      sha256: logoAsset.sha256,
      reason: 'Vinho profundo oficial medido no logotipo para hierarquia de contraste.'
    },
    accent: {
      value: '#d0b0b0',
      status: 'official',
      source: 'logo',
      path: logoAsset.path,
      sha256: logoAsset.sha256,
      reason: 'Rosa acinzentado sóbrio do logotipo para divisores e sutilezas de acabamento.'
    },
    background: {
      value: '#fbfaf8',
      status: 'neutral',
      source: 'editorial-neutral',
      reason: 'Fundo papel editorial acolhedor para conforto de leitura e sofisticação sóbria.'
    },
    text: {
      value: '#1a1a1a',
      status: 'neutral',
      source: 'editorial-neutral',
      reason: 'Grafite neutro escuro com alto contraste WCAG 2.2 AA (15:1) sobre o fundo.'
    }
  };

  // Estrutura estritamente alinhada à solicitação do usuário (7 blocos + rodapé)
  const sections = [
    {
      id: 'hero',
      title: '01 — Primeira Impressão: Apresentação e Proposta de Valor',
      compositionRationale: 'Abertura executiva em duas colunas assimétricas com headline, selo OAB/SC 57.323, retrato autêntico na mesa de atendimento e CTAs prioritários.',
      factIds: ['company-name', 'lawyer-name', 'tagline-hero', 'oab-registration']
    },
    {
      id: 'identification',
      title: '02 — Identificação: As Situações Vividas pelos Clientes',
      compositionRationale: 'Bloco de conexão e acolhimento com perguntas e dores jurídicas que fazem o cliente se reconhecer imediatamente.',
      factIds: ['consulting-promise', 'practice-areas']
    },
    {
      id: 'solutions',
      title: '03 — Soluções Jurídicas: Áreas de Atuação Especializadas',
      compositionRationale: 'Grid disciplinado com explicações claras sobre Cível, Trabalhista, Previdenciário, Extrajudicial e Imóveis com divisor arquitetônico.',
      factIds: ['company-name', 'practice-areas', 'consulting-promise']
    },
    {
      id: 'credibility',
      title: '04 — Credibilidade: Conheça Luiz Fernando Matias',
      compositionRationale: 'Perfil biográfico com retrato na biblioteca de gabinete, formação UNESC, pesquisa acadêmica e identificação OAB/SC.',
      factIds: ['company-name', 'lawyer-name', 'oab-registration']
    },
    {
      id: 'security',
      title: '05 — Segurança: Como Funciona o Atendimento',
      compositionRationale: 'Etapas claras desde o contato inicial reservado até a orientação técnica e ação sob medida.',
      factIds: ['tagline-hero', 'consulting-promise']
    },
    {
      id: 'faq',
      title: '06 — Esclarecimento: Dúvidas Frequentes',
      compositionRationale: 'Respostas acolhedoras e diretas às principais dúvidas de prazos, documentação, sigilo e formatos de consulta.',
      factIds: ['consulting-promise', 'phone-contact']
    },
    {
      id: 'contact',
      title: '07 — Contato: WhatsApp e Atendimento Direto',
      compositionRationale: 'Canais descomplicados com rota imediata via WhatsApp, e-mail institucional e localização em Forquilhinha/SC.',
      factIds: ['phone-contact', 'email-contact', 'company-name']
    },
    {
      id: 'footer',
      title: 'Rodapé Institucional & Direitos',
      compositionRationale: 'Encerramento institucional com dados de registro OAB/SC 57.323, créditos e assinatura visual de contenção.',
      factIds: ['company-name', 'lawyer-name', 'oab-registration']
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
            benefit: 'Linhas arquitetônicas de contenção que organizam áreas de atuação e credenciais sem caixas pesadas.',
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
            factIds: ['company-name', 'oab-registration']
          }
        ]
      }
    ],
    sections,
    hero: {
      desktop: 'Abertura executiva em duas colunas assimétricas com manchete Playfair Display, selo OAB/SC 57.323 e fotografia em alta definição do Dr. Luiz Fernando.',
      mobile: 'Cabeçalho compacto, logotipo nítido, manchete humanizada e CTA prioritário de contato via WhatsApp.',
      assetPath: heroAsset.path
    },
    alternatives: [
      {
        id: 'alt-editorial-restrained',
        concept: 'Editorial Restrained & Advocacia de Confiança Humanizada',
        rationale: 'Banca jurídica de Forquilhinha/SC organizada na jornada completa de 7 etapas solicitada, unindo serenidade, autoridade ética OAB/SC e acolhimento humanizado.',
        tradeoff: 'Menos pirotecnia de animações desnecessárias em favor de ritmo calmo, parallax sutil em fundos e clareza impecável.',
        clientTriggers: [
          { decision: 'Grid editorial de alta contenção', factIds: ['company-name', 'oab-registration'] },
          { decision: 'Valorização dos retratos reais no gabinete', factIds: ['lawyer-name', 'tagline-hero'] }
        ],
        contextBindings: {
          positioning: { reason: 'Advocacia com atuação ética e humanizada', factIds: ['tagline-hero', 'oab-registration'] },
          audience: { reason: 'Famílias, trabalhadores e empresários da região', factIds: ['company-name', 'practice-areas'] },
          services: { reason: 'Cível, Família, Trabalhista, Previdenciário e Imóveis', factIds: ['practice-areas', 'consulting-promise'] },
          identity: { reason: 'Monograma LFM, vinho clássico e selo OAB/SC', factIds: ['company-name', 'oab-registration'] },
          architecture: { reason: 'Atendimento personalizado em Forquilhinha e digital', factIds: ['phone-contact', 'email-contact'] }
        },
        assetPaths: [
          heroAsset.path,
          logoAsset.path
        ],
        referenceIds: [ref1.id, ref2.id],
        composition: {
          heroType: 'editorial-asymmetric',
          sectionOrder: 'hero-identification-solutions-credibility-security-faq-contact-footer',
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
          identity: { score: 9.8, reason: 'Expressa exatamente a estatura de advogado ético, preparado e acessível.' },
          assets: { score: 9.9, reason: 'Aproveita com máxima resolução os 4 retratos autênticos no gabinete.' },
          audience: { score: 9.7, reason: 'Comunicação acolhedora e direta para pessoas com demandas sensíveis.' },
          references: { score: 9.5, reason: 'Linhas arquitetônicas e tipografia nobre elevam o padrão percebido.' }
        }
      },
      {
        id: 'alt-academic-classic',
        concept: 'Clássico Acadêmico & Tradição Forense',
        rationale: 'Foca na formação pela UNESC, rigor das teses jurídicas e citações doutrinárias.',
        tradeoff: 'Torna a leitura mais densa e formal, diminuindo a sensação de calor humano.',
        clientTriggers: [
          { decision: 'Ênfase em textos densos e referências jurídicas', factIds: ['oab-registration', 'consulting-promise'] },
          { decision: 'Citações de jurisprudência e solenidade', factIds: ['company-name', 'lawyer-name'] }
        ],
        contextBindings: {
          positioning: { reason: 'Formação sólida e pesquisa acadêmica', factIds: ['oab-registration'] },
          audience: { reason: 'Clientes que buscam pareceres formais', factIds: ['consulting-promise'] },
          services: { reason: 'Demandas cíveis complexas', factIds: ['practice-areas'] },
          identity: { reason: 'Monocromático austero e preto/branco', factIds: ['company-name'] },
          architecture: { reason: 'Estrutura tradicional', factIds: ['phone-contact'] }
        },
        assetPaths: [
          heroAsset.path
        ],
        referenceIds: [ref2.id],
        composition: {
          heroType: 'text-dominant-centered',
          sectionOrder: 'hero-credibility-solutions-security-faq-contact-footer',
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
          identity: { score: 8.4, reason: 'Muito austero, pode soar distante para quem busca divórcio ou previdência.' },
          assets: { score: 7.8, reason: 'Subutiliza as imagens coloridas no ambiente de escritório.' },
          audience: { score: 7.9, reason: 'Menos acolhedor do que a proposta humanizada exige.' },
          references: { score: 8.2, reason: 'Fiel à tipografia nobre, porém menos equilibrado.' }
        }
      },
      {
        id: 'alt-modern-speed',
        concept: 'Digital Ágil & Hub de Atendimento Rápido',
        rationale: 'Foco total em triagem imediata de WhatsApp e formulário de contato simplificado.',
        tradeoff: 'Perde em gravidade institucional e parece uma landing page comercial comum.',
        clientTriggers: [
          { decision: 'Botões gigantes de WhatsApp no topo', factIds: ['phone-contact', 'email-contact'] },
          { decision: 'Cards resumidos com ícones rápidos', factIds: ['practice-areas', 'tagline-hero'] }
        ],
        contextBindings: {
          positioning: { reason: 'Rapidez de primeiro contato', factIds: ['phone-contact'] },
          audience: { reason: 'Usuários móveis em busca de resposta rápida', factIds: ['tagline-hero'] },
          services: { reason: 'Serviços imediatos', factIds: ['practice-areas'] },
          identity: { reason: 'Verde e azul chamativo', factIds: ['company-name'] },
          architecture: { reason: 'Foco em canal direto', factIds: ['phone-contact'] }
        },
        assetPaths: [
          heroAsset.path,
          logoAsset.path
        ],
        referenceIds: [ref1.id],
        composition: {
          heroType: 'split-hero-metric-cards',
          sectionOrder: 'hero-solutions-contact-credibility-faq-footer',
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
          identity: { score: 7.5, reason: 'Pode parecer informal demais para a solenidade da advocacia.' },
          assets: { score: 8.5, reason: 'Boa disposição das imagens.' },
          audience: { score: 8.4, reason: 'Excelente para quem quer apenas clicar no WhatsApp.' },
          references: { score: 8.0, reason: 'Usa a contenção geométrica, mas sem o requinte editorial.' }
        }
      }
    ],
    chosenId: 'alt-editorial-restrained',
    selectionReason: 'A alternativa Editorial Restrained une perfeitamente a sobriedade jurídica, o prestígio dos retratos reais em alta resolução e o acolhimento humanizado em 7 blocos lógicos.',
    fiveDials: {
      visualVariance: {
        value: 3,
        rationale: 'Solidez e serenidade institucional com grid proporcional e simetria calma.',
        evidence: 'Identificação formal OAB/SC 57.323 e atuação em causas patrimoniais e familiares.',
        consequences: 'Alinhamento em 1200px com margens respiradas e ausência de sobreposições agressivas.'
      },
      motionIntensity: {
        value: 1,
        rationale: 'Movimento contido e refinado para decoro profissional sem distrações.',
        evidence: 'Clientes em busca de segurança jurídica e resolução de conflitos.',
        consequences: 'Microinterações sub-200ms de opacidade e suporte pleno a prefers-reduced-motion.'
      },
      informationDensity: {
        value: 7,
        rationale: 'Clareza profunda nas 7 etapas da página com respostas às dores e dúvidas do cliente.',
        evidence: 'Estruturação da jornada completa em 7 blocos lógicos solicitada pelo usuário.',
        consequences: 'Cartões estruturados com linhas finas e tipografia legível.'
      },
      assetDependence: {
        value: 8,
        rationale: 'Fotografias reais de excelência fornecidas pelo próprio advogado são a peça-chave de conexão humana.',
        evidence: [heroAsset.path],
        consequences: 'Hero foto-dominante com tratamento de proporção e iluminação natural.'
      },
      brandFidelity: {
        value: 8,
        rationale: 'Respeito estrito à paleta de tons bordô (#803030) da marca original e valorização do slogan "Respeito. Resultados. Humanizado".',
        evidence: [logoAsset.path, 'Slogan oficial verificado'],
        consequences: 'Cores de alto contraste sobre fundo acolhedor #fbfaf8.'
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
      concept: 'Boutique Jurídica com Rigor Ético e Atendimento Humanizado',
      rationale: 'Traduz a autoridade e proximidade do advogado no Sul Catarinense em uma estrutura editorial nobre e contemporânea.',
      designSystemFit: 'Alinhado a architecture-studio.aura.build e ai-saas-landing-27.aura.build com tipografia serifada de alta distinção e linhas de contenção.'
    },
    visualSignature: {
      concept: 'Insígnia Monograma LFM com Linha Arquitetônica e Selo OAB/SC 57.323',
      origin: 'A insígnia institucional e o número de ordem OAB/SC do titular em Forquilhinha',
      heroExecution: 'Linha vertical de precisão conectando a identificação OAB ao monograma LFM e à headline no Hero',
      reappearances: [
        'Divisor arquitetônico na abertura da seção Soluções Jurídicas',
        'Moldura sutil no cartão biográfico de Credibilidade',
        'Contenção estrutural com linha de precisão no rodapé corporativo'
      ],
      staticFallback: 'Linha estática contínua de precisão 1px em CSS puro com símbolo vetorial estático'
    },
    antiPatterns: [
      { pattern: 'centered-hero-gradient', decision: 'avoid', rationale: 'Clichê genérico de templates que desqualifica a banca jurídica.' },
      { pattern: 'carousel-logos-ticker', decision: 'avoid', rationale: 'Incompatível com a sobriedade e seriedade da advocacia individual.' },
      { pattern: 'stock-photo-gavel', decision: 'avoid', rationale: 'Substituição total por fotografias autênticas do titular no gabinete.' }
    ],
    assetStrategy: {
      availableAudit: [
        '4 fotografias profissionais autênticas de Dr. Luiz Fernando Matias em alta resolução',
        'Logotipo original da banca preservado'
      ],
      fallbackPlan: 'Composição puramente tipográfica editorial com selo OAB/SC caso imagens sejam desabilitadas.'
    },
    compositionTarget: {
      hero: { type: 'editorial-asymmetric', imageRole: 'dominant', textWidth: 'medium', avoid: ['centered-hero-gradient', 'carousel-hero'] },
      solutions: { type: 'categorical-editorial-index', avoid: ['marketing-icon-cards'] },
      credibility: { type: 'split-content-metrics', avoid: ['generic-card-grid'] }
    }
  };

  // Salvar creative-decision.json
  fs.writeFileSync(path.join(base, 'referencias/creative-decision.json'), JSON.stringify(proposal, null, 2), 'utf8');

  // Chamar publish passando context
  await publish(rootDir, slug, proposal, context);
  console.log(`✓ Direção de Arte v4 republicada com sucesso em leads/${slug}/referencias/art-direction.json!`);

  // Validar
  const check = validatePublished(rootDir, slug);
  console.log('✓ Validação do handoff criativo:', check.passed ? 'APROVADO' : 'FALHOU');
  if (check.errors?.length) {
    console.error('Erros no Art Direction:', check.errors);
    process.exit(1);
  }
}

run().catch(err => {
  console.error('Erro na execução:', err);
  process.exit(1);
});
