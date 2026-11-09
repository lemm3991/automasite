# Moldura de imagem

Valorizar uma fotografia com recorte, legenda e moldura discreta.

ID: portrait-frame · Família: hero/image-treatments · Intensidade: 1 (restrained) · Custo: low.

[Preview](../../../previews/index.html#portrait-frame) · [Fragmento](example.html) · [CSS](style.css)

## Uso manual

Carregue tokens/index.css, base.css e este style.css em um ancestral .ue-scope. O exemplo é um fragmento demonstrativo, sem dados de cliente ou template completo. Consulte o README da biblioteca para caminhos e lifecycle.

Não exige JavaScript.

## Cuidados

Não alterar rosto, produto ou informação relevante com recorte. Preservar dimensões para evitar CLS.

Entry animations require no-preference; transitions use zero-duration tokens; final content remains static.

Content and controls remain available without hover. Pointer transforms require hover:hover and pointer:fine.

Foco, contraste, crop e semântica precisam ser verificados no contexto final. Não concorrer com transforms ou seletores amplos de ParallaxScroll no mesmo nó.

Fonte: local-original, ISC. Nenhum código externo. [Checklists](../../../polish/checklist.md).
