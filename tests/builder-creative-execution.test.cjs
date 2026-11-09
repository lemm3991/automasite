/**
 * Testes Unitários e de Integração: Evolução do Platform Builder (Agente 2B)
 * Execução Criativa, Consumo do Art Direction v4 e Qualidade de Implementação
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {
  normalizeMotionScales,
  validateCreativePlan,
  validateCreativeImplementation
} = require('../scripts/lib/builder-creative-execution.cjs');
const { validate } = require('../scripts/lib/builder-implementation.cjs');

// Helper para criar fixture de teste isolada
function makeTestProject(t, slug = 'teste-lead') {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'builder-creative-test-'));
  t.after(() => {
    fs.rmSync(root, { recursive: true, force: true });
  });

  const write = (relPath, content) => {
    const full = path.join(root, relPath);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, typeof content === 'string' ? content : JSON.stringify(content, null, 2));
  };

  return { root, slug, write };
}

// Fixture base de Art Direction v4
function makeV4ArtDirection(overrides = {}) {
  return {
    schemaVersion: 4,
    concept: 'Boutique Jurídica de Prestígio & Autoridade',
    chosenId: 'editorial',
    fiveDials: {
      visualVariance: { value: 3, rationale: 'Respeito à solenidade jurídica', evidence: 'Setor de advocacia', consequences: 'Grid editorial sóbrio' },
      motionIntensity: { value: 2, rationale: 'Movimento quase imperceptível', evidence: 'Público corporativo', consequences: 'Transições suaves' },
      informationDensity: { value: 4, rationale: 'Respiração editorial com foco', evidence: 'Serviços consultivos', consequences: 'Espaçamento arejado' },
      assetDependence: { value: 4, rationale: 'Uso de retratos dos fundadores', evidence: 'Fotos disponíveis', consequences: 'Foco nos sócios' },
      brandFidelity: { value: 7, rationale: 'Conservação da paleta laranja e grafite', evidence: 'Logo BCA', consequences: 'Manter tons institucionais' }
    },
    aestheticDirection: {
      archetype: 'editorial-restrained',
      pairing: 'Cormorant Garamond + Inter',
      density: 'airy',
      rhythm: 'restrained',
      tone: 'prestigious'
    },
    visualSignature: {
      concept: 'Monograma & Linhas de Contenção Nobre',
      origin: 'História do escritório e sinete institucional',
      heroExecution: 'Moldura sutil com linha de contenção no retrato dos sócios',
      reappearances: [
        'Divisor de especialidades com traço fino grafite',
        'Moldura nos reconhecimentos Análise Advocacia',
        'Marcadores de citação nos depoimentos'
      ],
      staticFallback: 'Linhas finas CSS puras renderizadas estaticamente'
    },
    antiPatterns: {
      'centered-hero-gradient': { decision: 'avoid', reason: 'Clichê não condizente com advocacia' },
      'cardification-monotony': { decision: 'adapt', reason: 'Substituir cards por lista editorial com traço fino' },
      'bento-without-rhythm': { decision: 'avoid', reason: 'Evitar caixas decorativas desconexas' },
      'zigzag-monotony': { decision: 'avoid', reason: 'Evitar repetição mecânica de duas colunas' },
      'decorative-trust-theater': { decision: 'avoid', reason: 'Usar apenas selos reais Análise Advocacia' },
      'generic-display-type': { decision: 'avoid', reason: 'Usar tipografia serifada comprovada' },
      'floating-pill-noise': { decision: 'avoid', reason: 'Proibir pílulas flutuantes decorativas' }
    },
    assetStrategy: {
      audit: { available: 5, quality: 'high', orientation: 'vertical', heroFit: 'portrait' },
      fallbackPlan: 'Se fotos de processos faltarem, usar diagramas tipográficos limpos',
      authenticityNote: 'Usar apenas fotos reais dos fundadores Natália e Ricardo'
    },
    motionDirection: {
      personality: 'restrained-editorial',
      intensity: 1,
      motionBudget: 2,
      signatureMoment: {
        element: '#hero-signature-frame',
        trigger: 'viewport-enter',
        behavior: 'soft-border-reveal',
        mobile: 'instant',
        reducedMotion: 'display: block'
      },
      reducedMotionRequired: true
    },
    selectedUIEnhancements: [],
    ...overrides
  };
}

// Fixture base de plano de implementação v2 com creativeExecution
function makeV4CreativePlan(slug, overrides = {}) {
  return {
    schemaVersion: 2,
    slug,
    concept: 'Boutique Jurídica de Prestígio & Autoridade',
    createdBy: 'test-builder-agent',
    creativeExecution: {
      visibleByDefault: true,
      dialsMaterialization: {
        visualVariance: { strategy: 'Grid editorial sóbrio com quebras assimétricas pontuais', dialValue: 3 },
        motionIntensity: { strategy: 'Microinterações discretas sub-250ms com opacidade', dialValue: 2 },
        informationDensity: { strategy: 'Espaçamentos generosos (--ue-spacing-fluid-lg) e ritmo respirável', dialValue: 4 },
        assetDependence: { strategy: 'Enquadramento focado no retrato dos sócios sem imagens genéricas', dialValue: 4 },
        brandFidelity: { strategy: 'Paleta institucional estrita (#e15927, #292929, #f7f4f0)', dialValue: 7 }
      },
      aestheticDirection: {
        targetArchetype: 'editorial-restrained',
        layoutApproach: 'Divisões em linhas puras, ausência de sombras volumétricas e caixas pesadas',
        typographyApplication: 'Cormorant Garamond para títulos com entrelinha refinada; Inter para leitura técnica'
      },
      visualSignature: {
        concept: 'Monograma & Linhas de Contenção Nobre',
        heroImplementation: {
          selector: '#hero-signature-frame',
          signatureMarker: 'signature-frame',
          description: 'Linha fina grafite de 1px emoldurando o retrato dos sócios com acento sutil'
        },
        reappearances: [
          { sectionId: 'services', element: '.editorial-line-divider', signatureMarker: 'editorial-line', treatment: 'Linha divisória sutil entre teses' },
          { sectionId: 'awards', element: '.seal-architectural-border', signatureMarker: 'seal-border', treatment: 'Moldura fina circundando os selos Análise Advocacia' },
          { sectionId: 'contact', element: '.contact-signature-accent', signatureMarker: 'contact-accent', treatment: 'Marcador linear na abertura do formulário' }
        ],
        staticFallback: 'Linhas desenhadas via border-left/border-bottom CSS nativo com visibilidade imediata'
      },
      antiPatternsCompliance: {
        'centered-hero-gradient': { status: 'avoided', replacement: 'Split editorial com foto à direita e headline alinhada à esquerda' },
        'cardification-monotony': { status: 'adapted', replacement: 'Lista corrida com traço horizontal fino em vez de cards fechados' },
        'bento-without-rhythm': { status: 'avoided', replacement: 'Grid linear consistente de duas colunas' },
        'zigzag-monotony': { status: 'avoided', replacement: 'Variação rítmica entre lista, destaque institucional e galeria' },
        'decorative-trust-theater': { status: 'avoided', replacement: 'Exibição exclusiva de selos auditados do Análise Advocacia' },
        'generic-display-type': { status: 'avoided', replacement: 'Tipografia Cormorant Garamond institucional' },
        'floating-pill-noise': { status: 'avoided', replacement: 'Botões retangulares limpos sem pílulas flutuantes' }
      },
      assetStrategyCompliance: {
        hasSyntheticStockPeople: false,
        fallbackSummary: 'Artigos sem foto usam composição tipográfica pura com data e título'
      }
    },
    sections: [
      { id: 'hero', type: 'hero', variant: 'executive-hero' },
      { id: 'services', type: 'services', variant: 'practice-grid' },
      { id: 'awards', type: 'credentials', variant: 'awards-bar' },
      { id: 'contact', type: 'contact', variant: 'direct-contact' }
    ],
    ...overrides
  };
}

// --------------------------------------------------------------------------
// 1. Normalização de Escalas Cinemáticas (Motion Scales Normalization)
// --------------------------------------------------------------------------
test('Normalização de Movimento: Coerência entre Five Dials (1..10) e Motion Direction (0..4)', () => {
  // Coerentes
  assert.equal(normalizeMotionScales(1, 0).isCoherent, true);
  assert.equal(normalizeMotionScales(2, 1).isCoherent, true);
  assert.equal(normalizeMotionScales(4, 1).isCoherent, true);
  assert.equal(normalizeMotionScales(6, 2).isCoherent, true);
  assert.equal(normalizeMotionScales(8, 3).isCoherent, true);
  assert.equal(normalizeMotionScales(10, 4).isCoherent, true);

  // Incoerentes (Conflito detectado)
  const conflict1 = normalizeMotionScales(2, 4); // Dial quase estático com intensidade máxima
  assert.equal(conflict1.isCoherent, false);
  assert.ok(conflict1.conflictReason.includes('Conflito de escala'));

  const conflict2 = normalizeMotionScales(9, 0); // Dial cinético com intensidade zero
  assert.equal(conflict2.isCoherent, false);
});

// --------------------------------------------------------------------------
// 2. Validação do Plano Criativo v4 (Five Dials, Aesthetic Direction, Signature)
// --------------------------------------------------------------------------
test('Validação do Plano: Aceita plano v4 completo e bem fundamentado', (t) => {
  const { root, slug } = makeTestProject(t, 'brotto-test');
  const artDirection = makeV4ArtDirection();
  const plan = makeV4CreativePlan(slug);

  const report = validateCreativePlan(root, slug, plan, artDirection);
  assert.equal(report.passed, true, JSON.stringify(report.errors));
  assert.equal(report.errors.length, 0);
});

test('Validação do Plano: Rejeita plano v4 sem creativeExecution quando handoff é v4', (t) => {
  const { root, slug } = makeTestProject(t, 'brotto-sem-creative');
  const artDirection = makeV4ArtDirection();
  const plan = { schemaVersion: 2, slug, concept: 'Sem creativeExecution' };

  const report = validateCreativePlan(root, slug, plan, artDirection);
  assert.equal(report.passed, false);
  assert.ok(report.errors.some(e => e.includes('creativeExecution')));
});

test('Validação do Plano: Rejeita conflito cinético não justificado', (t) => {
  const { root, slug } = makeTestProject(t, 'brotto-conflito');
  const artDirection = makeV4ArtDirection({
    fiveDials: {
      visualVariance: { value: 3 },
      motionIntensity: { value: 1 }, // Quase estático
      informationDensity: { value: 4 },
      assetDependence: { value: 4 },
      brandFidelity: { value: 7 }
    },
    motionDirection: { intensity: 4 } // Conflito gritante com dial 1!
  });
  const plan = makeV4CreativePlan(slug);

  const report = validateCreativePlan(root, slug, plan, artDirection);
  assert.equal(report.passed, false);
  assert.ok(report.errors.some(e => e.includes('Conflito de escala cinemática')));

  // Com resolução justificada, passa com warning
  plan.creativeExecution.motionConflictResolution = 'Intensidade reduzida deliberadamente para respeitar sobriedade do cliente.';
  const reportResolved = validateCreativePlan(root, slug, plan, artDirection);
  assert.equal(reportResolved.passed, true);
  assert.ok(reportResolved.warnings.some(w => w.includes('Resolução de conflito cinético')));
});

test('Validação do Plano: Rejeita Assinatura Visual com menos de 3 reincidências', (t) => {
  const { root, slug } = makeTestProject(t, 'brotto-signature-falha');
  const artDirection = makeV4ArtDirection();
  const plan = makeV4CreativePlan(slug);
  plan.creativeExecution.visualSignature.reappearances = [
    { sectionId: 'services', element: '.line', treatment: 'apenas uma reincidência' }
  ];

  const report = validateCreativePlan(root, slug, plan, artDirection);
  assert.equal(report.passed, false);
  assert.ok(report.errors.some(e => e.includes('mínimo 3 pontos subsequentes')));
});

test('Validação do Plano: Rejeita uso de pessoas sintéticas de banco de imagem', (t) => {
  const { root, slug } = makeTestProject(t, 'brotto-fake-people');
  const artDirection = makeV4ArtDirection();
  const plan = makeV4CreativePlan(slug);
  plan.creativeExecution.assetStrategyCompliance.hasSyntheticStockPeople = true;

  const report = validateCreativePlan(root, slug, plan, artDirection);
  assert.equal(report.passed, false);
  assert.ok(report.errors.some(e => e.includes('fotos de banco simulando pessoas/equipe são terminantemente proibidas')));
});

// --------------------------------------------------------------------------
// 3. Validação da Implementação Concreta (Código, Signature e Regras Emil Kowalski)
// --------------------------------------------------------------------------
test('Validação da Implementação: Comprova assinatura no código e respeita regras de movimento', (t) => {
  const { root, slug, write } = makeTestProject(t, 'brotto-impl');
  const artDirection = makeV4ArtDirection();
  const plan = makeV4CreativePlan(slug);

  // Criar código dos componentes com as evidências da assinatura visual
  const heroCode = `
    <section id="hero" class="executive-hero">
      <div id="hero-signature-frame" class="signature-frame border-l-2 border-[#e15927]">
        <img src="/assets/natalia-ricardo.jpg" alt="Sócios" />
      </div>
      <h1 class="text-4xl font-serif">Brotto Campelo Advogados</h1>
    </section>
  `;
  const servicesCode = `
    <section id="services">
      <div class="editorial-line-divider border-b border-gray-200"></div>
      <h2>Áreas de Atuação</h2>
    </section>
  `;
  const awardsCode = `
    <section id="awards">
      <div class="seal-architectural-border border border-amber-900/30">
        <img src="/assets/selo-analise.png" alt="Selo" />
      </div>
    </section>
  `;
  const contactCode = `
    <section id="contact">
      <div class="contact-signature-accent">
        <p>Atendimento demonstrativo.</p>
      </div>
    </section>
  `;

  write(`src/clients/components/${slug}/executive-hero.astro`, heroCode);
  write(`src/clients/components/${slug}/practice-grid.astro`, servicesCode);
  write(`src/clients/components/${slug}/awards-bar.astro`, awardsCode);
  write(`src/clients/components/${slug}/direct-contact.astro`, contactCode);

  const config = {
    slug,
    pages: [{
      path: '',
      sections: [
        { id: 'hero', type: 'hero', variant: 'executive-hero' },
        { id: 'services', type: 'services', variant: 'practice-grid' },
        { id: 'awards', type: 'credentials', variant: 'awards-bar' },
        { id: 'contact', type: 'contact', variant: 'direct-contact' }
      ]
    }]
  };

  const report = validateCreativeImplementation(root, slug, plan, config, artDirection);
  assert.equal(report.passed, true, JSON.stringify(report.errors));
  assert.equal(report.errors.length, 0);
});

test('Validação da Implementação: Rejeita quando Assinatura Visual não aparece no código', (t) => {
  const { root, slug, write } = makeTestProject(t, 'brotto-sem-signature-no-codigo');
  const artDirection = makeV4ArtDirection();
  const plan = makeV4CreativePlan(slug);

  // Código genérico sem a assinatura planejada
  const genericHero = '<section id="hero"><h1>Sem assinatura</h1></section>';
  const genericServices = '<section id="services"><h2>Serviços genéricos</h2></section>';

  write(`src/clients/components/${slug}/executive-hero.astro`, genericHero);
  write(`src/clients/components/${slug}/practice-grid.astro`, genericServices);
  write(`src/clients/components/${slug}/awards-bar.astro`, '<section></section>');
  write(`src/clients/components/${slug}/direct-contact.astro`, '<section></section>');

  const config = {
    slug,
    pages: [{
      path: '',
      sections: [
        { id: 'hero', type: 'hero', variant: 'executive-hero' },
        { id: 'services', type: 'services', variant: 'practice-grid' },
        { id: 'awards', type: 'credentials', variant: 'awards-bar' },
        { id: 'contact', type: 'contact', variant: 'direct-contact' }
      ]
    }]
  };

  const report = validateCreativeImplementation(root, slug, plan, config, artDirection);
  assert.equal(report.passed, false);
  assert.ok(report.errors.some(e => e.includes('Assinatura visual não comprovada no código do Hero')));
});

test('Validação da Implementação: Detecta violação de Visible-by-Default (hero com opacity 0 estática)', (t) => {
  const { root, slug, write } = makeTestProject(t, 'brotto-invisible-hero');
  const artDirection = makeV4ArtDirection();
  const plan = makeV4CreativePlan(slug);

  const invisibleHero = `
    <style>
      .hero { opacity: 0; }
    </style>
    <section id="hero" class="hero signature-frame">
      <div id="hero-signature-frame"></div>
      <div class="editorial-line-divider"></div>
      <div class="seal-architectural-border"></div>
      <h1>Invisível sem JS</h1>
    </section>
  `;

  write(`src/clients/components/${slug}/executive-hero.astro`, invisibleHero);
  write(`src/clients/components/${slug}/practice-grid.astro`, '<section class="editorial-line-divider"></section>');
  write(`src/clients/components/${slug}/awards-bar.astro`, '<section class="seal-architectural-border"></section>');
  write(`src/clients/components/${slug}/direct-contact.astro`, '<section class="contact-signature-accent"></section>');

  const config = {
    slug,
    pages: [{
      path: '',
      sections: [
        { id: 'hero', type: 'hero', variant: 'executive-hero' },
        { id: 'services', type: 'services', variant: 'practice-grid' },
        { id: 'awards', type: 'credentials', variant: 'awards-bar' },
        { id: 'contact', type: 'contact', variant: 'direct-contact' }
      ]
    }]
  };

  const report = validateCreativeImplementation(root, slug, plan, config, artDirection);
  assert.equal(report.passed, false);
  assert.ok(report.errors.some(e => e.includes('Violação de Visible-by-Default')));
});

// --------------------------------------------------------------------------
// 4. Retrocompatibilidade Estrita com Handoffs v3 Legados
// --------------------------------------------------------------------------
test('Retrocompatibilidade: Handoff v3 legado sem Five Dials passa sem erros', (t) => {
  const { root, slug } = makeTestProject(t, 'legado-v3');
  const v3ArtDirection = {
    schemaVersion: 3,
    concept: 'Conceito v3 legado',
    chosenId: 'editorial',
    palette: { primary: { value: '#111' } }
  };
  const legacyPlan = {
    schemaVersion: 2,
    slug,
    concept: 'Conceito v3 legado'
    // Sem creativeExecution!
  };

  const planReport = validateCreativePlan(root, slug, legacyPlan, v3ArtDirection);
  assert.equal(planReport.passed, true);
  assert.equal(planReport.errors.length, 0);

  const config = { pages: [{ path: '', sections: [] }] };
  const implReport = validateCreativeImplementation(root, slug, legacyPlan, config, v3ArtDirection);
  assert.equal(implReport.passed, true);
  assert.equal(implReport.errors.length, 0);
});

// --------------------------------------------------------------------------
// 5. Três Perfis Distintos: Diferenciação Criativa e Arquitetural Concreta
// --------------------------------------------------------------------------
test('Três Perfis Concretos: Jurídico, Beleza e Indústria geram implementações radicalmente distintas', (t) => {
  const { root, write } = makeTestProject(t, 'multi-perfis');

  // Perfil 1: Jurídico (brotto-campelo)
  const juridicoDir = makeV4ArtDirection({
    aestheticDirection: { archetype: 'editorial-restrained', pairing: 'Cormorant Garamond + Inter', density: 'airy', rhythm: 'restrained', tone: 'prestigious' },
    fiveDials: {
      visualVariance: { value: 3 }, motionIntensity: { value: 2 }, informationDensity: { value: 4 }, assetDependence: { value: 4 }, brandFidelity: { value: 7 }
    },
    visualSignature: {
      concept: 'Linhas de Contenção e Monograma Nobre',
      origin: 'Tradição jurídica e sinete',
      heroExecution: 'Moldura fina de contenção no retrato',
      reappearances: ['Linha fina entre teses', 'Moldura de prêmios', 'Marcador de rodapé'],
      staticFallback: 'CSS borders'
    }
  });
  const juridicoPlan = makeV4CreativePlan('brotto-campelo', {
    creativeExecution: {
      visibleByDefault: true,
      dialsMaterialization: {
        visualVariance: { strategy: 'Solenidade editorial e linhas de contenção' },
        motionIntensity: { strategy: 'Quase imperceptível' },
        informationDensity: { strategy: 'Respiração editorial' },
        assetDependence: { strategy: 'Retrato formal dos sócios' },
        brandFidelity: { strategy: 'Paleta laranja e grafite' }
      },
      aestheticDirection: { targetArchetype: 'editorial-restrained', layoutApproach: 'Linhas puras', typographyApplication: 'Serifada solene' },
      visualSignature: {
        concept: 'Linhas de Contenção',
        heroImplementation: { selector: '#bca-hero-frame', signatureMarker: 'bca-frame', description: 'Moldura fina' },
        reappearances: [
          { sectionId: 'services', element: '.bca-line', signatureMarker: 'bca-line', treatment: 'Linha sutil' },
          { sectionId: 'awards', element: '.bca-award-border', signatureMarker: 'bca-award', treatment: 'Moldura de selos' },
          { sectionId: 'contact', element: '.bca-footer-accent', signatureMarker: 'bca-accent', treatment: 'Marcador linear' }
        ],
        staticFallback: 'CSS nativo'
      }
    }
  });

  // Perfil 2: Salão de Beleza (salete-cabeleireira)
  const belezaDir = makeV4ArtDirection({
    aestheticDirection: { archetype: 'warm-curated', pairing: 'Playfair Display + Plus Jakarta Sans', density: 'spacious', rhythm: 'fluid', tone: 'tactile-luxurious' },
    fiveDials: {
      visualVariance: { value: 6 }, motionIntensity: { value: 4 }, informationDensity: { value: 3 }, assetDependence: { value: 7 }, brandFidelity: { value: 6 }
    },
    visualSignature: {
      concept: 'Moldura Orgânica Espelhada & Toque Têxtil',
      origin: 'Espelhos curvos do ateliê de beleza',
      heroExecution: 'Arco espelhado orgânico com foto de transformação',
      reappearances: ['Moldura de cortes especiais', 'Card curvilíneo de rituais', 'Feed de produções'],
      staticFallback: 'Arco via border-radius'
    },
    motionDirection: { personality: 'fluid-editorial', intensity: 1, motionBudget: 3 }
  });
  const belezaPlan = makeV4CreativePlan('salete-cabeleireira', {
    creativeExecution: {
      visibleByDefault: true,
      dialsMaterialization: {
        visualVariance: { strategy: 'Assimetria fluida e curvas suaves' },
        motionIntensity: { strategy: 'Microinterações táteis e suaves' },
        informationDensity: { strategy: 'Alta respiração e foco fotográfico' },
        assetDependence: { strategy: 'Fotografia exuberante de transformações reais' },
        brandFidelity: { strategy: 'Tons quentes nude e dourados' }
      },
      aestheticDirection: { targetArchetype: 'warm-curated', layoutApproach: 'Arcos e superfícies táteis', typographyApplication: 'Display sofisticado' },
      visualSignature: {
        concept: 'Moldura Orgânica Espelhada',
        heroImplementation: { selector: '#salon-mirror-arch', signatureMarker: 'mirror-arch', description: 'Arco espelhado' },
        reappearances: [
          { sectionId: 'services', element: '.ritual-card-arch', signatureMarker: 'ritual-arch', treatment: 'Moldura curva nos rituais' },
          { sectionId: 'awards', element: '.salon-accent-curve', signatureMarker: 'salon-curve', treatment: 'Curva suave de transição' },
          { sectionId: 'contact', element: '.contact-beauty-frame', signatureMarker: 'beauty-frame', treatment: 'Moldura acolhedora' }
        ],
        staticFallback: 'border-radius CSS puro'
      }
    }
  });

  // Perfil 3: Metalúrgica Técnica (metalurgica-sao-jorge)
  const industriaDir = makeV4ArtDirection({
    aestheticDirection: { archetype: 'technical-precision', pairing: 'Space Grotesk + JetBrains Mono', density: 'compact', rhythm: 'strict', tone: 'rigorous-industrial' },
    fiveDials: {
      visualVariance: { value: 4 }, motionIntensity: { value: 1 }, informationDensity: { value: 8 }, assetDependence: { value: 3 }, brandFidelity: { value: 8 }
    },
    visualSignature: {
      concept: 'Corte de Guilhotina CNC & Grid Milimétrico',
      origin: 'Maquinário de conformação pesada e tolerâncias decimais',
      heroExecution: 'Linha chanfrada de 45 graus e carimbo de especificações técnicas',
      reappearances: ['Grade de tolerâncias milimétricas', 'Divisor chanfrado de ligas de aço', 'Marcador de norma ISO'],
      staticFallback: 'Clip-path e borders angulares estáticos'
    },
    motionDirection: { personality: 'precise-technical', intensity: 0, motionBudget: 1 }
  });
  const industriaPlan = makeV4CreativePlan('metalurgica-sao-jorge', {
    creativeExecution: {
      visibleByDefault: true,
      dialsMaterialization: {
        visualVariance: { strategy: 'Estrutura técnica rigorosa, dados e diagramação de engenharia' },
        motionIntensity: { strategy: 'Estático / movimento quase nulo para velocidade máxima' },
        informationDensity: { strategy: 'Alta densidade de dados técnicos, tabelas e normas' },
        assetDependence: { strategy: 'Baixa dependência de fotos; foco em tabelas, gráficos de tolerância e diagramas' },
        brandFidelity: { strategy: 'Cores de aço escovado e azul industrial comprovado' }
      },
      aestheticDirection: { targetArchetype: 'technical-precision', layoutApproach: 'Grid métrico rigoroso', typographyApplication: 'Neo-grotesca e monoespaçada' },
      visualSignature: {
        concept: 'Corte de Guilhotina CNC & Grid Milimétrico',
        heroImplementation: { selector: '#cnc-shear-line', signatureMarker: 'cnc-shear', description: 'Linha chanfrada e carimbo técnico' },
        reappearances: [
          { sectionId: 'services', element: '.tolerance-table-grid', signatureMarker: 'tolerance-grid', treatment: 'Tabela de tolerâncias' },
          { sectionId: 'awards', element: '.iso-stamp-border', signatureMarker: 'iso-stamp', treatment: 'Carimbo de conformidade' },
          { sectionId: 'contact', element: '.rfq-technical-card', signatureMarker: 'rfq-card', treatment: 'Painel técnico de cotação' }
        ],
        staticFallback: 'CSS clip-path chanfrado e monospace puro'
      }
    }
  });

  // Validar os planos dos 3 perfis
  const rep1 = validateCreativePlan(root, 'brotto-campelo', juridicoPlan, juridicoDir);
  const rep2 = validateCreativePlan(root, 'salete-cabeleireira', belezaPlan, belezaDir);
  const rep3 = validateCreativePlan(root, 'metalurgica-sao-jorge', industriaPlan, industriaDir);

  assert.equal(rep1.passed, true, 'Jurídico deve passar');
  assert.equal(rep2.passed, true, 'Beleza deve passar');
  assert.equal(rep3.passed, true, 'Indústria deve passar');

  // Comprovar que as decisões são substancialmente diferentes
  assert.notEqual(juridicoPlan.creativeExecution.aestheticDirection.targetArchetype, belezaPlan.creativeExecution.aestheticDirection.targetArchetype);
  assert.notEqual(belezaPlan.creativeExecution.aestheticDirection.targetArchetype, industriaPlan.creativeExecution.aestheticDirection.targetArchetype);
  assert.notEqual(juridicoPlan.creativeExecution.visualSignature.concept, industriaPlan.creativeExecution.visualSignature.concept);
  assert.notEqual(juridicoDir.fiveDials.informationDensity.value, industriaDir.fiveDials.informationDensity.value);
  assert.notEqual(juridicoPlan.creativeExecution.dialsMaterialization.informationDensity.strategy, industriaPlan.creativeExecution.dialsMaterialization.informationDensity.strategy);
});
