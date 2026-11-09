const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { checkDecision, publish, validatePublished } = require('../scripts/lib/art-direction-evidence.cjs');
const { digest } = require('../scripts/lib/source-evidence.cjs');

function makeFixture(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'art-dir-creative-test-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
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
      { path: `/assets/clients/${slug}/hero.jpg`, category: 'environment', description: 'Foto de alta qualidade da sede institucional' },
      { path: `/assets/clients/${slug}/logo.png`, category: 'logo', description: 'Logotipo oficial' }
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
        { value: '#ffffff', source: 'css', path: `leads/${slug}/referencias/site-baixado/index.html`, sha256: 'mock-hash-bg', usageVerified: true },
        { value: '#102030', source: 'logo', path: `/assets/clients/${slug}/logo.png`, sha256: 'mock-hash-logo' },
        { value: '#304050', source: 'logo', path: `/assets/clients/${slug}/logo.png`, sha256: 'mock-hash-logo' },
        { value: '#0066cc', source: 'logo', path: `/assets/clients/${slug}/logo.png`, sha256: 'mock-hash-logo' }
      ]
    },
    sourceHashes: {}
  };
}

function baseV4Proposal(context, root) {
  const ds1Rel = 'Design System/temas_claros/aex.aura.build/aex.aura.build/design-system.html';
  const ds1Path = path.join(root, ds1Rel);
  const ds1Html = fs.readFileSync(ds1Path, 'utf8');
  const ds2Rel = 'Design System/temas_claros/agent.humanacademy/agent.humanacademy/design-system.html';
  const ds2Path = path.join(root, ds2Rel);
  const ds2Html = fs.readFileSync(ds2Path, 'utf8');

  const excerpt1 = ds1Html.slice(100, 135);
  const excerpt2 = ds2Html.slice(100, 135);

  return {
    schemaVersion: 4,
    slug: context.slug,
    createdBy: 'art-director-agent',
    createdAt: new Date().toISOString(),
    contextSha256: digest(JSON.stringify(context)),
    typography: { heading: 'Plus Jakarta Sans', body: 'Inter' },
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
    fiveDials: {
      visualVariance: {
        value: 5,
        rationale: 'Equilíbrio entre estrutura corporativa familiar e identidade moderna diferenciada.',
        evidence: 'Empresa consolidada há mais de 10 anos buscando modernização sem estranheza.',
        consequences: 'Grid de 2 colunas com assimetria controlada no Hero e seções alternadas com respiro amplo.'
      },
      motionIntensity: {
        value: 2,
        rationale: 'Movimento sutil e funcional focado em clareza de leitura e microinteração.',
        evidence: 'Público corporativo B2B que prioriza rapidez de informação e estabilidade.',
        consequences: 'Revelações com opacidade gradual (200ms) e feedback tátil em botões active scale(0.97).'
      },
      informationDensity: {
        value: 6,
        rationale: 'Densidade equilibrada para apresentar portfólio de serviços sem poluição visual.',
        evidence: 'Três frentes de atuação detalhadas que exigem especificações claras.',
        consequences: 'Listas editoriais com metadados estruturados e espaçamento de 24px entre grupos.'
      },
      assetDependence: {
        value: 7,
        rationale: 'Fotografia real da sede e instalações atua como prova primária de infraestrutura.',
        evidence: [`/assets/clients/${context.slug}/hero.jpg`],
        consequences: 'Hero com enquadramento fotográfico dominante e tratamento de borda neutra 1px.'
      },
      brandFidelity: {
        value: 8,
        rationale: 'Preservação estrita das cores institucionais do logotipo e tom corporativo.',
        evidence: ['Logotipo oficial com azul marinho e cyan'],
        consequences: 'Uso de azul marinho como âncora textual e cyan reservado a foco e CTAs primários.'
      }
    },
    aestheticDirection: {
      name: 'editorial-catalogue',
      concept: 'Catálogo Editorial Corporativo com Prova de Infraestrutura',
      rationale: 'Apresenta a solidez de 10 anos de mercado através de uma narrativa de catálogo contemporâneo.',
      designSystemFit: 'Combina a sobriedade tipográfica de agent.humanacademy com os respiros amplos de aex.aura.build.'
    },
    visualSignature: {
      concept: 'Moldura arquitetônica de entrada com linha de precisão',
      origin: 'Geometria da fachada da sede corporativa e ângulos retos do logotipo oficial.',
      heroExecution: 'Imagem principal da sede contida em máscara assimétrica com chanfro técnico sutil.',
      reappearances: ['Rodapé com linha de precisão sutil', 'Divisores de seções com terminal chanfrado', 'Borda de cards técnicos'],
      staticFallback: 'Máscara estática com borda de 1px em oklch neutro, 100% visível sem JavaScript.'
    },
    antiPatterns: [
      {
        pattern: 'centered-hero-gradient',
        decision: 'avoid',
        rationale: 'Hero com foto real e split assimétrico tem maior autoridade que gradiente genérico.'
      },
      {
        pattern: 'cardification-monotony',
        decision: 'avoid',
        rationale: 'Serviços apresentados em lista editorial com tipografia e espaçamento em vez de caixas repetitivas.'
      },
      {
        pattern: 'three-column-grid',
        decision: 'deliberate_use',
        rationale: 'Três pilares fundamentais de serviços demandam comparação direta e simétrica nesta seção.'
      }
    ],
    assetStrategy: {
      availableAudit: ['Logo PNG de alta resolução', 'Fotografia panorâmica da sede'],
      fallbackPlan: 'Caso fotografias adicionais faltem, usar composições tipográficas em Plus Jakarta Sans sobre fundos neutros.'
    },
    implementationRules: [
      'Garantir visible-by-default em todos os elementos',
      'Manter escala de botões em :active scale(0.97)',
      'Não aplicar cardificação onde linhas e tipografia cumprem a hierarquia'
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
        assetPaths: [`/assets/clients/${context.slug}/hero.jpg`],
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
        assetPaths: [`/assets/clients/${context.slug}/hero.jpg`],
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
        assetPaths: [`/assets/clients/${context.slug}/hero.jpg`],
        referenceIds: ['agent.humanacademy'],
        composition: {
          heroType: 'fullwidth-cover',
          sectionOrder: 'hero-services-cta-about',
          imageStrategy: 'full-bleed',
          gridStrategy: 'modular-cards',
          backgroundTreatment: 'divided-sections',
          cardTreatment: 'glass-panel',
          typography: 'inter-wide',
          motion: 'staggered',
          ctaStyle: 'outline-secondary',
          rhythm: 'grand'
        },
        assessment: {
          identity: { score: 8, reason: 'Forte presença' },
          assets: { score: 9, reason: 'Destaca instalações' },
          audience: { score: 7.5, reason: 'Mais denso' },
          references: { score: 8, reason: 'Elegante' }
        }
      }
    ],
    chosenId: 'alt-1',
    selectionReason: 'A Direção Editorial Sóbria equilibra autoridade institucional, fotos autênticas da sede e clareza nos serviços.',
    hero: {
      desktop: 'Split editorial 60/40 com tipografia hierárquica à esquerda e foto da sede emoldurada à direita.',
      mobile: 'Layout empilhado priorizando título principal, credencial de 10 anos e CTA de contato visível.',
      assetPath: `/assets/clients/${context.slug}/hero.jpg`
    },
    sections: [
      {
        id: 'sec-hero',
        title: 'Apresentação Institucional',
        compositionRationale: 'Estabelece credibilidade imediata com a sede real e proposta de valor.',
        factIds: ['fact-1', 'fact-3']
      },
      {
        id: 'sec-services',
        title: 'Serviços Especializados',
        compositionRationale: 'Lista editorial com metadados para facilitar escaneabilidade sem sobrecarga de cards.',
        factIds: ['fact-2']
      },
      {
        id: 'sec-cta',
        title: 'Contato e Localização',
        compositionRationale: 'Canal de atendimento direto para conversão de leads corporativos.',
        factIds: ['fact-1']
      }
    ],
    palette: {
      background: { value: '#ffffff', status: 'observed', source: 'css', path: `leads/${context.slug}/referencias/site-baixado/index.html`, sha256: 'mock-hash-bg', reason: 'Fundo limpo observado no site' },
      primary: { value: '#102030', status: 'official', source: 'logo', path: `/assets/clients/${context.slug}/logo.png`, sha256: 'mock-hash-logo', reason: 'Tom principal do logotipo' },
      secondary: { value: '#304050', status: 'official', source: 'logo', path: `/assets/clients/${context.slug}/logo.png`, sha256: 'mock-hash-logo', reason: 'Tom secundário do logotipo' },
      accent: { value: '#0066cc', status: 'official', source: 'logo', path: `/assets/clients/${context.slug}/logo.png`, sha256: 'mock-hash-logo', reason: 'Azul de destaque do logotipo' },
      text: { value: '#1e293b', status: 'neutral', source: 'editorial-neutral', reason: 'Slate neutro de alto contraste' }
    }
  };
}

