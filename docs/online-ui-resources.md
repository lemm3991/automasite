# Recursos online: decisão para a camada local

Avaliação em 10/10/2026. Os 15 endereços foram tentados online; indisponibilidade e licenças incompletas estão registradas. Classificações são decisões arquiteturais desta tarefa, não permissões para instalar ou habilitar ferramentas. `LOCALIZE` significa materializar **o princípio com código original**, sem afirmar que copiamos o recurso. `ONLINE_AGENT_TOOL` significa candidato de consulta futura, sem configuração ou integração realizada.

| Recurso/fonte | Classe | Motivo |
| --- | --- | --- |
| [open-props.style](Confirmada para o repositório Open Props; não vendorado.) | LOCALIZE | Tokens como princípio; implementação local original. MIT permitiria subset, mas não agrega dependência nesta v1. |
| [utopia.fyi](Site consultado; licença do conteúdo/código não confirmada.) | REFERENCE_ONLY | Estudar interpolação; clamps calculados localmente, sem runtime online. |
| [reui.io/components](MIT declarada no catálogo gratuito; itens Pro exigem termos próprios e revisão do arquivo.) | NOT_USEFUL | Componentes e fluxos React/shadcn complexos não justificam migrar esta camada Astro. |
| [coss.com/ui](Repositório multilicença: declaração MIT específica para essas pastas, não licença universal do COSS.) | REFERENCE_ONLY | Padrões acessíveis úteis como referência; integração React/Base UI não necessária. |
| [vibeprompts.dev](Página consultada; termos de redistribuição não confirmados.) | ONLINE_AGENT_TOOL | Consulta criativa futura de alvos de seção; nenhum prompt instalado ou copiado. |
| [kinetics.colorion.co](Busca de license na página não encontrou texto; não copiar código.) | LOCALIZE | Princípio de desaceleração natural; curvas CSS locais originais sem motor spring. |
| [animatedbuttons.colorion.co](Página permite copiar em linguagem comercial, mas licença permissiva formal não confirmada.) | LOCALIZE | Família coerente de respostas de botão; implementar CSS próprio. |
| [motion-primitives.com](Licença confirmada no repositório oficial; site principal inacessível pela ferramenta; sem importação.) | REFERENCE_ONLY | Referência de intenção e composição de motion; evitar React/Motion como runtime desta camada. |
| [ui-skills.com](Agregador de autores diferentes; não assumir uma licença única para as skills.) | ONLINE_AGENT_TOOL | Playbooks para consulta futura, somente com seleção consciente e licença por item. |
| [designsystemchecklist.com](Site inacessível pela ferramenta; classificação provisória com base no guia.) | REFERENCE_ONLY | Critérios conceituais; checklist desta entrega é original. |
| [interfaces.rauno.me](Página consultada; licença não confirmada. Recomendações foram avaliadas, não adotadas como regras.) | LOCALIZE | Detalhes de interação inspiram checklist local original; sem transcrição. |
| [iconcreator.dev](Página sem conteúdo textual extraível; direitos sobre outputs e serviço não confirmados.) | NOT_USEFUL | Geração de ícones não é necessária para a infraestrutura de motion/polish. |
| [bg.ibelick.com](Página consultada, license não encontrada no texto; não copiar snippets.) | LOCALIZE | Princípios de linhas, textura e luz implementados originalmente em CSS/SVG local. |
| [component.gallery](Galeria consultada; licença do exemplo depende de cada origem.) | ONLINE_AGENT_TOOL | Consulta criativa futura quando faltar padrão específico; licenças variam conforme sistema de origem. |
| [designsystems.one](Site inacessível pela ferramenta; catálogo e termos não verificados, classificação provisória.) | ONLINE_AGENT_TOOL | Consulta futura de manuais de referência além do acervo local; não importar automaticamente. |

Resumo: LOCALIZE 5; REFERENCE_ONLY 4; ONLINE_AGENT_TOOL 4; NOT_USEFUL 2. NOT_USEFUL vale para esta primeira camada de sites Astro, não é avaliação universal do serviço.

Open Props tem licença MIT e suporte a subsets, mas seu pacote não é necessário para os poucos tokens desta v1. Utopia descreve interpolação fluida: os limites e coeficientes ficam nos arquivos CSS locais. Componentes React e MCPs externos não foram adicionados. Nenhuma referência externa é acessada pelo preview ou pelo site de cliente em runtime.

Fontes indicadas na tabela apoiam a finalidade observada. Para condições de licença e limites do escopo confirmado, consulte [o registro de licenças](ui-resource-licensing.md). Sites indisponíveis não foram tratados como verificados com sucesso.
