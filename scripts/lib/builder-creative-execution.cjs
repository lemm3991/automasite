/**
 * Módulo de Validação e Execução Criativa do Builder (Agente 2B) — Suporte ao Art Direction v4
 * 
 * Interpreta e valida a materialização concreta de:
 * 1. Five Dials (calibração 1..10 e consequências observáveis)
 * 2. Normalização de movimento (fiveDials.motionIntensity vs motionDirection.intensity)
 * 3. Aesthetic Direction (10 arquétipos autorais materializados em código e tokens)
 * 4. Visual Signature (hero + 3 reincidências + staticFallback)
 * 5. Matriz Anti-Patterns (avoid | adapt | deliberate_use)
 * 6. Asset Strategy (Asset > Spec, autenticidade e contingência)
 * 7. Regras de Engenharia de Design Emil Kowalski (sub-300ms, sem scale(0), :active 0.97)
 * 8. Visible-by-Default (conteúdo essencial visível sem JS)
 * 
 * Mantém retrocompatibilidade estrita: se a direção for v3 ou não possuir campos v4, não gera erros.
 */

const fs = require('node:fs');
const path = require('node:path');

/**
 * Normaliza e resolve coerência entre as escalas de movimento:
 * - fiveDials.motionIntensity (1..10)
 * - motionDirection.intensity (0..4)
 */
function normalizeMotionScales(dialValue, directionIntensity) {
  // Mapeamento canônico:
  // Dial 1-2 -> Direção 0 ou 1 (quase imperceptível / estático)
  // Dial 3-4 -> Direção 1 (microinterações sutis)
  // Dial 5-6 -> Direção 2 (transições coreografadas controladas)
  // Dial 7-8 -> Direção 3 (cinético expressivo)
  // Dial 9-10 -> Direção 4 (cinético máximo)
  let expectedMin = 0, expectedMax = 4;
  if (dialValue <= 2) { expectedMin = 0; expectedMax = 1; }
  else if (dialValue <= 4) { expectedMin = 1; expectedMax = 1; }
  else if (dialValue <= 6) { expectedMin = 2; expectedMax = 2; }
  else if (dialValue <= 8) { expectedMin = 3; expectedMax = 3; }
  else { expectedMin = 4; expectedMax = 4; }

  const isCoherent = directionIntensity >= expectedMin && directionIntensity <= expectedMax;
  return {
    dialValue,
    directionIntensity,
    expectedMin,
    expectedMax,
    isCoherent,
    conflictReason: !isCoherent
      ? `Conflito de escala cinemática: fiveDials.motionIntensity (${dialValue}/10) espera intensidade ${expectedMin}..${expectedMax}, mas motionDirection.intensity é ${directionIntensity}/4.`
      : null
  };
}

/**
 * Valida o plano de implementação (Fase 'plan') em relação às diretrizes criativas v4
 */
