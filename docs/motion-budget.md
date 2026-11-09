# Motion budget: contrato conceitual local

Preparação para uso futuro. Nenhum valor foi adicionado às configurações de clientes ou aos agentes.

## Intensidade

| Nível | Nome | Uso |
| --- | --- | --- |
| 0 | static | Estado e tratamento sem animação |
| 1 | restrained | Resposta pequena, curta e discreta |
| 2 | subtle expressive | Pequena assinatura ou chegada mais presente |
| 3 | expressive | Exige justificativa de conteúdo e avaliação mobile |
| 4 | high impact | Raro; exige decisão explícita, evidência e fallback |

A biblioteca favorece 1–2 quando movimento faz sentido; tratamentos estáticos usam 0. Busca manual limita intensidade a 2 por padrão. Não há itens 3–4 nesta primeira versão. A plataforma de produção não recebeu novos defaults.

## Budget de atenção

```json
{
  "motionBudget": 4,
  "allocation": {
    "signatureMoment": 1,
    "sectionTransitions": 1,
    "imageInteractions": 1,
    "ctaInteractions": 1
  }
}
```

Budget representa famílias de atenção e intenção; não representa quatro animações literais, intensidade ou milissegundos. Uma família coerente de links pode aparecer em várias instâncias sem consumir um ponto por link. A soma das alocações deve caber no budget, mas quantidade, simultaneidade e duração também precisam ser revisadas. Animar uma lista inteira não fica aceitável apenas por chamá-la de uma família.

Budget 0 permite uma experiência estática bem acabada. Uma área sem necessidade de motion deve usar menos que o disponível; não preencher a cota. Para uma futura direção discreta, usar entrada curta, imagem estável e resposta apenas no CTA pode ser suficiente.

## Signature moment

Escolher no máximo um candidato por página, ou registrar ausência. A biblioteca oferece `portrait-mask-reveal`, `line-arrival` e `signature-corner`. Um detalhe não torna uma imagem fictícia, uma estatística inventada ou um selo falso aceitável.

O momento deve reforçar imagem, conteúdo ou estrutura reais; ter dimensões reservadas; funcionar sem hover; durar pouco; oferecer composição final estática em reduced motion. A máscara tem custo medium por potencial pintura de clip-path: usar área moderada e medir numa aplicação real. Não empilhar assinatura, glow, tilt e parallax no mesmo hero.

## Verificação futura

Registrar IDs, justificativa, elementos afetados, alocação, custo e fallback. Verificar primeira dobra, leitura com teclado, touch, JS indisponível e preferência alterada durante a sessão. Default do helper é once=true; repeat é opt-in e não oculta conteúdo ao sair da tela. Estes critérios ainda não foram conectados a um gate de produção.
