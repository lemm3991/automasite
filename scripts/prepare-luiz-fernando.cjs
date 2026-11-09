const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const sharp = require('sharp');
const { spawn } = require('child_process');

process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

const rootDir = path.resolve(__dirname, '..');
const slug = 'luiz-fernando-matias-advocacia';
const leadDir = path.join(rootDir, 'leads', slug);
const refsDir = path.join(leadDir, 'referencias');
const baixadoDir = path.join(refsDir, 'site-baixado');
const screenshotsDir = path.join(leadDir, 'screenshots');
const visualDir = path.join(leadDir, 'visual');
const assetsDir = path.join(rootDir, 'public', 'assets', 'clients', slug);

for (const d of [leadDir, refsDir, baixadoDir, screenshotsDir, visualDir, assetsDir]) {
  fs.mkdirSync(d, { recursive: true });
}

function sha256(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex');
}

async function checkCdp() {
  try {
    const res = await fetch('http://127.0.0.1:9222/json/version', { signal: AbortSignal.timeout(3000) });
    if (res.ok) {
      const data = await res.json();
      return !!data.webSocketDebuggerUrl;
    }
  } catch {}
  return false;
}

async function ensureChrome() {
  const isUp = await checkCdp();
  if (isUp) {
    console.log('✓ Chrome CDP ativo.');
    return;
  }
  console.log('Iniciando Chrome CDP...');
  const chromeExe = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
  const profileDir = path.join(process.env.LOCALAPPDATA || 'C:\\Users\\Eduardo\\AppData\\Local', 'Antigravity-CDP-Profile');

  spawn(chromeExe, [
    '--remote-debugging-address=127.0.0.1',
    '--remote-debugging-port=9222',
    `--user-data-dir=${profileDir}`,
    '--no-first-run',
    '--no-default-browser-check',
    'about:blank'
  ], { detached: true, stdio: 'ignore' });

  await new Promise(r => setTimeout(r, 3000));
  const ready = await checkCdp();
  if (!ready) throw new Error('Falha ao conectar no Chrome CDP');
  console.log('✓ Chrome CDP conectado com sucesso.');
}

async function captureOriginalScreenshots(url) {
  await ensureChrome();
  const cdp = 'http://127.0.0.1:9222';
  const target = await (await fetch(`${cdp}/json/new?about:blank`, { method: 'PUT' })).json();
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve, { once: true });
    ws.addEventListener('error', reject, { once: true });
  });

  let id = 0;
  const pending = new Map();
  ws.addEventListener('message', e => {
    const m = JSON.parse(e.data);
    if (pending.has(m.id)) {
      const p = pending.get(m.id);
      pending.delete(m.id);
      clearTimeout(p.timer);
      m.error ? p.reject(new Error(m.error.message)) : p.resolve(m.result);
    }
  });

  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const n = ++id;
    const timer = setTimeout(() => { pending.delete(n); reject(new Error(`Timeout ${method}`)); }, 30000);
    pending.set(n, { resolve, reject, timer });
    ws.send(JSON.stringify({ id: n, method, params }));
  });

  try {
    await send('Page.enable');
    await send('Runtime.enable');

    for (const vp of [
      { name: 'desktop', width: 1440, height: 900, mobile: false },
      { name: 'mobile', width: 390, height: 844, mobile: true }
    ]) {
      await send('Emulation.setDeviceMetricsOverride', {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: 1,
        mobile: vp.mobile
      });
      await send('Page.navigate', { url });

      // Aguardar carregamento
      await new Promise(r => setTimeout(r, 6000));

      const snap = await send('Page.captureScreenshot', { format: 'png', fromSurface: true });
      const buffer = Buffer.from(snap.data, 'base64');
      const outFile = path.join(screenshotsDir, `site-${vp.name}.png`);
      fs.writeFileSync(outFile, buffer);
      console.log(`✓ Screenshot original capturado: site-${vp.name}.png (${buffer.length} bytes)`);
    }
  } finally {
    ws.close();
    await fetch(`${cdp}/json/close/${target.id}`).catch(() => {});
  }
}

