# Reveal por opacidade

Introduzir conteúdo onde transform já pertence a outro efeito.

ID: opacity-reveal · Família: motion/reveal · Intensidade: 1 (restrained) · Custo: low.

[Preview](../../../previews/index.html#opacity-reveal) · [Fragmento](example.html) · [CSS](style.css)

## Uso manual

Carregue tokens/index.css, base.css e este style.css em um ancestral .ue-scope. O exemplo é um fragmento demonstrativo, sem dados de cliente ou template completo. Consulte o README da biblioteca para caminhos e lifecycle.

Carregue motion/reveal/reveal.js uma vez e inicialize manualmente. Opções: once=true, threshold=0.08, reducedMotion=false; guardadas pelos limites do helper. Guarde e execute dispose() na desmontagem. Stagger usa data-ue-order, com cap 240ms.

## Cuidados

Não usar como loading ou para esconder texto importante.

Observer disabled and active animations canceled. Content remains visible.

Content and controls remain available without hover. Pointer transforms require hover:hover and pointer:fine.

Foco, contraste, crop e semântica precisam ser verificados no contexto final. Não concorrer com transforms ou seletores amplos de ParallaxScroll no mesmo nó.

Fonte: local-original, ISC. Nenhum código externo. [Checklists](../../../polish/checklist.md).
