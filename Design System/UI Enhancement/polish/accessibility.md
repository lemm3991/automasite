# Acessibilidade

- Preservar botões, links, details/summary e ordem natural do DOM. Decoração usa aria-hidden e não intercepta o ponteiro.
- Navegar por Tab, Shift+Tab, Enter e Space; foco visível não pode ser recortado por wrappers.
- Conferir contraste sobre fundos reais em estado normal, hover, foco, ativo e disabled. As cores locais são demonstrações.
- Testar 200% de zoom de texto, 400% de zoom de página e largura de 320px; não remover outline globalmente.
- Reduced-motion remove entradas CSS, desativa observer e cancela animações ativas. Sem JS o conteúdo permanece visível.
- Nenhum texto essencial depende de hover; não fragmentar letras ou duplicar títulos para leitores de tela.
- Em fluxos futuros, associar erros a campos e anunciar resultado com região de status. aria-busy não substitui uma mensagem compreensível.
- A galeria e testes locais não constituem certificação WCAG de um site final.