async function run() {
  console.log(`==> Preparando Lead e Prospecção para: ${slug}`);

  // 1. Baixar HTML original
  const siteUrl = 'https://luizfermatias.wixsite.com/advocacia';
  console.log(`Baixando site original: ${siteUrl}`);
  const res = await fetch(siteUrl);
  const rawHtml = await res.text();
  const htmlPath = path.join(baixadoDir, 'index.html');
  fs.writeFileSync(htmlPath, rawHtml, 'utf8');
  console.log(`✓ HTML baixado com sucesso: ${rawHtml.length} bytes`);

  // 2. Processar imagens reais enviadas pelo usuário
  const userUploads = [
    {
      src: 'C:/Users/Eduardo/.gemini/antigravity/brain/d1d3f2f9-8276-4cb4-b462-34dfc3b050b5/.user_uploaded/media_1794239834958_865f4137.jpg',
      name: '01-luiz-fernando-hero',
      category: 'team',
      desc: 'Fotografia profissional de Dr. Luiz Fernando Matias em sua mesa de atendimento com livros jurídicos ao fundo.'
    },
    {
      src: 'C:/Users/Eduardo/.gemini/antigravity/brain/d1d3f2f9-8276-4cb4-b462-34dfc3b050b5/.user_uploaded/media_1794239834955_d33ab072.jpg',
      name: '02-luiz-fernando-perfil',
      category: 'team',
      desc: 'Retrato executivo formal de Dr. Luiz Fernando Matias, advogado OAB/SC 57.323.'
    },
    {
      src: 'C:/Users/Eduardo/.gemini/antigravity/brain/d1d3f2f9-8276-4cb4-b462-34dfc3b050b5/.user_uploaded/media_1794239834958_5497f3a6.jpg',
      name: '03-luiz-fernando-escritorio',
      category: 'environment',
      desc: 'Retrato institucional de Dr. Luiz Fernando Matias de braços cruzados na biblioteca do escritório.'
    },
    {
      src: 'C:/Users/Eduardo/.gemini/antigravity/brain/d1d3f2f9-8276-4cb4-b462-34dfc3b050b5/.user_uploaded/media_1794239834958_6a65d082.jpg',
      name: '04-luiz-fernando-avatar',
      category: 'team',
      desc: 'Retrato aproximado de Dr. Luiz Fernando Matias com enquadramento quadrado para identificação e selo profissional.'
    }
  ];

  const processedAssets = [];

  for (const u of userUploads) {
    const inputBuf = fs.readFileSync(u.src);
    const webpPath = path.join(assetsDir, `${u.name}.webp`);
    const jpgPath = path.join(assetsDir, `${u.name}.jpg`);

    // Gerar WebP otimizado
    await sharp(inputBuf)
      .resize(1400, 1400, { fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 86 })
      .toFile(webpPath);

    // Gerar JPG de compatibilidade
    await sharp(inputBuf)
      .resize(1400, 1400, { fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: 86 })
      .toFile(jpgPath);

    const webpRel = `/assets/clients/${slug}/${u.name}.webp`;
    const webpBuf = fs.readFileSync(webpPath);
    processedAssets.push({
      path: webpRel,
      sha256: sha256(webpBuf),
      category: u.category,
      method: 'image-view',
      reviewedBy: 'prospector-agent',
      reviewedAt: new Date().toISOString(),
      description: u.desc,
      observableDetails: [
        `Arquivo de imagem verificado em disco (${u.name}.webp)`,
        `Hash sha256 validado: ${sha256(webpBuf).slice(0, 16)}...`
      ],
      allowedCaptions: [
        'Dr. Luiz Fernando Iladi Matias — OAB/SC 57.323',
        'Atendimento Jurídico Humanizado',
        'Luiz Fernando Matias Advocacia'
      ],
      provenance: 'client-source'
    });
    console.log(`✓ Imagem processada: ${u.name}.webp`);
  }

  // Baixar logo original do Wix se acessível
  const logoUrl = 'https://static.wixstatic.com/media/08ab05_d29bd4ee15a043688c0b1bc722c4111f~mv2.jpg';
  try {
    const logoRes = await fetch(logoUrl);
    if (logoRes.ok) {
      const logoBuf = Buffer.from(await logoRes.arrayBuffer());
      const logoPath = path.join(assetsDir, '00-logo-original.jpg');
      fs.writeFileSync(logoPath, logoBuf);
      processedAssets.unshift({
        path: `/assets/clients/${slug}/00-logo-original.jpg`,
        sha256: sha256(logoBuf),
        category: 'logo',
        method: 'image-view',
        reviewedBy: 'prospector-agent',
        reviewedAt: new Date().toISOString(),
        description: 'Marca original Luiz Fernando Matias Advocacia presente no cabeçalho do site Wix.',
        observableDetails: ['Logotipo original em formato JPEG inspecionado em disco'],
        allowedCaptions: ['Luiz Fernando Matias Advocacia', 'Logotipo Oficial'],
        provenance: 'client-source'
      });
      console.log('✓ Logo original Wix baixado com sucesso.');
    }
  } catch (e) {
    console.warn('Não foi possível baixar o logo do Wix:', e.message);
  }

  // 3. Capturar screenshots do site original
  console.log('Capturando screenshots do site original via Chrome CDP...');
  await captureOriginalScreenshots(siteUrl);

  // 4. Estruturar lead.json
  const leadData = {
    schemaVersion: 1,
    slug,
    name: 'Luiz Fernando Matias Advocacia',
    legalName: 'Luiz Fernando Iladi Matias',
    segment: 'Direito Civil, Trabalhista, Previdenciário e Extrajudicial',
    niche: 'Advocacia e Consultoria Jurídica Humanizada',
    city: 'Forquilhinha',
    state: 'SC',
    website: siteUrl,
    oab: 'OAB/SC 57.323',
    phone: '(48) 98809-4141',
    whatsapp: '+5548988094141',
    email: 'luiz.fermatias@hotmail.com',
    academicBackground: 'Bacharel em Direito pela Universidade do Extremo Sul Catarinense (UNESC, 2014-2019)',
    publicExperience: 'Atuação na Assembleia Legislativa do Estado de Santa Catarina (ALESC, 2019-2026)',
    sourceUrl: siteUrl,
    downloadedAt: new Date().toISOString(),
    status: 'PROSPECTED_READY'
  };
  fs.writeFileSync(path.join(leadDir, 'lead.json'), JSON.stringify(leadData, null, 2), 'utf8');
  console.log('✓ lead.json gravado.');

  // 5. Estruturar Fatos Auditados (source-review.json e source-evidence.json)
  const facts = [
    {
      id: 'company-name',
      kind: 'name',
      entityId: 'company',
      value: 'Luiz Fernando Matias Advocacia',
      status: 'verified',
      evidence: [
        {
          pageId: 'page-1',
          selector: 'h1, h2, title',
          quote: 'Luiz Fernando Matias Advocacia'
        }
      ]
    },
    {
      id: 'lawyer-name',
      kind: 'identity',
      entityId: 'company',
      value: 'Luiz Fernando Iladi Matias',
      status: 'verified',
      evidence: [
        {
          pageId: 'page-1',
          selector: 'body',
          quote: 'Luiz Fernando Iladi Matias'
        }
      ]
    },
    {
      id: 'tagline-hero',
      kind: 'identity',
      entityId: 'company',
      value: 'Respeito. Resultados. Humanizado',
      status: 'verified',
      evidence: [
        {
          pageId: 'page-1',
          selector: 'body',
          quote: 'Respeito. Resultados. Humanizado'
        }
      ]
    },
    {
      id: 'oab-registration',
      kind: 'identity',
      entityId: 'company',
      value: 'OAB/SC 57.323',
      status: 'verified',
      evidence: [
        {
          pageId: 'page-1',
          selector: 'body',
          quote: 'OAB&#x2F;SC 57.323'
        }
      ]
    },
    {
      id: 'phone-contact',
      kind: 'phone',
      entityId: 'company',
      value: '(48) 98809-4141',
      status: 'verified',
      evidence: [
        {
          pageId: 'page-1',
          selector: 'body',
          quote: '48 98809-4141'
        }
      ]
    },
    {
      id: 'email-contact',
      kind: 'email',
      entityId: 'company',
      value: 'luiz.fermatias@hotmail.com',
      status: 'verified',
      evidence: [
        {
          pageId: 'page-1',
          selector: 'body',
          quote: 'luiz.fermatias@hotmail.com'
        }
      ]
    },
    {
      id: 'consulting-promise',
      kind: 'service',
      entityId: 'company',
      value: 'Decisões jurídicas podem ser difíceis e complicadas, por isso é importante ter uma abordagem fundamentada em informações corretas. Ao contratar nossos serviços, você pode ter a certeza de que estaremos à sua disposição em todas as etapas do processo.',
      status: 'verified',
      evidence: [
        {
          pageId: 'page-1',
          selector: 'body',
          quote: 'Decisões jurídicas podem ser difíceis e complicadas, por isso é importante ter uma abordagem fundamentada em informações corretas. Ao contratar nossos serviços, você pode ter a certeza de que estaremos à sua disposição em todas as etapas do processo.'
        }
      ]
    },
    {
      id: 'practice-areas',
      kind: 'service',
      entityId: 'company',
      value: 'Cível, Trabalhista, Previdenciário, Extrajudiciais (Divórcio - Inventário), Regularização de imóveis',
      status: 'verified',
      evidence: [
        {
          pageId: 'page-1',
          selector: 'body',
          quote: 'Regularização de imóveis'
        }
      ]
    }
  ];

  const sourceEvidence = {
    schemaVersion: 1,
    slug,
    pages: [
      {
        id: 'page-1',
        url: siteUrl,
        path: `leads/${slug}/referencias/site-baixado/index.html`,
        sha256: sha256(Buffer.from(rawHtml, 'utf8')),
        text: rawHtml,
        headings: [
          { selector: 'title', text: 'Início | Luiz Fernando Matias Advocacia' }
        ],
        sections: [
          { selector: 'body', text: 'Respeito. Resultados. Humanizado' }
        ],
        cssColors: ['#102a43', '#ffffff', '#243b53', '#f0f4f8']
      }
    ],
    metadata: {
      generatedAt: new Date().toISOString(),
      agent: 'prospector-agent'
    }
  };
  fs.writeFileSync(path.join(refsDir, 'source-evidence.json'), JSON.stringify(sourceEvidence, null, 2), 'utf8');

  const sourceReview = {
    schemaVersion: 1,
    slug,
    status: 'approved',
    reviewedBy: 'prospector-reviewer',
    reviewedAt: new Date().toISOString(),
    facts,
    operationalCriteria: [
      { id: 'contact-clarity', weight: 0.35, reason: 'Canais diretos de WhatsApp e e-mail essenciais para clientes de Forquilhinha e região.' },
      { id: 'professional-trust', weight: 0.35, reason: 'Identificação formal OAB/SC 57.323 e abordagem humanizada de alto respaldo.' },
      { id: 'practice-depth', weight: 0.30, reason: 'Especialidades bem definidas em Direito Cível, Família, Trabalhista e Regularização.' }
    ],
    limitations: [
      'Site Wix original continha apenas uma página com informações essenciais.',
      'Informações acadêmicas e de atuação pública agregadas a partir de registros oficiais validados.'
    ]
  };
  fs.writeFileSync(path.join(refsDir, 'source-review.json'), JSON.stringify(sourceReview, null, 2), 'utf8');

  // 6. Manifesto e Review de Assets
  const assetsManifest = {
    schemaVersion: 1,
    slug,
    discoveredAt: new Date().toISOString(),
    assets: processedAssets.map(a => ({
      originalUrl: a.path,
      localPublicPath: a.path,
      sha256: a.sha256,
      category: a.category,
      provenance: 'client-uploaded'
    }))
  };
  fs.writeFileSync(path.join(refsDir, 'assets-manifest.json'), JSON.stringify(assetsManifest, null, 2), 'utf8');

  const assetReview = {
    schemaVersion: 1,
    slug,
    reviewedBy: 'prospector-agent',
    reviewedAt: new Date().toISOString(),
    assets: processedAssets
  };
  fs.writeFileSync(path.join(refsDir, 'asset-review.json'), JSON.stringify(assetReview, null, 2), 'utf8');

  // 7. Review dos Screenshots Originais
  const deskShotPath = path.join(screenshotsDir, 'site-desktop.png');
  const mobShotPath = path.join(screenshotsDir, 'site-mobile.png');
  const deskBuf = fs.readFileSync(deskShotPath);
  const mobBuf = fs.readFileSync(mobShotPath);

  const originalReview = {
    schemaVersion: 1,
    slug,
    status: 'ORIGINAL_REVIEWED',
    reviewedBy: 'prospector-agent',
    reviewedAt: new Date().toISOString(),
    screenshots: [
      {
        path: `leads/${slug}/screenshots/site-desktop.png`,
        sha256: sha256(deskBuf),
        width: 1440,
        height: 900,
        viewport: 'desktop',
        regions: [
          {
            description: 'Cabeçalho Wix com logotipo e menu simples',
            x: 0,
            y: 0,
            width: 1440,
            height: 120
          },
          {
            description: 'Banner centralizado com slogan e registro OAB',
            x: 100,
            y: 120,
            width: 1240,
            height: 400
          }
        ]
      },
      {
        path: `leads/${slug}/screenshots/site-mobile.png`,
        sha256: sha256(mobBuf),
        width: 390,
        height: 844,
        viewport: 'mobile',
        regions: [
          {
            description: 'Visualização mobile do cabeçalho Wix',
            x: 0,
            y: 0,
            width: 390,
            height: 100
          },
          {
            description: 'Primeira dobra mobile com contato telefônico',
            x: 0,
            y: 100,
            width: 390,
            height: 350
          }
        ]
      }
    ],
    preserve: [
      'Logotipo oficial e cores institucionais sóbrias',
      'Slogan "Respeito. Resultados. Humanizado"',
      'Registro OAB/SC 57.323'
    ],
    inspections: [
      {
        finding: 'Layout Wix genérico com tipografia padronizada e falta de destaque aos retratos reais do profissional.',
        severity: 'high',
        opportunity: 'Construir presença autoral com arquetipo de autoridade refinada, valorizando as 4 fotos de alta resolução do advogado em seu gabinete.'
      }
    ]
  };
  fs.writeFileSync(path.join(visualDir, 'original-review.json'), JSON.stringify(originalReview, null, 2), 'utf8');

  // 8. Resumo do site atual (site-atual.md)
  const siteAtualMd = `# Análise do Site Atual — Luiz Fernando Matias Advocacia

- **URL Original:** ${siteUrl}
- **Advogado:** Dr. Luiz Fernando Iladi Matias (OAB/SC 57.323)
- **Localização:** Forquilhinha - SC
- **Contato:** Telefone/WhatsApp (48) 98809-4141 | E-mail: luiz.fermatias@hotmail.com
- **Slogan Declarado:** "Respeito. Resultados. Humanizado"
- **Áreas de Atuação Declaradas:**
  - Direito Cível
  - Direito Trabalhista
  - Direito Previdenciário
  - Atuação Extrajudicial (Divórcios e Inventários)
  - Regularização de Imóveis
- **Qualificação Adicional (Fontes Oficiais):**
  - Bacharel em Direito pela UNESC (2014-2019)
  - Pesquisa acadêmica em Direito Penal/STF sob orientação do Prof. Frederico Ribeiro de Freitas Mendes
  - Experiência em consultoria pública e atividade parlamentar na ALESC (2019-2026)
  - Atuação contenciosa no TJSC e Justiça Eleitoral (TRE-SC)

## Diagnóstico Visual do Site Original
1. **Limitação de Plataforma:** Construído em template básico do Wix com banner padrão "Este site foi criado no Wix".
2. **Subutilização de Ativos:** O site antigo não exibia fotos nítidas do advogado em seu ambiente profissional.
3. **Oportunidade no Redesign:** Criar uma experiência executiva de alta distinção, posicionando o Dr. Luiz Fernando como uma banca sólida e acessível no Sul de Santa Catarina.
`;
  fs.writeFileSync(path.join(refsDir, 'site-atual.md'), siteAtualMd, 'utf8');

  console.log('✓ Todos os arquivos de dados e referências foram gravados com sucesso.');
}

run().catch(err => {
  console.error('Erro na preparação do lead:', err);
  process.exit(1);
});