function validateCreativePlan(root, slug, plan, artDirection) {
  const errors = [], warnings = [];

  // Se não há direção de arte ou não é v4 (não possui fiveDials / visualSignature), encerra sem erro (retrocompatibilidade)
  if (!artDirection || (!artDirection.fiveDials && !artDirection.visualSignature && !artDirection.aestheticDirection)) {
    return { passed: true, errors, warnings };
  }

  const creativeExec = plan.creativeExecution;
  if (!creativeExec) {
    // Se o Art Director forneceu handoff v4 mas o Builder omitiu creativeExecution no plano
    errors.push('Handoff Art Direction v4 recebido, mas o plano não estruturou creativeExecution (exigido para Five Dials, Aesthetic Direction e Visual Signature).');
    return { passed: false, errors, warnings };
  }

  // 1. Five Dials Materialization
  if (artDirection.fiveDials) {
    if (!creativeExec.dialsMaterialization || typeof creativeExec.dialsMaterialization !== 'object') {
      errors.push('creativeExecution.dialsMaterialization deve descrever a tradução prática dos Five Dials.');
    } else {
      const requiredDials = ['visualVariance', 'motionIntensity', 'informationDensity', 'assetDependence', 'brandFidelity'];
      for (const dial of requiredDials) {
        const mat = creativeExec.dialsMaterialization[dial];
        if (!mat || typeof mat !== 'object' || !mat.strategy || typeof mat.strategy !== 'string' || !mat.strategy.trim()) {
          errors.push(`Materialização do dial '${dial}' ausente ou sem estratégia declarada em creativeExecution.dialsMaterialization.`);
        }
      }

      // Verificação de coerência de movimento
      if (artDirection.fiveDials.motionIntensity && artDirection.motionDirection) {
        const norm = normalizeMotionScales(artDirection.fiveDials.motionIntensity.value, artDirection.motionDirection.intensity);
        if (!norm.isCoherent) {
          // Se houver conflito, o plano deve registrar em creativeExec.motionConflictResolution
          if (!creativeExec.motionConflictResolution || typeof creativeExec.motionConflictResolution !== 'string' || !creativeExec.motionConflictResolution.trim()) {
            errors.push(`${norm.conflictReason} É obrigatório registrar creativeExecution.motionConflictResolution justificando o tratamento adotado.`);
          } else {
            warnings.push(`Resolução de conflito cinético registrada: ${creativeExec.motionConflictResolution}`);
          }
        }
      }
    }
  }

  // 2. Aesthetic Direction Compliance
  if (artDirection.aestheticDirection) {
    const ad = artDirection.aestheticDirection;
    const adPlan = creativeExec.aestheticDirection;
    if (!adPlan || typeof adPlan !== 'object') {
      errors.push('creativeExecution.aestheticDirection deve registrar como o arquétipo estético será interpretado na interface.');
    } else {
      if (adPlan.targetArchetype !== ad.archetype) {
        errors.push(`Arquétipo alvo no plano ('${adPlan.targetArchetype}') diverge da direção de arte ('${ad.archetype}').`);
      }
      if (!adPlan.layoutApproach || typeof adPlan.layoutApproach !== 'string' || !adPlan.layoutApproach.trim()) {
        errors.push('creativeExecution.aestheticDirection.layoutApproach deve descrever a abordagem de layout e geometria.');
      }
      if (!adPlan.typographyApplication || typeof adPlan.typographyApplication !== 'string' || !adPlan.typographyApplication.trim()) {
        errors.push('creativeExecution.aestheticDirection.typographyApplication deve descrever a hierarquia tipográfica adotada.');
      }
    }
  }

  // 3. Visual Signature Implementation Plan
  if (artDirection.visualSignature) {
    const vs = artDirection.visualSignature;
    const vsPlan = creativeExec.visualSignature;
    if (!vsPlan || typeof vsPlan !== 'object') {
      errors.push('creativeExecution.visualSignature deve detalhar a implementação da assinatura visual.');
    } else {
      if (!vsPlan.concept || typeof vsPlan.concept !== 'string') {
        errors.push('creativeExecution.visualSignature.concept deve registrar o conceito da assinatura.');
      }
      if (!vsPlan.heroImplementation || typeof vsPlan.heroImplementation !== 'object' || !vsPlan.heroImplementation.selector || !vsPlan.heroImplementation.description) {
        errors.push('creativeExecution.visualSignature.heroImplementation deve especificar selector e description da manifestação na primeira dobra.');
      }
      if (!Array.isArray(vsPlan.reappearances) || vsPlan.reappearances.length < 3) {
        errors.push(`creativeExecution.visualSignature.reappearances deve planejar no mínimo 3 pontos subsequentes de reincidência (encontrados: ${vsPlan.reappearances?.length || 0}).`);
      } else {
        for (const [idx, reap] of vsPlan.reappearances.entries()) {
          if (!reap.sectionId || !reap.element || !reap.treatment) {
            errors.push(`Reincidência ${idx + 1} da assinatura incompleta: exige sectionId, element e treatment.`);
          }
        }
      }
      if (!vsPlan.staticFallback || typeof vsPlan.staticFallback !== 'string' || !vsPlan.staticFallback.trim()) {
        errors.push('creativeExecution.visualSignature.staticFallback deve especificar o funcionamento estático sem dependência de movimento.');
      }
    }
  }

  // 4. Anti-Patterns Compliance Plan
  if (artDirection.antiPatterns && typeof artDirection.antiPatterns === 'object') {
    const apPlan = creativeExec.antiPatternsCompliance;
    if (!apPlan || typeof apPlan !== 'object') {
      warnings.push('creativeExecution.antiPatternsCompliance recomendado para auditar conformidade com as decisões anti-clichê do Art Director.');
    } else {
      for (const [patternKey, dir] of Object.entries(artDirection.antiPatterns)) {
        if (dir.decision === 'avoid') {
          const planDecision = apPlan[patternKey];
          if (planDecision && planDecision.status === 'used' && !planDecision.exceptionalJustification) {
            errors.push(`Padrão proibido '${patternKey}' foi marcado como 'used' no plano sem exceptionalJustification.`);
          }
        }
      }
    }
  }

  // 5. Asset Strategy & Authenticity Plan
  if (artDirection.assetStrategy) {
    const asPlan = creativeExec.assetStrategyCompliance;
    if (!asPlan || typeof asPlan !== 'object') {
      warnings.push('creativeExecution.assetStrategyCompliance recomendado para documentar conformidade com o princípio Asset > Spec.');
    } else {
      if (asPlan.hasSyntheticStockPeople === true) {
        errors.push('Violação do princípio de autenticidade: fotos de banco simulando pessoas/equipe são terminantemente proibidas.');
      }
      if (!asPlan.fallbackSummary || typeof asPlan.fallbackSummary !== 'string') {
        warnings.push('creativeExecution.assetStrategyCompliance.fallbackSummary deve resumir a estratégia adotada para suprir eventuais limitações de imagem.');
      }
    }
  }

  // 6. Visible-by-Default Principle
  if (creativeExec.visibleByDefault === false) {
    errors.push('Violação de princípio fundamental: o site deve ser Visible-by-Default (conteúdo essencial visível no carregamento inicial).');
  }

  return { passed: errors.length === 0, errors, warnings };
}

