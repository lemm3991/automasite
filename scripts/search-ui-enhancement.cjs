const {loadCatalog,search} = require('./lib/ui-enhancement.cjs');
function cli(argv) {
  const options = {}, valueFlags = {
    '--query':'query','--category':'category','--good-for':'goodFor',
    '--max-intensity':'maxIntensity','--performance':'performance','--top':'limit'
  };
  let json = false;
  for (let i=0;i<argv.length;i++) {
    const arg=argv[i];
    if (arg==='--json') {json=true;continue;}
    if (arg==='--mobile-safe') {options.mobileSafe=true;continue;}
    if (arg==='--reduced-motion-safe') {options.reducedMotionSafe=true;continue;}
    if (!valueFlags[arg] || !argv[i+1] || argv[i+1].startsWith('--')) throw new Error('Invalid/missing argument: '+arg);
    options[valueFlags[arg]]=argv[++i];
  }
  const results=search(loadCatalog(),options);
  if(json) console.log(JSON.stringify(results,null,2));
  else if(!results.length) console.log('Nenhum recurso compatível. Reformule a consulta ou os filtros.');
  else for(const r of results) console.log(r.id+' | score '+r.score+' | intensidade '+r.intensity+' | custo '+r.performanceCost+'\n  Tags: '+r.matchedTags.join(', ')+'\n  Motivo: '+r.reasons.join('; ')+'\n  Cuidados: '+r.avoidWhen.join('; ')+'\n  Preview: '+r.preview);
  return results;
}
if(require.main===module)try{cli(process.argv.slice(2))}catch(e){console.error(e.message);process.exitCode=1}
module.exports={cli};
