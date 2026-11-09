# Opções de busca e RAG

## Decisão desta etapa

34 peças revisáveis cabem num catálogo estruturado. Foi implementada consulta determinística local em `scripts/search-ui-enhancement.cjs`, independente de `Design System/search-core.cjs`, search.py e do catálogo de 61 páginas.

Ranking por termo normalizado: tags +8, goodFor +6, visualPurpose +4, nome +3, categoria/família +2. Cada termo soma apenas o campo de maior prioridade. Há normalização de acentos, aliases PT/EN e remoção de palavras comuns. Cobertura mínima 25%, score lexical inicial mínimo 6; score final multiplica por 0,5 + 0,5 × cobertura. ID exato recebe +100. Custo medium reduz rankScore em 1, high em 3. Empates usam intensidade e ID. Sem correspondência, retornar vazio; nunca escolher um padrão genérico silenciosamente.

Filtros: category, goodFor, maxIntensity, performance, mobileSafe e reducedMotionSafe. MaxIntensity padrão 2 é apenas default da busca manual. Filtros sem query podem listar candidatos com score 0 e motivo explícito. Resultado explica score, rankScore, termos/tags correspondentes, campos, contraindicações e caminhos. A galeria usa um filtro textual simples, não o ranking da CLI.

## Embeddings, futuramente

| Opção | Benefício esperado | Custo/dependências | Quando considerar |
| --- | --- | --- | --- |
| Metadados + aliases atuais | Auditável, offline, estável e barato | Node existente; revisão manual do catálogo | Agora, para 25–35 peças |
| Busca lexical ampliada | Mais vocabulário e sinais sem infraestrutura externa | Manutenção de sinônimos e benchmarks | Quando consultas reais perderem peças relevantes |
| Embeddings locais | Aproximar descrições que não compartilham vocabulário | Modelo local, runtime, índice vetorial, memória, versionamento e avaliação | Centenas de peças e falhas semânticas documentadas |
| Embeddings remotos | Melhor cobertura de intenção em consultas amplas | API, custo por índice/consulta, rede na fase criativa, governança e cache | Somente se ganho medido justificar serviço externo |
| Índice multimodal de previews | Comparação de composição/atmosfera | Modelo visual, atualização de imagens e avaliação humana | Quando metadados não descrevem diferenças visuais úteis |

Não foram criados embeddings, banco vetorial, downloads de modelo ou chamada de IA na busca. Avaliar posteriormente recall das consultas reais, ranking por avaliadores e casos negativos. Um embedding não deve substituir filtros de custo, acessibilidade, licenças ou compatibilidade. O navegador de um site de cliente não deve depender de consultas externas.
