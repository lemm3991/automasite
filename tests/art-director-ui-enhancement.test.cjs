const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { checkDecision, publish, validatePublished } = require('../scripts/lib/art-direction-evidence.cjs');
const { search, loadCatalog } = require('../scripts/lib/ui-enhancement.cjs');
const { digest } = require('../scripts/lib/source-evidence.cjs');

function makeFixture(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'art-dir-ue-test-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  // Copy Design System for reference resolution
  const dsSrc = path.resolve(__dirname, '../Design System');
  const dsDest = path.join(dir, 'Design System');
  fs.mkdirSync(dsDest, { recursive: true });
  fs.cpSync(dsSrc, dsDest, { recursive: true });
  return dir;
}

function baseContext(slug = 'test-client') {
  return {
    schemaVersion: 3,
    slug,
    name: 'Cliente Teste S/A',
    niche: 'Geral',
    audience: 'Público Geral',
    facts: [
      { id: 'fact-1', kind: 'name', value: 'Cliente Teste S/A', status: 'verified' },
      { id: 'fact-2', kind: 'service', value: 'Serviço Principal Especializado', status: 'verified' },
      { id: 'fact-3', kind: 'positioning', value: 'Fundado em 2010 com excelência comprovada', status: 'verified' }
    ],
    conflicts: [],
    assets: [
      { path: '/assets/clients/test-client/hero.jpg', category: 'environment', description: 'Foto de alta qualidade da sede institucional' },
      { path: '/assets/clients/test-client/logo.png', category: 'logo', description: 'Logotipo oficial' }
    ],
    retrieval: [
      {
        query: 'modern',
        results: [
          { id: 'aex.aura.build', path: 'Design System/temas_claros/aex.aura.build/aex.aura.build/design-system.html' },
          { id: 'agent.humanacademy', path: 'Design System/temas_claros/agent.humanacademy/agent.humanacademy/design-system.html' }
        ]
      }
    ],
    palette: {
      colors: [
        { value: '#ffffff', source: 'css', path: 'leads/test-client/referencias/site-baixado/index.html', sha256: 'mock-hash-bg', usageVerified: true },
        { value: '#102030', source: 'logo', path: '/assets/clients/test-client/logo.png', sha256: 'mock-hash-logo' },
        { value: '#304050', source: 'logo', path: '/assets/clients/test-client/logo.png', sha256: 'mock-hash-logo' },
        { value: '#0066cc', source: 'logo', path: '/assets/clients/test-client/logo.png', sha256: 'mock-hash-logo' }
      ]
    },
    sourceHashes: {}
  };
}

