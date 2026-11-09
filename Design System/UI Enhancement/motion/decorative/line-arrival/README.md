# Linha de assinatura finita

Pontuar uma entrada com uma linha que se desenha uma única vez.

ID: line-arrival · Família: motion/decorative · Intensidade: 1 (restrained) · Custo: low.

[Preview](../../../previews/index.html#line-arrival) · [Fragmento](example.html) · [CSS](style.css)

## Uso manual

Carregue tokens/index.css, base.css e este style.css em um ancestral .ue-scope. O exemplo é um fragmento demonstrativo, sem dados de cliente ou template completo. Consulte o README da biblioteca para caminhos e lifecycle.

Não exige JavaScript.

## Cuidados

Decorativo: manter fora da árvore de acessibilidade. Não repetir em loop.

Entry animations require no-preference; transitions use zero-duration tokens; final content remains static.

Content and controls remain available without hover. Pointer transforms require hover:hover and pointer:fine.

Foco, contraste, crop e semântica precisam ser verificados no contexto final. Não concorrer com transforms ou seletores amplos de ParallaxScroll no mesmo nó.

Fonte: local-original, ISC. Nenhum código externo. [Checklists](../../../polish/checklist.md).
