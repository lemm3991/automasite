const fs = require('node:fs');
const path = require('node:path');

function getCatalog(root) {
  try {
    const catalogPath = path.resolve(root, 'Design System/UI Enhancement/catalog.json');
    if (fs.existsSync(catalogPath)) {
      return JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
    }
  } catch {}
  return null;
}

function validateUIEnhancementPlan(root, slug, plan, artDirection) {
  const errors = [], warnings = [];
  const uiPlan = plan.uiEnhancements;
  if (!uiPlan) {
    if (artDirection?.selectedUIEnhancements?.length > 0) {
      warnings.push('O Diretor de Arte selecionou recursos de UI Enhancement, mas uiEnhancements não foi estruturado no plano.');
    }
    return { passed: true, errors, warnings };
  }

  const catalog = getCatalog(root);
  const catalogIds = catalog?.entries ? new Set(catalog.entries.map(e => e.id)) : null;
  const catalogEntries = catalog?.entries ? new Map(catalog.entries.map(e => [e.id, e])) : new Map();

  const planned = uiPlan.planned || [];
  if (!Array.isArray(planned)) {
    errors.push('uiEnhancements.planned deve ser um array');
    return { passed: false, errors, warnings };
  }

  let totalIntensity = 0;
  for (const item of planned) {
    if (!item.id || typeof item.id !== 'string') {
      errors.push('Item de UI Enhancement planejado sem id');
      continue;
    }
    if (catalogIds && !catalogIds.has(item.id)) {
      errors.push(`Recurso UI Enhancement desconhecido na biblioteca local: ${item.id}`);
      continue;
    }

    const entry = catalogEntries.get(item.id);

    // Validação de implementationPath: deve existir localmente
    if (!item.implementationPath || typeof item.implementationPath !== 'string') {
      errors.push(`Recurso ${item.id} sem implementationPath`);
    } else {
      const fullPath = path.resolve(root, item.implementationPath.startsWith('Design System') ? item.implementationPath : path.join('Design System/UI Enhancement', item.implementationPath));
      if (!fs.existsSync(fullPath)) {
        errors.push(`Caminho de implementação não existe localmente para ${item.id}: ${item.implementationPath}`);
      }
    }

    // Componente afetado
    if (!item.affectedComponent || typeof item.affectedComponent !== 'string') {
      errors.push(`Recurso ${item.id} sem affectedComponent`);
    }

    // Intensidade
    if (item.intensity == null || !Number.isInteger(item.intensity) || item.intensity < 0 || item.intensity > 4) {
      errors.push(`Recurso ${item.id} com intensidade inválida (deve ser inteiro 0..4)`);
    } else {
      totalIntensity += item.intensity;
    }

    // Fallback mobile e reducedMotion
    if (!item.mobileFallback || typeof item.mobileFallback !== 'string') {
      errors.push(`Recurso ${item.id} sem mobileFallback definido`);
    }
    if (!item.reducedMotion || typeof item.reducedMotion !== 'string') {
      errors.push(`Recurso ${item.id} sem reducedMotion definido`);
    }

    // Custo de performance
    const cost = item.performanceCost || entry?.performanceCost;
    if (!['low', 'medium', 'high'].includes(cost)) {
      errors.push(`Recurso ${item.id} sem performanceCost válido ('low'|'medium'|'high')`);
    }
    if (cost === 'high' && (!item.justification || typeof item.justification !== 'string' || !item.justification.trim())) {
      errors.push(`Recurso com performanceCost HIGH exige justificativa técnica: ${item.id}`);
    }
  }

  // Validação do Motion Budget
  const budget = artDirection?.motionDirection?.motionBudget ?? uiPlan.motionBudget;
  if (budget != null && (totalIntensity > budget || planned.length > budget + 1)) {
    errors.push(`Orçamento de movimento extrapolado: planejado total ${totalIntensity} (itens: ${planned.length}), orçamento ${budget}`);
  }

  // Validação do Signature Moment
  if (uiPlan.signatureMoment) {
    const sm = uiPlan.signatureMoment;
    for (const key of ['element', 'trigger', 'behavior', 'mobile', 'reducedMotion']) {
      if (!sm[key] || typeof sm[key] !== 'string' || !sm[key].trim()) {
        errors.push(`Signature moment incompleto: campo '${key}' obrigatório`);
      }
    }
  }

  // Validação de Composition Target
  if (artDirection?.compositionTarget && uiPlan.compositionTargetCompliance) {
    const comp = uiPlan.compositionTargetCompliance;
    for (const [secKey, targetSpec] of Object.entries(artDirection.compositionTarget)) {
      if (targetSpec.avoid?.length) {
        const recordedAvoid = comp[secKey]?.avoidedPatterns || [];
        for (const avoidPattern of targetSpec.avoid) {
          if (!recordedAvoid.includes(avoidPattern)) {
            warnings.push(`Padrão evitado '${avoidPattern}' na seção ${secKey} deve ser registrado em compositionTargetCompliance.`);
          }
        }
      }
    }
  }

  return { passed: errors.length === 0, errors, warnings };
}