/**
 * Valida a implementação concreta no código (Fase 'implemented') em relação às diretrizes v4
 */
function validateCreativeImplementation(root, slug, plan, config, artDirection) {
  const errors = [], warnings = [];

  // Se não há direção de arte ou não é v4, encerra sem erro (retrocompatibilidade)
  if (!artDirection || (!artDirection.fiveDials && !artDirection.visualSignature && !artDirection.aestheticDirection)) {
    return { passed: true, errors, warnings };
  }

  const creativeExec = plan.creativeExecution;
  if (!creativeExec) {
    // Se a validação do plano já reprovou, aqui apenas reporta se ainda ausente
    errors.push('Plano de implementação não contém creativeExecution.');
    return { passed: false, errors, warnings };
  }

  // Obter o código de todos os componentes do cliente e componentes compartilhados resolvidos
  const sections = config.pages.find(p => p.path === '')?.sections || [];
  const componentSources = [];
  for (const s of sections) {
    const override = path.resolve(root, `src/clients/components/${slug}/${s.variant}.astro`);
    const category = { differentials: 'benefits', showcase: 'projects' }[s.type] || s.type;
    const shared = path.resolve(root, `src/components/${category}/${s.variant}.astro`);
    const targetFile = fs.existsSync(override) ? override : shared;
    if (fs.existsSync(targetFile)) {
      componentSources.push({
        id: s.id,
        variant: s.variant,
        file: targetFile,
        code: fs.readFileSync(targetFile, 'utf8')
      });
    }
  }

  // Também verificar se há folhas de estilo locais no cliente
  const clientCssDir = path.resolve(root, `src/clients/components/${slug}`);
  let clientCssCode = '';
  if (fs.existsSync(clientCssDir)) {
    for (const f of fs.readdirSync(clientCssDir)) {
      if (f.endsWith('.css')) {
        clientCssCode += fs.readFileSync(path.join(clientCssDir, f), 'utf8') + '\n';
      }
    }
  }

  const allCode = componentSources.map(c => c.code).join('\n') + '\n' + clientCssCode;

  // 1. Materialização da Assinatura Visual (Visual Signature)
  if (artDirection.visualSignature && creativeExec.visualSignature) {
    const vsPlan = creativeExec.visualSignature;

    // Verificar presença da manifestação no hero
    const heroSel = vsPlan.heroImplementation?.selector?.replace(/^[.#]/, '');
    const heroMarker = vsPlan.heroImplementation?.signatureMarker || 'signature';
    const heroHasSignature = (
      (heroSel && allCode.includes(heroSel)) ||
      allCode.includes(heroMarker) ||
      allCode.includes('data-visual-signature="hero"') ||
      allCode.includes('visual-signature')
    );

    if (!heroHasSignature) {
      errors.push(`Assinatura visual não comprovada no código do Hero (procurado: seletor '${heroSel}' ou marcador '${heroMarker}').`);
    }

    // Verificar as reincidências declaradas
    const reappearances = vsPlan.reappearances || [];
    let confirmedReappearances = 0;
    for (const [idx, reap] of reappearances.entries()) {
      const cleanEl = (reap.element || '').replace(/^[.#]/, '');
      const marker = reap.signatureMarker || `reappearance-${idx + 1}`;
      const found = (
        (cleanEl && allCode.includes(cleanEl)) ||
        allCode.includes(marker) ||
        allCode.includes(`data-visual-signature="${marker}"`) ||
        (reap.codeSnippet && allCode.includes(reap.codeSnippet))
      );
      if (found) {
        confirmedReappearances++;
      } else {
        warnings.push(`Reincidência ${idx + 1} da assinatura visual ('${reap.element}') não encontrada literalmente no código.`);
      }
    }

    if (confirmedReappearances < 2 && reappearances.length >= 3) {
      errors.push(`Assinatura visual deve ter evidência no código em pelo menos 2 dos 3 pontos de reincidência planejados (confirmados: ${confirmedReappearances}).`);
    }

    // Verificar Static Fallback
    const hasReducedMotionOrStatic = (
      allCode.includes('prefers-reduced-motion') ||
      allCode.includes('.ue-reduced-motion-active') ||
      allCode.includes('static') ||
      !allCode.includes('opacity: 0')
    );
    if (!hasReducedMotionOrStatic) {
      warnings.push('Garantir que a assinatura visual possui tratamento estático seguro para reduced-motion.');
    }
  }

  // 2. Regras de Engenharia de Design Emil Kowalski
  // Checagem contra scale(0) acrítico em entradas
  if (/transform:\s*scale\(0\)/i.test(allCode) || /scale-0\b/.test(allCode)) {
    // Permitido apenas se houver justificativa contextual específica
    warnings.push('Detectado uso de scale(0). Prefira transições suaves de opacidade e deslocamento sutil de 4-8px (regra Emil Kowalski).');
  }

  // Checagem de durações de microinterações
  const highDurationMatches = [...allCode.matchAll(/transition(?:-duration)?:\s*([4-9]\d{2}|\d{4,})ms/gi)];
  if (highDurationMatches.length > 3) {
    warnings.push('Múltiplas transições com duração acima de 400ms encontradas. Microinterações ideais operam na faixa de 150ms a 250ms.');
  }

  // 3. Verificação do Princípio Visible-by-Default
  // Conteúdo não deve ter opacity: 0 estática sem classe ou animação de suporte
  if (/\.hero[^{]*\{[^}]*opacity:\s*0(?!\s*!important)[^}]*\}/i.test(allCode) && !allCode.includes('@keyframes') && !allCode.includes('prefers-reduced-motion')) {
    errors.push('Violação de Visible-by-Default: Hero estilizado com opacidade zero sem regra de exibição estática ou reduced-motion.');
  }

  // 4. Verificação de Integridade Factual em Demonstrações
  // Botões e formulários não podem fingir envio se não houver backend
  if (/action=["'](?:https?:\/\/|\/api\/)[^"']+["']/i.test(allCode) && !allCode.includes('demonstrativo') && !allCode.includes('pendente')) {
    warnings.push('Formulários de demonstração sem integração real devem conter aviso claro de modo demonstrativo.');
  }

  return { passed: errors.length === 0, errors, warnings };
}

module.exports = {
  normalizeMotionScales,
  validateCreativePlan,
  validateCreativeImplementation
};
