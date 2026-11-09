const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const {
  validateUIEnhancementPlan,
  validateUIEnhancementImplementation,
  getCatalog
} = require('../scripts/lib/builder-ui-enhancement.cjs');

function makeTempProject(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'builder-ue-test-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));

  // Copiar Design System para resolução de caminhos
  const dsSrc = path.resolve(__dirname, '../Design System');
  const dsDest = path.join(dir, 'Design System');
  fs.mkdirSync(dsDest, { recursive: true });
  fs.cpSync(dsSrc, dsDest, { recursive: true });

  return dir;
}

test('Tokens e catálogo de UI Enhancement existem e definem reduced-motion', (t) => {
  const root = path.resolve(__dirname, '..');
  const catalog = getCatalog(root);
  assert.ok(catalog, 'Catálogo catalog.json deve existir e ser carregado');
  assert.ok(Array.isArray(catalog.entries) && catalog.entries.length >= 30, 'Catálogo deve conter as receitas');

  // Verificar existência de tokens essenciais
  const tokensDir = path.resolve(root, 'Design System/UI Enhancement/tokens');
  assert.ok(fs.existsSync(tokensDir), 'Diretório de tokens deve existir');
  for (const tokenFile of ['motion.css', 'fluid-spacing.css', 'fluid-type.css', 'radii.css', 'shadows.css', 'surfaces.css']) {
    const full = path.join(tokensDir, tokenFile);
    assert.ok(fs.existsSync(full), `Arquivo de token ${tokenFile} deve existir`);
    const content = fs.readFileSync(full, 'utf8');
    assert.ok(content.includes('--ue-'), `Arquivo ${tokenFile} deve conter tokens prefixados com --ue-`);
  }

  // Verificar suporte obrigatório a prefers-reduced-motion em motion.css
  const motionCss = fs.readFileSync(path.join(tokensDir, 'motion.css'), 'utf8');
  assert.ok(motionCss.includes('@media (prefers-reduced-motion: reduce)'), 'motion.css deve conter bloco de prefers-reduced-motion');
  assert.ok(motionCss.includes('--ue-duration-fast: 0ms'), 'motion.css deve zerar durações sob reduced-motion');
});

test('Validação do Plano: Resource path existe e validação de caminhos locais', (t) => {
  const root = makeTempProject(t);
  const slug = 'cliente-teste';

  const validPlan = {
    schemaVersion: 2,
    slug,
    concept: 'Conceito teste',
    uiEnhancements: {
      planned: [
        {
          id: 'soft-reveal',
          targetSection: 'hero',
          selector: '.hero-heading',
          affectedComponent: 'src/clients/components/cliente-teste/hero.astro',
          implementationPath: 'Design System/UI Enhancement/motion/reveal/soft-reveal/style.css',
          intensity: 1,
          mobileFallback: 'static-visible',
          reducedMotion: 'instant-display',
          performanceCost: 'low'
        }
      ],
      motionBudget: 2,
      signatureMoment: {
        element: '.hero-heading',
        trigger: 'viewport-enter',
        behavior: 'soft-opacity-settle',
        mobile: 'instant',
        reducedMotion: 'opacity: 1'
      }
    }
  };

  const report = validateUIEnhancementPlan(root, slug, validPlan, null);
  assert.equal(report.passed, true, 'Plano válido deve passar');

  // Teste de caminho inexistente
  const invalidPathPlan = JSON.parse(JSON.stringify(validPlan));
  invalidPathPlan.uiEnhancements.planned[0].implementationPath = 'Design System/UI Enhancement/caminho/falso/nao-existe.css';
  const invalidPathReport = validateUIEnhancementPlan(root, slug, invalidPathPlan, null);
  assert.equal(invalidPathReport.passed, false);
  assert.ok(invalidPathReport.errors.some(e => e.includes('Caminho de implementação não existe localmente')));
});