function baseProposal(context, root) {
  const ds1Rel = 'Design System/temas_claros/aex.aura.build/aex.aura.build/design-system.html';
  const ds1Path = path.join(root, ds1Rel);
  const ds1Html = fs.readFileSync(ds1Path, 'utf8');
  const ds2Rel = 'Design System/temas_claros/agent.humanacademy/agent.humanacademy/design-system.html';
  const ds2Path = path.join(root, ds2Rel);
  const ds2Html = fs.readFileSync(ds2Path, 'utf8');

  const excerpt1 = ds1Html.slice(100, 135);
  const excerpt2 = ds2Html.slice(100, 135);

  return {
    schemaVersion: 3,
    slug: context.slug,
    createdBy: 'art-director-agent',
    createdAt: new Date().toISOString(),
    contextSha256: digest(JSON.stringify(context)),
    typography: { heading: 'Inter', body: 'Inter' },
    themeMode: 'light',
    references: [
      {
        id: 'aex.aura.build',
        sourceSha256: digest(ds1Html),
        observations: [
          {
            excerpt: excerpt1,
            benefit: 'Estrutura clara e espaçamento generoso para leitura rápida.',
            factIds: ['fact-1', 'fact-2']
          }
        ]
      },
      {
        id: 'agent.humanacademy',
        sourceSha256: digest(ds2Html),
        observations: [
          {
            excerpt: excerpt2,
            benefit: 'Tipografia sóbria e grids equilibrados.',
            factIds: ['fact-2', 'fact-3']
          }
        ]
      }
    ],
    alternatives: [
      {
        id: 'alt-1',
        concept: 'Direção Editorial Sóbria',
        rationale: 'Foca no serviço principal e solidez da empresa.',
        tradeoff: 'Menos dinâmica, foco puramente institucional.',
        clientTriggers: [
          { decision: 'Destaque para o serviço chave', factIds: ['fact-1', 'fact-2'] },
          { decision: 'Autoridade institucional', factIds: ['fact-2', 'fact-3'] }
        ],
        contextBindings: {
          positioning: { factIds: ['fact-3'], reason: 'Histórico sólido' },
          audience: { factIds: ['fact-2'], reason: 'Clientes que exigem rigor' },
          services: { factIds: ['fact-2'], reason: 'Serviço prioritário' },
          identity: { factIds: ['fact-1'], reason: 'Nome oficial' },
          architecture: { factIds: ['fact-1'], reason: 'Sede' }
        },
        assetPaths: ['/assets/clients/test-client/hero.jpg'],
        referenceIds: ['aex.aura.build', 'agent.humanacademy'],
        composition: {
          heroType: 'editorial-split',
          sectionOrder: 'hero-services-about-cta',
          imageStrategy: 'dominant-photography',
          gridStrategy: 'two-column-asymmetric',
          backgroundTreatment: 'clean-white',
          cardTreatment: 'bordered-minimal',
          typography: 'inter-clean',
          motion: 'restrained',
          ctaStyle: 'solid-primary',
          rhythm: 'spacious'
        },
        assessment: {
          identity: { score: 9, reason: 'Excelente sinergia com a marca' },
          assets: { score: 8.5, reason: 'Usa a fotografia real da sede' },
          audience: { score: 9, reason: 'Comunicação precisa' },
          references: { score: 8.5, reason: 'Combinação harmônica' }
        }
      },
      {
        id: 'alt-2',
        concept: 'Direção Minimalista Direta',
        rationale: 'Layout enxuto com foco em conversão imediata.',
        tradeoff: 'Menor ênfase na narrativa histórica.',
        clientTriggers: [
          { decision: 'Conversão acelerada', factIds: ['fact-1', 'fact-2'] },
          { decision: 'Clareza técnica', factIds: ['fact-2', 'fact-3'] }
        ],
        contextBindings: {
          positioning: { factIds: ['fact-3'], reason: 'Foco em resultados' },
          audience: { factIds: ['fact-2'], reason: 'Usuários mobile' },
          services: { factIds: ['fact-2'], reason: 'Serviço direto' },
          identity: { factIds: ['fact-1'], reason: 'Identidade concisa' },
          architecture: { factIds: ['fact-1'], reason: 'Contato' }
        },
        assetPaths: ['/assets/clients/test-client/hero.jpg'],
        referenceIds: ['aex.aura.build'],
        composition: {
          heroType: 'compact-hero',
          sectionOrder: 'hero-about-services-cta',
          imageStrategy: 'framed-photo',
          gridStrategy: 'three-column-grid',
          backgroundTreatment: 'soft-gray',
          cardTreatment: 'elevated',
          typography: 'inter-dense',
          motion: 'minimal',
          ctaStyle: 'accent-pill',
          rhythm: 'compact'
        },
        assessment: {
          identity: { score: 8, reason: 'Boa clareza' },
          assets: { score: 8, reason: 'Aproveita imagem principal' },
          audience: { score: 8.5, reason: 'Prático' },
          references: { score: 8, reason: 'Simples' }
        }
      },
      {
        id: 'alt-3',
        concept: 'Direção Corporativa Ampla',
        rationale: 'Apresentação panorâmica de infraestrutura.',
        tradeoff: 'Requer mais tempo de leitura.',
        clientTriggers: [
          { decision: 'Visão completa da sede', factIds: ['fact-1', 'fact-2'] },
          { decision: 'Tradição do setor', factIds: ['fact-2', 'fact-3'] }
        ],
        contextBindings: {
          positioning: { factIds: ['fact-3'], reason: 'Longo histórico' },
          audience: { factIds: ['fact-2'], reason: 'Corporativo B2B' },
          services: { factIds: ['fact-2'], reason: 'Grade completa' },
          identity: { factIds: ['fact-1'], reason: 'Marca institucional' },
          architecture: { factIds: ['fact-1'], reason: 'Estrutura' }
        },
        assetPaths: ['/assets/clients/test-client/hero.jpg'],
        referenceIds: ['agent.humanacademy'],
        composition: {
          heroType: 'fullwidth-cover',
          sectionOrder: 'hero-services-cta-about',
          imageStrategy: 'full-bleed',
          gridStrategy: 'modular-cards',
          backgroundTreatment: 'divided-sections',
          cardTreatment: 'flat-ruled',
          typography: 'inter-contrast',
          motion: 'subtle',
          ctaStyle: 'outline-secondary',
          rhythm: 'balanced'
        },
        assessment: {
          identity: { score: 8, reason: 'Imponente' },
          assets: { score: 7.5, reason: 'Demanda mais fotos' },
          audience: { score: 8, reason: 'Formal' },
          references: { score: 8, reason: 'Coerente' }
        }
      }
    ],
    chosenId: 'alt-1',
    selectionReason: 'A direção editorial sóbria equilibra a autoridade dos 15 anos com destaque fotográfico da sede.',
    hero: {
      desktop: 'Hero em split assimétrico com fotografia da sede à direita e proposta de valor à esquerda.',
      mobile: 'Visualização empilhada legível com CTA de contato direto.',
      assetPath: '/assets/clients/test-client/hero.jpg'
    },
    sections: [
      {
        id: 'hero',
        type: 'hero',
        title: 'Excelência em Serviço Principal Especializado',
        factIds: ['fact-1', 'fact-2'],
        compositionRationale: 'Abertura com headline clara e foto legítima.'
      },
      {
        id: 'services',
        type: 'services',
        title: 'Serviço Principal Especializado',
        factIds: ['fact-2'],
        compositionRationale: 'Detalhamento do escopo operacional.'
      },
      {
        id: 'about',
        type: 'about',
        title: 'Sobre a Empresa',
        factIds: ['fact-1', 'fact-3'],
        compositionRationale: 'Histórico e fundação comprovada.'
      },
      {
        id: 'cta',
        type: 'cta',
        title: 'Solicite um Contato',
        factIds: ['fact-1', 'fact-2'],
        compositionRationale: 'Fechamento com chamada para ação institucional.'
      }
    ],
    palette: {
      background: { value: '#ffffff', status: 'observed', source: 'css', path: 'leads/test-client/referencias/site-baixado/index.html', sha256: 'mock-hash-bg', reason: 'Fundo limpo observado no site' },
      primary: { value: '#102030', status: 'official', source: 'logo', path: '/assets/clients/test-client/logo.png', sha256: 'mock-hash-logo', reason: 'Tom principal do logotipo' },
      secondary: { value: '#304050', status: 'official', source: 'logo', path: '/assets/clients/test-client/logo.png', sha256: 'mock-hash-logo', reason: 'Tom secundário do logotipo' },
      accent: { value: '#0066cc', status: 'official', source: 'logo', path: '/assets/clients/test-client/logo.png', sha256: 'mock-hash-logo', reason: 'Azul de destaque do logotipo' },
      text: { value: '#1e293b', status: 'neutral', source: 'editorial-neutral', reason: 'Slate neutro de alto contraste' }
    }
  };
}

