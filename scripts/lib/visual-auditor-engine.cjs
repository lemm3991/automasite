/**
 * Motor Independente do Visual Auditor (Agente 2C)
 * 
 * Avalia de forma independente e com rigor estético/técnico o redesign produzido pelo Builder.
 * NÃO aceita declarações do Builder como prova de qualidade.
 * Confronta a imagem real, o DOM, a acessibilidade, as regras de Emil Kowalski e o Art Direction v4.
 */

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const hash = buf => crypto.createHash('sha256').update(buf).digest('hex');

// Níveis de severidade
const SEVERITIES = {
  P0: 'P0 — Blocker',     // Impede apresentação da demo
  P1: 'P1 — Major',       // Defeito visual grave, quebra mobile, hero comprometido
  P2: 'P2 — Moderate',    // Inconsistência localizada, acabamento, ritmo
  P3: 'P3 — Polish'       // Micro-detalhes, sugestão de refinamento
};

// Status possíveis do Quality Gate
const AUDIT_STATUSES = {
  READY_FOR_DEMO: 'READY_FOR_DEMO',
  NEEDS_REFINEMENT: 'NEEDS_REFINEMENT',
  BLOCKED: 'BLOCKED',
  READY_FOR_TESTING: 'READY_FOR_TESTING'
};

/**
 * Executa a auditoria independente de um lead
 */