test('Validação do Plano: Motion budget não pode ser extrapolado', (t) => {
  const root = makeTempProject(t);
  const slug = 'cliente-budget';

  const plan = {
    schemaVersion: 2,
    slug,
    concept: 'Conceito teste',
    uiEnhancements: {
      planned: [
        {
          id: 'soft-reveal',
          targetSection: 'hero',
          selector: '.hero-heading',
          affectedComponent: 'src/clients/components/cliente-budget/hero.astro',
          implementationPath: 'Design System/UI Enhancement/motion/reveal/soft-reveal/style.css',
          intensity: 2,
          mobileFallback: 'static-visible',
          reducedMotion: 'instant-display',
          performanceCost: 'low'
        },
        {
          id: 'image-settle',
          targetSection: 'services',
          selector: '.service-card',
          affectedComponent: 'src/clients/components/cliente-budget/services.astro',
          implementationPath: 'Design System/UI Enhancement/motion/image/image-settle/style.css',
          intensity: 2,
          mobileFallback: 'static-visible',
          reducedMotion: 'instant-display',
          performanceCost: 'low'
        }
      ],
      motionBudget: 2 // Budget é 2, mas soma das intensidades planejadas é 4!
    }
  };

  const artDirection = {
    motionDirection: { motionBudget: 2 }
  };

  const report = validateUIEnhancementPlan(root, slug, plan, artDirection);
  assert.equal(report.passed, false);
  assert.ok(report.errors.some(e => e.includes('Orçamento de movimento extrapolado')));
});

test('Validação do Plano: Recurso HIGH exige justificativa técnica', (t) => {
  const root = makeTempProject(t);
  const slug = 'cliente-high-cost';

  const plan = {
    schemaVersion: 2,
    slug,
    concept: 'Conceito teste',
    uiEnhancements: {
      planned: [
        {
          id: 'portrait-mask-reveal',
          targetSection: 'hero',
          selector: '.hero-mask',
          affectedComponent: 'src/clients/components/cliente-high-cost/hero.astro',
          implementationPath: 'Design System/UI Enhancement/hero/signature-effects/portrait-mask-reveal/style.css',
          intensity: 2,
          mobileFallback: 'static-bounds',
          reducedMotion: 'clip-path-none',
          performanceCost: 'high',
          justification: '' // Faltando justificativa para custo high!
        }
      ],
      motionBudget: 4
    }
  };

  const report = validateUIEnhancementPlan(root, slug, plan, null);
  assert.equal(report.passed, false);
  assert.ok(report.errors.some(e => e.includes('performanceCost HIGH exige justificativa')));

  // Com justificativa técnica, deve passar:
  plan.uiEnhancements.planned[0].justification = 'Retrato autoral único do sócio fundador de grande impacto comercial na 1ª dobra.';
  const reportWithJustification = validateUIEnhancementPlan(root, slug, plan, null);
  assert.equal(reportWithJustification.passed, true);
});

test('Validação da Implementação: Recursos declarados devem aparecer no código real', (t) => {
  const root = makeTempProject(t);
  const slug = 'cliente-impl-test';

  const base = path.join(root, `leads/${slug}`);
  fs.mkdirSync(path.join(base, 'redesign'), { recursive: true });

  const plan = {
    schemaVersion: 2,
    slug,
    uiEnhancements: {
      planned: [
        { id: 'soft-reveal', intensity: 1, performanceCost: 'low' }
      ]
    }
  };

  // 1. Criar componente com código real contendo o seletor / recurso
  const compDir = path.join(root, `src/clients/components/${slug}`);
  fs.mkdirSync(compDir, { recursive: true });
  fs.writeFileSync(path.join(compDir, 'HeroCustom.astro'), '<section class="ue-scope hero-container"><h1 class="hero-soft-reveal">Título</h1></section>');

  const config = {
    slug,
    pages: [{ path: '', sections: [{ type: 'hero', variant: 'HeroCustom' }] }]
  };

  // Evidência declarando 'soft-reveal'
  const evidenceFile = path.join(base, 'redesign/ui-enhancement-evidence.json');
  const validEvidence = {
    schemaVersion: 1,
    slug,
    plannedResources: ['soft-reveal'],
    appliedResources: [
      {
        id: 'soft-reveal',
        selector: '.hero-soft-reveal',
        renderedEvidence: 'Classe .hero-soft-reveal presente no componente',
        intensity: 1,
        mobileSafe: true,
        reducedMotion: true,
        performanceCost: 'low'
      }
    ],
    omittedResources: [],
    affectedElements: ['.hero-soft-reveal'],
    totalIntensity: 1,
    mobileSafe: true,
    reducedMotion: true,
    performanceCost: 'low'
  };

  fs.writeFileSync(evidenceFile, JSON.stringify(validEvidence, null, 2));

  const report = validateUIEnhancementImplementation(root, slug, plan, config, null);
  assert.equal(report.passed, true, 'Recurso presente no código deve passar na validação de implementação');

  // 2. Falsa declaração: recurso declarado como aplicado, mas ausente no código
  const fakeEvidence = JSON.parse(JSON.stringify(validEvidence));
  fakeEvidence.appliedResources.push({
    id: 'marquee',
    selector: '.fantasma-marquee',
    renderedEvidence: '',
    intensity: 1,
    mobileSafe: true,
    reducedMotion: true,
    performanceCost: 'low'
  });
  fs.writeFileSync(evidenceFile, JSON.stringify(fakeEvidence, null, 2));

  const fakeReport = validateUIEnhancementImplementation(root, slug, plan, config, null);
  assert.equal(fakeReport.passed, false);
  assert.ok(fakeReport.errors.some(e => e.includes('declarado como aplicado sem presença no código')));
});

