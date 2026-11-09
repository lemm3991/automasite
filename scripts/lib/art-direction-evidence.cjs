const fs=require('node:fs'),path=require('node:path');
const {read,write,inside,digest,allowedFacts,assertFresh}=require('./source-evidence.cjs');
const {validate:validateProspector}=require('./prospector-evidence.cjs');
const {validatePalette}=require('./asset-evidence.cjs');
const {loadCatalog}=require('../../Design System/search.cjs');
const {searchCatalog,resolveReference}=require('../../Design System/search-core.cjs');
const dimensions=['heroType','sectionOrder','imageStrategy','gridStrategy','backgroundTreatment','cardTreatment','typography','motion','ctaStyle','rhythm'];
const fiveDialKeys=['visualVariance','motionIntensity','informationDensity','assetDependence','brandFidelity'];

function checkFiveDials(proposal, errors, context) {
 const dials = proposal.fiveDials;
 const isV4 = proposal.schemaVersion >= 4;
 if (!dials) {
  if (isV4) errors.push('fiveDials obrigatório no schema v4');
  return;
 }
 if (typeof dials !== 'object' || Array.isArray(dials)) {
  errors.push('fiveDials deve ser um objeto');
  return;
 }
 for (const key of fiveDialKeys) {
  const d = dials[key];
  if (!d) {
   errors.push(`Dial ${key} ausente em fiveDials`);
   continue;
  }
  if (typeof d !== 'object' || Array.isArray(d)) {
   errors.push(`Dial ${key} deve ser um objeto contendo value, rationale, evidence e consequences`);
   continue;
  }
  if (!Number.isInteger(d.value) || d.value < 1 || d.value > 10) {
   errors.push(`Dial ${key}.value deve ser um inteiro entre 1 e 10 (recebido: ${d.value})`);
  }
  const rationale = d.rationale || d.justification;
  if (typeof rationale !== 'string' || rationale.trim().length < 8) {
   errors.push(`Dial ${key} sem justificativa/rationale detalhada`);
  }
  if (d.evidence == null || (typeof d.evidence === 'string' && d.evidence.trim().length < 3) || (Array.isArray(d.evidence) && d.evidence.length === 0)) {
   errors.push(`Dial ${key} sem evidências que sustentam a decisão`);
  }
  if (typeof d.consequences !== 'string' || d.consequences.trim().length < 8) {
   errors.push(`Dial ${key} sem consequences práticas definidas para o projeto`);
  }
 }
 if (dials.motionIntensity && Number.isInteger(dials.motionIntensity.value)) {
  if (dials.motionIntensity.value > 4 && (!proposal.motionDirection || proposal.motionDirection.intensity < 3)) {
   errors.push('motionIntensity > 4 exige motionDirection compatível e justificado');
  }
 }
 if (dials.assetDependence && Number.isInteger(dials.assetDependence.value)) {
  if (dials.assetDependence.value >= 7 && !proposal.hero?.assetPath && !proposal.assetStrategy?.fallbackPlan) {
   errors.push('assetDependence >= 7 exige asset de hero inspecionado ou plano explícito de fallback de assets');
  }
 }
}

function checkAestheticDirection(proposal, errors, context) {
 const dir = proposal.aestheticDirection;
 const isV4 = proposal.schemaVersion >= 4;
 if (!dir) {
  if (isV4) errors.push('aestheticDirection obrigatório no schema v4');
  return;
 }
 if (typeof dir !== 'object' || Array.isArray(dir)) {
  errors.push('aestheticDirection deve ser um objeto');
  return;
 }
 const name = dir.name || dir.id || dir.direction;
 if (typeof name !== 'string' || name.trim().length < 3) {
  errors.push('aestheticDirection sem nome ou arquétipo definido');
 }
 if (typeof dir.concept !== 'string' || dir.concept.trim().length < 8) {
  errors.push('aestheticDirection sem concept definido');
 }
 if (typeof dir.rationale !== 'string' || dir.rationale.trim().length < 10) {
  errors.push('aestheticDirection sem rationale que justifique a escolha pelo perfil da empresa');
 }
 if (typeof dir.designSystemFit !== 'string' || dir.designSystemFit.trim().length < 8) {
  errors.push('aestheticDirection sem designSystemFit demonstrando a combinação com os Design Systems selecionados');
 }
}

