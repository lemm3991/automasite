const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {ROOT,loadCatalog,validateCatalog,search,confine}=require('../scripts/lib/ui-enhancement.cjs');
const catalog=loadCatalog();
test('catalog contract, IDs, local files, previews and safety metadata',()=>{
 const result=validateCatalog(catalog);assert.equal(result.passed,true,JSON.stringify(result.errors));
 assert.ok(catalog.entries.length>=25&&catalog.entries.length<=35);
 assert.ok(catalog.entries.filter(e=>e.performanceCost==='low').length>catalog.entries.length*.75);
});
test('validator rejects invalid IDs, categories, cost, intensity and safety',()=>{
 for(const [key,value] of [['category','unknown'],['performanceCost','cheap'],['intensity',5],['mobileSafe',false],['reducedMotionSafe',false],['implementationPath','../outside.css']]){
  const mutated=structuredClone(catalog);mutated.entries[0][key]=value;
  assert.equal(validateCatalog(mutated).passed,false,key);
 }
 const duplicate=structuredClone(catalog);duplicate.entries.push(duplicate.entries[0]);
 assert.equal(validateCatalog(duplicate).passed,false);
 const missing=structuredClone(catalog);missing.entries[0].files.css='missing.css';
 assert.equal(validateCatalog(missing).passed,false);
});
test('path confinement rejects traversal, absolute paths and nonexistent files',()=>{
 for(const value of ['../../package.json','C:/Windows/win.ini','/etc/passwd','no-file.css','previews/index.html?x=1'])assert.throws(()=>confine(ROOT,value));
});
const queries=[
 ['juridico premium retrato editorial','law',['portrait-mask-reveal','portrait-frame']],
 ['clinica clean humano calm','medical',['soft-reveal','opacity-reveal','hero-sequence']],
 ['industrial tecnico precisao','industrial',['technical-dots','signature-corner','ruled-grid','card-border','edge-lines']],
 ['cabeleireiro editorial fotografia','beauty',['portrait-frame','image-settle','card-media']],
 ['arquitetura minimalista imagem dominante','architecture',['card-media','image-hover','image-settle']]
];
for(const [query,sector,expected] of queries)test('plausible query: '+query,()=>{
 const result=search(catalog,{query,limit:5});assert.ok(result.length);
 assert.ok(result.slice(0,3).some(r=>expected.includes(r.id)),result.map(r=>r.id).join(','));
 assert.ok(result.every(r=>r.goodFor.includes(sector)));
 assert.ok(result.every(r=>r.mobileSafe&&r.reducedMotionSafe&&r.intensity<=2));
 assert.ok(result.every(r=>r.reasons.length&&r.avoidWhen.length&&r.implementationPath));
 assert.deepEqual(result,search(catalog,{query,limit:5}));
});
test('accent normalization, exact ID, filters and unmatched queries',()=>{
 assert.deepEqual(search(catalog,{query:'jurídico retrato'}),search(catalog,{query:'juridico retrato'}));
 assert.equal(search(catalog,{query:'portrait-mask-reveal'})[0].id,'portrait-mask-reveal');
 assert.deepEqual(search(catalog,{query:'zxqwwv interplanetary'}),[]);
 assert.deepEqual(search(catalog,{}),[]);
 const filtered=search(catalog,{query:'card clean',category:'interactions',performance:'low',maxIntensity:1,mobileSafe:true,reducedMotionSafe:true});
 assert.ok(filtered.length);assert.ok(filtered.every(r=>r.category==='interactions'&&r.performanceCost==='low'&&r.intensity<=1));
 assert.ok(search(catalog,{goodFor:'juridico',limit:100}).every(r=>r.goodFor.includes('law')));
 for(const options of [{limit:-1},{limit:Infinity},{limit:1.5},{category:'none'},{performance:'cheap'},{maxIntensity:5},{mobileSafe:'true'}])assert.throws(()=>search(catalog,options));
});
function harness({reduced=false,noObserver=false,throwAnimate=false}={}) {
 const listeners=new Map(),focusListeners=new Map(),calls=[],observers=[];
 const media={matches:reduced,addEventListener:(n,f)=>listeners.set(n,f),removeEventListener:(n)=>listeners.delete(n)};
 const element={dataset:{ueReveal:'slide',ueOrder:'999'},contains:x=>x===element,animate:(frames,options)=>{
  if(throwAnimate)throw Error('Unsupported');
  const animation={effect:{target:element},cancelled:false,cancel(){this.cancelled=true},finished:new Promise(()=>{})};
  calls.push({frames,options,animation});return animation;
 }};
 const root={matches:s=>s==='.ue-scope',querySelectorAll:()=>[element],ownerDocument:{activeElement:null},
  addEventListener:(n,f)=>focusListeners.set(n,f),removeEventListener:n=>focusListeners.delete(n)};
 const global={matchMedia:()=>media,getComputedStyle:()=>({getPropertyValue:()=>''})};
 if(!noObserver)global.IntersectionObserver=class{
  constructor(callback,options){this.callback=callback;this.options=options;this.disconnected=false;observers.push(this)}
  observe(){}unobserve(){this.unobserved=true}disconnect(){this.disconnected=true}
 };
 vm.runInNewContext(fs.readFileSync(path.join(ROOT,catalog.runtime),'utf8'),{window:global});
 return {api:global.UIEnhancement,root,element,media,listeners,focusListeners,calls,observers,
  enter(){observers[0].callback([{isIntersecting:true,target:element}])},
  exit(){observers[0].callback([{isIntersecting:false,target:element}])}};
}
test('manual, idempotent once reveal with bounded stagger and teardown',()=>{
 const h=harness();assert.equal(h.observers.length,0);
 const dispose=h.api.init(h.root,{threshold:.2});assert.equal(h.api.init(h.root),dispose);
 assert.equal(h.observers[0].options.threshold,.2);h.enter();h.enter();
 assert.equal(h.calls.length,1);assert.equal(h.calls[0].options.delay,240);assert.equal(h.calls[0].options.fill,'none');
 dispose();assert.ok(h.calls[0].animation.cancelled);assert.ok(h.observers[0].disconnected);assert.equal(h.listeners.size,0);assert.equal(h.focusListeners.size,0);
 h.api.init(h.root);assert.equal(h.observers.length,2);
});
test('repeat re-arms on exit without hiding content',()=>{
 const h=harness();h.api.init(h.root,{once:false});h.enter();h.enter();assert.equal(h.calls.length,1);
 h.exit();h.enter();assert.equal(h.calls.length,2);assert.ok(h.calls[0].animation.cancelled);
});
test('system/manual reduction, dynamic preference and unsupported observer remain static',()=>{
 for(const setup of [{reduced:true},{noObserver:true}]){
  const h=harness(setup);h.api.init(h.root);assert.equal(h.observers.length,0);assert.equal(h.calls.length,0);
 }
 const manual=harness();manual.api.init(manual.root,{reducedMotion:true});assert.equal(manual.observers.length,0);
 const h=harness();h.api.init(h.root);h.enter();h.media.matches=true;h.listeners.get('change')();
 assert.ok(h.calls[0].animation.cancelled);assert.ok(h.observers[0].disconnected);
 const fallback=harness({throwAnimate:true});fallback.api.init(fallback.root);assert.doesNotThrow(()=>fallback.enter());
});
test('focus stops reveal; invalid configuration fails before binding',()=>{
 const h=harness();h.api.init(h.root);h.enter();h.focusListeners.get('focusin')({target:h.element});
 assert.ok(h.calls[0].animation.cancelled);
 for(const options of [{once:'false'},{threshold:-.1},{threshold:NaN},{threshold:2},{reducedMotion:'true'}]){
  const fresh=harness();assert.throws(()=>fresh.api.init(fresh.root,options));assert.equal(fresh.observers.length,0);
 }
});