test('Five Dials: Validação de presença, limites e coerência', (t) => {
  const root = makeFixture(t);
  const context = baseContext('test-dials');
  const valid = baseV4Proposal(context, root);

  // 1. Proposta válida deve passar sem erros
  const errsValid = checkDecision(context, valid, root);
  assert.equal(errsValid.length, 0, 'Proposta com Five Dials válidos deve passar: ' + errsValid.join(', '));

  // 2. Dial com valor fora do intervalo (ex: 11)
  const invalidValue = JSON.parse(JSON.stringify(valid));
  invalidValue.fiveDials.visualVariance.value = 11;
  const errsVal = checkDecision(context, invalidValue, root);
  assert.ok(errsVal.some(e => e.includes('deve ser um inteiro entre 1 e 10')), 'Deve rejeitar valor 11');

  // 3. Dial com rationale vazia
  const emptyRationale = JSON.parse(JSON.stringify(valid));
  emptyRationale.fiveDials.informationDensity.rationale = '   ';
  const errsRat = checkDecision(context, emptyRationale, root);
  assert.ok(errsRat.some(e => e.includes('sem justificativa/rationale detalhada')), 'Deve rejeitar justificativa vazia');

  // 4. Dial ausente no schema v4
  const missingDial = JSON.parse(JSON.stringify(valid));
  delete missingDial.fiveDials.brandFidelity;
  const errsMiss = checkDecision(context, missingDial, root);
  assert.ok(errsMiss.some(e => e.includes('Dial brandFidelity ausente')), 'Deve acusar ausência de dial');

  // 5. Incoerência de motion: motionIntensity > 4 sem motionDirection adequado
  const incoherentMotion = JSON.parse(JSON.stringify(valid));
  incoherentMotion.fiveDials.motionIntensity.value = 7;
  const errsMotion = checkDecision(context, incoherentMotion, root);
  assert.ok(errsMotion.some(e => e.includes('motionIntensity > 4 exige motionDirection compatível')), 'Deve exigir motionDirection compatível para intensidade alta');
});