function validateUIEnhancementImplementation(root, slug, plan, config, artDirection) {
  const errors = [], warnings = [];
  const base = path.resolve(root, `leads/${slug}`);
  const evidenceFile = path.join(base, 'redesign/ui-enhancement-evidence.json');

  const uiPlan = plan.uiEnhancements;
  if (!uiPlan && !fs.existsSync(evidenceFile)) {
    return { passed: true, errors, warnings };
  }

  if (uiPlan && !fs.existsSync(evidenceFile)) {
    errors.push(`Evidência de UI Enhancement ausente: leads/${slug}/redesign/ui-enhancement-evidence.json`);
    return { passed: false, errors, warnings };
  }

  let evidence = null;
  try {
    evidence = JSON.parse(fs.readFileSync(evidenceFile, 'utf8'));
  } catch (e) {
    errors.push(`Evidência de UI Enhancement inválida: ${e.message}`);
    return { passed: false, errors, warnings };
  }

  if (evidence.schemaVersion !== 1 || evidence.slug !== slug) {
    errors.push('Metadados da evidência de UI Enhancement inválidos (schemaVersion/slug)');
  }

  const plannedIds = new Set((uiPlan?.planned || []).map(p => p.id));
  const evidencePlanned = new Set(evidence.plannedResources || []);
  for (const pId of plannedIds) {
    if (!evidencePlanned.has(pId)) {
      errors.push(`Recurso planejado ausente em plannedResources da evidência: ${pId}`);
    }
  }

  const applied = evidence.appliedResources || [];
  const omitted = evidence.omittedResources || [];

  for (const om of omitted) {
    if (!om.id || !om.reason || typeof om.reason !== 'string' || !om.reason.trim()) {
      errors.push(`Recurso omitido sem justificativa: ${om.id || 'desconhecido'}`);
    }
  }

  // Auditar código dos componentes para garantir que os recursos declarados aparecem na implementação
  const sections = config.pages.find(p => p.path === '')?.sections || [];
  const componentCodes = [];
  for (const s of sections) {
    const override = path.resolve(root, `src/clients/components/${slug}/${s.variant}.astro`);
    const category = { differentials: 'benefits', showcase: 'projects' }[s.type] || s.type;
    const shared = path.resolve(root, `src/components/${category}/${s.variant}.astro`);
    const targetFile = fs.existsSync(override) ? override : shared;
    if (fs.existsSync(targetFile)) {
      componentCodes.push(fs.readFileSync(targetFile, 'utf8'));
    }
  }
  const allCode = componentCodes.join('\n');

  for (const app of applied) {
    if (!app.id) {
      errors.push('Recurso aplicado sem id');
      continue;
    }
    const selectorClean = (app.selector || '').replace(/^[.#]/, '');
    const hasEvidenceInCode = (
      (selectorClean && allCode.includes(selectorClean)) ||
      allCode.includes(app.id) ||
      allCode.includes(`ue-${app.id}`) ||
      (app.renderedEvidence && typeof app.renderedEvidence === 'string' && app.renderedEvidence.length >= 10)
    );

    if (!hasEvidenceInCode) {
      errors.push(`Recurso declarado como aplicado sem presença no código ou renderização: ${app.id}`);
    }

    if (app.reducedMotion !== true) {
      errors.push(`Recurso aplicado ${app.id} deve ter reducedMotion validado (true)`);
    }

    if (app.performanceCost === 'high' && (!app.justification && !uiPlan?.planned?.find(p => p.id === app.id)?.justification)) {
      errors.push(`Recurso aplicado com custo HIGH exige justificativa: ${app.id}`);
    }
  }

  const budget = artDirection?.motionDirection?.motionBudget ?? uiPlan?.motionBudget;
  if (budget != null && (evidence.totalIntensity > budget || applied.length > budget + 1)) {
    errors.push(`Orçamento de movimento extrapolado na implementação: aplicado total ${evidence.totalIntensity || applied.length}, orçamento ${budget}`);
  }

  if (evidence.signatureMoment) {
    const sm = evidence.signatureMoment;
    for (const key of ['element', 'trigger', 'behavior', 'mobile', 'reducedMotion']) {
      if (!sm[key] || typeof sm[key] !== 'string' || !sm[key].trim()) {
        errors.push(`Signature moment da evidência incompleto: campo '${key}' obrigatório`);
      }
    }
  }

  return { passed: errors.length === 0, errors, warnings };
}

module.exports = {
  getCatalog,
  validateUIEnhancementPlan,
  validateUIEnhancementImplementation
};
