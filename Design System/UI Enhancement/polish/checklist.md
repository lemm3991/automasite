# Checklist de acabamento

Checklist local original. Registre evidência e pendência por item; aprovação automática de arquivo não substitui revisão visual.

## Fundação

- [ ] Cores, tipografia, espaçamento, raio, sombras e motion usam tokens coerentes.
- [ ] Escalas fluidas têm limites e funcionam com fontes reais e zoom de texto.
- [ ] Referência de composição materializada; não repetir a mesma família de cards em toda a página.

## Interação

- [ ] Links e botões têm affordance clara; hover, focus-visible e active foram conferidos.
- [ ] Cursor corresponde à ação; controles ocupados/disabled mantêm contexto.
- [ ] Quando houver fluxo: loading, sucesso, vazio, erro e retentativa têm texto e comportamento verificáveis.

## Movimento

- [ ] Um signature moment tem função ligada ao conteúdo, ou sua ausência foi uma escolha explícita.
- [ ] Motion budget e intensidade são registrados; não animar tudo.
- [ ] Entradas curtas e família consistente; nada essencial aguarda animação.
- [ ] Reduced motion, preferência alterada durante a sessão e ausência de JS preservam conteúdo.
- [ ] Sem loop decorativo, grandes áreas de blur animado ou parallax agressivo.

## Imagens

- [ ] Origem, direito de uso, alt, crop, resolução e proporção conferidos.
- [ ] Dimensões reservam espaço; imagem de hero não depende de lazy loading.
- [ ] Legendas e credenciais são reais; demonstrações estão identificadas.
- [ ] Hover não revela informação essencial; foco e touch têm equivalente.

## Mobile

- [ ] Primeira dobra tem hierarquia e ação legível em 360/390px.
- [ ] Sem overflow horizontal, texto cortado ou alvos pequenos.
- [ ] Ordem de leitura, foco e targets de 44px fazem sentido.
- [ ] Animação curta mantém boa leitura em aparelho modesto.

## Polish

- [ ] Cards repetidos, áreas mortas e uniformidade excessiva foram revisados.
- [ ] Transições de seção respeitam ritmo; detalhes servem à marca.
- [ ] Teclado e contraste foram inspecionados em tema real e forced colors.

Complementos: [acessibilidade](accessibility.md), [interações](interaction-checklist.md), [mobile](mobile-checklist.md).