test('Aesthetic Direction e Visual Signature: Validação estrutural', (t) => {
  const root = makeFixture(t);
  const context = baseContext('test-direction');
  const valid = baseV4Proposal(context, root);

  // 1. Falta de aestheticDirection em v4
  const noDir = JSON.parse(JSON.stringify(valid));
  delete noDir.aestheticDirection;
  const errsDir = checkDecision(context, noDir, root);
  assert.ok(errsDir.some(e => e.includes('aestheticDirection obrigatório')), 'Deve exigir aestheticDirection no v4');

  // 2. Falta de visualSignature em v4
  const noSig = JSON.parse(JSON.stringify(valid));
  delete noSig.visualSignature;
  const errsSig = checkDecision(context, noSig, root);
  assert.ok(errsSig.some(e => e.includes('visualSignature obrigatório')), 'Deve exigir visualSignature no v4');

  // 3. Assinatura sem ancoragem factual na empresa
  const noOrigin = JSON.parse(JSON.stringify(valid));
  noOrigin.visualSignature.origin = '';
  const errsOrig = checkDecision(context, noOrigin, root);
  assert.ok(errsOrig.some(e => e.includes('visualSignature.origin ausente')), 'Deve exigir ancoragem factual na empresa');

  // 4. Assinatura sem fallback estático
  const noFallback = JSON.parse(JSON.stringify(valid));
  noFallback.visualSignature.staticFallback = '';
  const errsFall = checkDecision(context, noFallback, root);
  assert.ok(errsFall.some(e => e.includes('visualSignature.staticFallback ausente')), 'Deve exigir fallback estático completo');
});

