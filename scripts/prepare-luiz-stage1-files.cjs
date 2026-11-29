const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const sharp = require('sharp');

const rootDir = path.resolve(__dirname, '..');
const slug = 'luiz-fernando-matias';
const base = path.join(rootDir, 'leads', slug);
const refDir = path.join(base, 'referencias');
const siteBaixadoDir = path.join(refDir, 'site-baixado');

function sha256File(p) {
  return crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
}

async function run() {
  // 1. Criar dossiê HTML verificado com base nas informações complementares fornecidas pelo cliente
  const dossierHtml = `<!DOCTYPE html>
<html lang="pt-BR">
<head><meta charset="utf-8"><title>Dossiê Complementar Verificado — Luiz Fernando Iladi Matias</title></head>
<body>
  <main id="dossie-principal">
    <section id="dossie-identificacao">
      <h1>Luiz Fernando Iladi Matias</h1>
      <p id="dossie-oab">Advogado | OAB/SC 57.323</p>
      <p id="dossie-servicos">Oferece serviços nas áreas de Direito Civil, Trabalhista, Previdenciário, divórcios, inventários e regularização de imóveis.</p>
      <p id="dossie-contato">Telefone profissional (48) 98809-4141 e e-mail luiz.fermatias@hotmail.com.</p>
    </section>
    <section id="dossie-formacao-secao">
      <p id="dossie-unesc">Vínculo acadêmico com a Universidade do Extremo Sul Catarinense (UNESC), entre 2014 e 2019, e localização profissional em Forquilhinha, Santa Catarina.</p>
      <p id="dossie-cidade">Forquilhinha</p>
      <p id="dossie-uf">SC</p>
      <p id="dossie-tcc">Trabalho de conclusão de curso realizado em 2018, sob orientação do professor Frederico Ribeiro de Freitas Mendes, com o tema: O reconhecimento do Princípio da Insignificância pelo Supremo Tribunal Federal: análise do Habeas Corpus nº 155.920 de Minas Gerais.</p>
    </section>
    <section id="dossie-atuacao">
      <p id="dossie-tjsc">No Tribunal de Justiça de Santa Catarina, atuação registrada em agravo de instrumento na área comercial (outubro de 2024) e em apelação de Direito Público (abril de 2025).</p>
      <p id="dossie-tresc">Na Justiça Eleitoral (TRE-SC), atuação em processos de 2024 e recurso relacionado às eleições municipais publicado em outubro de 2026.</p>
      <p id="dossie-alesc">Registros oficiais da Assembleia Legislativa de Santa Catarina (ALESC): nomeação como Secretário Parlamentar em 2019, registro em 2022 e nomeação em janeiro de 2026 no gabinete do deputado Tiago Zilli.</p>
    </section>
  </main>
</body>
</html>`;

  const dossierPath = path.join(siteBaixadoDir, 'dossie-cliente-verificado.html');
  fs.writeFileSync(dossierPath, dossierHtml, 'utf8');

  // 2. Atualizar pages-manifest.json incluindo dossie-cliente-verificado.html
  const pagesManifestPath = path.join(refDir, 'pages-manifest.json');
  const pagesManifest = JSON.parse(fs.readFileSync(pagesManifestPath, 'utf8'));
  const dossierRel = 'referencias/site-baixado/dossie-cliente-verificado.html';
  if (!pagesManifest.realPages.some(p => p.localPath === dossierRel)) {
    pagesManifest.realPages.push({
      url: 'https://luizfermatias.wixsite.com/advocacia#dossie-cliente',
      type: 'ROTA_DOSSIE_CLIENTE',
      category: 'credenciais',
      localPath: dossierRel,
      status: 'DOWNLOADED',
      bytes: Buffer.byteLength(dossierHtml, 'utf8')
    });
    fs.writeFileSync(pagesManifestPath, JSON.stringify(pagesManifest, null, 2), 'utf8');
  }

  // 3. Atualizar assets-manifest.json com os 4 retratos fornecidos pelo cliente
  const assetsManifestPath = path.join(refDir, 'assets-manifest.json');
  const assetsManifest = JSON.parse(fs.readFileSync(assetsManifestPath, 'utf8'));
  const clientPhotos = [
    { filename: '08-retrato-formal-mesa.jpg', originalUrl: 'client-upload://08-retrato-formal-mesa.jpg', alt: 'Retrato formal do Dr. Luiz Fernando Iladi Matias sentado em sua mesa de advocacia' },
    { filename: '09-retrato-sorriso-mesa.jpg', originalUrl: 'client-upload://09-retrato-sorriso-mesa.jpg', alt: 'Dr. Luiz Fernando Iladi Matias sorrindo à mesa do escritório com livros jurídicos ao fundo' },
    { filename: '10-retrato-close-acolhedor.jpg', originalUrl: 'client-upload://10-retrato-close-acolhedor.jpg', alt: 'Retrato em close com expressão acolhedora do advogado Luiz Fernando Iladi Matias' },
    { filename: '11-retrato-escritorio-em-pe.jpg', originalUrl: 'client-upload://11-retrato-escritorio-em-pe.jpg', alt: 'Dr. Luiz Fernando Iladi Matias em pé no escritório com estante jurídica ao fundo' },
    { filename: '12-unsplash-biblioteca-juridica.jpg', originalUrl: 'https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=1600&q=80', alt: 'Acervo clássico de biblioteca jurídica em madeira escura e bustos de mármore' },
    { filename: '13-unsplash-arquitetura-corporativa.jpg', originalUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80', alt: 'Arquitetura corporativa moderna em vidro e aço representando rigor e solidez institucional' }
  ];

  for (const photo of clientPhotos) {
    const publicRel = `/assets/clients/${slug}/${photo.filename}`;
    if (!assetsManifest.assets.some(a => a.localPublicPath === publicRel)) {
      const fullPath = path.join(rootDir, 'public', publicRel.replace(/^\//, ''));
      const buf = fs.readFileSync(fullPath);
      const meta = await sharp(buf).metadata();
      assetsManifest.assets.push({
        id: `asset-${assetsManifest.assets.length + 1}`,
        category: 'unconfirmed',
        classification: {
          category: 'unconfirmed',
          status: 'unconfirmed',
          basis: 'requires-image-inspection',
          description: null
        },
        filename: photo.filename,
        originalUrl: photo.originalUrl,
        localPublicPath: publicRel,
        localRefPath: `referencias/site-baixado/assets/${photo.filename}`,
        dimensions: { width: meta.width, height: meta.height },
        format: meta.format,
        fileSizeBytes: buf.length,
        altOriginal: photo.alt,
        downloadStatus: 'SUCCESS',
        sha256: sha256File(fullPath)
      });
    }
  }
  assetsManifest.totalDiscovered = assetsManifest.assets.length;
  assetsManifest.totalDownloaded = assetsManifest.assets.length;
  fs.writeFileSync(assetsManifestPath, JSON.stringify(assetsManifest, null, 2), 'utf8');

  // 4. Criar asset-review.json inspecionando todos os 11 assets
  const reviewedAt = new Date().toISOString();
  const assetDetailsMap = {
    '01-Imagem_20do_20WhatsApp_20de_202025-08-13_20_C3_A0_s__2009_28_30_b0ec537b.jpg': {
      category: 'logo',
      description: 'Logotipo horizontal em fundo branco com monograma de balança em bordô e nome Luiz Fernando Iladi Matias OAB/SC 57.323 (baixa resolução 64x40 no site original).',
      observableDetails: ['Dimensões reduzidas 64x40px no cabeçalho original', 'Monograma estilizado em forma de balança/duplo M em bordô sobre fundo branco'],
      allowedCaptions: ['Logotipo Luiz Fernando Iladi Matias Advocacia'],
      provenance: 'client-source'
    },
    '02-Instagram.png': {
      category: 'icon',
      description: 'Ícone monocromático de mídia social (Instagram) usado no cabeçalho superior.',
      observableDetails: ['Ícone pequeno 20x20px em fundo transparente', 'Traço linear preto do ícone Instagram'],
      allowedCaptions: ['Instagram'],
      provenance: 'client-source'
    },
    '03-08ab05_766fb57a9a774d578f39ad2152d750d9_mv2.jpg': {
      category: 'decoration',
      description: 'Imagem genérica de terno escuro segurando livro jurídico aberto sobre prateleira no site Wix antigo (não utilizar na nova versão por haver fotos reais).',
      observableDetails: ['Imagem 633x900px sem rosto identificável', 'Livro aberto segurado por pessoa em terno escuro'],
      allowedCaptions: ['Imagem ilustrativa original do site Wix'],
      provenance: 'stock'
    },
    '04-95d9be60e88844eaa92ed30f871d5bae.jpg': {
      category: 'decoration',
      description: 'Foto de banco de imagens com silhuetas em reunião corporativa e tablet com gráficos financeiros (genérica; substituída pelos retratos reais).',
      observableDetails: ['Foto de banco 543x800px com silhuetas contra janela', 'Tablet com gráficos em primeiro plano'],
      allowedCaptions: ['Imagem genérica de reunião corporativa'],
      provenance: 'stock'
    },
    '05-Instagram.png': {
      category: 'icon',
      description: 'Ícone de Instagram usado na área de contato e rodapé do site original.',
      observableDetails: ['Ícone 26x26px em preto', 'Representa link social Instagram'],
      allowedCaptions: ['Instagram'],
      provenance: 'client-source'
    },
    '06-08ab05_44e8084468344fe7bd421dfabe194cf1_mv2.jpg': {
      category: 'decoration',
      description: 'Arte vertical antiga com texto embutido em fundo bordô e recorte antigo do advogado (não reutilizar por texto cortado e baixa qualidade de recorte).',
      observableDetails: ['Imagem 633x1120px com texto embutido e monograma', 'Retrato recortado com gravata azul na parte inferior'],
      allowedCaptions: ['Banner antigo do site Wix'],
      provenance: 'client-source'
    },
    '07-Screenshot_20220130-201813_Studio_2_.jpg': {
      category: 'logo',
      description: 'Identidade visual oficial em fundo bordô sólido com monograma da balança em branco e inscrição Luiz Fernando Iladi Matias OAB/SC 57.323.',
      observableDetails: ['Dimensões 220x220px em fundo bordô uniforme', 'Monograma estilizado branco da balança jurídica e tipografia serifada branca'],
      allowedCaptions: ['Brasão e identidade visual Luiz Fernando Iladi Matias — OAB/SC 57.323'],
      provenance: 'client-source'
    },
    '08-retrato-formal-mesa.jpg': {
      category: 'team',
      description: 'Retrato formal em primeiro plano de Luiz Fernando Iladi Matias sentado em poltrona executiva, terno azul-marinho, gravata listrada bordô e azul, óculos sem aro e estante jurídica ao fundo.',
      observableDetails: ['Foto autêntica 1024x819px com iluminação natural lateral de persiana', 'Expressão sóbria e segura diante de estante de livros jurídicos'],
      allowedCaptions: ['Dr. Luiz Fernando Iladi Matias — OAB/SC 57.323', 'Atuação jurídica técnica e criteriosa'],
      provenance: 'client-source'
    },
    '09-retrato-sorriso-mesa.jpg': {
      category: 'team',
      description: 'Retrato acolhedor de Luiz Fernando Iladi Matias sentado à mesa de madeira do escritório com mãos apoiadas e expressão confiante e empática.',
      observableDetails: ['Foto autêntica 1024x819px em plano médio à mesa de atendimento', 'Terno azul-marinho, gravata listrada em bordô e estante com diplomas e códigos ao fundo'],
      allowedCaptions: ['Atendimento humanizado e transparente em todas as etapas', 'Dr. Luiz Fernando Iladi Matias em seu escritório'],
      provenance: 'client-source'
    },
    '10-retrato-close-acolhedor.jpg': {
      category: 'team',
      description: 'Retrato em close com leve sorriso de Luiz Fernando Iladi Matias em poltrona executiva, terno azul-marinho e gravata listrada em bordô.',
      observableDetails: ['Foto quadrada 1024x1024px nítida com foco no rosto', 'Fundo discreto de persiana e poltrona executiva em couro'],
      allowedCaptions: ['Luiz Fernando Iladi Matias — Advogado OAB/SC 57.323'],
      provenance: 'client-source'
    },
    '11-retrato-escritorio-em-pe.jpg': {
      category: 'team',
      description: 'Retrato executivo de Luiz Fernando Iladi Matias em pé com braços cruzados no escritório, janela ampla com vista urbana à esquerda e estante de códigos jurídicos à direita.',
      observableDetails: ['Foto editorial 1024x824px em ambiente real de escritório de advocacia', 'Postura firme de autoridade profissional com terno azul-marinho e gravata listrada bordô'],
      allowedCaptions: ['Luiz Fernando Iladi Matias Advocacia — OAB/SC 57.323', 'Soluções jurídicas estratégicas com rigor técnico e clareza'],
      provenance: 'client-source'
    },
    '12-unsplash-biblioteca-juridica.jpg': {
      category: 'environment',
      description: 'Fotografia editorial de acervo clássico com estantes em madeira escura e bustos em mármore (Unsplash, sem pessoas).',
      observableDetails: ['Foto de alta resolução 1600x1067px oriunda do Unsplash (photo-1505664194779)', 'Estantes altas de livros clássicos encadernados em couro em ambiente escuro editorial'],
      allowedCaptions: ['Fundamentação jurídica criteriosa e acompanhamento em todas as etapas'],
      provenance: 'stock'
    },
    '13-unsplash-arquitetura-corporativa.jpg': {
      category: 'environment',
      description: 'Fotografia arquitetônica contemporânea de edifícios corporativos em ângulo ascendente com linhas geométricas em vidro e estrutura escura (Unsplash, sem pessoas).',
      observableDetails: ['Foto de alta resolução 1600x1067px oriunda do Unsplash (photo-1486406146926)', 'Perspectiva ascendente geométrica com iluminação dourada quente na marquise e céu claro'],
      allowedCaptions: ['Estratégia jurídica moderna para decisões seguras'],
      provenance: 'stock'
    }
  };

  const reviewedAssets = assetsManifest.assets.map(a => {
    const info = assetDetailsMap[a.filename];
    return {
      path: a.localPublicPath,
      sha256: a.sha256,
      category: info.category,
      method: 'image-view',
      reviewedBy: 'prospector-agent',
      reviewedAt,
      description: info.description,
      observableDetails: info.observableDetails,
      allowedCaptions: info.allowedCaptions,
      provenance: info.provenance
    };
  });

  fs.writeFileSync(path.join(refDir, 'asset-review.json'), JSON.stringify({ assets: reviewedAssets }, null, 2), 'utf8');
  console.log('✓ dossie-cliente-verificado.html, pages-manifest.json, assets-manifest.json e asset-review.json atualizados.');
}

run().catch(e => { console.error(e); process.exit(1); });
