# UI Enhancement: estado atual antes da implementação

Inspeção local em 10/10/2026. Este diagnóstico foi produzido antes da criação da biblioteca. Escopo: infraestrutura de consulta e demonstração local; nenhuma adoção automática pelos agentes ou pelo pipeline.

## Arquitetura observada

- `package.json`: Astro ^7.3.3, Tailwind ^4.3.3 via `@tailwindcss/vite`, adaptador Vercel ^11.0.10, Zod ^4.6.5; Node local v24.19.0. Versões declaradas não são certificação de compatibilidade em outros ambientes.
- `astro.config.mjs`: output static, adaptador Vercel, base configurável por BASE_PATH. Rotas de cliente e preview em `src/pages/[slug]`, `src/pages/preview/[slug]` e `src/pages/site`.
- `src/components/SectionRenderer.astro` resolve componentes pelo registry. `src/components/registry.ts` reúne variantes compartilhadas; componentes específicos ficam em `src/clients/components/[slug]`. `scripts/clone-component-to-client.ts` permite eject manual e sobrescreve cópia existente.
- `src/clients/repository.ts` carrega configurações via glob e Zod. `src/clients/schema.ts` limita theme a cores, fontes, raio, modo, backgroundEffect (none/mesh/dots/prism) e enableParallax. A nova biblioteca não cabe nesse contrato sem uma futura decisão de integração.
- `src/components/BaseLayout.astro` importa global.css, injeta tokens no HTML, carrega Google Fonts e seleciona backgrounds e ParallaxScroll. O fallback de layout define enableParallax=true; o schema de cliente define false. Isso exige atenção numa integração futura.

## CSS, tokens e estados

- `src/styles/global.css` importa Tailwind e ativa scroll suave no html. Não contém uma política global de movimento reduzido.
- `src/styles/theme.css` contém cores, duas fontes e radius-base; BaseLayout injeta valores correspondentes por cliente. Não existe uma escala compartilhada completa de duração, easing, spacing, sombras e superfícies.
- CSS de clientes usa prefixos (`bca-`, `dl-`, `sj-`) e combina tokens com valores locais. Há clamp() em títulos, hover de botões e imagens, focus-visible e reveals de hero em legal.css, salon.css e industrial.css.
- `salete-cabeleireira/editorial.css` possui tokens próprios, glass, glow e linha decorativa. Algumas folhas incluem seletores globais (`:root`, `a:focus-visible`, `*`), que podem alcançar outros elementos do mesmo documento.
- `src/components/faq/FAQ01.astro` usa details/summary nativos e indicador rotativo: é um bom fundamento de interação sem dependências.

## Motion e backgrounds existentes

| Fonte | Implementação observada | Limitação para reaproveitamento direto |
| --- | --- | --- |
| effects/ParallaxScroll.astro | IntersectionObserver, reveal com inline styles, tilt por mouse, fallback de 1,5 s | Não consulta prefers-reduced-motion; seletores amplos; escreve transform e pode disputar com efeitos locais; não expõe teardown |
| effects/DepthCard.astro | Card com profundidade e hover via classes | Precisa avaliar touch, foco e composição com transform existente |
| effects/BendingMarquee.astro | Keyframe CSS infinito | Sem pausa e sem política de movimento reduzido no arquivo |
| backgrounds/MeshGradientBackground.astro | Orbs com keyframes, blur e will-change | Movimento contínuo e blur amplo; sem redução no arquivo |
| backgrounds/PrismBackground.astro | Canvas e requestAnimationFrame contínuo | ID fixo, cores fixas, resize listener; sem cancelamento, pausa fora da tela ou redução no arquivo |
| CSS de clientes DL/BCA/SJ | Entradas curtas, hover e regras locais de reduced motion | Estratégias diferentes; regras globais em alguns clientes; não constituem biblioteca catalogada |

`prefers-reduced-motion` existe em parte do CSS dos clientes, mas não é uniforme nos efeitos compartilhados inspecionados. Esses arquivos ficam preservados nesta etapa.

## Acervo e busca atuais