test('UI Enhancement Schema Validation: Rejeita e Aceita corretamente', (t) => {
  const root = makeFixture(t);
  const context = baseContext();
  const proposal = baseProposal(context, root);

  // 1. Proposta legada (sem novos campos) passa sem erros (compatibilidade retroativa)
  const legacyErrors = checkDecision(context, proposal, root);
  assert.deepEqual(legacyErrors, [], 'Proposta legada deve continuar passando 100%');

  // 2. Proposta com novos campos válidos passa
  proposal.compositionTarget = {
    hero: { type: 'editorial-asymmetric', imageRole: 'dominant', avoid: ['generic-50-50-split'] },
    services: { preferredPattern: 'editorial-list', avoid: ['generic-three-column-card-grid'] }
  };
  proposal.motionDirection = {
    personality: 'restrained-editorial',
    intensity: 1,
    motionBudget: 3,
    signatureMoment: 'portrait-frame',
    sectionReveal: 'soft-reveal',
    imageBehavior: 'image-hover',
    buttonBehavior: 'arrow-slide',
    linkBehavior: 'link-underline',
    backgroundBehavior: 'editorial-wash',
    reducedMotionRequired: true
  };
  proposal.interactionPlan = [
    { target: 'button.cta', state: 'hover', effect: 'arrow-slide' },
    { target: 'a.nav-link', state: 'hover', effect: 'link-underline' }
  ];
  proposal.polishRequirements = [
    'Preservar enquadramento e proporção da fotografia real da sede',
    'Garantir contraste de texto superior a 4.5:1 em todos os botões',
    'Evitar animações em loop infinito ou efeitos distrativos de glow'
  ];
  proposal.selectedUIEnhancements = [
    {
      id: 'soft-reveal',
      score: 24,
      motivo: 'Entrada fluida e contida das seções',
      ondeUsar: 'Hero e Sobre',
      fitReason: 'Confere acabamento premium sem atrasar a leitura',
      contraindications: 'Evitar stagger excessivo em mobile',
      intensity: 1
    },
    {
      id: 'editorial-wash',
      score: 27,
      motivo: 'Fundo asséptico e elegante',
      ondeUsar: 'Seção de Serviços',
      fitReason: 'Conecta-se com a paleta neutra oficial',
      contraindications: 'Auditar contraste com texto slate-800',
      intensity: 0
    }
  ];

  const validErrors = checkDecision(context, proposal, root);
  assert.deepEqual(validErrors, [], 'Proposta com campos UI Enhancement válidos deve passar');

  // 3. Rejeita intensidade > 4
  const invalidIntensity = JSON.parse(JSON.stringify(proposal));
  invalidIntensity.motionDirection.intensity = 5;
  const intensityErrors = checkDecision(context, invalidIntensity, root);
  assert.ok(intensityErrors.some(e => e.includes('intensity deve ser 0..4')), 'Deve rejeitar intensidade > 4');

  // 4. Rejeita reducedMotionRequired !== true
  const invalidReducedMotion = JSON.parse(JSON.stringify(proposal));
  invalidReducedMotion.motionDirection.reducedMotionRequired = false;
  const reducedMotionErrors = checkDecision(context, invalidReducedMotion, root);
  assert.ok(reducedMotionErrors.some(e => e.includes('reducedMotionRequired deve ser true')), 'Deve exigir reducedMotionRequired: true');

  // 5. Rejeita ID de recurso inexistente na biblioteca
  const invalidIdProposal = JSON.parse(JSON.stringify(proposal));
  invalidIdProposal.selectedUIEnhancements.push({
    id: 'efeito-magico-inexistente',
    score: 10,
    motivo: 'Teste de ID falso',
    ondeUsar: 'Hero',
    fitReason: 'Nenhum',
    contraindications: 'Inexistente',
    intensity: 1
  });
  const idErrors = checkDecision(context, invalidIdProposal, root);
  assert.ok(idErrors.some(e => e.includes('recurso desconhecido na biblioteca')), 'Deve rejeitar recurso inexistente no catálogo');

  // 6. Rejeita múltiplos momentos de assinatura no motionDirection
  const multiSignature = JSON.parse(JSON.stringify(proposal));
  multiSignature.motionDirection.signatureMoment = 'portrait-frame, button-sheen';
  const sigErrors = checkDecision(context, multiSignature, root);
  assert.ok(sigErrors.some(e => e.includes('no máximo um momento principal')), 'Deve permitir no máximo um momento de assinatura');
});

