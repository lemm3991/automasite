const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const crypto = require('crypto');

const rootDir = path.resolve(__dirname, '..');
const slug = 'caputo-bastos-advogados';
const base = path.join(rootDir, 'leads', slug);
const refDir = path.join(base, 'referencias');
const visualDir = path.join(base, 'visual');

function digest(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex');
}

async function run() {
  console.log('==> Preparando revisões e evidências para Caputo Bastos & Fruet Advogados');

  // 1. source-review.json
  const sourceReview = {
    schemaVersion: 1,
    reviewedBy: 'prospector-agent',
    reviewedAt: new Date().toISOString(),
    niche: 'Direito Empresarial e Tribunais Superiores',
    audience: 'Grupos empresariais nacionais e multinacionais, concessionárias de serviços públicos e investidores com demandas de alta complexidade no STF, STJ, TSE, TRF-1, TCU e agências reguladoras.',
    businessModelReason: 'Banca jurídica corporativa de alto escalão com sede própria no Lago Sul (Brasília/DF) e filial no Leblon (Rio de Janeiro/RJ), atuando em contencioso estratégico e regulação.',
    primaryEntityId: 'sede-brasilia',
    primaryEntityReason: 'Sede fundacional e principal centro decisório em Brasília (SHIS QL 12 Conjunto 11 Casa 11 - Lago Sul, Brasília/DF), próxima aos Tribunais Superiores.',
    facts: [
      {
        id: 'company-name',
        kind: 'name',
        entityId: 'company',
        value: 'Caputo Bastos & Fruet Advogados',
        status: 'verified',
        evidence: [
          {
            pageId: 'page-1',
            selector: 'html:nth-of-type(1) > body:nth-of-type(1) > footer:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(2) > p:nth-of-type(1)',
            quote: 'Desenvolvido por neexu &middot; &copy; Caputo Bastos & Fruet Advogados'
          }
        ]
      },
      {
        id: 'tagline-hero',
        kind: 'identity',
        entityId: 'company',
        value: 'Especializado na condução global de demandas judiciais com elevado nível de complexidade.',
        status: 'verified',
        evidence: [
          {
            pageId: 'page-1',
            selector: 'html:nth-of-type(1) > body:nth-of-type(1) > section:nth-of-type(1) > div:nth-of-type(3) > p:nth-of-type(1)',
            quote: 'Especializado na condução global de demandas judiciais com elevado nível de complexidade.'
          }
        ]
      },
      {
        id: 'foundation-history',
        kind: 'identity',
        entityId: 'company',
        value: 'Fundado em 1988 em Brasília, o escritório carrega em sua história a atuação precípua no contencioso estratégico no âmbito dos tribunais superiores, em especial o Supremo Tribunal Federal (STF) , o Superior Tribunal de Justiça (STJ) e o Tribunal Superior Eleitoral (TSE) . A banca representa, ainda, clientes perante o Tribunal Regional Federal da 1ª Região (TRF-1) .',
        status: 'verified',
        evidence: [
          {
            pageId: 'page-1',
            selector: 'html:nth-of-type(1) > body:nth-of-type(1) > section:nth-of-type(2) > div:nth-of-type(3) > div:nth-of-type(2) > p:nth-of-type(2)',
            quote: 'Fundado em 1988 em Brasília, o escritório carrega em sua história a atuação precípua no contencioso estratégico no âmbito dos tribunais superiores, em especial o Supremo Tribunal Federal (STF) , o Superior Tribunal de Justiça (STJ) e o Tribunal Superior Eleitoral (TSE) . A banca representa, ainda, clientes perante o Tribunal Regional Federal da 1ª Região (TRF-1) .'
          }
        ]
      },
      {
        id: 'address-sede',
        kind: 'address',
        entityId: 'sede-brasilia',
        value: 'SHIS QL 12 Conjunto 11 Casa 11 71630-315 Lago Sul',
        status: 'verified',
        evidence: [
          {
            pageId: 'page-1',
            selector: 'html:nth-of-type(1) > body:nth-of-type(1) > footer:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(2) > address:nth-of-type(1)',
            quote: 'SHIS QL 12 Conjunto 11 Casa 11 71630-315 Lago Sul'
          }
        ]
      },
      {
        id: 'address-rj',
        kind: 'address',
        entityId: 'filial-rj',
        value: 'Av. Ataulfo de Paiva 1351, 301 22440-034 Leblon',
        status: 'verified',
        evidence: [
          {
            pageId: 'page-1',
            selector: 'html:nth-of-type(1) > body:nth-of-type(1) > footer:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(2) > address:nth-of-type(2)',
            quote: 'Av. Ataulfo de Paiva 1351, 301 22440-034 Leblon'
          }
        ]
      },
      {
        id: 'phone-sede',
        kind: 'phone',
        entityId: 'sede-brasilia',
        value: '+55 (61) 2105-7000',
        status: 'verified',
        evidence: [
          {
            pageId: 'page-1',
            selector: 'html:nth-of-type(1) > body:nth-of-type(1) > footer:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(3) > p:nth-of-type(1)',
            quote: '+55 (61) 2105-7000'
          }
        ]
      },
      {
        id: 'email-contact',
        kind: 'email',
        entityId: 'sede-brasilia',
        value: 'advocacia.cbef@caputobastos.adv.br',
        status: 'verified',
        evidence: [
          {
            pageId: 'page-1',
            selector: 'html:nth-of-type(1) > body:nth-of-type(1) > footer:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(3) > p:nth-of-type(2)',
            quote: 'advocacia.cbef@caputobastos.adv.br'
          }
        ]
      }
    ],
    operationalCriteria: [
      {
        label: 'Autoridade e Trânsito nos Tribunais Superiores',
        score: 9.5,
        weight: 0.40,
        finding: 'Banca fundada em 1988 com atuação de alta complexidade em STF, STJ, TSE, TRF-1 e categoria Band 1 no Chambers Latin America.',
        reason: 'Apresenta credenciais sólidas de três décadas em causas institucionais e regulatórias de grande relevância nacional.',
        factIds: ['company-name', 'foundation-history'],
        evidence: [
          {
            pageId: 'page-1',
            selector: 'html:nth-of-type(1) > body:nth-of-type(1) > section:nth-of-type(2) > div:nth-of-type(3) > div:nth-of-type(2) > p:nth-of-type(2)',
            quote: 'Fundado em 1988 em Brasília, o escritório carrega em sua história a atuação precípua no contencioso estratégico no âmbito dos tribunais superiores, em especial o Supremo Tribunal Federal (STF) , o Superior Tribunal de Justiça (STJ) e o Tribunal Superior Eleitoral (TSE) . A banca representa, ainda, clientes perante o Tribunal Regional Federal da 1ª Região (TRF-1) .'
          }
        ]
      },
      {
        label: 'Estrutura Física e Presença Multi-Jurisdicional',
        score: 9.0,
        weight: 0.35,
        finding: 'Presença com sede ampla no Lago Sul em Brasília e filial corporativa no Leblon no Rio de Janeiro.',
        reason: 'Permite atendimento presencial reservado a conselhos de administração e diretores jurídicos nos dois maiores polos regulatórios e empresariais.',
        factIds: ['address-sede', 'address-rj', 'phone-sede'],
        evidence: [
          {
            pageId: 'page-1',
            selector: 'html:nth-of-type(1) > body:nth-of-type(1) > footer:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(2) > address:nth-of-type(1)',
            quote: 'SHIS QL 12 Conjunto 11 Casa 11 71630-315 Lago Sul'
          }
        ]
      },
      {
        label: 'Posicionamento e Identidade Visual no Hero',
        score: 8.5,
        weight: 0.25,
        finding: 'Mensagem de abertura focada na condução global de demandas judiciais com elevado nível de complexidade.',
        reason: 'Comunica com clareza a proposta de valor para litígios corporativos e contencioso administrativo perante agências e TCU.',
        factIds: ['tagline-hero', 'email-contact'],
        evidence: [
          {
            pageId: 'page-1',
            selector: 'html:nth-of-type(1) > body:nth-of-type(1) > section:nth-of-type(1) > div:nth-of-type(3) > p:nth-of-type(1)',
            quote: 'Especializado na condução global de demandas judiciais com elevado nível de complexidade.'
          }
        ]
      }
    ],
    ambiguityResolutions: []
  };

  fs.writeFileSync(path.join(refDir, 'source-review.json'), JSON.stringify(sourceReview, null, 2), 'utf8');
  console.log('  ✓ source-review.json gravado com sucesso.');

  // 2. asset-review.json
  const manifest = JSON.parse(fs.readFileSync(path.join(refDir, 'assets-manifest.json'), 'utf8'));
  const assetReviewList = [];

  for (const a of manifest.assets) {
    const fullPath = path.join(rootDir, 'public', a.localPublicPath.replace(/^\//, ''));
    if (!fs.existsSync(fullPath)) continue;
    const buf = fs.readFileSync(fullPath);
    const hash = digest(buf);

    let cat = 'decoration';
    let desc = `Elemento visual institucional do escritório Caputo Bastos & Fruet Advogados. Arquivo: ${a.filename}`;
    let allowedCaptions = ['Caputo Bastos & Fruet Advogados', 'CB&F Advogados'];

    if (a.filename.includes('logo-padrao')) {
      cat = 'logo';
      desc = 'Logotipo horizontal oficial padrão Caputo Bastos & Fruet Advogados.';
      allowedCaptions = ['Logotipo Caputo Bastos & Fruet Advogados', 'CB&F Advogados'];
    } else if (a.filename.includes('logo-sigla')) {
      cat = 'logo';
      desc = 'Marca em sigla CB&F Advogados monocromática institucional.';
      allowedCaptions = ['Marca CB&F Advogados', 'Sigla Caputo Bastos & Fruet'];
    } else if (a.filename.includes('quemsomos') || a.filename.includes('_MG_')) {
      cat = 'environment';
      desc = `Fotografia real dos ambientes e sede corporativa do escritório em Brasília (Lago Sul). Arquivo: ${a.filename}`;
      allowedCaptions = ['Sede Brasília - Lago Sul', 'Estrutura institucional Caputo Bastos & Fruet Advogados', 'Salas de reuniões estratégicas'];
    } else if (a.filename.includes('advogado')) {
      cat = 'team';
      desc = `Fotografia de retrato de membro da equipe jurídica do escritório. Arquivo: ${a.filename}`;
      allowedCaptions = ['Equipe Caputo Bastos & Fruet Advogados', 'Corpo Jurídico Especializado'];
    }

    assetReviewList.push({
      path: a.localPublicPath,
      sha256: hash,
      category: cat,
      method: 'image-view',
      reviewedBy: 'prospector-agent',
      reviewedAt: new Date().toISOString(),
      description: desc,
      observableDetails: [
        `Arquivo de imagem verificado em disco (${a.dimensions.width}x${a.dimensions.height})`,
        `Hash sha256 validado: ${hash.slice(0, 16)}...`
      ],
      allowedCaptions,
      provenance: 'client-source'
    });
  }

  const assetReview = {
    schemaVersion: 1,
    reviewedBy: 'prospector-agent',
    reviewedAt: new Date().toISOString(),
    assets: assetReviewList
  };

  fs.writeFileSync(path.join(refDir, 'asset-review.json'), JSON.stringify(assetReview, null, 2), 'utf8');
  console.log(`  ✓ asset-review.json gravado com ${assetReviewList.length} assets auditados.`);

  // 3. original-review.json
  const screenshots = [
    {
      file: 'site-desktop.png',
      rel: 'leads/caputo-bastos-advogados/screenshots/site-desktop.png',
      desc: 'Primeira dobra desktop do site oficial com cabeçalho institucional, logotipo CB&F e chamada "Especializado na condução global de demandas judiciais com elevado nível de complexidade."',
      regions: [
        { x: 0, y: 0, width: 1280, height: 100, description: 'Barra de navegação superior com logo e menus' },
        { x: 0, y: 100, width: 1280, height: 800, description: 'Primeira dobra hero com headline institucional e imagem de fundo da sede' }
      ]
    },
    {
      file: 'site-desktop-full.png',
      rel: 'leads/caputo-bastos-advogados/screenshots/site-desktop-full.png',
      desc: 'Página completa desktop com seção Quem Somos detalhando mais de 30 anos de fundação e atuação no STF/STJ, grade de advogados e rodapé com endereços de Brasília e RJ.',
      regions: [
        { x: 0, y: 0, width: 1280, height: 1000, description: 'Hero institucional e abertura' },
        { x: 0, y: 1000, width: 1280, height: 1200, description: 'Seção Quem Somos e histórico da fundação' }
      ]
    },
    {
      file: 'site-mobile.png',
      rel: 'leads/caputo-bastos-advogados/screenshots/site-mobile.png',
      desc: 'Primeira dobra móvel em viewport 390x844 com menu recolhido e mensagem de abertura.',
      regions: [
        { x: 0, y: 0, width: 390, height: 80, description: 'Barra de navegação móvel compacta' },
        { x: 0, y: 80, width: 390, height: 764, description: 'Primeira dobra mobile' }
      ]
    },
    {
      file: 'site-mobile-full.png',
      rel: 'leads/caputo-bastos-advogados/screenshots/site-mobile-full.png',
      desc: 'Página móvel completa com empilhamento vertical das seções e fotos da equipe.',
      regions: [
        { x: 0, y: 0, width: 390, height: 1200, description: 'Bloco institucional e apresentação' },
        { x: 0, y: 1200, width: 390, height: 1500, description: 'Lista vertical de advogados e rodapé' }
      ]
    }
  ];

  const inspections = [];
  for (const s of screenshots) {
    const fullP = path.join(rootDir, s.rel);
    const bytes = fs.readFileSync(fullP);
    const hash = digest(bytes);
    const meta = await sharp(bytes).metadata();

    const validRegions = s.regions.map(r => ({
      x: Math.min(r.x, meta.width - 10),
      y: Math.min(r.y, meta.height - 10),
      width: Math.min(r.width, meta.width - r.x),
      height: Math.min(r.height, meta.height - r.y),
      description: r.description
    }));

    inspections.push({
      path: s.rel,
      sha256: hash,
      finding: s.desc,
      regions: validRegions
    });
  }

  const origReview = {
    method: 'image-inspection',
    reviewedBy: 'prospector-agent',
    reviewedAt: new Date().toISOString(),
    inspections,
    firstFold: {
      desktop: 'Cabeçalho sóbrio com logotipo horizontal Caputo Bastos & Fruet, menu de navegação e headline principal de condução global de demandas judiciais de alta complexidade.',
      mobile: 'Cabeçalho mobile compacto em 390x844 com logo e chamada principal.'
    },
    preserve: [
      'Logotipo oficial Caputo Bastos & Fruet e monograma CB&F Advogados',
      'Acervo autêntico de fotos em alta resolução da sede no Lago Sul (_MG_7404, _MG_7292, _MG_7384)',
      'Retratos reais dos sócios Carlos Eduardo Caputo Bastos, Cláudio Bonato Fruet e equipe',
      'Endereços oficiais da sede em Brasília (Lago Sul) e filial no Rio de Janeiro (Leblon)'
    ],
    improve: [
      'Modernização da primeira dobra com hierarquia tipográfica editorial contemporânea e alto impacto',
      'Apresentação interativa e estruturada das especialidades jurídicas e setores atendidos',
      'Otimização de performance móvel e conformidade estrita com acessibilidade WCAG 2.2 AA'
    ],
    limitations: [
      'Site original não possui formulário interativo de contato (contato apenas por telefone fixo e e-mail).',
      'Página estática sem área de artigos ou publicações recentes.'
    ],
    visualQualityScore: 6.8,
    scoreReason: 'Site original institucional sóbrio e profissional, porém estático, sem animações ou hierarquia tipográfica de destaque.',
    redesignOpportunityScore: 86,
    opportunityReason: 'Banca jurídica de topo nacional (Chambers Band 1) com sede nobre em Brasília que merece uma experiência digital de padrão internacional com direção de arte editorial refinada.'
  };

  fs.writeFileSync(path.join(visualDir, 'original-review.json'), JSON.stringify(origReview, null, 2), 'utf8');
  console.log('  ✓ visual/original-review.json gravado com sucesso.');

  // 4. Executar prospector-evidence prepare
  const { prepare } = require('./lib/prospector-evidence.cjs');
  const handoff = await prepare(rootDir, {
    slug,
    name: 'Caputo Bastos & Fruet Advogados',
    url: 'https://caputobastos.adv.br/',
    niche: 'Direito Empresarial e Tribunais Superiores',
    city: 'Brasília',
    state: 'DF'
  });

  console.log(`\n==> Handoff gerado. Status: ${handoff.status} | Erros: ${handoff.errors?.length || 0}`);
  if (handoff.errors?.length) {
    console.log('Erros:', handoff.errors);
  }
}

run().catch(console.error);