test('Anti-Patterns: Decisões fundamentadas vs clichês acríticos', (t) => {
  const root = makeFixture(t);
  const context = baseContext('test-antipatterns');
  const valid = baseV4Proposal(context, root);

  // 1. Decisão inválida
  const invalidDec = JSON.parse(JSON.stringify(valid));
  invalidDec.antiPatterns[0].decision = 'ignorar';
  const errsDec = checkDecision(context, invalidDec, root);
  assert.ok(errsDec.some(e => e.includes('decisão inválida')), 'Deve rejeitar decisão fora de avoid|adapt|deliberate_use');

  // 2. deliberate_use sem justificativa
  const emptyDeliberate = JSON.parse(JSON.stringify(valid));
  emptyDeliberate.antiPatterns[2].rationale = '';
  const errsDelib = checkDecision(context, emptyDeliberate, root);
  assert.ok(errsDelib.some(e => e.includes('deliberate_use exige justificativa')), 'deliberate_use sem justificativa deve ser rejeitado');
});

test('Estratégia de Assets: Preserva verdade e adapta em cenários restritos', (t) => {
  const root = makeFixture(t);

  // Cenário: Empresa sem fotos reais (apenas logotipo)
  const noPhotosContext = baseContext('test-no-photos');
  noPhotosContext.assets = [
    { path: '/assets/clients/test-no-photos/logo.png', category: 'logo', description: 'Logotipo oficial' }
  ];
  // Atualizar hash de assets para evitar falso erro de verificação
  const valid = baseV4Proposal(noPhotosContext, root);
  valid.hero.assetPath = null;
  valid.hero.noPhotoReason = 'Composição puramente tipográfica sobre fundo nobre de alto contraste devido à ausência de fotografias autênticas.';
  valid.alternatives.forEach(alt => {
    alt.assetPaths = [];
    alt.noPhotoReason = 'Composição editorial geométrica sem fotografias de estoque.';
  });
  valid.fiveDials.assetDependence.value = 2; // Baixa dependência de ativos
  valid.assetStrategy = {
    availableAudit: ['Logotipo oficial vetorizado'],
    fallbackPlan: 'Composição puramente tipográfica em Plus Jakarta Sans com monograma geométrico derivado do logo.'
  };

  const errs = checkDecision(noPhotosContext, valid, root);
  assert.equal(errs.length, 0, 'Cenário sem fotos com fallback tipográfico explícito deve passar: ' + errs.join(', '));
});