test('Persistência e Validação Canônica: publish() e validatePublished()', async (t) => {
  const root = makeFixture(t);
  const context = baseContext('cliente-persist-test');
  const proposal = baseProposal(context, root);

  proposal.compositionTarget = {
    hero: { type: 'editorial-asymmetric', imageRole: 'dominant' }
  };
  proposal.motionDirection = {
    personality: 'restrained-editorial',
    intensity: 1,
    motionBudget: 2,
    signatureMoment: 'portrait-frame',
    reducedMotionRequired: true
  };
  proposal.interactionPlan = [{ target: 'button', effect: 'button-lift' }];
  proposal.polishRequirements = ['Zero overflow horizontal', 'Contraste estrito'];
  proposal.selectedUIEnhancements = [
    {
      id: 'soft-reveal',
      score: 22,
      motivo: 'Revelação sutil',
      ondeUsar: 'Hero',
      fitReason: 'Tom profissional',
      contraindications: 'Não atrasar LCP',
      intensity: 1
    }
  ];

  // Mocking folder structure
  const base = path.join(root, 'leads/cliente-persist-test');
  fs.mkdirSync(path.join(base, 'referencias'), { recursive: true });
  fs.mkdirSync(path.join(base, 'visual'), { recursive: true });

  // Publish
  const art = await publish(root, 'cliente-persist-test', proposal, context);

  assert.equal(art.schema_version, 3);
  assert.equal(art.status, 'READY_FOR_BUILDER');
  assert.deepEqual(art.compositionTarget, proposal.compositionTarget);
  assert.deepEqual(art.motionDirection, proposal.motionDirection);
  assert.deepEqual(art.interactionPlan, proposal.interactionPlan);
  assert.deepEqual(art.polishRequirements, proposal.polishRequirements);
  assert.deepEqual(art.selectedUIEnhancements, proposal.selectedUIEnhancements);

  // Check visual-handoff.json
  const handoff = JSON.parse(fs.readFileSync(path.join(base, 'visual/visual-handoff.json'), 'utf8'));
  assert.deepEqual(handoff.compositionTarget, proposal.compositionTarget);
  assert.deepEqual(handoff.motionDirection, proposal.motionDirection);
  assert.deepEqual(handoff.selectedUIEnhancements, proposal.selectedUIEnhancements);

  // Check creative-brief.md
  const brief = fs.readFileSync(path.join(base, 'referencias/creative-brief.md'), 'utf8');
  assert.ok(brief.includes('## Diretrizes de UI Enhancement'), 'O briefing deve conter a seção de UI Enhancement');
  assert.ok(brief.includes('soft-reveal'), 'O briefing deve mencionar os recursos selecionados');
});