test('Validação da Implementação: reduced-motion e omissões justificadas', (t) => {
  const root = makeTempProject(t);
  const slug = 'cliente-omission-test';

  const base = path.join(root, `leads/${slug}`);
  fs.mkdirSync(path.join(base, 'redesign'), { recursive: true });

  const plan = {
    schemaVersion: 2,
    slug,
    uiEnhancements: {
      planned: [
        { id: 'soft-reveal', intensity: 1, performanceCost: 'low' },
        { id: 'editorial-wash', intensity: 0, performanceCost: 'low' }
      ]
    }
  };

  const compDir = path.join(root, `src/clients/components/${slug}`);
  fs.mkdirSync(compDir, { recursive: true });
  fs.writeFileSync(path.join(compDir, 'Hero.astro'), '<section class="ue-soft-reveal">Hero</section>');

  const config = {
    slug,
    pages: [{ path: '', sections: [{ type: 'hero', variant: 'Hero' }] }]
  };

  const evidenceFile = path.join(base, 'redesign/ui-enhancement-evidence.json');

  // Caso 1: Omissão de editorial-wash com justificativa técnica válida
  const evidenceWithOmission = {
    schemaVersion: 1,
    slug,
    plannedResources: ['soft-reveal', 'editorial-wash'],
    appliedResources: [
      {
        id: 'soft-reveal',
        selector: '.ue-soft-reveal',
        renderedEvidence: 'Classe ue-soft-reveal presente',
        intensity: 1,
        mobileSafe: true,
        reducedMotion: true,
        performanceCost: 'low'
      }
    ],
    omittedResources: [
      {
        id: 'editorial-wash',
        reason: 'O fundo original da seção já é 100% branco asséptico oficial, sem necessidade de camada editorial adicional.'
      }
    ],
    affectedElements: ['.ue-soft-reveal'],
    totalIntensity: 1,
    mobileSafe: true,
    reducedMotion: true,
    performanceCost: 'low'
  };
  fs.writeFileSync(evidenceFile, JSON.stringify(evidenceWithOmission, null, 2));

  const reportOmission = validateUIEnhancementImplementation(root, slug, plan, config, null);
  assert.equal(reportOmission.passed, true, 'Recurso omitido com justificativa deve passar');

  // Caso 2: Falha quando reducedMotion não é true
  evidenceWithOmission.appliedResources[0].reducedMotion = false;
  fs.writeFileSync(evidenceFile, JSON.stringify(evidenceWithOmission, null, 2));

  const reportReducedMotionFail = validateUIEnhancementImplementation(root, slug, plan, config, null);
  assert.equal(reportReducedMotionFail.passed, false);
  assert.ok(reportReducedMotionFail.errors.some(e => e.includes('deve ter reducedMotion validado')));
});

test('Retrocompatibilidade Estrita: Planos e Implementações legadas sem UI Enhancement passam sem erro', (t) => {
  const root = makeTempProject(t);
  const slug = 'cliente-legado';

  // Plano legado sem uiEnhancements
  const legacyPlan = {
    schemaVersion: 2,
    slug,
    concept: 'Legado sem motion'
  };

  const config = {
    slug,
    pages: [{ path: '', sections: [] }]
  };

  // Na fase de plano: passa
  const planReport = validateUIEnhancementPlan(root, slug, legacyPlan, null);
  assert.equal(planReport.passed, true);
  assert.equal(planReport.errors.length, 0);

  // Na fase de implementação: passa mesmo sem ui-enhancement-evidence.json
  const implReport = validateUIEnhancementImplementation(root, slug, legacyPlan, config, null);
  assert.equal(implReport.passed, true);
  assert.equal(implReport.errors.length, 0);
});
