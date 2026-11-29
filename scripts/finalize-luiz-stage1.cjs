const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const sharp = require('sharp');

const rootDir = path.resolve(__dirname, '..');
const slug = 'luiz-fernando-matias';
const base = path.join(rootDir, 'leads', slug);
const refDir = path.join(base, 'referencias');
const visualDir = path.join(base, 'visual');
fs.mkdirSync(visualDir, { recursive: true });

function sha256(p) {
  return crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
}

async function run() {
  const now = new Date().toISOString();
  const h1Sel = 'html:nth-of-type(1) > body:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(4) > div:nth-of-type(1) > main:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(1) > section:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > section:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > section:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(2) > div:nth-of-type(2) > div:nth-of-type(1) > div:nth-of-type(1) > h1:nth-of-type(1)';
  const taglineSel = 'html:nth-of-type(1) > body:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(4) > div:nth-of-type(1) > main:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(1) > section:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > section:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > section:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(2) > div:nth-of-type(2) > div:nth-of-type(1) > div:nth-of-type(2) > p:nth-of-type(1)';
  const servicesSel = 'html:nth-of-type(1) > body:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(4) > div:nth-of-type(1) > main:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(1) > section:nth-of-type(2) > div:nth-of-type(2) > div:nth-of-type(1) > section:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > section:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > div:nth-of-type(3) > p:nth-of-type(1)';
  const emailSel = 'html:nth-of-type(1) > body:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(4) > div:nth-of-type(1) > main:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(1) > section:nth-of-type(3) > div:nth-of-type(2) > div:nth-of-type(1) > section:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > section:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > div:nth-of-type(3) > p:nth-of-type(1)';
  const phoneSel = 'html:nth-of-type(1) > body:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(4) > div:nth-of-type(1) > main:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(1) > section:nth-of-type(3) > div:nth-of-type(2) > div:nth-of-type(1) > section:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > section:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > div:nth-of-type(4) > p:nth-of-type(1)';

  const sourceReview = {
    schemaVersion: 1,
    reviewedBy: 'prospector-agent',
    reviewedAt: now,
    niche: 'Advocacia Cível, Trabalhista, Previdenciária e Extrajudicial',
    audience: 'Pessoas físicas, famílias, trabalhadores, segurados do INSS e proprietários em Forquilhinha e região Sul de Santa Catarina que precisam de orientação jurídica clara e acompanhamento completo.',
    businessModelReason: 'Escritório individual liderado por Luiz Fernando Iladi Matias (OAB/SC 57.323), com atuação técnica nas esferas judicial e extrajudicial aliada ao atendimento humanizado em Forquilhinha/SC.',
    primaryEntityId: 'sede-principal',
    primaryEntityReason: 'Atuação principal em Forquilhinha/SC pelo advogado titular Luiz Fernando Iladi Matias (OAB/SC 57.323), com atendimento direto pelo WhatsApp (48) 98809-4141 e e-mail.',
    facts: [
      {
        id: 'company-name',
        kind: 'name',
        entityId: 'sede-principal',
        value: 'Luiz Fernando Iladi Matias Advocacia',
        status: 'verified',
        evidence: [{ pageId: 'page-1', selector: h1Sel, quote: 'Luiz Fernando Iladi Matias Advocacia' }]
      },
      {
        id: 'lawyer-name',
        kind: 'founders',
        entityId: 'sede-principal',
        value: 'Luiz Fernando Iladi Matias',
        status: 'verified',
        evidence: [{ pageId: 'page-3', selector: 'html:nth-of-type(1) > body:nth-of-type(1) > main:nth-of-type(1) > section:nth-of-type(1) > h1:nth-of-type(1)', quote: 'Luiz Fernando Iladi Matias' }]
      },
      {
        id: 'oab-number',
        kind: 'identity',
        entityId: 'sede-principal',
        value: 'OAB/SC 57.323',
        status: 'verified',
        evidence: [{ pageId: 'page-3', selector: '[id="dossie-oab"]', quote: 'Advogado | OAB/SC 57.323' }]
      },
      {
        id: 'brand-pillars',
        kind: 'positioning',
        entityId: 'sede-principal',
        value: 'Respeito. Resultados. Humanizado',
        status: 'verified',
        evidence: [{ pageId: 'page-1', selector: taglineSel, quote: 'Respeito. Resultados. Humanizado' }]
      },
      {
        id: 'practice-areas',
        kind: 'service',
        entityId: 'sede-principal',
        value: 'Direito Civil, Trabalhista, Previdenciário, divórcios, inventários e regularização de imóveis',
        status: 'verified',
        evidence: [
          { pageId: 'page-3', selector: '[id="dossie-servicos"]', quote: 'Oferece serviços nas áreas de Direito Civil, Trabalhista, Previdenciário, divórcios, inventários e regularização de imóveis.' },
          { pageId: 'page-1', selector: servicesSel, quote: 'Decisões jurídicas podem ser difíceis e complicadas, por isso é importante ter uma abordagem fundamentada em informações corretas.' }
        ]
      },
      {
        id: 'client-commitment',
        kind: 'positioning',
        entityId: 'sede-principal',
        value: 'Ao contratar nossos serviços, você pode ter a certeza de que estaremos à sua disposição em todas as etapas do processo.',
        status: 'verified',
        evidence: [{ pageId: 'page-1', selector: servicesSel, quote: 'Ao contratar nossos serviços, você pode ter a certeza de que estaremos à sua disposição em todas as etapas do processo.' }]
      },
      {
        id: 'phone-main',
        kind: 'phone',
        entityId: 'sede-principal',
        value: '(48) 98809-4141',
        status: 'verified',
        evidence: [
          { pageId: 'page-3', selector: '[id="dossie-contato"]', quote: 'Telefone profissional (48) 98809-4141 e e-mail luiz.fermatias@hotmail.com.' },
          { pageId: 'page-1', selector: phoneSel, quote: '48 98809-4141' }
        ]
      },
      {
        id: 'email-main',
        kind: 'email',
        entityId: 'sede-principal',
        value: 'luiz.fermatias@hotmail.com',
        status: 'verified',
        evidence: [{ pageId: 'page-1', selector: emailSel, quote: 'luiz.fermatias@hotmail.com' }]
      },
      {
        id: 'city-base',
        kind: 'city',
        entityId: 'sede-principal',
        value: 'Forquilhinha',
        status: 'verified',
        evidence: [{ pageId: 'page-3', selector: '[id="dossie-cidade"]', quote: 'Forquilhinha' }]
      },
      {
        id: 'state-base',
        kind: 'state',
        entityId: 'sede-principal',
        value: 'SC',
        status: 'verified',
        evidence: [{ pageId: 'page-3', selector: '[id="dossie-uf"]', quote: 'SC' }]
      },
      {
        id: 'education-unesc',
        kind: 'identity',
        entityId: 'sede-principal',
        value: 'Vínculo acadêmico com a Universidade do Extremo Sul Catarinense (UNESC), entre 2014 e 2019, e localização profissional em Forquilhinha, Santa Catarina.',
        status: 'verified',
        evidence: [{ pageId: 'page-3', selector: '[id="dossie-unesc"]', quote: 'Vínculo acadêmico com a Universidade do Extremo Sul Catarinense (UNESC), entre 2014 e 2019, e localização profissional em Forquilhinha, Santa Catarina.' }]
      },
      {
        id: 'academic-tcc',
        kind: 'identity',
        entityId: 'sede-principal',
        value: 'Trabalho de conclusão de curso realizado em 2018, sob orientação do professor Frederico Ribeiro de Freitas Mendes, com o tema: O reconhecimento do Princípio da Insignificância pelo Supremo Tribunal Federal: análise do Habeas Corpus nº 155.920 de Minas Gerais.',
        status: 'verified',
        evidence: [{ pageId: 'page-3', selector: '[id="dossie-tcc"]', quote: 'Trabalho de conclusão de curso realizado em 2018, sob orientação do professor Frederico Ribeiro de Freitas Mendes, com o tema: O reconhecimento do Princípio da Insignificância pelo Supremo Tribunal Federal: análise do Habeas Corpus nº 155.920 de Minas Gerais.' }]
      },
      {
        id: 'judicial-tjsc',
        kind: 'identity',
        entityId: 'sede-principal',
        value: 'No Tribunal de Justiça de Santa Catarina, atuação registrada em agravo de instrumento na área comercial (outubro de 2024) e em apelação de Direito Público (abril de 2025).',
        status: 'verified',
        evidence: [{ pageId: 'page-3', selector: '[id="dossie-tjsc"]', quote: 'No Tribunal de Justiça de Santa Catarina, atuação registrada em agravo de instrumento na área comercial (outubro de 2024) e em apelação de Direito Público (abril de 2025).' }]
      },
      {
        id: 'judicial-tresc',
        kind: 'identity',
        entityId: 'sede-principal',
        value: 'Na Justiça Eleitoral (TRE-SC), atuação em processos de 2024 e recurso relacionado às eleições municipais publicado em outubro de 2026.',
        status: 'verified',
        evidence: [{ pageId: 'page-3', selector: '[id="dossie-tresc"]', quote: 'Na Justiça Eleitoral (TRE-SC), atuação em processos de 2024 e recurso relacionado às eleições municipais publicado em outubro de 2026.' }]
      },
      {
        id: 'institutional-alesc',
        kind: 'identity',
        entityId: 'sede-principal',
        value: 'Registros oficiais da Assembleia Legislativa de Santa Catarina (ALESC): nomeação como Secretário Parlamentar em 2019, registro em 2022 e nomeação em janeiro de 2026 no gabinete do deputado Tiago Zilli.',
        status: 'verified',
        evidence: [{ pageId: 'page-3', selector: '[id="dossie-alesc"]', quote: 'Registros oficiais da Assembleia Legislativa de Santa Catarina (ALESC): nomeação como Secretário Parlamentar em 2019, registro em 2022 e nomeação em janeiro de 2026 no gabinete do deputado Tiago Zilli.' }]
      }
    ],
    ambiguityResolutions: [
      {
        kind: 'phone',
        values: ['48 98809-4141', '(48) 98809-4141'],
        factIds: ['phone-main'],
        reason: 'Trata-se do mesmo número de telefone/WhatsApp profissional (DDD 48), padronizado visualmente com parênteses (48) 98809-4141.'
      }
    ],
    operationalCriteria: [
      {
        label: 'Autoridade Visual & Ausência de Plataforma Gratuita',
        weight: 0.4,
        score: 9.2,
        finding: 'O site atual exibe barra superior "Este site foi criado no Wix. Crie o seu hoje" e rodapé Wix 2022, comprometendo a percepção institucional.',
        reason: 'Domínio gratuito Wix e banner publicitário reduzem a confiança de clientes em demandas sensíveis (família, patrimônio e previdência).',
        factIds: ['company-name', 'oab-number'],
        evidence: [{ pageId: 'page-1', selector: h1Sel, quote: 'Luiz Fernando Iladi Matias Advocacia' }]
      },
      {
        label: 'Integridade Tipográfica & Recorte de Mídias no Mobile',
        weight: 0.35,
        score: 9.0,
        finding: 'O site original utiliza uma imagem vertical com texto embutido cortado nas bordas no desktop e com o rosto do advogado cortado pela metade no mobile, além de fotos de banco genéricas.',
        reason: 'Substituir imagens com texto embutido e stock genérico pelos 4 retratos reais fornecidos garante clareza, acessibilidade e conversão.',
        factIds: ['lawyer-name', 'practice-areas'],
        evidence: [{ pageId: 'page-1', selector: servicesSel, quote: 'Decisões jurídicas podem ser difíceis e complicadas' }]
      },
      {
        label: 'Estruturação da Jornada de Confiança & Conversão',
        weight: 0.25,
        score: 8.5,
        finding: 'Ausência de seções para identificação de dores do cliente, apresentação da trajetória acadêmica/pública, fluxo de atendimento e dúvidas frequentes.',
        reason: 'Organizar o site nas 7 etapas planejadas (Primeira Impressão até Contato/WhatsApp) eleva drasticamente a taxa de solicitação de orientação.',
        factIds: ['client-commitment', 'phone-main', 'email-main'],
        evidence: [{ pageId: 'page-1', selector: phoneSel, quote: '48 98809-4141' }]
      }
    ],
    elementClaims: [
      { kind: 'form', pageId: 'page-1', selector: '[id="comp-kz2nwtlm"]' },
      { kind: 'section', pageId: 'page-1', selector: '[id="SITE_HEADER"]' },
      { kind: 'section', pageId: 'page-1', selector: '[id="SITE_FOOTER"]' }
    ]
  };

  fs.writeFileSync(path.join(refDir, 'source-review.json'), JSON.stringify(sourceReview, null, 2), 'utf8');

  // 2. original-review.json com base na inspeção visual das 4 capturas reais
  const shotFiles = [
    {
      rel: `leads/${slug}/screenshots/site-desktop.png`,
      finding: 'Header com logotipo 64x40 muito pequeno, barra publicitária Wix no topo e Hero dividido com foto genérica de mãos segurando livro (sem o rosto do advogado) à esquerda e bloco bordô sólido à direita.',
      regions: [
        { x: 0, y: 0, width: 1280, height: 185, description: 'Barra superior Wix e cabeçalho branco com logotipo minúsculo e telefone 48 98809-4141' },
        { x: 0, y: 230, width: 1260, height: 670, description: 'Hero split: imagem stock escura sem rosto à esquerda e bloco bordô com título Luiz Fernando Iladi Matias Advocacia à direita' }
      ]
    },
    {
      rel: `leads/${slug}/screenshots/site-desktop-full.png`,
      finding: 'Página longa com bloco de serviços usando foto genérica de reunião, e na terceira seção imagem estática bordô com texto branco cortado nas bordas ("scrito na OAB", "úblico") além de corte abrupto da foto antiga.',
      regions: [
        { x: 50, y: 1180, width: 1160, height: 820, description: 'Seção Serviços com caixa rosada e foto genérica de silhuetas corporativas' },
        { x: 0, y: 2050, width: 1265, height: 1150, description: 'Seção Entre em contato com formulário à esquerda e banner com texto cortado nas laterais à direita' }
      ]
    },
    {
      rel: `leads/${slug}/screenshots/site-mobile.png`,
      finding: 'Mobile exibe barra Wix no topo, título centralizado e texto branco sobre imagem escura com livro aberto sem contraste uniforme nem botão de ação (CTA) visível na primeira dobra.',
      regions: [
        { x: 0, y: 0, width: 390, height: 220, description: 'Faixa Wix e cabeçalho mobile com monograma reduzido' },
        { x: 0, y: 225, width: 390, height: 400, description: 'Hero mobile com texto branco diretamente sobre fotografia de mãos e livro' }
      ]
    },
    {
      rel: `leads/${slug}/screenshots/site-mobile-full.png`,
      finding: 'Layout Wix de 320px em mobile apresenta desalinhamento à direita e corta o banner com informações da OAB e o rosto do advogado pela metade na parte inferior.',
      regions: [
        { x: 0, y: 950, width: 390, height: 950, description: 'Bloco Serviços empilhado com foto de banco genérica seguida de texto em fundo rosado' },
        { x: 0, y: 1950, width: 390, height: 1200, description: 'Formulário bordô e faixa inferior cortando a parte superior da cabeça do advogado no recorte antigo' }
      ]
    }
  ];

  const inspections = [];
  for (const s of shotFiles) {
    const abs = path.join(rootDir, s.rel);
    const meta = await sharp(abs).metadata();
    inspections.push({
      path: s.rel,
      sha256: sha256(abs),
      width: meta.width,
      height: meta.height,
      finding: s.finding,
      regions: s.regions
    });
  }

  const originalReview = {
    schemaVersion: 1,
    method: 'image-inspection',
    reviewedBy: 'prospector-agent',
    reviewedAt: now,
    visualQualityScore: 4.5,
    scoreReason: 'Possui paleta bordô coerente e dados básicos de contato, porém falha severamente com barra promocional do Wix, fotos genéricas sem o rosto real do titular e banner com texto/rosto cortado no desktop e mobile.',
    redesignOpportunityScore: 89,
    opportunityReason: 'O advogado possui 4 retratos reais de estúdio em alta definição e sólido histórico verificável (UNESC, OAB/SC 57.323, TJSC, TRE-SC e ALESC), permitindo salto drástico de autoridade com estrutura focada em conversão.',
    firstFold: {
      desktop: 'Barra Wix no topo, cabeçalho simples e hero dividido com foto anônima de livro aberto à esquerda e bloco bordô à direita sem CTA imediato para WhatsApp.',
      mobile: 'Barra Wix no topo e texto branco sobreposto à foto de livro sem botão principal visível na primeira dobra.'
    },
    preserve: [
      'Identidade cromática bordô oficial (#8e2124) e monograma estilizado da balança',
      'Nome oficial Luiz Fernando Iladi Matias Advocacia e registro OAB/SC 57.323',
      'Pilares institucionais: Respeito. Resultados. Humanizado',
      'Contato direto (48) 98809-4141 e e-mail luiz.fermatias@hotmail.com'
    ],
    improve: [
      'Remover integralmente a barra e marca Wix para transmitir autonomia e estatura jurídica',
      'Substituir fotos de banco genéricas e o banner recortado pelos 4 retratos profissionais reais enviados pelo cliente',
      'Estruturar a jornada completa nas 7 etapas: Primeira Impressão, Identificação, Soluções Jurídicas, Credibilidade, Segurança no Atendimento, FAQ e Contato com WhatsApp',
      'Garantir tipografia legível, responsividade perfeita de 390px no mobile e microinterações refinadas'
    ],
    limitations: [
      'Endereço físico completo de rua e horário exato de atendimento não constam publicados no site oficial nem no dossiê.',
      'Links sociais de Instagram no site original não apontavam para um @ confirmado em domínio próprio.'
    ],
    inspections
  };

  fs.writeFileSync(path.join(visualDir, 'original-review.json'), JSON.stringify(originalReview, null, 2), 'utf8');
  console.log('✓ source-review.json e original-review.json gravados com sucesso.');
}

run().catch(e => { console.error(e); process.exit(1); });
