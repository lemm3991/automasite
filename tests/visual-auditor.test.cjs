/**
 * Testes Unitários e de Integração: Visual Auditor (Agente 2C)
 * Validação Independente, Quality Gates, 8 Lentes e Fechamento do Pipeline
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {
  SEVERITIES,
  AUDIT_STATUSES,
  auditRedesign
} = require('../scripts/lib/visual-auditor-engine.cjs');

// Helper para criar fixture de teste isolada
function makeTestProject(t, slug = 'lead-auditoria') {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'visual-auditor-test-'));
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

// --------------------------------------------------------------------------
// 1. Independência e Tratamento de Planos/Dados Ausentes
// --------------------------------------------------------------------------
test('Visual Auditor: Bloqueia (P0) quando plano de implementação não existe', (t) => {
  const { root, slug } = makeTestProject(t, 'sem-plano');
  // Sem implementation-plan.json
  const report = auditRedesign(root, slug);
  assert.equal(report.verdict, AUDIT_STATUSES.BLOCKED);
  assert.equal(report.findingsSummary.p0, 1);
  assert.ok(report.findings.some(f => f.title.includes('Plano de implementação não encontrado')));
});

test('Visual Auditor: Rejeita aprovação cega e detecta erros de runtime (P0)', (t) => {
  const { root, slug, write } = makeTestProject(t, 'runtime-crash');

  write(`leads/${slug}/redesign/implementation-plan.json`, {
    schemaVersion: 2,
    slug,
    concept: 'Teste'
  });
  write(`leads/${slug}/redesign/render-evidence.json`, {
    runtimeErrors: ['TypeError: Cannot read property of undefined at main.js:42']
  });

  const report = auditRedesign(root, slug);
  assert.equal(report.verdict, AUDIT_STATUSES.BLOCKED);
  assert.equal(report.findingsSummary.p0, 1);
  assert.ok(report.findings.some(f => f.category === 'technical' && f.severity === 'P0'));
});

// --------------------------------------------------------------------------
// 2. Detecção de Overflow Horizontal e Imagens Quebradas (P1)
// --------------------------------------------------------------------------
test('Visual Auditor: Detecta overflow horizontal e imagens quebradas como P1', (t) => {
  const { root, slug, write } = makeTestProject(t, 'overflow-mobile');

  write(`leads/${slug}/redesign/implementation-plan.json`, {
    schemaVersion: 2,
    slug,
    concept: 'Teste'
  });
  write(`leads/${slug}/redesign/render-evidence.json`, {
    runtimeErrors: [],
    captures: [
      {
        viewport: { name: 'mobile', width: 390, height: 844 },
        checks: {
          hasHorizontalOverflow: true,
          scrollWidth: 420,
          brokenImages: ['http://127.0.0.1:4321/assets/missing.png']
        }
      }
    ]
  });
  write(`dist/client/${slug}/index.html`, '<html><body><h1>Título</h1></body></html>');

  // Rodada 1 -> Deve solicitar refinamento (NEEDS_REFINEMENT)
  const reportR1 = auditRedesign(root, slug, { currentRound: 1, maxRefinementRounds: 2 });
  assert.equal(reportR1.verdict, AUDIT_STATUSES.NEEDS_REFINEMENT);
  assert.equal(reportR1.findingsSummary.p1, 2); // 1 overflow + 1 broken image

  // Rodada 2 -> Limite atingido com P1 pendente -> Bloqueia (BLOCKED)
  const reportR2 = auditRedesign(root, slug, { currentRound: 2, maxRefinementRounds: 2 });
  assert.equal(reportR2.verdict, AUDIT_STATUSES.BLOCKED);
  assert.ok(reportR2.summary.includes('Limite de 2 rodadas'));
});

// --------------------------------------------------------------------------
// 3. Auditoria de Acessibilidade Prática (Headings e Fusão Textual)
// --------------------------------------------------------------------------
test('Visual Auditor: Detecta ausência de H1 e fusão de palavras entre spans', (t) => {
  const { root, slug, write } = makeTestProject(t, 'h1-checks');

  write(`leads/${slug}/redesign/implementation-plan.json`, { schemaVersion: 2, slug, concept: 'Teste' });
  write(`leads/${slug}/redesign/render-evidence.json`, { runtimeErrors: [], captures: [] });

  // Caso 1: Sem H1 -> P1
  write(`dist/client/${slug}/index.html`, '<html><body><h2>Apenas H2</h2></body></html>');
  const reportNoH1 = auditRedesign(root, slug);
  assert.ok(reportNoH1.findings.some(f => f.id.includes('missing-h1') && f.severity === 'P1'));

  // Caso 2: H1 com fusão de palavras entre spans (problema do caso Metalúrgica São Jorge)
  write(`dist/client/${slug}/index.html`, '<html><body><h1><span>Corte e dobra.</span><span>Na medida do</span><span>seu projeto.</span></h1></body></html>');
  const reportFusion = auditRedesign(root, slug);
  assert.ok(reportFusion.findings.some(f => f.id.includes('h1-word-fusion') && f.severity === 'P2'));
  assert.ok(reportFusion.findings.find(f => f.id.includes('h1-word-fusion')).description.includes('Spans adjacentes sem espaçamento'));
});

// --------------------------------------------------------------------------
// 4. Auditoria de Art Direction v4 (Assinatura Visual e Anti-Patterns)
// --------------------------------------------------------------------------
test('Visual Auditor: Audita as 3 reincidências da Visual Signature e detecta omissões', (t) => {
  const { root, slug, write } = makeTestProject(t, 'signature-audit');

  const artDirection = {
    schemaVersion: 4,
    visualSignature: {
      concept: 'Corte de Guilhotina e Grid Milimétrico',
      heroExecution: 'Linha chanfrada 45 graus',
      reappearances: [
        'Tabela de tolerâncias com linhas técnicas',
        'Carimbo de especificação nos cards',
        'Divisor linear de aço no rodapé'
      ]
    }
  };

  write(`leads/${slug}/referencias/art-direction.json`, artDirection);
  write(`leads/${slug}/redesign/implementation-plan.json`, { schemaVersion: 2, slug, concept: 'Teste' });
  write(`leads/${slug}/redesign/render-evidence.json`, { runtimeErrors: [], captures: [] });

  // Componentes que omitiram as reincidências
  write(`src/clients/components/${slug}/Hero.astro`, '<section><h1>Título</h1><div class="chanfrada">Hero</div></section>');
  write(`src/clients/components/${slug}/Footer.astro`, '<footer>Rodapé comum sem divisor</footer>');
  write(`dist/client/${slug}/index.html`, '<html><body><h1>Título</h1></body></html>');

  const report = auditRedesign(root, slug);
  assert.ok(report.findings.some(f => f.id.includes('signature-missing-reappearances') && f.severity === 'P2'));
  assert.ok(report.findings.find(f => f.id.includes('signature-missing-reappearances')).description.includes('Reincidência'));
});

test('Visual Auditor: Detecta reintrodução de Anti-Pattern proibido (centered-hero-gradient)', (t) => {
  const { root, slug, write } = makeTestProject(t, 'antipattern-audit');

  const artDirection = {
    schemaVersion: 4,
    antiPatterns: {
      'centered-hero-gradient': { decision: 'avoid', reason: 'Clichê não permitido' }
    }
  };

  write(`leads/${slug}/referencias/art-direction.json`, artDirection);
  write(`leads/${slug}/redesign/implementation-plan.json`, { schemaVersion: 2, slug, concept: 'Teste' });
  write(`leads/${slug}/redesign/render-evidence.json`, { runtimeErrors: [], captures: [] });

  // Builder reintroduziu o anti-pattern proibido!
  write(`src/clients/components/${slug}/Hero.astro`, '<section class="text-center" style="background: radial-gradient(circle at center, #6366f1, #000)"><h1>Hero Centralizado</h1></section>');
  write(`dist/client/${slug}/index.html`, '<html><body><h1>Hero Centralizado</h1></body></html>');

  const report = auditRedesign(root, slug);
  assert.ok(report.findings.some(f => f.id.includes('antipattern-centered-gradient') && f.severity === 'P1'));
});

// --------------------------------------------------------------------------
// 5. Aprovação no Quality Gate (READY_FOR_DEMO)
// --------------------------------------------------------------------------
test('Visual Auditor: Aprova com READY_FOR_DEMO quando zero P0 e zero P1', (t) => {
  const { root, slug, write } = makeTestProject(t, 'aprovado-demo');

  const artDirection = {
    schemaVersion: 4,
    aestheticDirection: { archetype: 'editorial-restrained' },
    fiveDials: {
      visualVariance: { value: 3 },
      motionIntensity: { value: 2 },
      informationDensity: { value: 4 },
      assetDependence: { value: 4 },
      brandFidelity: { value: 7 }
    },
    visualSignature: {
      concept: 'Linhas de Contenção Nobre',
      reappearances: [
        'Divisória linear elegante',
        'Moldura de selos',
        'Marcador discreto de rodapé'
      ]
    }
  };

  write(`leads/${slug}/referencias/art-direction.json`, artDirection);
  write(`leads/${slug}/redesign/implementation-plan.json`, { schemaVersion: 2, slug, concept: 'Teste' });
  write(`leads/${slug}/redesign/render-evidence.json`, {
    runtimeErrors: [],
    captures: [
      {
        viewport: { name: 'desktop', width: 1440, height: 900 },
        checks: { hasHorizontalOverflow: false, scrollWidth: 1420, brokenImages: [] }
      },
      {
        viewport: { name: 'mobile', width: 390, height: 844 },
        checks: { hasHorizontalOverflow: false, scrollWidth: 390, brokenImages: [] }
      }
    ]
  });

  // Código com elementos da assinatura e HTML semântico limpo
  write(`src/clients/components/${slug}/Hero.astro`, '<section><h1>Soluções Jurídicas</h1><div class="divisoria-linear-elegante moldura-de-selos marcador-discreto-de-rodape"></div></section>');
  write(`dist/client/${slug}/index.html`, '<html><body><h1>Soluções Jurídicas</h1></body></html>');

  const report = auditRedesign(root, slug);
  assert.equal(report.verdict, AUDIT_STATUSES.READY_FOR_DEMO);
  assert.equal(report.findingsSummary.p0, 0);
  assert.equal(report.findingsSummary.p1, 0);

  // Confirma que os artefatos foram persistidos
  assert.ok(fs.existsSync(path.join(root, `leads/${slug}/redesign/visual-audit.json`)));
  assert.ok(fs.existsSync(path.join(root, `leads/${slug}/redesign/findings.json`)));
  assert.ok(fs.existsSync(path.join(root, `leads/${slug}/redesign/visual-audit.md`)));
});

// --------------------------------------------------------------------------
// 6. Retrocompatibilidade com Handoffs v3 Legados
// --------------------------------------------------------------------------
test('Visual Auditor: Processa handoffs v3 legados sem exigir campos v4', (t) => {
  const { root, slug, write } = makeTestProject(t, 'legado-v3-audit');

  // Handoff v3 sem fiveDials nem visualSignature v4
  write(`leads/${slug}/referencias/art-direction.json`, {
    schemaVersion: 3,
    concept: 'Conceito v3 legado'
  });
  write(`leads/${slug}/redesign/implementation-plan.json`, {
    schemaVersion: 2,
    slug,
    concept: 'Conceito v3 legado'
  });
  write(`leads/${slug}/redesign/render-evidence.json`, {
    runtimeErrors: [],
    captures: [
      {
        viewport: { name: 'desktop', width: 1440, height: 900 },
        checks: { hasHorizontalOverflow: false, scrollWidth: 1420, brokenImages: [] }
      }
    ]
  });
  write(`dist/client/${slug}/index.html`, '<html><body><h1>Site Legado</h1></body></html>');

  const report = auditRedesign(root, slug);
  assert.equal(report.verdict, AUDIT_STATUSES.READY_FOR_DEMO);
  assert.equal(report.findingsSummary.p0, 0);
  assert.equal(report.findingsSummary.p1, 0);
});

// --------------------------------------------------------------------------
// 7. Ciclo de Refinamento: Rodada 1 Devolve P1 -> Correção -> Rodada 2 Aprova
// --------------------------------------------------------------------------
test('Ciclo de Refinamento: Rodada 1 aponta P1 -> Builder corrige -> Rodada 2 aprova', (t) => {
  const { root, slug, write } = makeTestProject(t, 'ciclo-refinamento');

  write(`leads/${slug}/redesign/implementation-plan.json`, { schemaVersion: 2, slug, concept: 'Refinamento' });

  // Rodada 1: Imagem quebrada e H1 faltando (2 falhas P1)
  write(`leads/${slug}/redesign/render-evidence.json`, {
    runtimeErrors: [],
    captures: [
      {
        viewport: { name: 'mobile', width: 390, height: 844 },
        checks: { hasHorizontalOverflow: false, brokenImages: ['/broken.png'] }
      }
    ]
  });
  write(`dist/client/${slug}/index.html`, '<html><body>Sem H1</body></html>');

  const report1 = auditRedesign(root, slug, { currentRound: 1, maxRefinementRounds: 2 });
  assert.equal(report1.verdict, AUDIT_STATUSES.NEEDS_REFINEMENT);
  assert.equal(report1.findingsSummary.p1, 2);

  // Builder recebe os findings e executa as correções pontuais:
  write(`leads/${slug}/redesign/render-evidence.json`, {
    runtimeErrors: [],
    captures: [
      {
        viewport: { name: 'mobile', width: 390, height: 844 },
        checks: { hasHorizontalOverflow: false, brokenImages: [] } // corrigido!
      }
    ]
  });
  write(`dist/client/${slug}/index.html`, '<html><body><h1>H1 Corrigido</h1></body></html>'); // corrigido!

  // Rodada 2: Auditor reavalia
  const report2 = auditRedesign(root, slug, { currentRound: 2, maxRefinementRounds: 2 });
  assert.equal(report2.verdict, AUDIT_STATUSES.READY_FOR_DEMO);
  assert.equal(report2.findingsSummary.p1, 0);
  assert.ok(report2.summary.includes('Aprovado para demonstração comercial'));
});

// --------------------------------------------------------------------------
// 8. Continuous Scroll Probe (Salete Cabeleireira - Scroll Extenso Justificado)
// --------------------------------------------------------------------------
test('Continuous Scroll Probe: Registra limitação fundamentada para scroll extenso sem penalizar indevidamente', (t) => {
  const { root, slug, write } = makeTestProject(t, 'salete-scroll-probe');

  write(`leads/${slug}/redesign/implementation-plan.json`, { schemaVersion: 2, slug, concept: 'Beleza' });
  write(`leads/${slug}/redesign/render-evidence.json`, {
    runtimeErrors: [],
    captures: [
      {
        viewport: { name: 'desktop', width: 1440, height: 900 },
        checks: { hasHorizontalOverflow: false, scrollHeight: 5057, brokenImages: [] }
      },
      {
        viewport: { name: 'mobile', width: 390, height: 844 },
        checks: { hasHorizontalOverflow: false, scrollHeight: 8536, brokenImages: [] } // Mais que 8000px!
      }
    ]
  });
  write(`dist/client/${slug}/index.html`, '<html><body><h1>Salão de Beleza</h1></body></html>');

  const report = auditRedesign(root, slug);
  assert.equal(report.verdict, AUDIT_STATUSES.READY_FOR_DEMO);
  assert.ok(report.limitations.some(l => l.includes('scroll extenso') && l.includes('8536px')));
});
