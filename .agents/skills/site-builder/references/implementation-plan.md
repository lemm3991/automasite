# Contrato do plano de implementação (schemaVersion: 2 com Execução Criativa v4)

Arquivo por lead: `leads/SLUG/redesign/implementation-plan.json`. schemaVersion: 2. Incluir `createdBy`, a identidade real do executor.

Siga também `docs/pipeline-evidence-contract.md`: acrescentar `source-evidence.json`, `source-review.json` e `asset-review.json` às entradas; `factIds` a cada claim; desktop/mobile e `selectors` (logo, message, cta, identity, photo) ao hero; `renderCheck` (selector, minColumns?, styles?) a cada `implementationEvidence`. Descrição e legendas de assets devem corresponder à inspeção validada.

## Campos Canônicos do Plano

- `slug`, `concept`: cliente e conceito recebido do 2A.
- `inputs`: `[{path}]` com `creative-brief.md`, `art-direction.json`, `design-selection.json`, `visual-handoff.json`, `site-atual.md`, `lead.json` e `assets-manifest.json`, `source-evidence.json`, `source-review.json`, `asset-review.json`.
- `hero`: `{sectionId, direction, asset, baseComponent, action, changes:[], desktop, mobile, selectors}`.
- `references`: `[{id, sourcePath, stackPath, observations: [{excerpt, element, appliedTo: [sectionId], reinterpretation}], decision?, reason?}]`.
- `assets`: `[{path, sourcePath, role, description, inspection: {method: "image-view", observed}}]`.
- `claims`: `[{id, text, sourcePath, sourceExcerpt, usedIn: [sectionId ou "business"], factIds: []}]`.
- `sections`: `[{id, type, variant, action, candidateComponents: [path], outputPath, reason, changes: [], referenceIds: [], claimIds: [], assetPaths: []}]`. `action`: keep/configure/adapt/create.
- `similarityJustification`: `{outroSlug: justificativa específica}`, quando necessária.
- `upstreamCorrections` e `productionPending`: registrar ajustes ao 2A e pendências reais.
- `uiEnhancements`: `{planned: [{id, targetSection, selector, affectedComponent, implementationPath, intensity, mobileFallback, reducedMotion, performanceCost, justification?}], motionBudget, signatureMoment: {element, trigger, behavior, mobile, reducedMotion}, microInteractions: [{component, states, tokenTransition}], compositionTargetCompliance: {sectionId: {targetType, avoidedPatterns, implementedLayout}}}`.
- **`creativeExecution` (Obrigatório quando recebido handoff v4):**
  - `visibleByDefault`: booleano (deve ser `true`). Garante que todo conteúdo essencial esteja imediatamente legível sem depender de scripts ou animações.
  - `dialsMaterialization`: `{ visualVariance: {strategy}, motionIntensity: {strategy}, informationDensity: {strategy}, assetDependence: {strategy}, brandFidelity: {strategy} }`. Mapeia como os 5 dials de calibração afetam a implementação prática.
  - `motionConflictResolution`: obrigatório apenas se houver divergência entre `fiveDials.motionIntensity` e `motionDirection.intensity`.
  - `aestheticDirection`: `{ targetArchetype, layoutApproach, typographyApplication }`. Interpretação em layout, grids e tipografia dos 10 arquétipos autorais.
  - `visualSignature`: `{ concept, heroImplementation: { selector, signatureMarker, description }, reappearances: [{ sectionId, element, signatureMarker, treatment }], staticFallback }`. Manifestação no hero e em pelo menos 3 pontos subsequentes do site, com fallback estático em CSS puro.
  - `antiPatternsCompliance`: mapeamento das 7 decisões anti-clichê (`avoid`, `adapt`, `deliberate_use`), proibindo o uso de itens `avoid` sem justificativa excepcional.
  - `assetStrategyCompliance`: `{ hasSyntheticStockPeople: false, fallbackSummary }`. Respeito estrito ao acervo real sem inserção de colaboradores falsos de banco de imagens.
- `implementationEvidence`: preencher pós-implementação, `[{referenceId, sectionId, codePath, codeExcerpt, explanation, renderCheck}]`.
- `ui-enhancement-evidence.json`: gerado em `leads/SLUG/redesign/ui-enhancement-evidence.json`.

## Comandos de Validação e Gates:

```bash
node scripts/validate-builder-implementation.cjs --slug SLUG --phase plan --stamp
node scripts/validate-builder-implementation.cjs --slug SLUG --phase implemented --stamp
```

O gate comprova rastreabilidade, integridade das diretrizes criativas v4, materialização da assinatura visual, ausência de alegações falsas e conformidade de motion e acessibilidade.