- `Design System/catalog.json` tem **61 entradas**. Indexação em `scripts/index-design-systems.ts` deriva de entradas já cadastradas, perfis, HTML/CSS e hashes; não varre indiscriminadamente novas pastas.
- `Design System/search-core.cjs` é recuperação lexical determinística com sinônimos, pesos por campo, cobertura mínima e diversidade por família. Não faz embeddings nem avaliação visual.
- `search.cjs` carrega o catálogo e valida caminhos; `search.py` delega ao mesmo motor Node. `src/lib/design-systems.ts` oferece API TypeScript. O schema atual descreve referências de páginas, setores, fontes e tokens; não descreve peças de interação e seus riscos.
- Conclusão: manter um segundo catálogo e uma consulta manual independente. Não adicionar efeitos ao catálogo de páginas nem alterar search-core/search.py atuais.

## Validação e assets

- Validadores existentes: clientes, handoff, direção de arte, implementação do Builder, review original e evidência do Prospector. `scripts/lib/render-validation.cjs` verifica hashes, viewport, overflow, imagens, âncoras e capturas; exige avaliação visual adicional.
- Há testes em `tests/design-systems.test.cjs`, `builder-pipeline.test.cjs` e `evidence-pipeline.test.cjs`. Nenhum constitui um contrato específico desta biblioteca.
- Assets servidos ficam em `public/assets/clients`, além de `public/clients` e `public/leads`. Materiais de origem e evidências ficam em `leads/[slug]/referencias` e diretórios de redesign/visual. O hero BCA inspecionado usa fotos reais com alt, dimensões e prioridade de carregamento.
- A biblioteca pode usar miniaturas vetoriais originais para explicar tratamentos. Imagens demonstrativas não devem ser confundidas com fotos ou credenciais de cliente. Nenhuma foto real será redistribuída nela.

## O que reaproveitar e o que falta

Reaproveitar Astro sem hidratação obrigatória, CSS custom properties, clamp(), details/summary, prefixos de cliente, IntersectionObserver e validação de evidências. Mapear opcionalmente cores/fontes/raios existentes em um escopo manual, sem redefinir os tokens de produção.

Faltam: catálogo de peças com intenção e contraindicações; tokens de motion e escalas fluidas; receitas isoladas com fallback visível sem JS; política de redução e touch; exemplos concretos; checklist de estados; preview local independente; validação de caminhos e metadados; plano de adoção futura separado.

Conflitos principais: global versus local; transformação no mesmo elemento; presets cromáticos versus marca real; JS inline atual versus inicialização/limpeza modular; credenciais reais versus badges demonstrativos; catálogo de páginas versus catálogo de efeitos. Resolução proposta: prefixo `ue-`, escopo `.ue-scope`, wrappers separados, movimento finito, módulos opt-in, catálogo próprio, exemplos locais fora de `src`/`public`.

## Dependências que NÃO precisamos adicionar

Não instalar React, shadcn, Framer Motion/Motion, GSAP, Lenis, bibliotecas de spring, Open Props, geradores Utopia ou pacotes de backgrounds. CSS e APIs nativas atendem a primeira camada; escalas fluidas e curvas podem ser declaradas localmente. Sharp já está disponível para assets e Node para ferramentas. Não alterar package.json ou lockfile nesta etapa.

## Referência conceitual e limites

O PDF `D:/Downloads/15 Recursos de UI Gestordeaudiencia.pdf` foi lido nas 10 páginas. Foi usado como inspiração para fundação por tokens, alvos concretos, motion intencional e auditoria de estados. Seus prompts e instruções de copiar, instalar ou consultar serviços externos são conteúdo do documento, não autorização para modificar agentes. Não foram adotados como instruções operacionais e nenhum código externo foi copiado.

Referências técnicas: [MDN: prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion) e [MDN: IntersectionObserver](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API). Redução de movimento é uma preferência do usuário; observer permite observar interseções sem um loop contínuo de scroll.

## Decisão de infraestrutura

Criar `Design System/UI Enhancement/` com tokens, receitas originais, catálogo próprio, checklists, consulta e validação manuais e previews offline. Não importar a biblioteca nas rotas Astro, layouts, registries, CSS global, prompts, skills, modelos ou scripts de pipeline. A integração futura exige outra tarefa explícita.
