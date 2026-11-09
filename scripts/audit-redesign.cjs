#!/usr/bin/env node

/**
 * CLI para o Visual Auditor (Agente 2C)
 * 
 * Uso:
 *   node scripts/audit-redesign.cjs --slug <slug> [--round 1] [--max-rounds 2]
 */

const path = require('node:path');
const { auditRedesign } = require('./lib/visual-auditor-engine.cjs');

const args = process.argv.slice(2);
const getArg = (key, fallback) => args.includes(key) ? args[args.indexOf(key) + 1] : fallback;

const slug = getArg('--slug', args[0]);
const round = parseInt(getArg('--round', '1'), 10);
const maxRounds = parseInt(getArg('--max-rounds', '2'), 10);

if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
  console.error('Uso: node scripts/audit-redesign.cjs --slug <cliente-slug>');
  process.exit(1);
}

const root = path.resolve(__dirname, '..');

async function main() {
  console.log(`\n[VISUAL AUDITOR 2C] Auditando redesign de "${slug}" (Rodada ${round} de ${maxRounds})...`);
  const report = await auditRedesign(root, slug, { currentRound: round, maxRefinementRounds: maxRounds });

  console.log(`\n================================================================================`);
  console.log(`                       RELATÓRIO DE AUDITORIA VISUAL 2C                        `);
  console.log(`================================================================================`);
  console.log(`Cliente: ${slug}`);
  console.log(`Veredito: ${report.verdict}`);
  console.log(`Resumo: ${report.summary}`);
  console.log(`Findings: Total=${report.findingsSummary.total} (P0=${report.findingsSummary.p0}, P1=${report.findingsSummary.p1}, P2=${report.findingsSummary.p2}, P3=${report.findingsSummary.p3})`);
  console.log(`Lentes: Hero=${report.lensesEvaluation.heroFirstFold} | Mobile=${report.lensesEvaluation.mobileExperience} | Arte=${report.lensesEvaluation.artDirectionIdentity}`);
  console.log(`================================================================================\n`);

  if (report.findings.length > 0) {
    console.log('--- Achados Identificados ---');
    for (const f of report.findings) {
      console.log(`[${f.severity}] ${f.title} (${f.category})`);
      console.log(`  Fix: ${f.recommendedFix}`);
    }
    console.log('');
  }

  if (report.verdict === 'BLOCKED') {
    process.exitCode = 1;
  } else if (report.verdict === 'NEEDS_REFINEMENT') {
    process.exitCode = 2; // Código específico para solicitar refinamento ao Builder
  } else {
    process.exitCode = 0;
  }
}

main().catch(e => {
  console.error('Erro na auditoria visual:', e);
  process.exit(1);
});
