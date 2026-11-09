/* Optional browser verification. No dependency is installed in the project.
   Set UI_ENHANCEMENT_PLAYWRIGHT_MODULE to an existing Playwright installation. */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const {ROOT}=require('../scripts/lib/ui-enhancement.cjs');
const {chromium}=require(process.env.UI_ENHANCEMENT_PLAYWRIGHT_MODULE||'playwright');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 const out=path.resolve('scratch/ui-enhancement-audit');fs.mkdirSync(out,{recursive:true});
 const results=[];
 try {
  for(const setup of [
   {name:'desktop',viewport:{width:1440,height:1000}},
   {name:'mobile',viewport:{width:360,height:800},isMobile:true,hasTouch:true},
   {name:'mobile-reduced',viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'},
   {name:'no-js',viewport:{width:390,height:844},javaScriptEnabled:false}
  ]){
   const context=await browser.newContext(setup),page=await context.newPage(),errors=[],external=[];
   page.on('pageerror',e=>errors.push(e.message));
   page.on('request',req=>{if(/^https?:/.test(req.url())&&!req.url().startsWith('http://127.0.0.1:4327/'))external.push(req.url())});
   await page.goto('http://127.0.0.1:4327/previews/index.html');await page.waitForTimeout(900);
   const check=await page.evaluate(()=>({
    width:innerWidth,scrollWidth:document.documentElement.scrollWidth,
    entries:document.querySelectorAll('.ue-sample').length,
    brokenImages:[...document.images].filter(i=>!i.complete||!i.naturalWidth).length,
    activeAnimations:document.getAnimations().filter(a=>a.playState==='running').length,
    hiddenReveals:[...document.querySelectorAll('[data-ue-reveal]')].filter(e=>getComputedStyle(e).opacity==='0').length,
    missingAnchors:[...document.querySelectorAll('a[href^="#"]')].filter(a=>!document.getElementById(a.getAttribute('href').slice(1))).map(a=>a.getAttribute('href')),
    duplicateIds:[...document.querySelectorAll('[id]')].map(e=>e.id).filter((id,i,list)=>list.indexOf(id)!==i)
   }));
   assert.equal(check.entries,34);assert.ok(check.scrollWidth<=check.width+1,setup.name+' overflow');
   assert.equal(check.brokenImages,0);assert.equal(check.hiddenReveals,0);assert.deepEqual(check.missingAnchors,[]);assert.deepEqual(check.duplicateIds,[]);
   if(setup.reducedMotion==='reduce'||setup.javaScriptEnabled===false)assert.equal(check.activeAnimations,0);
   if(setup.reducedMotion==='reduce')assert.equal(await page.evaluate(()=>[...document.querySelectorAll('.ue-demo *')].every(el=>getComputedStyle(el).animationName==='none')),true);
   if(setup.javaScriptEnabled!==false){
    const details=page.locator('.ue-native-accordion');
    await details.locator('summary').focus();await page.keyboard.press('Enter');assert.equal(await details.getAttribute('open'),'');
    await details.locator('summary').focus();const focus=await details.locator('summary').evaluate(el=>getComputedStyle(el).outlineStyle);assert.equal(focus,'solid');
    await page.locator('#reduce').check();await page.locator('#replay').click();assert.equal(await page.evaluate(()=>document.getAnimations().filter(a=>a.playState==='running').length),0);
    await page.locator('#reduce').uncheck();
    await page.locator('#category').selectOption('hero');assert.equal(await page.locator('.ue-sample:visible').count(),5);
    await page.locator('#category').selectOption('');
    await page.locator('#theme-toggle').click();assert.equal(await page.locator('#theme-toggle').getAttribute('aria-pressed'),'true');
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
    await page.locator('#theme-toggle').click();
    await page.evaluate(()=>document.documentElement.style.fontSize='200%');
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,setup.name+' text zoom overflow');
    await page.evaluate(()=>document.documentElement.style.fontSize='');
   }
   await page.evaluate(()=>scrollTo(0,0));
   await page.screenshot({path:path.join(out,setup.name+'-top.png')});
   if(setup.name==='desktop'||setup.name==='mobile'){
    await page.locator('#image-settle').scrollIntoViewIfNeeded();await page.waitForTimeout(700);
    await page.screenshot({path:path.join(out,setup.name+'-samples.png')});
   }
   assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
   results.push({setup,check,errors,external});await context.close();
  }
  const offline=await browser.newPage({viewport:{width:390,height:844}});
  await offline.goto(pathToFileURL(path.join(ROOT,'previews/index.html')).href);await offline.waitForTimeout(700);
  assert.equal(await offline.locator('.ue-sample').count(),34);
  assert.equal(await offline.evaluate(()=>[...document.images].every(i=>i.complete&&i.naturalWidth>0)),true);
  results.push({name:'offline-file',passed:true});await offline.close();
  fs.writeFileSync(path.join(out,'browser-results.json'),JSON.stringify(results,null,2));
  console.log('Browser checks passed: '+results.length+' contexts, zero external runtime requests.');
 } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1});
