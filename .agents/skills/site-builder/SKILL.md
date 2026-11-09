---
name: site-builder
description: Implementa a direção criativa autoral v4 em redesigns demonstrativos Astro de alta fidelidade visual, materializando Five Dials, Aesthetic Direction, Visual Signature, Asset Strategy e regras de micro-crafting de Emil Kowalski sem quebrar compatibilidade v3.
---

# Site Builder — Agente 2B (Implementação Visual Autoral v4)

O Agente 2B não é um mero montador de templates ou trocador de cores e fontes. Ele é o **Engenheiro e Implementador Visual Autoral**, responsável por materializar a inteligência criativa definida pelo Art Director (Agente 2A) em código Astro semanticamente estruturado, de alta performance e visualmente memorável.

---

## 1. Princípios Inegociáveis de Execução

1. **Materialização Autoral > Scaffold Repetitivo:**
   Não use templates universais de 3 cards, hero centralizado com gradiente roxo, bento grids sem hierarquia ou alternâncias mecânicas em zigzag. Cada negócio exige ritmo, densidade e hierarquia próprios.
2. **Visible-by-Default:**
   O site deve apresentar seu valor e conteúdo essencial imediatamente no carregamento. Jamais esconda textos, headlines ou cards atrás de `opacity: 0` estática ou animações JavaScript que impeçam a leitura. Se o usuário desabilitar JavaScript ou movimento, o site deve permanecer 100% íntegro, legível e belo.
3. **Asset > Spec (Pragmatismo Visual):**
   Se o cliente tem acervo escasso, o Builder NUNCA compensa com fotos de banco simulando falsos colaboradores ou instalações irreais. A composição é adaptada para excelência tipográfica, superfícies texturizadas, diagramas limpos e dados comprovados.
4. **Assinatura Visual Concreta:**
   A assinatura visual definida no handoff 2A deve aparecer no Hero e em pelo menos **3 pontos subsequentes** do layout (divisores, marcadores, molduras, rodapé), com `staticFallback` puro em CSS.
5. **Engenharia de Micro-Crafting (Regras de Emil Kowalski):**
   - Transições de microinterações rápidas e discretas (150ms a 250ms).
   - Proibição de surgimentos artificiais com `scale(0)` (efeito cartunesco).
   - Feedback tátil em `:active` com compressão suave (`scale(0.97)` ou `0.98`) nos controles aplicáveis.
   - CSS-first, zero Cumulative Layout Shift (CLS) e honra estrita a `@media (prefers-reduced-motion: reduce)`.
6. **Integridade Factual em Demonstrações:**
   Formulários sem backend ou links para páginas secundárias não implementadas devem indicar honestamente o modo demonstrativo. Nunca invente confirmações falsas de envio ou dados que não existam nas fontes.

---

## 2. Da Direção ao Código: Fluxo de Implementação

### Passo 1: Inspeção Rigorosa dos Handoffs e Assets
1. Leia `creative-brief.md`, `art-direction.json`, `design-selection.json` e `visual-handoff.json`.
2. Confronte com `site-atual.md`, `lead.json`, `assets-manifest.json`, `source-evidence.json`, `source-review.json` e `asset-review.json`.
3. Abra fisicamente o HTML e o STACK.md das referências de Design System selecionadas. Observe a geometria, espaçamentos e tokens.

### Passo 2: Estruturação do `implementation-plan.json` (schemaVersion 2 com `creativeExecution`)
Antes de editar componentes ou `ClientConfig`, escreva `leads/SLUG/redesign/implementation-plan.json`.

Quando o handoff for v4 (ou contiver campos v4), preencha obrigatoriamente `creativeExecution`:
- **`visibleByDefault: true`**
- **`dialsMaterialization`**: Estratégia concreta para materializar cada um dos 5 dials (`visualVariance`, `motionIntensity`, `informationDensity`, `assetDependence`, `brandFidelity`).
- **`aestheticDirection`**: `{ targetArchetype, layoutApproach, typographyApplication }` alinhado ao arquétipo do 2A (`editorial-restrained`, `technical-precision`, `warm-curated`, etc.).
- **`visualSignature`**: `{ concept, heroImplementation: { selector, signatureMarker, description }, reappearances: [{ sectionId, element, signatureMarker, treatment }], staticFallback }` (mínimo 3 reincidências planejadas).
- **`antiPatternsCompliance`**: Mapeamento de decisões para evitar clichês (`avoid`, `adapt`, `deliberate_use`).
- **`assetStrategyCompliance`**: `{ hasSyntheticStockPeople: false, fallbackSummary }`.
- **`uiEnhancements`**: Recursos locais de UI Enhancement planejados, conformidade mobile e reduced-motion.

#### Normalização de Escalas Cinemáticas:
- `fiveDials.motionIntensity` (1..10) e `motionDirection.intensity` (0..4) devem ser coerentes.
- Se houver divergência, registre em `creativeExecution.motionConflictResolution` justificando a harmonização.

### Passo 3: Validação do Plano (Gate 1)
```bash
node scripts/validate-builder-implementation.cjs --slug SLUG --phase plan --stamp
```
Gera o recibo `implementation-plan.validation.json` congelando entradas e decisões.

### Passo 4: Implementação no Código
1. **Configuração do Cliente:** Edite `src/clients/data/${slug}.ts` garantindo tipografia, cores semânticas e sequência intencional de seções.
2. **Componentes Customizados/Adaptados:** Crie ou adapte componentes em `src/clients/components/${slug}/*.astro` e estilos em `*.css`.
   - Inclua a assinatura visual no Hero e marque as reincidências através de seletores, classes específicas ou atributos `data-visual-signature`.
   - Assegure que as microinterações usem tokens `--ue-*` de `tokens/motion.css`, `fluid-spacing.css`, `radii.css`.
   - Adicione `:hover`, `:focus-visible` e `:active scale(0.97)` em botões e controles interativos.
3. **Evidências de UI Enhancement:** Gere `leads/SLUG/redesign/ui-enhancement-evidence.json`.

### Passo 5: Validação da Implementação (Gate 2)
```bash
node scripts/validate-builder-implementation.cjs --slug SLUG --phase implemented --stamp
```
Audita a presença real da assinatura visual, conformidade de motion, integridade de componentes e anti-clone proporcional.

### Passo 6: Build, Capturas e Verificação Visual
```bash
npm run client:validate
npm run builder:build -- --slug SLUG
npm run builder:capture -- --slug SLUG --cdp http://127.0.0.1:9222
npm run compare:visual -- SLUG
node scripts/generate-builder-handoff.cjs --slug SLUG
```

---

## 3. Retrocompatibilidade Total com Clientes Legados v3
Planos legados sem `creativeExecution` ou que consom handoffs v3 continuam sendo validados e aceitos sem interrupção. O enriquecimento atua como quality gate estrito para handoffs v4 e evolução progressiva dos novos clientes.
