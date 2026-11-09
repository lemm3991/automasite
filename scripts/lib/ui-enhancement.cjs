const fs = require('node:fs');
const path = require('node:path');
const ROOT = path.resolve(__dirname, '../../Design System/UI Enhancement');
const CATEGORIES = ['motion', 'interactions', 'backgrounds', 'hero', 'polish'];
const COSTS = ['low', 'medium', 'high'];
function confine(root, relative) {
  if (typeof relative !== 'string' || !relative || path.isAbsolute(relative) ||
      /[:\\\0?#]/.test(relative)) throw new Error('Invalid local path: ' + relative);
  const base = fs.realpathSync(root);
  const absolute = path.resolve(base, relative);
  const inside = file => {
    const rel = path.relative(base, file);
    return rel !== '..' && !rel.startsWith('..' + path.sep) && !path.isAbsolute(rel);
  };
  if (!inside(absolute)) throw new Error('Path outside library: ' + relative);
  const real = fs.realpathSync(absolute);
  if (!inside(real) || !fs.statSync(real).isFile()) throw new Error('Invalid file: ' + relative);
  return real;
}
function loadCatalog(root = ROOT) {
  return JSON.parse(fs.readFileSync(path.join(root, 'catalog.json'), 'utf8'));
}
function validateCatalog(catalog, root = ROOT) {
  const errors = [], ids = new Set();
  function file(value) { try { return confine(root, value); } catch (error) { errors.push(error.message); } }
  if (catalog.schemaVersion !== 1 || catalog.integration !== 'manual-only' || catalog.productionEnabled !== false) errors.push('Invalid infrastructure envelope.');
  if (!Array.isArray(catalog.entries) || !catalog.entries.length) return { passed: false, errors: [...errors, 'Missing entries.'] };
  for (const token of catalog.tokens || []) file(token);
  file(catalog.runtime); file(catalog.license);
  for (const entry of catalog.entries) {
    const prefix = entry.id + ': ';
    if (!/^[a-z0-9-]+$/.test(entry.id || '') || ids.has(entry.id)) errors.push(prefix + 'Invalid/duplicate ID.');
    ids.add(entry.id);
    if (!CATEGORIES.includes(entry.category)) errors.push(prefix + 'Invalid category.');
    if (!Number.isInteger(entry.intensity) || entry.intensity < 0 || entry.intensity > 4) errors.push(prefix + 'Invalid intensity.');
    if (!COSTS.includes(entry.performanceCost)) errors.push(prefix + 'Invalid performance cost.');
    for (const key of ['name','visualPurpose','implementationPath','preview','source']) if (typeof entry[key] !== 'string' || !entry[key].trim()) errors.push(prefix + 'Missing ' + key);
    for (const key of ['tags','goodFor','avoidWhen']) if (!Array.isArray(entry[key]) || !entry[key].length || entry[key].some(x => typeof x !== 'string' || !x.trim())) errors.push(prefix + 'Missing ' + key);
    for (const key of ['mobileSafe','reducedMotionSafe','requiresJavaScript']) if (typeof entry[key] !== 'boolean') errors.push(prefix + 'Invalid ' + key);
    if (!entry.mobileSafe || !entry.reducedMotionSafe) errors.push(prefix + 'Local safety contract not satisfied.');
    if (entry.requiresJavaScript !== Boolean(entry.files?.js)) errors.push(prefix + 'JS metadata mismatch.');
    if (entry.implementationPath !== entry.files?.css) errors.push(prefix + 'Implementation mismatch.');
    for (const f of [entry.files?.css,entry.files?.example,entry.files?.guide,...(entry.requires || []),...(entry.files?.assets || [])]) file(f);
    if (entry.files?.js) file(entry.files.js);
    const [preview, anchor, extra] = String(entry.preview || '').split('#');
    const previewPath = file(preview);
    if (extra || anchor !== entry.id) errors.push(prefix + 'Preview anchor mismatch.');
    if (previewPath && !fs.readFileSync(previewPath, 'utf8').includes('id="' + entry.id + '"')) errors.push(prefix + 'Preview anchor missing.');
    for (const f of [entry.files?.css,entry.files?.js].filter(Boolean)) {
      const absolute = file(f);
      if (!absolute) continue;
      const body = fs.readFileSync(absolute, 'utf8');
      if (/(?:https?:\/\/|@import\s*["']https:|animation[^;{}]*\binfinite\b)/i.test(body)) errors.push(prefix + 'External runtime or unbounded motion.');
      if (f.endsWith('.css')) {
        for (const match of body.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
          const relative = path.relative(root,path.resolve(path.dirname(absolute),match[1])).split(path.sep).join('/');
          file(relative);
        }
      }
    }
  }
  return { passed: errors.length === 0, entries: catalog.entries.length, errors };
}
const normalize = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const GROUPS = [
 ['law','juridico','juridica','legal','advocacia','advogado'],
 ['medical','clinica','clinico','medico','saude','odontologia'],
 ['beauty','cabeleireiro','cabeleireira','salao','beleza'],
 ['architecture','arquitetura','arquitetonico','arquiteto'],
 ['industrial','industria','metalurgia'],
 ['technical','tecnico','tecnica'],['precision','precisao'],
 ['portrait','retrato','retratos'],['human','humano','humana'],
 ['fotografia','photography','photo','foto'],
 ['restrained','calm','calmo','calma','contido'],
 ['minimalista','minimal','minimalist'],['imagem','image','imagens'],
 ['button','botao','botoes'],['nav','navegacao','navigation'],
 ['reveal','surgimento','entrada'],['underline','sublinhado'],
 ['clean','limpo','limpa'],['glow','luz'],['card','cards']
];
const aliases = Object.fromEntries(GROUPS.flatMap(group => group.map(word => [word,group[0]])));
const stop = new Set('a o as os e de da do para com em um uma site ui'.split(' '));
const terms = value => [...new Set(normalize(Array.isArray(value) ? value.join(' ') : value).split(' ').filter(t => t.length > 1 && !stop.has(t)).map(t => aliases[t] || t))];
function search(catalog, options = {}) {
  const { query = '', category, goodFor, performance, maxIntensity = 2, mobileSafe, reducedMotionSafe, limit = 5 } = options;
  if (!Number.isInteger(Number(limit)) || Number(limit) < 1 || Number(limit) > 100) throw new Error('Top must be an integer from 1 to 100.');
  if (!Number.isInteger(Number(maxIntensity)) || Number(maxIntensity) < 0 || Number(maxIntensity) > 4) throw new Error('Intensity must be 0..4.');
  if (category && !CATEGORIES.includes(category)) throw new Error('Invalid category.');
  if (performance && !COSTS.includes(performance)) throw new Error('Invalid performance.');
  for (const b of [mobileSafe,reducedMotionSafe]) if (b !== undefined && typeof b !== 'boolean') throw new Error('Safety filters must be booleans.');
  const requested = terms(query), sector = goodFor && terms(goodFor);
  if (!requested.length && !category && !goodFor && !performance && mobileSafe === undefined && reducedMotionSafe === undefined) return [];
  const ranked = [];
  for (const entry of catalog.entries) {
    if (entry.intensity > Number(maxIntensity) || category && category !== entry.category ||
        performance && performance !== entry.performanceCost ||
        mobileSafe !== undefined && mobileSafe !== entry.mobileSafe ||
        reducedMotionSafe !== undefined && reducedMotionSafe !== entry.reducedMotionSafe) continue;
    const good = terms(entry.goodFor);
    if (sector && !sector.every(t => good.includes(t))) continue;
    const fields = [
      ['tags',terms(entry.tags),8],
      ['goodFor',good,6],
      ['visualPurpose',terms(entry.visualPurpose),4],
      ['name',terms(entry.name),3],
      ['category',terms([entry.category,entry.family]),2]
    ];
    const matches = [], reasons = [];
    let score = 0;
    for (const term of requested) {
      const found = fields.find(([,values]) => values.includes(term));
      if (found) { matches.push(term); score += found[2]; reasons.push(term + ' em ' + found[0] + ' (+' + found[2] + ')'); }
    }
    const exact = normalize(query) === normalize(entry.id);
    if (exact) { score += 100; reasons.push('ID exato (+100).'); }
    const coverage = requested.length ? matches.length / requested.length : 1;
    if (requested.length && !exact && (coverage < .25 || score < 6)) continue;
    score = Math.round(score * (.5 + .5 * coverage) * 100) / 100;
    const penalty = entry.performanceCost === 'medium' ? 1 : entry.performanceCost === 'high' ? 3 : 0;
    if (!requested.length) reasons.push('Somente filtros explícitos; sem relevância textual presumida.');
    ranked.push({ id:entry.id,name:entry.name,category:entry.category,score,rankScore:score-penalty,
      matchedTags:entry.tags.filter(t => terms(t).some(x => matches.includes(x))),matchedTerms:matches,reasons,
      coverage,intensity:entry.intensity,performanceCost:entry.performanceCost,mobileSafe:entry.mobileSafe,
      reducedMotionSafe:entry.reducedMotionSafe,goodFor:entry.goodFor,avoidWhen:entry.avoidWhen,
      preview:entry.preview,implementationPath:entry.implementationPath,method:'deterministic-local-weighted' });
  }
  return ranked.sort((a,b) => b.rankScore-a.rankScore || a.intensity-b.intensity || a.id.localeCompare(b.id,'en')).slice(0,Number(limit));
}
module.exports = { ROOT,CATEGORIES,COSTS,confine,loadCatalog,validateCatalog,normalize,terms,search };