function checkVisualSignature(proposal, errors, context) {
 const sig = proposal.visualSignature;
 const isV4 = proposal.schemaVersion >= 4;
 if (!sig) {
  if (isV4) errors.push('visualSignature obrigatório no schema v4');
  return;
 }
 if (typeof sig !== 'object' || Array.isArray(sig)) {
  errors.push('visualSignature deve ser um objeto');
  return;
 }
 if (typeof sig.concept !== 'string' || sig.concept.trim().length < 8) {
  errors.push('visualSignature.concept ausente ou vago');
 }
 if (typeof sig.origin !== 'string' || sig.origin.trim().length < 8) {
  errors.push('visualSignature.origin ausente (deve ancorar em característica real da empresa: produto, máquina, material, arquitetura, etc.)');
 }
 if (typeof sig.heroExecution !== 'string' || sig.heroExecution.trim().length < 8) {
  errors.push('visualSignature.heroExecution ausente (como se manifesta no primeiro viewport)');
 }
 if (!sig.reappearances || (Array.isArray(sig.reappearances) && sig.reappearances.length === 0) || (typeof sig.reappearances === 'string' && sig.reappearances.trim().length < 5)) {
  errors.push('visualSignature.reappearances ausente (deve reaparecer em outros pontos do site: rodapé, divisores, cards, etc.)');
 }
 if (typeof sig.staticFallback !== 'string' || sig.staticFallback.trim().length < 8) {
  errors.push('visualSignature.staticFallback ausente (como a assinatura sobrevive estática com motion/JS desativado)');
 }
}

function checkAntiPatterns(proposal, errors) {
 const ap = proposal.antiPatterns;
 if (!ap) return;
 const list = Array.isArray(ap) ? ap : Object.entries(ap).map(([pattern, data]) => ({ pattern, ...data }));
 for (const item of list) {
  if (!item.pattern || typeof item.pattern !== 'string') {
   errors.push('antiPatterns item sem identificador de padrão');
   continue;
  }
  const validDecisions = ['avoid', 'adapt', 'deliberate_use'];
  if (!validDecisions.includes(item.decision)) {
   errors.push(`antiPatterns item ${item.pattern} com decisão inválida ('avoid' | 'adapt' | 'deliberate_use')`);
  }
  if (item.decision === 'deliberate_use') {
   const rationale = item.rationale || item.justification;
   if (typeof rationale !== 'string' || rationale.trim().length < 8) {
    errors.push(`antiPatterns item ${item.pattern} com deliberate_use exige justificativa específica de adequação`);
   }
  }
 }
}

function checkAssetStrategy(proposal, errors, context) {
 const as = proposal.assetStrategy;
 if (!as) return;
 if (typeof as !== 'object' || Array.isArray(as)) {
  errors.push('assetStrategy deve ser um objeto');
  return;
 }
 if (as.availableAudit == null || (typeof as.availableAudit === 'string' && as.availableAudit.trim().length < 3) || (Array.isArray(as.availableAudit) && as.availableAudit.length === 0)) {
  errors.push('assetStrategy.availableAudit deve listar os ativos inspecionados ou o inventário de imagens');
 }
 if (typeof as.fallbackPlan !== 'string' || as.fallbackPlan.trim().length < 8) {
  errors.push('assetStrategy.fallbackPlan deve detalhar a alternativa visual em caso de ausência ou limitação de fotos reais');
 }
}

