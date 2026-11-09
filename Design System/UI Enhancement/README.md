# UI Enhancement local · v1

Biblioteca complementar aos 61 Design Systems: **34 peças originais**, não templates completos. Disponível para consulta manual; não conectada aos agentes, ao registry, aos layouts ou ao pipeline. Nenhuma dependência foi adicionada.

## Abrir e consultar

A partir da raiz do projeto:

```powershell
node scripts/serve-ui-enhancement.cjs
node scripts/search-ui-enhancement.cjs --query "juridico premium retrato editorial" --top 5
node scripts/search-ui-enhancement.cjs --category interactions --performance low --max-intensity 2 --mobile-safe --reduced-motion-safe --json
node scripts/validate-ui-enhancement.cjs
node --test tests/ui-enhancement.test.cjs
```

Preview: [galeria offline](previews/index.html) ou http://127.0.0.1:4327/previews/index.html após iniciar o servidor. O servidor serve exclusivamente esta biblioteca em loopback. Também é possível abrir o HTML direto no navegador: CSS, scripts clássicos e SVGs locais dispensam fetch/CDN. A galeria traz filtros simples por texto/categoria; a CLI faz ranking ponderado e normalização por sinônimos.

## Organização

- `tokens/`: motion, oito papéis tipográficos, spacing fluido, superfícies, sombras e raios.
- `motion/`: reveal, image, scroll, stagger, typography e decorative.
- `interactions/`: buttons, links, cards, navigation, accordions e media.
- `backgrounds/`: editorial, technical, grain, grid, lines e glow.
- `hero/`: reveals, image-treatments e signature-effects.
- `polish/`: checklists e duas receitas de composição parcial.
- `previews/`: galeria, imagens vetoriais de estudo e controles locais.

Cada peça possui CSS, fragmento HTML, guia e metadados em catalog.json. Há indicação de finalidade, nichos de uso plausível, intensidade 0–4, custo low/medium/high, contraindicações, JS, mobile e redução de movimento. Os booleanos de segurança descrevem o contrato dos exemplos locais; contraste, crop e conteúdo real precisam ser revisados em uma futura aplicação.

## Uso manual e isolamento

Carregue apenas os tokens, base.css e as receitas escolhidas em um ancestral `.ue-scope`. Nenhum import ou binding em produção foi adicionado. Prefixo `ue-` e tokens `--ue-*` evitam disputar nomes com CSS existente. Não adicionar `reveal`, `tilt-card` ou `floating-panel` nesses elementos; não compartilhar o nó de transform com ParallaxScroll. Tokens mapeiam opcionalmente os `--color-*`, `--font-*` e `--radius-base` atuais. Cores de exemplo não certificam contraste da marca.

```html
<div class="ue-scope" id="escopo-escolhido">
  <div data-ue-reveal="slide" data-ue-order="0">Conteúdo sempre disponível</div>
</div>
<script src="CAMINHO-LOCAL/motion/reveal/reveal.js"></script>
<script>
  const dispose = window.UIEnhancement.init(document.getElementById('escopo-escolhido'), {
    once: true, threshold: 0.08
  });
  // Execute dispose() ao desmontar ou antes de reinicializar com novas opções.
</script>
```

O helper não se inicializa sozinho. Suporta fade/slide, stagger limitado a 240ms, once/repeat, threshold 0–1, cancelamento por foco e reduced-motion. Repeat deve ser uma escolha consciente; o conteúdo não desaparece ao sair da tela. Não há scroll listener contínuo, parallax ou loop de frames. Sem JS, observer ou Web Animations, o estado final continua visível. A preferência do sistema sempre prevalece; a opção reducedMotion=true apenas reduz adicionalmente para demonstração.

## Manutenção

Edite metadados e receitas; depois gere novamente a galeria e valide:

```powershell
node scripts/build-ui-enhancement-preview.cjs
node scripts/validate-ui-enhancement.cjs
node --test tests/ui-enhancement.test.cjs
```

A galeria é o único local que importa o acervo inteiro. Em futura aplicação, selecionar peças por necessidade. Valores centrais ficam nos tokens; endpoints de keyframes, posições geométricas e frações de composição são estruturais. O recorte da máscara, escala, distâncias, durações e curvas são configuráveis por tokens. O easing spring-soft é uma curva CSS original sem simulação física de mola.

Consulte os documentos em docs: estado atual, motion-budget, opções RAG, licenças, recursos online e contrato futuro. Esta entrega não ensina nem modifica o raciocínio dos agentes. Licença [ISC](LICENSE.md) para o material original; nenhum código de terceiros foi vendorado.