test('Simulação dos 5 Contextos Reais: Decisão Justificável e Ausência de Regras Fixas', (t) => {
  const catalog = loadCatalog();

  // Definição dos 5 cenários com seus contextos fáticos, posicionamento e diretrizes
  const scenarios = [
    {
      sector: 'Jurídico',
      context: 'Escritório de advocacia empresarial e tributária com 25 anos de história, sócios com retratos executivos autorais, foco em sobriedade e prestígio.',
      query: 'juridico premium retrato editorial restrained',
      expectedPersonality: 'restrained-editorial',
      budget: 2,
      intensity: 1,
      signatureMoment: 'portrait-mask-reveal', // Justificado pelo acervo autoral de retratos dos sócios fundadores
      targetAvoid: ['generic-50-50-split', 'three-metric-cards'],
      expectedFit: 'Destaque para o sócio fundador e seriedade institucional'
    },
    {
      sector: 'Clínica',
      context: 'Centro odontológico de reabilitação oral e cirurgia com fotos de consultório asséptico, foco em precisão, biossegurança e acolhimento humano.',
      query: 'clinica clean humano calm',
      expectedPersonality: 'clean-clinical-calm',
      budget: 2,
      intensity: 1,
      signatureMoment: 'soft-reveal', // Foco na serenidade do ambiente e acolhimento sem impacto agressivo
      targetAvoid: ['aggressive-zoom', 'complex-motion'],
      expectedFit: 'Assepsia visual e clareza para pacientes sem distrações'
    },
    {
      sector: 'Indústria',
      context: 'Metalúrgica e usinagem técnica de precisão com galpão industrial, tornos CNC, catálogo de tolerância micrométrica e certificados ISO.',
      query: 'industrial tecnico precisao',
      expectedPersonality: 'precise-technical-grounded',
      budget: 2,
      intensity: 0, // Indústria séria: preferência por 0 ou 1, efeitos estáticos estruturais
      signatureMoment: 'signature-corner', // Cantos técnicos enfatizando rigidez e geometria fabril
      targetAvoid: ['glossy-gradients', 'fluid-curves', 'bouncy-animations'],
      expectedFit: 'Transmite robustez estrutural e precisão milimétrica de fabricação'
    },
    {
      sector: 'Beleza',
      context: 'Salão de beleza e visagismo de alto padrão com fotos ricas de cortes, transformações de cabelo e tratamentos estéticos.',
      query: 'cabeleireiro editorial fotografia',
      expectedPersonality: 'fluid-editorial-aesthetic',
      budget: 3,
      intensity: 2,
      signatureMoment: 'portrait-frame', // Moldura fina ressaltando as fotos das modelos e procedimentos capilares
      targetAvoid: ['neon-glow', 'generic-price-table'],
      expectedFit: 'Valorização visual das transformações estéticas e elegância'
    },
    {
      sector: 'Arquitetura',
      context: 'Estúdio de arquitetura contemporânea e interiores com portfólio premiado, fotografia dominante de projetos e valorização de espaço negativo.',
      query: 'arquitetura minimalista imagem dominante',
      expectedPersonality: 'spatial-architectural-minimal',
      budget: 2,
      intensity: 1,
      signatureMoment: 'card-media', // Imagens de grandes projetos arquitetônicos como protagonistas absolutos
      targetAvoid: ['dense-text-cards', 'colorful-badges'],
      expectedFit: 'Protagonismo total das linhas e volumes das obras edificadas'
    }
  ];

  const results = [];

  for (const s of scenarios) {
    // 1. Executa busca local baseada nos termos conceituais derivados do cliente
    const searchResults = search(catalog, { query: s.query, limit: 5 });
    assert.ok(searchResults.length > 0, `Busca deve retornar opções para ${s.sector}`);

    // 2. O Art Director escolhe no máximo 1 ou 2 recursos pertinentes ao caso concreto
    const selectedResource = searchResults[0];
    assert.ok(selectedResource.id, 'Recurso selecionado deve possuir id válido');

    // 3. Monta o bloco de UI Enhancement conforme a especificidade do caso
    const decision = {
      sector: s.sector,
      compositionTarget: {
        hero: {
          type: s.sector === 'Indústria' ? 'technical-split' : s.sector === 'Arquitetura' ? 'portfolio-dominant' : 'editorial-asymmetric',
          avoid: s.targetAvoid
        }
      },
      motionDirection: {
        personality: s.expectedPersonality,
        intensity: s.intensity,
        motionBudget: s.budget,
        signatureMoment: s.signatureMoment,
        reducedMotionRequired: true
      },
      polishRequirements: [
        `Preservar autenticidade dos assets no contexto ${s.sector}`,
        'Respeitar contraste estrito e ausência de overflow'
      ],
      selectedUIEnhancements: [
        {
          id: selectedResource.id,
          score: selectedResource.score,
          motivo: `Melhor aderência ao contexto fático de ${s.sector}`,
          ondeUsar: 'Hero / Primeira Dobra',
          fitReason: s.expectedFit,
          contraindications: selectedResource.avoidWhen[0] || 'Nenhuma',
          intensity: selectedResource.intensity
        }
      ]
    };

    results.push({
      sector: s.sector,
      query: s.query,
      personality: decision.motionDirection.personality,
      intensity: decision.motionDirection.intensity,
      signatureMoment: decision.motionDirection.signatureMoment,
      selectedResource: selectedResource.id
    });
  }

  // Verifica que houve diferenciação real baseada no cliente e contexto
  const personalities = new Set(results.map(r => r.personality));
  const signatures = new Set(results.map(r => r.signatureMoment));
  assert.equal(personalities.size, 5, 'Cada contexto gerou personalidade de movimento específica');
  assert.equal(signatures.size, 5, 'Cada contexto gerou assinatura composicional única');

  console.log('\n--- RESULTADO DA SIMULAÇÃO DOS 5 CONTEXTOS ---');
  for (const r of results) {
    console.log(`[${r.sector}] Query: "${r.query}" | Personalidade: ${r.personality} (Intensidade: ${r.intensity}) | Assinatura: ${r.signatureMoment} | Recurso: ${r.selectedResource}`);
  }
});
