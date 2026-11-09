# Contrato Canônico: Art Director (2A) → Builder (2B)

Integração ativa no Agente 2A (Diretor de Arte). O Diretor de Arte consulta localmente a biblioteca via `scripts/search-ui-enhancement.cjs` e publica `compositionTarget`, `motionDirection`, `interactionPlan`, `polishRequirements` e `selectedUIEnhancements` em `creative-decision.json`, `art-direction.json` e `visual-handoff.json`. O Builder (2B) consumirá esses campos na etapa seguinte.

## Exemplo documental

Os IDs abaixo existem na biblioteca, mas não estão selecionados para um cliente real.

```json
{
  "schemaVersion": 1,
  "catalogVersion": "1.0.0",
  "compositionTarget": {
    "description": "Retrato dominante, título editorial, texto breve e ação legível",
    "referenceIds": [],
    "verifiedAssets": [],
    "mobilePriority": ["title", "context", "primaryAction"]
  },
  "motionDirection": {
    "personality": "restrained-premium",
    "intensity": 2,
    "motionBudget": 4,
    "allocation": {
      "signatureMoment": 1,
      "sectionTransitions": 1,
      "imageInteractions": 1,
      "ctaInteractions": 1
    },
    "signatureMoment": "portrait-mask-reveal",
    "sectionReveal": "soft-reveal",
    "imageBehavior": "image-hover",
    "buttonBehavior": "arrow-slide",
    "linkBehavior": "link-underline",
    "revealOptions": { "once": true, "threshold": 0.08 }
  },
  "interactionPlan": [
    {
      "targetRole": "primaryAction",
      "resourceId": "arrow-slide",
      "states": ["default", "hover", "focus-visible", "active"],
      "reducedMotion": "static icon and visible focus",
      "reason": "Indicar direção sem atrasar o CTA"
    }
  ],
  "polishRequirements": [
    "tokens consistent",
    "keyboard focus visible",
    "real asset crop and dimensions",
    "no essential content on hover",
    "reduced motion and no JS fallback",
    "mobile first fold reviewed"
  ]
}
```

## Responsabilidades de informação

compositionTarget descreve relações espaciais e hierarquia, não uma página pronta. referenceIds deve apontar às referências reais do catálogo principal; verifiedAssets deve conter caminhos existentes, origem, direito de uso, dimensões e função confirmados. Arrays vazios significam preparação incompleta e não devem passar como seleção final.

motionDirection define personalidade, intensidade 0–4, budget, uma assinatura ou null e IDs existentes. A soma da alocação cabe no budget. Uma assinatura não precisa existir em todo projeto. Justificar qualquer intensidade 3/4, custo alto ou repetição; os booleanos do catálogo descrevem apenas os exemplos locais.

interactionPlan liga cada recurso a um papel ou seletor isolado, motivo, estados esperados, touch e fallback. No fluxo real, adicionar disabled, loading, erro, sucesso e retentativa quando aplicáveis. Não esconder dados essenciais atrás de hover, máscara ou JS. Resolver concorrência de transforms por wrappers e evitar seletores do ParallaxScroll atual.

polishRequirements precisa transformar-se futuramente em evidências verificáveis: viewport, screenshot, estado de foco, contraste, ausência de overflow e preferência de movimento. Os checklists já estão em `Design System/UI Enhancement/polish`.

## Integração futura ainda pendente

1. Ensinar o Art Director a consultar a CLI e inspecionar candidatos com o cliente real.
2. Definir armazenamento/schema oficial e validar referências, assets, alocações, IDs e contraindicações.
3. Ensinar o Builder a carregar somente as peças escolhidas, mapear tokens da marca e gerir lifecycle.
4. Decidir conflito com reveal/parallax existente; conectar validação de estados e motion aos gates.
5. Fazer piloto controlado com comparação mobile/desktop, acessibilidade e performance.

Nenhuma dessas etapas está ligada ao pipeline atual. Não existe fallback automático por nicho nem despacho de modelos nesta infraestrutura.