function checkDecision(context,proposal,root) {
 const errors=[],facts=context.facts,ids=new Set(facts.map(f=>f.id)),assets=context.assets;
 const assert=(ok,message)=>{if(!ok)errors.push(message);};
 assert(([3, 4].includes(proposal?.schemaVersion))&&proposal.slug===context.slug,'Versão/slug da decisão inválidos');
 assert(proposal?.createdBy&&proposal?.createdAt,'Autoria da decisão ausente');
 assert(proposal?.typography?.heading&&proposal?.typography?.body&&['light','dark'].includes(proposal.themeMode),'Tokens tipográficos/tema ausentes');
 assert(proposal.contextSha256===digest(JSON.stringify(context)),'Contexto criativo mudou');
 const refs=proposal.references||[];
 assert(refs.length>=2,'Comparar pelo menos duas referências pertinentes');
 for(const ref of refs) {
  const candidate=context.retrieval.flatMap(q=>q.results).find(r=>r.id===ref.id);
  assert(candidate,'Referência não recuperada: '+ref.id);
  if(!candidate)continue;
  const html=fs.readFileSync(inside(root,candidate.path),'utf8');
  assert(ref.sourceSha256===digest(html)&&ref.observations?.length>0,'Referência sem inspeção atual: '+ref.id);
  for(const o of ref.observations||[])assert(o.excerpt?.length>=12&&html.includes(o.excerpt)&&o.benefit&&o.factIds?.length&&o.factIds.every(id=>ids.has(id)),'Padrão sem fonte/benefício específico: '+ref.id);
 }
 const alts=proposal.alternatives||[];
 assert(alts.length===3&&new Set(alts.map(a=>a.id)).size===3,'Três alternativas distintas são necessárias');
 const compositionKeys=new Set();
 for(const alt of alts) {
  assert(alt.concept&&alt.tradeoff&&alt.rationale,'Alternativa sem comparação: '+alt.id);
  const triggers=alt.clientTriggers||[];
  assert(triggers.length>=2&&new Set(triggers.flatMap(t=>t.factIds||[])).size>=2,'Alternativa sem dois fatos específicos: '+alt.id);
  for(const t of triggers)assert(t.decision&&t.factIds?.length&&t.factIds.every(id=>ids.has(id)),'Origem factual da alternativa inválida: '+alt.id);
  for(const key of ['positioning','audience','services','identity','architecture'])assert(alt.contextBindings?.[key]?.factIds?.length&&alt.contextBindings[key].reason&&alt.contextBindings[key].factIds.every(id=>ids.has(id)),`Vínculo ${key} ausente: ${alt.id}`);
  assert(Array.isArray(alt.assetPaths)&&alt.assetPaths.every(p=>assets.some(a=>a.path===p))&&(alt.assetPaths.length||alt.noPhotoReason),'Assets não inspecionados: '+alt.id);
  assert(alt.referenceIds?.length&&alt.referenceIds.every(id=>refs.some(r=>r.id===id)),'Referências não avaliadas: '+alt.id);
  for(const key of dimensions)assert(alt.composition?.[key]!=null,`Dimensão ${key} ausente: ${alt.id}`);
  compositionKeys.add(JSON.stringify([alt.composition?.heroType,alt.composition?.gridStrategy,alt.composition?.imageStrategy,alt.composition?.sectionOrder]));
  for(const key of ['identity','assets','audience','references'])assert(Number.isFinite(alt.assessment?.[key]?.score)&&alt.assessment[key].score>=0&&alt.assessment[key].score<=10&&alt.assessment[key].reason,`Avaliação ${key} sem fundamento: ${alt.id}`);
 }
 assert(compositionKeys.size===3,'Alternativas repetem a composição trocando apenas rótulos');
 assert(alts.some(a=>a.id===proposal.chosenId)&&proposal.selectionReason,'Direção deve ser escolhida explicitamente e justificada');
 assert(proposal.hero?.desktop&&proposal.hero?.mobile,'Planejar a primeira dobra em ambos os viewports');
 assert(proposal.hero?.assetPath?assets.some(a=>a.path===proposal.hero.assetPath):proposal.hero?.noPhotoReason,'Hero sem asset inspecionado ou justificativa para composição sem foto');
 const sourceCorpus=facts.map(f=>f.value).join(' ').toLowerCase();
 const sections=proposal.sections||[];
 assert(sections.length>0&&new Set(sections.map(s=>s.id)).size===sections.length,'Seções ausentes/duplicadas');
 for(const s of sections) {
  assert(s.title&&s.compositionRationale&&s.factIds?.length&&s.factIds.every(id=>ids.has(id)),'Seção sem origem no cliente: '+s.id);
  for(const term of ['matérias-primas','peças e trabalhos','cotação','cnpj'])if(s.title?.toLowerCase().includes(term)&&!sourceCorpus.includes(term))errors.push('Rótulo sem suporte factual: '+s.title);
 }
 if(proposal.compositionTarget!=null){
  assert(typeof proposal.compositionTarget==='object'&&!Array.isArray(proposal.compositionTarget),'compositionTarget deve ser um objeto');
 }
 if(proposal.motionDirection!=null){
  const md=proposal.motionDirection;
  assert(typeof md==='object'&&!Array.isArray(md),'motionDirection deve ser um objeto');
  assert(typeof md.personality==='string'&&md.personality.trim(),'motionDirection.personality ausente');
  assert(Number.isInteger(md.intensity)&&md.intensity>=0&&md.intensity<=4,'motionDirection.intensity deve ser 0..4');
  assert(md.motionBudget!=null,'motionDirection.motionBudget ausente');
  assert(md.reducedMotionRequired===true,'motionDirection.reducedMotionRequired deve ser true');
  if(md.signatureMoment!=null){
   assert(typeof md.signatureMoment==='string'&&md.signatureMoment.trim(),'signatureMoment deve ser uma string identificadora');
   assert(!md.signatureMoment.includes(',')&&!md.signatureMoment.includes(';'),'signatureMoment permite no máximo um momento principal');
  }
 }
 if(proposal.interactionPlan!=null){
  assert(Array.isArray(proposal.interactionPlan)||(typeof proposal.interactionPlan==='object'&&proposal.interactionPlan!==null),'interactionPlan deve ser lista ou objeto');
 }
 if(proposal.polishRequirements!=null){
  assert(Array.isArray(proposal.polishRequirements),'polishRequirements deve ser um array');
  for(const req of proposal.polishRequirements)assert(typeof req==='string'&&req.trim(),'Item de polishRequirements deve ser string não vazia');
 }
 if(proposal.selectedUIEnhancements!=null){
  assert(Array.isArray(proposal.selectedUIEnhancements),'selectedUIEnhancements deve ser um array');
  let uiCatalog=null;
  try{const cp=path.join(root,'Design System/UI Enhancement/catalog.json');if(fs.existsSync(cp))uiCatalog=JSON.parse(fs.readFileSync(cp,'utf8'));}catch{}
  const validIds=uiCatalog?.entries?new Set(uiCatalog.entries.map(e=>e.id)):null;
  for(const item of proposal.selectedUIEnhancements){
   assert(typeof item.id==='string'&&item.id.trim(),'selectedUIEnhancements item sem id');
   if(validIds)assert(validIds.has(item.id),`selectedUIEnhancements recurso desconhecido na biblioteca: ${item.id}`);
   assert(item.score!=null,`selectedUIEnhancements item ${item.id} sem score`);
   assert(typeof (item.motivo||item.reason)==='string'&&(item.motivo||item.reason).trim(),`selectedUIEnhancements item ${item.id} sem motivo`);
   assert(typeof (item.ondeUsar||item.targetSection)==='string'&&(item.ondeUsar||item.targetSection).trim(),`selectedUIEnhancements item ${item.id} sem ondeUsar/targetSection`);
   assert(typeof item.fitReason==='string'&&item.fitReason.trim(),`selectedUIEnhancements item ${item.id} sem fitReason`);
   assert(item.contraindications!=null||item.contraindicacoes!=null,`selectedUIEnhancements item ${item.id} sem contraindicações`);
   if(item.intensity!=null)assert(Number.isInteger(item.intensity)&&item.intensity>=0&&item.intensity<=4,`selectedUIEnhancements item ${item.id} intensidade inválida (0..4)`);
  }
 }
 checkFiveDials(proposal, errors, context);
 checkAestheticDirection(proposal, errors, context);
 checkVisualSignature(proposal, errors, context);
 checkAntiPatterns(proposal, errors);
 checkAssetStrategy(proposal, errors, context);
 errors.push(...validatePalette(proposal.palette,context.palette,{assets}));
 return errors;
}
async function prepareContext(root,slug,queries=[]) {
 const result=await validateProspector(root,slug);if(!result.passed)throw new Error(result.errors.join('\n'));
 const baseline=await require('../validate-original-review.cjs').validateOriginal(root,slug);if(!baseline.passed)throw new Error(baseline.errors.join('\n'));
 const base=`leads/${slug}/referencias`,sources=read(root,`${base}/source-evidence.json`);assertFresh(root,sources);
 const review=read(root,`${base}/source-review.json`),lead=read(root,`leads/${slug}/lead.json`),assetReview=read(root,`${base}/asset-review.json`),catalog=loadCatalog(path.join(root,'Design System'));
 const facts=allowedFacts(review),queryList=[review.niche,...queries,...facts.filter(f=>['service','positioning'].includes(f.kind)).slice(0,3).map(f=>f.value)];
 const retrieval=[...new Set(queryList.filter(Boolean))].map(query=>({query,results:searchCatalog(catalog,{query,limit:6,minScore:5}).map(r=>({id:r.id,path:`Design System/${r.design_system_page}`,score:r.score,reasons:r.match_reasons,method:r.retrieval_method,tokenStatus:r.token_status}))}));
 const context={schemaVersion:3,slug,name:lead.name,niche:review.niche,audience:review.audience,facts,conflicts:review.facts.filter(f=>f.status!=='verified'),assets:assetReview.assets,baseline:read(root,`leads/${slug}/visual/original-review.json`),architecture:sources.pages.map(p=>({pageId:p.id,url:p.url,headings:p.headings})),palette:read(root,`${base}/palette-candidates.json`),retrieval,sourceHashes:Object.fromEntries([...['source-evidence.json','source-review.json','asset-review.json','palette-candidates.json'].map(f=>`${base}/${f}`),`leads/${slug}/visual/original-review.json`].map(f=>[f,digest(fs.readFileSync(inside(root,f)))]))};
 write(root,`${base}/design-context.json`,context);return context;
}
async function publish(root,slug,proposal,context) {
 const errors=checkDecision(context,proposal,root);if(errors.length)throw new Error(errors.join('\n'));
 const base=`leads/${slug}`,chosen=proposal.alternatives.find(a=>a.id===proposal.chosenId);
 const ranked=proposal.alternatives.map(a=>({...a,score:Object.values(a.assessment).reduce((sum,v)=>sum+v.score,0)/4})).sort((a,b)=>b.score-a.score);
 const catalog=loadCatalog(path.join(root,'Design System'));
 const selected=proposal.references.map(r=>{const entry=resolveReference(catalog,r.id);return {name:r.id,path:`Design System/${entry.design_system_page}`,sourceSha256:r.sourceSha256,selectionReason:r.observations.map(o=>o.benefit).join(' '),observations:r.observations};});
 const fp={...chosen.composition,selectedVariants:proposal.sections.map(s=>s.variant||'agent-to-select')};
 const art={
  schema_version:proposal.schemaVersion||3,
  slug,
  client:context.name,
  status:'READY_FOR_BUILDER',
  createdBy:proposal.createdBy,
  createdAt:proposal.createdAt,
  contextSha256:proposal.contextSha256,
  decisionSha256:digest(JSON.stringify(proposal)),
  sourceHashes:context.sourceHashes,
  clientFactualSummary:{name:context.name,niche:context.niche,audience:context.audience,services:context.facts.filter(f=>f.kind==='service').map(f=>f.value),facts:context.facts},
  aesthetic_concept:chosen.concept,
  concept_rationale:proposal.selectionReason,
  rankedAlternatives:ranked,
  chosenId:chosen.id,
  fingerprint:fp,
  consulted_design_systems:selected.map(r=>r.name),
  sectionsBlueprint:proposal.sections,
  heroSpecification:proposal.hero,
  compositionTarget:proposal.compositionTarget||null,
  motionDirection:proposal.motionDirection||null,
  interactionPlan:proposal.interactionPlan||null,
  polishRequirements:proposal.polishRequirements||null,
  selectedUIEnhancements:proposal.selectedUIEnhancements||[],
  fiveDials:proposal.fiveDials||null,
  aestheticDirection:proposal.aestheticDirection||null,
  visualSignature:proposal.visualSignature||null,
  antiPatterns:proposal.antiPatterns||null,
  assetStrategy:proposal.assetStrategy||null,
  implementationRules:proposal.implementationRules||null,
  paletteEvidence:proposal.palette,
  ...Object.fromEntries(Object.entries(proposal.palette).map(([role,c])=>[role==='background'?'backgroundColor':role==='accent'?'accentColor':role==='text'?'textColor':`${role}Color`,c.value])),
  headingFont:proposal.typography.heading,
  bodyFont:proposal.typography.body,
  themeMode:proposal.themeMode,
  keyAssetsMapping:{heroMain:{path:proposal.hero.assetPath,description:context.assets.find(a=>a.path===proposal.hero.assetPath)?.description||null},logo:{path:context.assets.find(a=>a.category==='logo')?.path||null}},
  antiClone:{method:'planned-composition-requires-render-review',reviewRequired:true,limitations:'Percentuais de código não comprovam semelhança percebida.'}
 };
 write(root,`${base}/referencias/art-direction.json`,art);
 write(root,`${base}/referencias/design-selection.json`,{slug,selectedDesignSystems:selected});
 let uiBrief='';
 if(proposal.motionDirection||proposal.selectedUIEnhancements?.length||proposal.compositionTarget||proposal.polishRequirements?.length){
  uiBrief=`\n\n## Diretrizes de UI Enhancement\n`+
   (proposal.motionDirection?`- Personalidade: ${proposal.motionDirection.personality} (Intensidade ${proposal.motionDirection.intensity}, Orçamento ${proposal.motionDirection.motionBudget})\n- Assinatura: ${proposal.motionDirection.signatureMoment||'Nenhuma (conteúdo prioritário)'}\n`:'')+
   (proposal.selectedUIEnhancements?.length?`- Recursos Selecionados: ${proposal.selectedUIEnhancements.map(e=>e.id).join(', ')}\n`:'- Recursos Selecionados: Nenhum\n')+
   (proposal.polishRequirements?.length?`- Polimento: ${proposal.polishRequirements.join('; ')}\n`:'');
 }
 let creativeBriefText=`# ${context.name}\n\n${chosen.concept}\n\n${proposal.selectionReason}\n\n## Fatos que orientam a composição\n${chosen.clientTriggers.map(t=>`- ${t.factIds.join(', ')}: ${t.decision}`).join('\n')}\n\n## Alternativas avaliadas pelo Diretor\n${ranked.map(a=>`- ${a.concept}: ${a.rationale} Limitação: ${a.tradeoff}`).join('\n')}\n\n## Seções\n${proposal.sections.map(s=>`- ${s.title}: ${s.compositionRationale}`).join('\n')}`;
 if(proposal.fiveDials){
  creativeBriefText+=`\n\n## Calibração (Five Dials)\n`+Object.entries(proposal.fiveDials).map(([k,d])=>`- **${k}** [${d.value}/10]: ${d.rationale||d.justification} (Consequência: ${d.consequences})`).join('\n');
 }
 if(proposal.aestheticDirection){
  const ad=proposal.aestheticDirection;
  creativeBriefText+=`\n\n## Direção Estética Autoral\n- **Direção**: ${ad.name||ad.id||ad.direction} | ${ad.concept}\n- **Motivação**: ${ad.rationale}\n- **Design Systems Fit**: ${ad.designSystemFit}`;
 }
 if(proposal.visualSignature){
  const vs=proposal.visualSignature;
  creativeBriefText+=`\n\n## Assinatura Visual\n- **Conceito**: ${vs.concept}\n- **Origem Real**: ${vs.origin}\n- **Execução Hero**: ${vs.heroExecution}\n- **Reaparições**: ${Array.isArray(vs.reappearances)?vs.reappearances.join('; '):vs.reappearances}\n- **Fallback Estático**: ${vs.staticFallback}`;
 }
 if(proposal.antiPatterns){
  const list=Array.isArray(proposal.antiPatterns)?proposal.antiPatterns:Object.entries(proposal.antiPatterns).map(([pattern,data])=>({pattern,...data}));
  creativeBriefText+=`\n\n## Padrões Avaliados (Anti-Patterns)\n`+list.map(item=>`- **${item.pattern}**: ${item.decision.toUpperCase()}${item.rationale?` (${item.rationale})`:''}`).join('\n');
 }
 if(proposal.assetStrategy){
  const as=proposal.assetStrategy;
  creativeBriefText+=`\n\n## Estratégia de Assets\n- **Auditoria**: ${typeof as.availableAudit==='object'?JSON.stringify(as.availableAudit):as.availableAudit}\n- **Plano Alternativo/Fallback**: ${as.fallbackPlan}`;
 }
 if(proposal.implementationRules){
  const ir=proposal.implementationRules;
  creativeBriefText+=`\n\n## Regras de Implementação para o Builder\n`+(Array.isArray(ir)?ir.map(r=>`- ${r}`).join('\n'):JSON.stringify(ir,null,2));
 }
 creativeBriefText+=uiBrief+'\n';
 write(root,`${base}/referencias/creative-brief.md`,creativeBriefText);
 write(root,`${base}/visual/visual-handoff.json`,{
  schemaVersion:proposal.schemaVersion||3,
  slug,
  status:'READY_FOR_BUILDER',
  artDirection:`${base}/referencias/art-direction.json`,
  facts:context.facts,
  conflicts:context.conflicts,
  hero:proposal.hero,
  compositionTarget:proposal.compositionTarget||null,
  motionDirection:proposal.motionDirection||null,
  interactionPlan:proposal.interactionPlan||null,
  polishRequirements:proposal.polishRequirements||null,
  selectedUIEnhancements:proposal.selectedUIEnhancements||[],
  fiveDials:proposal.fiveDials||null,
  aestheticDirection:proposal.aestheticDirection||null,
  visualSignature:proposal.visualSignature||null,
  antiPatterns:proposal.antiPatterns||null,
  assetStrategy:proposal.assetStrategy||null,
  implementationRules:proposal.implementationRules||null,
  assets:context.assets,
  palette:proposal.palette,
  requiresIndependentVisualReview:true
 });
 return art;
}
async function runArtDirector({slug,rootDir=process.cwd(),queries=[],decisionFile,checkOnly=false}) {
 if(checkOnly) {
  const prospector=await validateProspector(rootDir,slug);
  const baseline=await require('../validate-original-review.cjs').validateOriginal(rootDir,slug);
  const published=validatePublished(rootDir,slug);
  const errors=[...prospector.errors,...baseline.errors,...published.errors];
  return {passed:!errors.length,errors};
 }
 if(!queries.length) {
  const prior=`leads/${slug}/referencias/design-context.json`;
  if(fs.existsSync(inside(rootDir,prior)))queries=read(rootDir,prior).retrieval.map(r=>r.query);
 }
 const context=await prepareContext(rootDir,slug,queries),file=decisionFile||`leads/${slug}/referencias/creative-decision.json`;
 if(!fs.existsSync(inside(rootDir,file)))return {status:'NEEDS_CREATIVE_DECISION',context:`leads/${slug}/referencias/design-context.json`,contextSha256:digest(JSON.stringify(context))};
 const proposal=read(rootDir,file),errors=checkDecision(context,proposal,rootDir);
 if(errors.length)throw new Error(errors.join('\n'));
 return publish(rootDir,slug,proposal,context);
}
function validatePublished(root,slug) {
 const base=`leads/${slug}/referencias`,context=read(root,`${base}/design-context.json`),proposal=read(root,`${base}/creative-decision.json`),art=read(root,`${base}/art-direction.json`),errors=checkDecision(context,proposal,root);
 const currentFacts=allowedFacts(read(root,`${base}/source-review.json`));
 if(JSON.stringify(currentFacts)!==JSON.stringify(context.facts))errors.push('Contexto criativo diverge dos fatos liberados');
 for(const [file,hash] of Object.entries(context.sourceHashes||{}))if(digest(fs.readFileSync(inside(root,file)))!==hash)errors.push('Fonte da direção mudou: '+file);
 if(![3, 4].includes(art.schema_version)||art.status!=='READY_FOR_BUILDER'||art.contextSha256!==digest(JSON.stringify(context))||art.decisionSha256!==digest(JSON.stringify(proposal)))errors.push('Direção publicada sem validação atual');
 const chosen=proposal.alternatives.find(a=>a.id===proposal.chosenId);
 for(const [actual,expected] of [[art.chosenId,proposal.chosenId],[art.aesthetic_concept,chosen?.concept],[art.sectionsBlueprint,proposal.sections],[art.heroSpecification,proposal.hero],[art.paletteEvidence,proposal.palette],[art.consulted_design_systems,proposal.references.map(r=>r.id)]])if(JSON.stringify(actual)!==JSON.stringify(expected))errors.push('Direção publicada diverge da decisão criativa');
 for(const [key,propVal] of [
  ['compositionTarget',proposal.compositionTarget],
  ['motionDirection',proposal.motionDirection],
  ['interactionPlan',proposal.interactionPlan],
  ['polishRequirements',proposal.polishRequirements],
  ['selectedUIEnhancements',proposal.selectedUIEnhancements],
  ['fiveDials',proposal.fiveDials],
  ['aestheticDirection',proposal.aestheticDirection],
  ['visualSignature',proposal.visualSignature],
  ['antiPatterns',proposal.antiPatterns],
  ['assetStrategy',proposal.assetStrategy],
  ['implementationRules',proposal.implementationRules]
 ]){
  if(propVal!==undefined){
   const expected=key==='selectedUIEnhancements'?(propVal||[]):(propVal||null);
   if(JSON.stringify(art[key])!==JSON.stringify(expected))errors.push(`Direção publicada diverge de ${key}`);
  }
 }
 return {passed:!errors.length,errors};
}
module.exports={dimensions,fiveDialKeys,checkDecision,prepareContext,publish,runArtDirector,validatePublished};