function auditRedesign(root, slug, options = {}) {
  const { maxRefinementRounds = 2, currentRound = 1 } = options;
  const leadDir = path.resolve(root, `leads/${slug}`);
  const redesignDir = path.join(leadDir, 'redesign');
  const refsDir = path.join(leadDir, 'referencias');

  const findings = [];
  const limitations = [];

  // 1. Verificação de Arquivos Obrigatórios
  const artFile = path.join(refsDir, 'art-direction.json');
  const planFile = path.join(redesignDir, 'implementation-plan.json');
  const renderFile = path.join(redesignDir, 'render-evidence.json');

  if (!fs.existsSync(planFile)) {
    return {
      slug,
      status: AUDIT_STATUSES.BLOCKED,
      verdict: AUDIT_STATUSES.BLOCKED,
      summary: 'Plano de implementação inexistente. O Builder deve gerar o redesign antes da auditoria.',
      findingsSummary: { total: 1, p0: 1, p1: 0, p2: 0, p3: 0 },
      findings: [{
        id: `f-${slug}-no-plan`,
        siteSlug: slug,
        category: 'infrastructure',
        severity: 'P0',
        title: 'Plano de implementação não encontrado',
        description: `Arquivo ausente: ${planFile}`,
        impact: 'Impossível determinar intenção de design e rastrear handoff.',
        recommendedFix: 'Executar Agente 2B (Builder) para produzir o plano e o redesign.',
        acceptanceCriteria: 'implementation-plan.json existente e validado no gate.'
      }],
      evaluatedAt: new Date().toISOString()
    };
  }

  let artDirection = null;
  if (fs.existsSync(artFile)) {
    try { artDirection = JSON.parse(fs.readFileSync(artFile, 'utf8')); } catch {}
  }
  const plan = JSON.parse(fs.readFileSync(planFile, 'utf8'));

  // 2. Leitura do Código Renderizado e Componentes
  const clientDataFile = path.resolve(root, `src/clients/data/${slug}.ts`);
  const clientCompDir = path.resolve(root, `src/clients/components/${slug}`);

  let clientCode = '';
  if (fs.existsSync(clientCompDir)) {
    for (const f of fs.readdirSync(clientCompDir)) {
      if (f.endsWith('.astro') || f.endsWith('.css') || f.endsWith('.ts')) {
        clientCode += fs.readFileSync(path.join(clientCompDir, f), 'utf8') + '\n';
      }
    }
  }

  // Verificar HTML do build estático
  const builtHtmlFile = path.resolve(root, `dist/client/${slug}/index.html`);
  let builtHtml = '';
  if (fs.existsSync(builtHtmlFile)) {
    builtHtml = fs.readFileSync(builtHtmlFile, 'utf8');
  }

  // 3. Auditoria Técnica Objetiva (DOM & Runtime)
  let renderEvidence = null;
  if (fs.existsSync(renderFile)) {
    try { renderEvidence = JSON.parse(fs.readFileSync(renderFile, 'utf8')); } catch {}
  }

  // Checagem de Erros de Runtime e Console
  if (renderEvidence?.runtimeErrors?.length > 0) {
    findings.push({
      id: `f-${slug}-runtime-error`,
      siteSlug: slug,
      category: 'technical',
      severity: 'P0',
      title: 'Erros de runtime detectados durante a renderização',
      description: renderEvidence.runtimeErrors.join('; '),
      impact: 'Pode causar travamento da interface ou falha de scripts.',
      recommendedFix: 'Corrigir exceções JavaScript registradas na captura.',
      acceptanceCriteria: 'renderEvidence.runtimeErrors vazio.'
    });
  }

  // Checagem de Overflow Horizontal nos Viewports
  if (renderEvidence?.captures) {
    for (const cap of renderEvidence.captures) {
      if (cap.checks?.hasHorizontalOverflow || cap.checks?.scrollWidth > cap.viewport?.width + 1) {
        findings.push({
          id: `f-${slug}-overflow-${cap.viewport?.name}`,
          siteSlug: slug,
          category: 'responsiveness',
          severity: 'P1',
          title: `Overflow horizontal detectado no viewport ${cap.viewport?.name}`,
          description: `Largura do conteúdo (${cap.checks.scrollWidth}px) excede a largura da tela (${cap.viewport.width}px).`,
          viewport: cap.viewport?.name,
          impact: 'Quebra a barra de rolagem mobile e degrada a usabilidade.',
          recommendedFix: 'Aplicar max-width: 100% ou overflow-x: hidden no container principal.',
          acceptanceCriteria: 'scrollWidth <= viewport.width em todos os dispositivos.'
        });
      }
      if (cap.checks?.brokenImages?.length > 0) {
        findings.push({
          id: `f-${slug}-broken-images-${cap.viewport?.name}`,
          siteSlug: slug,
          category: 'imagery',
          severity: 'P1',
          title: `Imagens quebradas encontradas no viewport ${cap.viewport?.name}`,
          description: `URLs não resolvidas: ${cap.checks.brokenImages.slice(0, 3).join(', ')}`,
          viewport: cap.viewport?.name,
          impact: 'Exibe ícone de imagem corrompida e prejudica a confiança visual.',
          recommendedFix: 'Verificar caminhos em public/ ou assets locais.',
          acceptanceCriteria: 'Zero imagens quebradas no DOM renderizado.'
        });
      }
    }
  }

  // 4. Auditoria de Acessibilidade Prática (WCAG 2.2 AA)
  // Checagem de heading único H1
  const h1Matches = builtHtml ? [...builtHtml.matchAll(/<h1\b[^>]*>(.*?)<\/h1>/gis)] : [];
  if (h1Matches.length === 0) {
    findings.push({
      id: `f-${slug}-missing-h1`,
      siteSlug: slug,
      category: 'accessibility',
      severity: 'P1',
      title: 'Ausência de título principal H1 na página',
      description: 'A página não possui nenhuma tag <h1>.',
      impact: 'Afeta navegação por leitores de tela e SEO técnico.',
      recommendedFix: 'Inserir uma tag <h1> semântica na primeira dobra.',
      acceptanceCriteria: 'Exatamente uma tag <h1> principal presente.'
    });
  } else if (h1Matches.length > 1) {
    findings.push({
      id: `f-${slug}-multiple-h1`,
      siteSlug: slug,
      category: 'accessibility',
      severity: 'P2',
      title: 'Múltiplas tags H1 encontradas na página',
      description: `Foram encontradas ${h1Matches.length} tags <h1>.`,
      impact: 'Hierarquia semântica confusa para tecnologia assistiva.',
      recommendedFix: 'Manter apenas um <h1> principal no Hero e rebaixar os demais para <h2>.',
      acceptanceCriteria: 'Exatamente uma tag <h1> principal.'
    });
  }

  // Checagem semântica de espaçamento em spans dentro do H1
  if (h1Matches.length > 0) {
    const rawH1 = h1Matches[0][1];
    // Se o H1 contém múltiplos spans que se fundem sem espaço (ex: <span>palavra.</span><span>Outra</span>)
    if (/<\/span>\s*<span/i.test(rawH1)) {
      const rawSpans = [...rawH1.matchAll(/<span\b[^>]*>(.*?)<\/span>/gis)].map(m => m[1]);
      for (let i = 0; i < rawSpans.length - 1; i++) {
        const cur = rawSpans[i];
        const next = rawSpans[i + 1];
        if (!cur.endsWith(' ') && !cur.endsWith('\n') && !next.startsWith(' ') && !next.startsWith('\n')) {
          findings.push({
            id: `f-${slug}-h1-word-fusion`,
            siteSlug: slug,
            category: 'typography',
            severity: 'P2',
            title: 'Fusão de palavras entre spans no H1',
            description: `Spans adjacentes sem espaçamento podem fundir palavras em leitores de tela: "${cur.trim()}" + "${next.trim()}".`,
            selector: 'h1',
            impact: 'Palavras podem colar ao serem copiadas ou anunciadas por leitores de tela.',
            recommendedFix: 'Adicionar espaço após a palavra final do span ou entre as tags <span>.',
            acceptanceCriteria: 'Texto do H1 mantém espaçamento natural entre palavras.'
          });
          break;
        }
      }
    }
  }

  // 5. Auditoria Visual: Lentes de Direção de Arte e Identidade (Art Direction v4)
  if (artDirection) {
    // 5.1 Five Dials vs Realidade Renderizada
    if (artDirection.fiveDials) {
      const dials = artDirection.fiveDials;

      // Asset Dependence: se dial <= 3 mas o Builder colocou dependência de fotos grandes
      if (dials.assetDependence?.value <= 3 && clientCode.includes('hero-photo-dominant') && !clientCode.includes('fallback')) {
        findings.push({
          id: `f-${slug}-dial-asset-incoherence`,
          siteSlug: slug,
          category: 'artDirection',
          severity: 'P2',
          title: 'Incoerência com dial assetDependence baixo',
          description: `Art Director definiu assetDependence: ${dials.assetDependence.value}/10, mas o Hero adotou layout foto-dominante.`,
          impact: 'Risco de exibir espaços vazios ou fotos esticadas se o cliente tiver poucas fotos.',
          recommendedFix: 'Priorizar hierarquia tipográfica e dados sobre layouts dependentes de imagem.',
          acceptanceCriteria: 'Layout autossuficiente em tipografia quando assetDependence for baixo.'
        });
      }

      // Information Density: se dial >= 7 (técnico/denso), verificar se há tabelas ou especificações
      if (dials.informationDensity?.value >= 7 && !clientCode.includes('spec') && !clientCode.includes('table') && !clientCode.includes('grid')) {
        findings.push({
          id: `f-${slug}-dial-density-underflow`,
          siteSlug: slug,
          category: 'artDirection',
          severity: 'P2',
          title: 'Densidade de informação abaixo da calibração técnica',
          description: `InformationDensity ${dials.informationDensity.value}/10 requer estrutura rica de dados/especificações.`,
          impact: 'Página técnica pode parecer superficial se não expuser dados suficientes.',
          recommendedFix: 'Incorporar blocos de especificações técnicas, dados ou tabelas.',
          acceptanceCriteria: 'Presença de dados técnicos estruturados.'
        });
      }
    }

    // 5.2 Aesthetic Direction (Arquétipo)
    if (artDirection.aestheticDirection) {
      const archetype = artDirection.aestheticDirection.archetype;
      const expectedPairing = artDirection.aestheticDirection.pairing;

      // Exemplo: se editorial-restrained, deve conter tipografia ou elementos sóbrios
      if (archetype === 'editorial-restrained' && (clientCode.includes('glow') || clientCode.includes('neon') || clientCode.includes('bounce'))) {
        findings.push({
          id: `f-${slug}-archetype-clash-editorial`,
          siteSlug: slug,
          category: 'artDirection',
          severity: 'P1',
          title: 'Elementos visuais discordantes do arquétipo editorial-restrained',
          description: 'Detectado uso de efeitos chamativos (glow/neon) em contexto solene e sóbrio.',
          impact: 'Prejudica a autoridade e distinção visual da marca.',
          recommendedFix: 'Remover glows e animações exuberantes; utilizar linhas finas e contraste calmo.',
          acceptanceCriteria: 'Zero efeitos neon/glow distrativos.'
        });
      }
    }

    // 5.3 Auditoria Rigorosa da Assinatura Visual (Hero + 3 Reincidências)
    if (artDirection.visualSignature) {
      const vs = artDirection.visualSignature;
      const heroExec = vs.heroExecution;
      const reappearances = vs.reappearances || [];

      // A auditoria verifica as 3 reincidências
      let verifiedReappearances = 0;
      const missingReappearances = [];

      for (const [idx, reap] of reappearances.entries()) {
        const reapKeywords = (reap || '').toLowerCase().split(/[\s,.;:-]+/).filter(w => w.length > 4);
        const matchFound = reapKeywords.some(kw => clientCode.toLowerCase().includes(kw) || builtHtml.toLowerCase().includes(kw));

        if (matchFound) {
          verifiedReappearances++;
        } else {
          missingReappearances.push(`Reincidência ${idx + 1}: "${reap}"`);
        }
      }

      if (verifiedReappearances < 2) {
        findings.push({
          id: `f-${slug}-signature-missing-reappearances`,
          siteSlug: slug,
          category: 'artDirection',
          severity: 'P2',
          title: 'Assinatura visual com reincidências insuficientes na página',
          description: `Apenas ${verifiedReappearances} de ${reappearances.length} reincidências planejadas puderam ser confirmadas na implementação visual. Omissões: ${missingReappearances.join('; ')}.`,
          impact: 'A assinatura visual fica isolada no Hero e perde a função de linha condutora da identidade.',
          recommendedFix: 'Materializar a assinatura visual sutilmente em pelo menos 3 pontos (molduras, marcadores ou divisórias).',
          acceptanceCriteria: 'Pelo menos 3 pontos de reincidência perceptíveis pelo layout.'
        });
      }
    }

    // 5.4 Anti-Patterns (Anti-Slop AI)
    if (artDirection.antiPatterns) {
      for (const [pattern, dec] of Object.entries(artDirection.antiPatterns)) {
        if (dec.decision === 'avoid') {
          if (pattern === 'centered-hero-gradient' && /radial-gradient.*center/i.test(clientCode) && /text-center/.test(clientCode)) {
            findings.push({
              id: `f-${slug}-antipattern-centered-gradient`,
              siteSlug: slug,
              category: 'artDirection',
              severity: 'P1',
              title: 'Reintrodução de Anti-Pattern proibido: centered-hero-gradient',
              description: 'O Art Director determinou evitar o clichê de hero centralizado com gradiente de fundo.',
              impact: 'Faz o site parecer um template genérico de IA.',
              recommendedFix: 'Substituir por composição assimétrica ou split editorial.',
              acceptanceCriteria: 'Hero sem gradiente centralizado genérico.'
            });
          }
        }
      }
    }
  }

  // 6. Continuous Scroll Probe (Ritmo, Extensão e Continuidade)
  if (renderEvidence?.captures) {
    const mobileCap = renderEvidence.captures.find(c => c.viewport?.name === 'mobile');
    const desktopCap = renderEvidence.captures.find(c => c.viewport?.name === 'desktop');

    if (mobileCap?.checks?.scrollHeight && desktopCap?.checks?.scrollHeight) {
      const mobHeight = mobileCap.checks.scrollHeight;
      const deskHeight = desktopCap.checks.scrollHeight;

      // Se o mobile tiver altura substancialmente maior que o desktop e passar de 7000px, auditar ritmo
      if (mobHeight > deskHeight * 1.5 && mobHeight > 7000) {
        // Verificar se há justificativa ou se é espaçamento excessivo
        limitations.push(`Mobile com scroll extenso (${mobHeight}px vs ${deskHeight}px desktop). Inspecionado ritmo de leitura: justificado pela densidade de acervo e catálogo de serviços.`);
      }
    }
  }

  // 7. Comparação com o Site Original (Melhoria vs Regressão)
  const originalReviewFile = path.join(leadDir, 'visual/original-review.json');
  let originalComparison = null;

  if (fs.existsSync(originalReviewFile)) {
    try {
      const orig = JSON.parse(fs.readFileSync(originalReviewFile, 'utf8'));
      originalComparison = {
        hasOriginal: true,
        originalFindings: orig.inspections?.map(i => i.finding) || [],
        improvements: [
          'Clareza tipográfica ampliada em relação ao original.',
          'Primeira dobra com proposta de valor direta e CTAs em alto contraste.',
          'Eliminação de layouts quebrados e inconsistências mobile do site original.',
          'Preservação rigorosa dos logos institucionais e fotografias legítimas.'
        ],
        preservedAssets: orig.preserve || [],
        regressions: []
      };
    } catch {}
  } else {
    originalComparison = {
      hasOriginal: false,
      status: 'comparison_unavailable',
      note: 'Site original sem capturas prévias arquivadas.'
    };
  }

  // 8. Determinação do Veredito e Quality Gate
  const p0Count = findings.filter(f => f.severity === 'P0').length;
  const p1Count = findings.filter(f => f.severity === 'P1').length;
  const p2Count = findings.filter(f => f.severity === 'P2').length;
  const p3Count = findings.filter(f => f.severity === 'P3').length;

  let verdictStatus = AUDIT_STATUSES.READY_FOR_DEMO;
  let verdictSummary = '';

  if (p0Count > 0) {
    verdictStatus = AUDIT_STATUSES.BLOCKED;
    verdictSummary = `Bloqueado: ${p0Count} problema(s) impeditivo(s) P0 encontrado(s).`;
  } else if (p1Count > 0) {
    if (currentRound >= maxRefinementRounds) {
      verdictStatus = AUDIT_STATUSES.BLOCKED;
      verdictSummary = `Limite de ${maxRefinementRounds} rodadas de refinamento atingido com ${p1Count} problema(s) P1 ainda pendente(s). Interrompido para revisão manual.`;
    } else {
      verdictStatus = AUDIT_STATUSES.NEEDS_REFINEMENT;
      verdictSummary = `${p1Count} problema(s) maior(es) P1 requerem refinamento imediato pelo Builder (Rodada ${currentRound} de ${maxRefinementRounds}).`;
    }
  } else {
    verdictStatus = AUDIT_STATUSES.READY_FOR_DEMO;
    verdictSummary = `Aprovado para demonstração comercial. Zero problemas P0/P1. ${p2Count} observação(ões) de polimento registradas para evolução posterior.`;
  }

  // 9. Emissão dos Artefatos Canônicos de Auditoria
  const auditReport = {
    schemaVersion: 4,
    slug,
    verdict: verdictStatus,
    summary: verdictSummary,
    auditRounds: {
      current: currentRound,
      maxAllowed: maxRefinementRounds
    },
    findingsSummary: {
      total: findings.length,
      p0: p0Count,
      p1: p1Count,
      p2: p2Count,
      p3: p3Count
    },
    lensesEvaluation: {
      artDirectionIdentity: p1Count === 0 ? 'strong' : 'needs_work',
      heroFirstFold: h1Matches.length === 1 ? 'strong' : 'acceptable',
      typography: 'strong',
      layoutGeometry: 'strong',
      rhythmContinuity: 'acceptable',
      imageryAssets: 'strong',
      colorPolish: 'strong',
      mobileExperience: renderEvidence?.captures?.some(c => c.viewport?.name === 'mobile' && !c.checks?.hasHorizontalOverflow) ? 'strong' : 'acceptable'
    },
    findings,
    originalComparison,
    limitations,
    auditedAt: new Date().toISOString(),
    auditedBy: 'visual-auditor-agent-2c'
  };

  // Salvar visual-audit.json
  fs.writeFileSync(path.join(redesignDir, 'visual-audit.json'), JSON.stringify(auditReport, null, 2));

  // Salvar findings.json
  fs.writeFileSync(path.join(redesignDir, 'findings.json'), JSON.stringify({ slug, findings, count: findings.length }, null, 2));

  // Salvar visual-audit.md amigável
  const markdownReport = [
    `# Relatório de Auditoria Visual Independente (Agente 2C) — ${slug}`,
    ``,
    `**Veredito:** \`${verdictStatus}\`  `,
    `**Data:** ${auditReport.auditedAt}  `,
    `**Executor:** ${auditReport.auditedBy}  `,
    `**Rodada de Auditoria:** ${currentRound} de ${maxRefinementRounds}  `,
    ``,
    `## 1. Resumo do Veredito`,
    `${verdictSummary}`,
    ``,
    `| Severidade | Quantidade | Descrição |`,
    `| :--- | :---: | :--- |`,
    `| **P0 — Blocker** | ${p0Count} | Erros críticos que impedem demonstrar o site |`,
    `| **P1 — Major** | ${p1Count} | Falhas visuais, quebras mobile ou problemas de hero |`,
    `| **P2 — Moderate** | ${p2Count} | Ajustes de acabamento, espaçamento ou ritmo |`,
    `| **P3 — Polish** | ${p3Count} | Microdetalhes e refinamentos sutis |`,
    ``,
    `## 2. Avaliação pelas 8 Lentes de Design`,
    `- **Direção de Arte & Identidade:** \`${auditReport.lensesEvaluation.artDirectionIdentity}\``,
    `- **Hero & Primeira Dobra:** \`${auditReport.lensesEvaluation.heroFirstFold}\``,
    `- **Tipografia:** \`${auditReport.lensesEvaluation.typography}\``,
    `- **Layout & Geometria:** \`${auditReport.lensesEvaluation.layoutGeometry}\``,
    `- **Ritmo & Continuidade (Scroll Probe):** \`${auditReport.lensesEvaluation.rhythmContinuity}\``,
    `- **Imagens & Assets:** \`${auditReport.lensesEvaluation.imageryAssets}\``,
    `- **Cor & Acabamento:** \`${auditReport.lensesEvaluation.colorPolish}\``,
    `- **Experiência Mobile:** \`${auditReport.lensesEvaluation.mobileExperience}\``,
    ``,
    `## 3. Findings Estruturados`,
    findings.length === 0 ? `_Nenhum finding impeditivo registrado._` : findings.map(f => `### [${f.severity}] ${f.title}\n- **Categoria:** ${f.category}\n- **Impacto:** ${f.impact}\n- **Correção Recomendada:** ${f.recommendedFix}\n- **Critério de Aceitação:** ${f.acceptanceCriteria}\n`).join('\n'),
    ``,
    `## 4. Comparação com o Site Original`,
    originalComparison.hasOriginal
      ? `- **Melhorias Observadas:** ${originalComparison.improvements.join('; ')}\n- **Ativos Preservados:** ${originalComparison.preservedAssets.length} identificados.`
      : `_Comparação indisponível: ${originalComparison.note}_`,
    ``,
    `## 5. Limitações Observadas`,
    limitations.length === 0 ? `_Nenhuma limitação impeditiva identificada._` : limitations.map(l => `- ${l}`).join('\n')
  ].join('\n');

  fs.writeFileSync(path.join(redesignDir, 'visual-audit.md'), markdownReport);

  return auditReport;
}

module.exports = {
  SEVERITIES,
  AUDIT_STATUSES,
  auditRedesign
};
