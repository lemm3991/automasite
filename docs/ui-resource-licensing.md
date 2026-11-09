# Registro de licenças de recursos UI

Verificado em 10/10/2026 com páginas e repositórios oficiais. Este registro descreve a evidência encontrada e a decisão de não incorporar código externo nesta entrega. Conteúdo gratuito ou uma frase “copy” não substitui uma licença permissiva clara. Não é uma certificação jurídica de todos os assets de cada domínio.

| Recurso / fonte | Licença encontrada | Vendorizar/adaptar código? | Só referência nesta entrega? | Pendência / escopo |
| --- | --- | --- | --- | --- |
| [open-props.style](Confirmada para o repositório Open Props; não vendorado.) | MIT | Potencialmente sim, dentro do escopo confirmado, com notices e revisão do item; não realizado | Sim; princípios locais originais quando LOCALIZE | undefined |
| [utopia.fyi](Site consultado; licença do conteúdo/código não confirmada.) | UNKNOWN | Não autorizado por este registro; UNKNOWN | Sim; princípios locais originais quando LOCALIZE | undefined |
| [reui.io/components](MIT declarada no catálogo gratuito; itens Pro exigem termos próprios e revisão do arquivo.) | MIT (free core); Pro separado | Potencialmente sim, dentro do escopo confirmado, com notices e revisão do item; não realizado | Sim; princípios locais originais quando LOCALIZE | undefined |
| [coss.com/ui](Repositório multilicença: declaração MIT específica para essas pastas, não licença universal do COSS.) | MIT (apps/ui e apps/origin) | Potencialmente sim, dentro do escopo confirmado, com notices e revisão do item; não realizado | Sim; princípios locais originais quando LOCALIZE | undefined |
| [vibeprompts.dev](Página consultada; termos de redistribuição não confirmados.) | UNKNOWN | Não autorizado por este registro; UNKNOWN | Sim; princípios locais originais quando LOCALIZE | undefined |
| [kinetics.colorion.co](Busca de license na página não encontrou texto; não copiar código.) | UNKNOWN | Não autorizado por este registro; UNKNOWN | Sim; princípios locais originais quando LOCALIZE | undefined |
| [animatedbuttons.colorion.co](Página permite copiar em linguagem comercial, mas licença permissiva formal não confirmada.) | UNKNOWN | Não autorizado por este registro; UNKNOWN | Sim; princípios locais originais quando LOCALIZE | undefined |
| [motion-primitives.com](Licença confirmada no repositório oficial; site principal inacessível pela ferramenta; sem importação.) | MIT | Potencialmente sim, dentro do escopo confirmado, com notices e revisão do item; não realizado | Sim; princípios locais originais quando LOCALIZE | undefined |
| [ui-skills.com](Agregador de autores diferentes; não assumir uma licença única para as skills.) | UNKNOWN | Não autorizado por este registro; UNKNOWN | Sim; princípios locais originais quando LOCALIZE | undefined |
| [designsystemchecklist.com](Site inacessível pela ferramenta; classificação provisória com base no guia.) | UNKNOWN | Não autorizado por este registro; UNKNOWN | Sim; princípios locais originais quando LOCALIZE | undefined |
| [interfaces.rauno.me](Página consultada; licença não confirmada. Recomendações foram avaliadas, não adotadas como regras.) | UNKNOWN | Não autorizado por este registro; UNKNOWN | Sim; princípios locais originais quando LOCALIZE | undefined |
| [iconcreator.dev](Página sem conteúdo textual extraível; direitos sobre outputs e serviço não confirmados.) | UNKNOWN | Não autorizado por este registro; UNKNOWN | Sim; princípios locais originais quando LOCALIZE | undefined |
| [bg.ibelick.com](Página consultada, license não encontrada no texto; não copiar snippets.) | UNKNOWN | Não autorizado por este registro; UNKNOWN | Sim; princípios locais originais quando LOCALIZE | undefined |
| [component.gallery](Galeria consultada; licença do exemplo depende de cada origem.) | UNKNOWN | Não autorizado por este registro; UNKNOWN | Sim; princípios locais originais quando LOCALIZE | undefined |
| [designsystems.one](Site inacessível pela ferramenta; catálogo e termos não verificados, classificação provisória.) | UNKNOWN | Não autorizado por este registro; UNKNOWN | Sim; princípios locais originais quando LOCALIZE | undefined |

## Confirmações e limites

- Open Props: texto MIT e titular no [LICENSE oficial](https://raw.githubusercontent.com/argyleink/open-props/main/LICENSE). Subset seria possível conservando notices; não foi necessário.
- Motion Primitives: MIT no [LICENCE.md oficial](https://github.com/ibelick/motion-primitives/blob/main/LICENCE.md). Compatibilidade React/Motion não justifica uso nesta camada.
- ReUI: MIT declarada para o núcleo gratuito no [catálogo oficial](https://reui.io/components). Produtos Pro ficam fora dessa confirmação e não foram usados.
- COSS: [README oficial](https://github.com/cosscom/coss/blob/main/README.md) declara MIT para apps/ui e apps/origin dentro de um repositório multilicença. Conferir o arquivo escolhido antes de qualquer futura cópia; não generalizar ao projeto inteiro.

Onze recursos ficaram UNKNOWN quanto a uma licença aplicável para copiar o material pretendido. Não é uma afirmação de que não possuam licença: é o limite da verificação realizada. Para UI Skills/Component Gallery, a licença precisa ser rastreada em cada recurso original. Direitos do site, exemplos, fontes, fotos e outputs de ferramentas podem diferir.

## Proveniência local

Todas as 34 receitas, tokens, helper e vetores de estudo foram implementados localmente e originalmente. O material novo usa ISC, alinhado ao campo license do package.json do projeto; ver [licença local](../Design%20System/UI%20Enhancement/LICENSE.md). Não foram copiados grandes trechos do PDF, snippets, prompts, fotos, fontes ou componentes proprietários. Não existem pacotes vendorados nem notices externos a incluir nesta v1.
