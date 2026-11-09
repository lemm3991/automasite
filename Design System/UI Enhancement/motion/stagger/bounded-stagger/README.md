# Stagger limitado

Definir uma ordem curta para poucas unidades de informação.

ID: bounded-stagger · Família: motion/stagger · Intensidade: 1 (restrained) · Custo: low.

[Preview](../../../previews/index.html#bounded-stagger) · [Fragmento](example.html) · [CSS](style.css)

## Uso manual

Carregue tokens/index.css, base.css e este style.css em um ancestral .ue-scope. O exemplo é um fragmento demonstrativo, sem dados de cliente ou template completo. Consulte o README da biblioteca para caminhos e lifecycle.

Carregue motion/reveal/reveal.js uma vez e inicialize manualmente. Opções: once=true, threshold=0.08, reducedMotion=false; guardadas pelos limites do helper. Guarde e execute dispose() na desmontagem. Stagger usa data-ue-order, com cap 240ms.

## Cuidados

Limite de atraso total 240ms no runtime. Não sequenciar grandes listas ou informações urgentes.

Observer disabled and active animations canceled. Content remains visible.

Content and controls remain available without hover. Pointer transforms require hover:hover and pointer:fine.

Foco, contraste, crop e semântica precisam ser verificados no contexto final. Não concorrer com transforms ou seletores amplos de ParallaxScroll no mesmo nó.

Fonte: local-original, ISC. Nenhum código externo. [Checklists](../../../polish/checklist.md).
