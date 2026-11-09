# Retrato com máscara editorial

Dar protagonismo a uma imagem por um recorte de entrada finito.

ID: portrait-mask-reveal · Família: hero/signature-effects · Intensidade: 2 (subtle expressive) · Custo: medium.

[Preview](../../../previews/index.html#portrait-mask-reveal) · [Fragmento](example.html) · [CSS](style.css)

## Uso manual

Carregue tokens/index.css, base.css e este style.css em um ancestral .ue-scope. O exemplo é um fragmento demonstrativo, sem dados de cliente ou template completo. Consulte o README da biblioteca para caminhos e lifecycle.

Não exige JavaScript.

## Cuidados

Uma ocorrência por página como candidato a signature moment. Clip-path pode pintar; evitar imagens muito grandes.

Entry animations require no-preference; transitions use zero-duration tokens; final content remains static.

Content and controls remain available without hover. Pointer transforms require hover:hover and pointer:fine.

Foco, contraste, crop e semântica precisam ser verificados no contexto final. Não concorrer com transforms ou seletores amplos de ParallaxScroll no mesmo nó.

Fonte: local-original, ISC. Nenhum código externo. [Checklists](../../../polish/checklist.md).