test('Diversidade Criativa Real: 3 Segmentos Concretos (Jurídico, Beleza, Indústria)', async (t) => {
  const root = makeFixture(t);

  // 1. Perfil Jurídico: Brotto Campelo Advogados
  const jurContext = baseContext('juridico-lead');
  jurContext.name = 'Brotto Campelo Advogados';
  jurContext.niche = 'Advocacia Tributária e Empresarial';
  const jurProposal = baseV4Proposal(jurContext, root);
  jurProposal.fiveDials = {
    visualVariance: { value: 3, rationale: 'Solidez e sobriedade institucional para clientes corporativos de alto patrimônio.', evidence: 'OAB e foco em direito tributário complexo.', consequences: 'Grid editorial estável com colunas clássicas e serifas.' },
    motionIntensity: { value: 1, rationale: 'Movimento contido; seriedade jurídica sem efeitos lúdicos.', evidence: 'Clientes B2B em litígios tributários.', consequences: 'Apenas transições de opacidade e foco nítido em links.' },
    informationDensity: { value: 8, rationale: 'Alta densidade de especialidades, teses jurídicas e artigos.', evidence: 'Vasta gama de artigos e áreas do direito.', consequences: 'Listas tipográficas categorizadas e tabelas informativas limpas.' },
    assetDependence: { value: 5, rationale: 'Fotos sóbrias dos sócios fundadores atuam como âncoras de credibilidade.', evidence: [`/assets/clients/${jurContext.slug}/hero.jpg`], consequences: 'Retratos com iluminação suave em enquadramento editorial fechado.' },
    brandFidelity: { value: 9, rationale: 'Manutenção rigorosa das cores originais e tradição da banca.', evidence: ['Identidade formal com azul marinho e bronze'], consequences: 'Cores primárias escuras e toques mínimos de bronze.' }
  };
  jurProposal.aestheticDirection = {
    name: 'editorial-catalogue',
    concept: 'Banca Jurídica Editorial com Rigor Documental',
    rationale: 'Traduz a precisão do contencioso tributário em uma estrutura formal de catálogo nobre.',
    designSystemFit: 'Alinhado a agent.humanacademy e temas de alta erudição tipográfica.'
  };
  jurProposal.visualSignature = {
    concept: 'Selo de tradição documental e linha de assinatura',
    origin: 'Carimbo de registro da OAB e monograma formal da família fundadora.',
    heroExecution: 'Linha fina vertical de divisão com numeração clássica e brasão em baixo relevo visual.',
    reappearances: ['Marca d’água discreta no rodapé', 'Divisores de teses jurídicas'],
    staticFallback: 'Linha estática contínua com brasão SVG estático de alta fidelidade.'
  };

  // 2. Perfil Beleza: Salete Cabeleireira
  const belContext = baseContext('beleza-lead');
  belContext.name = 'Salete Cabeleireira & Estética';
  belContext.niche = 'Salão de Beleza e Estética Capilar';
  const belProposal = baseV4Proposal(belContext, root);
  belProposal.fiveDials = {
    visualVariance: { value: 7, rationale: 'Linguagem fluida e contemporânea para evidenciar estilo e moda.', evidence: '58 anos de tradição em penteados e coloração artística.', consequences: 'Layouts assimétricos com sobreposições suaves e espaço negativo generoso.' },
    motionIntensity: { value: 3, rationale: 'Transições suaves sugerindo fluidez, brilho e movimento capilar.', evidence: 'Imagens de mechas, cortes e transformações.', consequences: 'Revelações suaves tipo soft-reveal e microinterações táteis nos CTAs de WhatsApp.' },
    informationDensity: { value: 4, rationale: 'Apresentação visual espaçosa focada na experiência e bem-estar.', evidence: 'Serviços de Dia da Noiva e estética de luxo.', consequences: 'Grandes fotos de resultado, textos curtos e respiração ampla.' },
    assetDependence: { value: 9, rationale: 'O serviço capilar é avaliado 100% pelo resultado visual das fotos reais.', evidence: [`/assets/clients/${belContext.slug}/hero.jpg`], consequences: 'Hero com foto dominante em tela cheia e galeria de transformações.' },
    brandFidelity: { value: 7, rationale: 'Evolução moderna preservando a assinatura histórica do logo Salete.', evidence: ['Logo histórico caligráfico'], consequences: 'Tipografia serifada nobre no display e paleta bordô/rubi suave.' }
  };
  belProposal.aestheticDirection = {
    name: 'material-calm',
    concept: 'Atelier de Beleza Contemporânea e Cuidado Orgânico',
    rationale: 'Destaca a tradição e o toque humano acolhedor de um salão premium.',
    designSystemFit: 'Sinergia com temas de iluminação difusa e texturas acetinadas.'
  };
  belProposal.visualSignature = {
    concept: 'Moldura fluida em arco suave inspirada em espelhos de camarim',
    origin: 'Estações de atendimento e espelhos orgânicos do salão físico.',
    heroExecution: 'Retrato do trabalho capilar contido em máscara de arco elegante com contorno de luz suave.',
    reappearances: ['Borda das fotos da galeria', 'Card de destaque dos tratamentos de noiva'],
    staticFallback: 'Contorno de 1px com sombra difusa estática, sem animação.'
  };

  // 3. Perfil Indústria: Metalúrgica São Jorge
  const indContext = baseContext('industria-lead');
  indContext.name = 'Metalúrgica São Jorge';
  indContext.niche = 'Usinagem de Precisão e Caldeiraria';
  const indProposal = baseV4Proposal(indContext, root);
  indProposal.fiveDials = {
    visualVariance: { value: 4, rationale: 'Comunicação direta, prática e ancorada em capacidade técnica fabril.', evidence: 'Parque fabril com tornos CNC e certificações industriais.', consequences: 'Grid ortogonal rigoroso, cantos funcionais e tipografia mono em dados técnicos.' },
    motionIntensity: { value: 1, rationale: 'Movimento contido ao essencial; foco total em velocidade e precisão.', evidence: 'Compradores industriais e engenheiros em busca de catálogo de peças.', consequences: 'Página estática com render instantâneo de tabelas e especificações.' },
    informationDensity: { value: 8, rationale: 'Exibição densa de especificações técnicas, tolerâncias e materiais.', evidence: 'Lista de ligas metálicas, acabamentos e capacidades de carga.', consequences: 'Tabelas comparativas detalhadas e listas de máquinas disponíveis.' },
    assetDependence: { value: 7, rationale: 'Fotos de maquinário pesado e peças usinadas comprovam capacidade real.', evidence: [`/assets/clients/${indContext.slug}/hero.jpg`], consequences: 'Destaque para fotos reais de usinagem e certificados de medição.' },
    brandFidelity: { value: 6, rationale: 'Modernização da identidade fabril mantendo o azul e aço industriais.', evidence: ['Logotipo técnico e histórico de fornecimento'], consequences: 'Superfícies em aço escovado e contraste funcional de alta legibilidade.' }
  };
  indProposal.aestheticDirection = {
    name: 'process-filter',
    concept: 'Engenharia de Precisão e Infraestrutura Industrial',
    rationale: 'Posiciona a empresa como parceira técnica de tolerância zero a falhas.',
    designSystemFit: 'Combina perfeitamente com temas de documentação técnica e contraste industrial.'
  };
  indProposal.visualSignature = {
    concept: 'Chanfro técnico de usinagem (corner-notch) com coordenada dimensional',
    origin: 'Biselamento de peças mecânicas e chanfros de barras de aço usinadas na fábrica.',
    heroExecution: 'Painel do hero com canto superior recortado em 45 graus e carimbo de tolerância técnica.',
    reappearances: ['Cantos das tabelas de capacidade', 'Botão de cotação com chanfro usinado', 'Rodapé técnico'],
    staticFallback: 'Corte CSS clip-path estático instantâneo sem cálculo de script.'
  };

  // Validar os 3 perfis
  const jurErrs = checkDecision(jurContext, jurProposal, root);
  assert.equal(jurErrs.length, 0, 'Perfil Jurídico deve passar: ' + jurErrs.join(', '));
  const belErrs = checkDecision(belContext, belProposal, root);
  assert.equal(belErrs.length, 0, 'Perfil Beleza deve passar: ' + belErrs.join(', '));
  const indErrs = checkDecision(indContext, indProposal, root);
  assert.equal(indErrs.length, 0, 'Perfil Indústria deve passar: ' + indErrs.join(', '));

  // Assegurar diferenciação concreta
  assert.notEqual(jurProposal.fiveDials.motionIntensity.value, belProposal.fiveDials.motionIntensity.value, 'Motion intensity deve ser diferente entre jurídico e beleza');
  assert.notEqual(jurProposal.aestheticDirection.name, indProposal.aestheticDirection.name, 'Direção estética deve ser diferente entre jurídico e indústria');
  assert.notEqual(belProposal.visualSignature.origin, indProposal.visualSignature.origin, 'Origem da assinatura deve ser única por empresa');
});

