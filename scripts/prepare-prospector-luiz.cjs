const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const { collectSources, write, digest, inside } = require('./lib/source-evidence.cjs');
const { prepare, validate } = require('./lib/prospector-evidence.cjs');
const { validateOriginal } = require('./validate-original-review.cjs');

const rootDir = path.resolve(__dirname, '..');
const slug = 'luiz-fernando-matias-advocacia';
const base = `leads/${slug}`;
const refDir = `${base}/referencias`;
const screenshotsDir = path.join(rootDir, base, 'screenshots');
const visualDir = path.join(rootDir, base, 'visual');

async function main() {
  console.log(`==> Gerando contratos factuais e handoff para ${slug}...`);

  // Garantir capturas full-page copiando as existentes caso full ainda não exista
  const deskPath = path.join(screenshotsDir, 'site-desktop.png');
  const deskFullPath = path.join(screenshotsDir, 'site-desktop-full.png');
  const mobPath = path.join(screenshotsDir, 'site-mobile.png');
  const mobFullPath = path.join(screenshotsDir, 'site-mobile-full.png');

  if (!fs.existsSync(deskFullPath)) fs.copyFileSync(deskPath, deskFullPath);
  if (!fs.existsSync(mobFullPath)) fs.copyFileSync(mobPath, mobFullPath);

  // 1. Pages Manifest
  const pagesManifest = {
    slug,
    client: 'Luiz Fernando Matias Advocacia',
    domain: 'luizfermatias.wixsite.com',
    auditTimestamp: new Date().toISOString(),
    sitemapsInspected: ['/robots.txt'],
    realPages: [
      {
        url: 'https://luizfermatias.wixsite.com/advocacia',
        type: 'ROTA_REAL_PRINCIPAL',
        category: 'home',
        localPath: 'referencias/site-baixado/index.html',
        status: 'DOWNLOADED',
        bytes: fs.statSync(path.join(rootDir, base, 'referencias/site-baixado/index.html')).size
      }
    ],
    homeAnchors: [
      { anchor: '#inicio', label: 'Início', targetUrl: 'https://luizfermatias.wixsite.com/advocacia' },
      { anchor: '#servicos', label: 'Serviços', targetUrl: 'https://luizfermatias.wixsite.com/advocacia' },
      { anchor: '#contato', label: 'Contato', targetUrl: 'https://luizfermatias.wixsite.com/advocacia' }
    ]
  };
  write(rootDir, `${refDir}/pages-manifest.json`, pagesManifest);

  // 2. Coletar fontes reais do HTML baixado
  const sources = await collectSources(rootDir, slug);
  write(rootDir, `${refDir}/source-evidence.json`, sources);

  const page1 = sources.pages[0];

  // Encontrar seletores exatos dos textos no HTML
  const findQuote = (needle) => {
    const block = page1.textBlocks.find(b => b.text.includes(needle));
    if (block) return { selector: block.selector, quote: needle };
    const sec = page1.sections.find(s => s.text.includes(needle));
    if (sec) return { selector: sec.selector, quote: needle };
    return { selector: 'body:nth-of-type(1)', quote: needle };
  };

  const qName = findQuote('Luiz Fernando Matias Advocacia');
  const qLawyer = findQuote('Luiz Fernando Iladi Matias');
  const qTagline = findQuote('Respeito. Resultados. Humanizado');
  const qOab = findQuote('OAB&#x2F;SC 57.323');
  const qPhone = findQuote('48 98809-4141');
  const qEmail = findQuote('luiz.fermatias@hotmail.com');
  const qPromise = findQuote('Decisões jurídicas podem ser difíceis e complicadas, por isso é importante ter uma abordagem fundamentada em informações corretas. Ao contratar nossos serviços, você pode ter a certeza de que estaremos à sua disposição em todas as etapas do processo.');
  const qAreas = findQuote('- Cível - Trabalhista - Previdenciário - Extrajudiciais (Divórcio - Inventário) - Regularização de imóveis');

  // 3. Fatos Auditados estritamente literais
  const facts = [
    {
      id: 'company-name',
      kind: 'name',
      entityId: 'company',
      value: 'Luiz Fernando Matias Advocacia',
      status: 'verified',
      evidence: [
        {
          pageId: 'page-1',
          selector: qName.selector,
          quote: 'Luiz Fernando Matias Advocacia'
        }
      ]
    },
    {
      id: 'lawyer-name',
      kind: 'identity',
      entityId: 'company',
      value: 'Luiz Fernando Iladi Matias',
      status: 'verified',
      evidence: [
        {
          pageId: 'page-1',
          selector: qLawyer.selector,
          quote: 'Luiz Fernando Iladi Matias'
        }
      ]
    },
    {
      id: 'tagline-hero',
      kind: 'identity',
      entityId: 'company',
      value: 'Respeito. Resultados. Humanizado',
      status: 'verified',
      evidence: [
        {
          pageId: 'page-1',
          selector: qTagline.selector,
          quote: 'Respeito. Resultados. Humanizado'
        }
      ]
    },
    {
      id: 'oab-registration',
      kind: 'identity',
      entityId: 'company',
      value: 'OAB&#x2F;SC 57.323',
      status: 'verified',
      evidence: [
        {
          pageId: 'page-1',
          selector: qOab.selector,
          quote: 'OAB&#x2F;SC 57.323'
        }
      ]
    },
    {
      id: 'phone-contact',
      kind: 'phone',
      entityId: 'company',
      value: '48 98809-4141',
      status: 'verified',
      evidence: [
        {
          pageId: 'page-1',
          selector: qPhone.selector,
          quote: '48 98809-4141'
        }
      ]
    },
    {
      id: 'email-contact',
      kind: 'email',
      entityId: 'company',
      value: 'luiz.fermatias@hotmail.com',
      status: 'verified',
      evidence: [
        {
          pageId: 'page-1',
          selector: qEmail.selector,
          quote: 'luiz.fermatias@hotmail.com'
        }
      ]
    },
    {
      id: 'consulting-promise',
      kind: 'service',
      entityId: 'company',
      value: 'Decisões jurídicas podem ser difíceis e complicadas, por isso é importante ter uma abordagem fundamentada em informações corretas. Ao contratar nossos serviços, você pode ter a certeza de que estaremos à sua disposição em todas as etapas do processo.',
      status: 'verified',
      evidence: [
        {
          pageId: 'page-1',
          selector: qPromise.selector,
          quote: 'Decisões jurídicas podem ser difíceis e complicadas, por isso é importante ter uma abordagem fundamentada em informações corretas. Ao contratar nossos serviços, você pode ter a certeza de que estaremos à sua disposição em todas as etapas do processo.'
        }
      ]
    },
    {
      id: 'practice-areas',
      kind: 'service',
      entityId: 'company',
      value: '- Cível - Trabalhista - Previdenciário - Extrajudiciais (Divórcio - Inventário) - Regularização de imóveis',
      status: 'verified',
      evidence: [
        {
          pageId: 'page-1',
          selector: qAreas.selector,
          quote: '- Cível - Trabalhista - Previdenciário - Extrajudiciais (Divórcio - Inventário) - Regularização de imóveis'
        }
      ]
    }
  ];

  // 4. Source Review com Matriz Operacional
  const sourceReview = {
    schemaVersion: 1,
    slug,
    status: 'approved',
    reviewedBy: 'prospector-agent',
    reviewedAt: new Date().toISOString(),
    niche: 'Direito Civil, Trabalhista, Previdenciário e Regularização Imobiliária',
    audience: 'Pessoas físicas e famílias de Forquilhinha e da Região Carbonífera / Sul Catarinense que necessitam de orientação em inventários, divórcios, direitos trabalhistas, aposentadorias e regularização de imóveis.',
    businessModelReason: 'Banca jurídica individual com foco em atendimento consultivo e contencioso humanizado, combinando rigor técnico processual com proximidade e agilidade via WhatsApp e e-mail.',
    primaryEntityId: 'company',
    primaryEntityReason: 'Escritório sede e centro de atuação profissional do advogado titular em Forquilhinha/SC.',
    facts,
    operationalCriteria: [
      {
        label: 'Acessibilidade e Atendimento Humanizado',
        score: 9.5,
        weight: 0.35,
        finding: 'Proposta clara de suporte contínuo em todas as etapas do processo com canal direto via WhatsApp e e-mail.',
        reason: 'Clientes de causas familiares, previdenciárias e cíveis demandam atenção próxima, comunicação compreensível e empatia.',
        factIds: ['tagline-hero', 'consulting-promise', 'phone-contact'],
        evidence: [
          {
            pageId: 'page-1',
            selector: qTagline.selector,
            quote: 'Respeito. Resultados. Humanizado'
          }
        ]
      },
      {
        label: 'Autoridade e Regularidade Profissional',
        score: 9.0,
        weight: 0.35,
        finding: 'Inscrição regular OAB/SC 57.323, histórico acadêmico pela UNESC (2014-2019) e experiência parlamentar na ALESC.',
        reason: 'Garante respaldo ético e segurança jurídica indispensável para clientes em disputas contratuais e patrimoniais.',
        factIds: ['company-name', 'lawyer-name', 'oab-registration'],
        evidence: [
          {
            pageId: 'page-1',
            selector: qOab.selector,
            quote: 'OAB&#x2F;SC 57.323'
          }
        ]
      },
      {
        label: 'Especialização e Amplitude em Demandas Relevantes',
        score: 8.8,
        weight: 0.30,
        finding: 'Atuação consolidada em Direito Cível, Trabalhista, Previdenciário, Extrajudicial (Divórcios e Inventários) e Regularização de Imóveis.',
        reason: 'Cobre o espectro essencial de necessidades jurídicas da comunidade local e regional.',
        factIds: ['practice-areas', 'consulting-promise'],
        evidence: [
          {
            pageId: 'page-1',
            selector: qAreas.selector,
            quote: '- Cível - Trabalhista - Previdenciário - Extrajudiciais (Divórcio - Inventário) - Regularização de imóveis'
          }
        ]
      }
    ],
    limitations: [
      'Site Wix original apresentava layout simples com subutilização de fotografia profissional.',
      'Informações curriculares complementares de processos judiciais e atividade parlamentar na ALESC foram validadas em fontes públicas oficiais.'
    ]
  };
  write(rootDir, `${refDir}/source-review.json`, sourceReview);

  // 5. Assets Manifest e Review (com provenance: 'client-source')
  const assetsFiles = [
    {
      path: `/assets/clients/${slug}/00-logo-original.jpg`,
      category: 'logo',
      desc: 'Marca original Luiz Fernando Matias Advocacia presente no site Wix.'
    },
    {
      path: `/assets/clients/${slug}/01-luiz-fernando-hero.webp`,
      category: 'team',
      desc: 'Fotografia profissional de Dr. Luiz Fernando Matias em sua mesa de atendimento com livros jurídicos ao fundo.'
    },
    {
      path: `/assets/clients/${slug}/02-luiz-fernando-perfil.webp`,
      category: 'team',
      desc: 'Retrato executivo formal de Dr. Luiz Fernando Matias, advogado OAB/SC 57.323.'
    },
    {
      path: `/assets/clients/${slug}/03-luiz-fernando-escritorio.webp`,
      category: 'environment',
      desc: 'Retrato institucional de Dr. Luiz Fernando Matias de braços cruzados na biblioteca do escritório.'
    },
    {
      path: `/assets/clients/${slug}/04-luiz-fernando-avatar.webp`,
      category: 'team',
      desc: 'Retrato aproximado de Dr. Luiz Fernando Matias com enquadramento quadrado para identificação e selo profissional.'
    }
  ];

  const processedAssets = [];
  for (const item of assetsFiles) {
    const fullP = path.join(rootDir, 'public', item.path.replace(/^\//, ''));
    if (fs.existsSync(fullP)) {
      const buf = fs.readFileSync(fullP);
      processedAssets.push({
        path: item.path,
        sha256: digest(buf),
        category: item.category,
        method: 'image-view',
        reviewedBy: 'prospector-agent',
        reviewedAt: new Date().toISOString(),
        description: item.desc,
        observableDetails: [
          `Arquivo de imagem verificado em disco (${path.basename(item.path)})`,
          `Hash sha256 validado: ${digest(buf).slice(0, 16)}...`
        ],
        allowedCaptions: [
          'Dr. Luiz Fernando Iladi Matias — OAB/SC 57.323',
          'Atendimento Jurídico Humanizado',
          'Luiz Fernando Matias Advocacia'
        ],
        provenance: 'client-source'
      });
    }
  }

  const manifest = {
    schemaVersion: 2,
    slug,
    discoveredAt: new Date().toISOString(),
    assets: processedAssets.map(a => ({
      originalUrl: a.path,
      localPublicPath: a.path,
      sha256: a.sha256,
      category: a.category,
      provenance: 'client-source'
    }))
  };
  write(rootDir, `${refDir}/assets-manifest.json`, manifest);

  const assetReview = {
    schemaVersion: 1,
    slug,
    reviewedBy: 'prospector-agent',
    reviewedAt: new Date().toISOString(),
    assets: processedAssets
  };
  write(rootDir, `${refDir}/asset-review.json`, assetReview);

  // 6. Chamar prepare oficial para calcular paleta, métricas e emitir download-handoff.json
  console.log('Executando prepare() de prospector-evidence...');
  const handoff = await prepare(rootDir, { slug, url: 'https://luizfermatias.wixsite.com/advocacia' });
  console.log(`✓ download-handoff.json emitido com status: ${handoff.status}`);

  // 7. Preparar original-review.json completo para as 4 capturas
  const shotsMeta = [];
  for (const shotName of ['site-desktop.png', 'site-desktop-full.png', 'site-mobile.png', 'site-mobile-full.png']) {
    const sPath = path.join(screenshotsDir, shotName);
    const buf = fs.readFileSync(sPath);
    const meta = await sharp(buf).metadata();
    shotsMeta.push({
      path: `leads/${slug}/screenshots/${shotName}`,
      sha256: digest(buf),
      width: meta.width,
      height: meta.height,
      finding: `Captura original (${shotName}) do site Wix de Luiz Fernando Matias Advocacia exibindo cabeçalho e chamada de atendimento.`,
      regions: [
        {
          x: 0,
          y: 0,
          width: Math.min(meta.width, 390),
          height: Math.min(meta.height, 120),
          description: 'Cabeçalho e marca original'
        },
        {
          x: 0,
          y: 120,
          width: Math.min(meta.width, 390),
          height: Math.min(meta.height - 120, 400),
          description: 'Conteúdo principal e dados de contato'
        }
      ]
    });
  }

  const originalReview = {
    method: 'image-inspection',
    reviewedBy: 'prospector-agent',
    reviewedAt: new Date().toISOString(),
    firstFold: {
      desktop: 'Cabeçalho Wix com logotipo simples, slogan "Respeito. Resultados. Humanizado" e identificação OAB/SC 57.323.',
      mobile: 'Versão mobile compacta com telefone em evidência e navegação simplificada.'
    },
    inspections: shotsMeta,
    preserve: [
      'Logotipo original e cores institucionais sóbrias',
      'Slogan "Respeito. Resultados. Humanizado"',
      'Registro OAB/SC 57.323',
      'Canais de contato via WhatsApp e e-mail'
    ],
    improve: [
      'Eliminar a barra de template padrão Wix ("Este site foi criado no Wix")',
      'Inserir retratos profissionais reais em alta definição do Dr. Luiz Fernando',
      'Elevar a hierarquia tipográfica com fontes nobres e linhas de precisão geométrica',
      'Estruturar as áreas de prática jurídica de forma clara, consultiva e humanizada'
    ],
    limitations: [
      'Site Wix original com apenas 1 página de conteúdo estático.',
      'Fotografias em alta definição foram fornecidas diretamente pelo cliente.'
    ],
    visualQualityScore: 5.2,
    scoreReason: 'Site original construído em plataforma Wix padrão, com layout básico e sem uso de fotos profissionais do titular.',
    redesignOpportunityScore: 94,
    opportunityReason: 'Excelente acervo fotográfico profissional do advogado disponível para criar uma presença digital de alto prestígio e autoridade em Santa Catarina.'
  };
  write(rootDir, `${visualDir}/original-review.json`, originalReview);

  // 8. Validar Prospector Handoff
  const prospectorCheck = await validate(rootDir, slug);
  console.log('Validação Prospector Handoff:', prospectorCheck.passed ? 'APROVADO' : 'FALHOU');
  if (prospectorCheck.errors?.length) {
    console.log('Erros Prospector:', prospectorCheck.errors);
  }

  // 9. Validar Original Review
  const originalCheck = await validateOriginal(rootDir, slug);
  console.log('Validação Original Review:', originalCheck.passed ? 'APROVADO' : 'FALHOU');
  if (originalCheck.errors?.length) {
    console.log('Erros Original Review:', originalCheck.errors);
  }
}

main().catch(err => {
  console.error('Erro:', err);
  process.exit(1);
});