test('Persistência e Validação Canônica do Handoff Rico v4', async (t) => {
  const root = makeFixture(t);
  const slug = 'cliente-handoff-v4';
  const context = baseContext(slug);
  const proposal = baseV4Proposal(context, root);

  // Criar estrutura de diretórios para simular o lead
  const leadDir = path.join(root, `leads/${slug}`);
  fs.mkdirSync(path.join(leadDir, 'referencias'), { recursive: true });
  fs.mkdirSync(path.join(leadDir, 'visual'), { recursive: true });
  fs.writeFileSync(path.join(leadDir, 'referencias/creative-decision.json'), JSON.stringify(proposal, null, 2));
  fs.writeFileSync(path.join(leadDir, 'referencias/source-review.json'), JSON.stringify({ facts: context.facts }, null, 2));
  fs.writeFileSync(path.join(leadDir, 'referencias/design-context.json'), JSON.stringify(context, null, 2));

  // Executar publish
  const publishedArt = await publish(root, slug, proposal, context);
  assert.equal(publishedArt.schema_version, 4, 'Handoff deve ser publicado na schema_version 4');
  assert.ok(publishedArt.fiveDials, 'art-direction.json deve conter fiveDials');
  assert.ok(publishedArt.aestheticDirection, 'art-direction.json deve conter aestheticDirection');
  assert.ok(publishedArt.visualSignature, 'art-direction.json deve conter visualSignature');
  assert.ok(publishedArt.antiPatterns, 'art-direction.json deve conter antiPatterns');
  assert.ok(publishedArt.assetStrategy, 'art-direction.json deve conter assetStrategy');

  // Validar arquivos gerados
  const creativeBrief = fs.readFileSync(path.join(leadDir, 'referencias/creative-brief.md'), 'utf8');
  assert.ok(creativeBrief.includes('## Calibração (Five Dials)'), 'creative-brief.md deve conter Five Dials');
  assert.ok(creativeBrief.includes('## Direção Estética Autoral'), 'creative-brief.md deve conter Direção Estética');
  assert.ok(creativeBrief.includes('## Assinatura Visual'), 'creative-brief.md deve conter Assinatura Visual');

  const visualHandoff = JSON.parse(fs.readFileSync(path.join(leadDir, 'visual/visual-handoff.json'), 'utf8'));
  assert.ok(visualHandoff.fiveDials, 'visual-handoff.json deve espelhar fiveDials');
  assert.ok(visualHandoff.visualSignature, 'visual-handoff.json deve espelhar visualSignature');

  // Executar validatePublished
  const valResult = validatePublished(root, slug);
  assert.equal(valResult.passed, true, 'validatePublished deve aprovar o handoff publicado: ' + valResult.errors.join(', '));
});

test('Retrocompatibilidade Estrita: Proposta v3 sem Five Dials continua passando', (t) => {
  const root = makeFixture(t);
  const context = baseContext('cliente-legado-v3');
  const proposalV3 = baseV4Proposal(context, root);
  proposalV3.schemaVersion = 3;
  delete proposalV3.fiveDials;
  delete proposalV3.aestheticDirection;
  delete proposalV3.visualSignature;
  delete proposalV3.antiPatterns;
  delete proposalV3.assetStrategy;
  delete proposalV3.implementationRules;

  const errs = checkDecision(context, proposalV3, root);
  assert.equal(errs.length, 0, 'Handoff legado v3 deve continuar passando sem erro: ' + errs.join(', '));
});
