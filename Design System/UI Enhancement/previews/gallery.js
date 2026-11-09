/* Explicit initialization is confined to this local preview. */
(function () {
  const root=document.body, system=window.matchMedia('(prefers-reduced-motion: reduce)');
  const reduce=document.getElementById('reduce'),note=document.getElementById('motion-mode');
  let dispose=()=>{};
  function start() {
    dispose();
    root.dataset.ueReduce=String(reduce.checked);
    dispose=window.UIEnhancement.init(root,{reducedMotion:reduce.checked});
    note.textContent=system.matches?'Movimento reduzido pelo sistema.':reduce.checked?'Movimento reduzido no preview.':'Entradas finitas; hover disponível com mouse. Sem loops.';
  }
  reduce.addEventListener('change',start);
  system.addEventListener('change',start);
  document.getElementById('replay').addEventListener('click',()=>{
    dispose();
    for(const demo of document.querySelectorAll('.ue-demo')) {
      const clone=demo.cloneNode(true);demo.replaceWith(clone);
    }
    start();
  });
  document.getElementById('theme-toggle').addEventListener('click',event=>{
    const dark=root.dataset.ueTheme!=='dark';
    root.dataset.ueTheme=dark?'dark':'light';
    event.currentTarget.setAttribute('aria-pressed',String(dark));
    event.currentTarget.textContent=dark?'Tema claro':'Tema escuro';
  });
  const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const filter=document.getElementById('filter'),category=document.getElementById('category');
  function applyFilter() {
    const words=normalize(filter.value).split(/\s+/).filter(Boolean);
    let count=0;
    for(const sample of document.querySelectorAll('.ue-sample')) {
      const text=normalize(sample.dataset.search);
      sample.hidden=!words.every(word=>text.includes(word))||(category.value&&sample.dataset.category!==category.value);
      if(!sample.hidden)count++;
    }
    document.getElementById('result-count').textContent=count+' recursos';
  }
  filter.addEventListener('input',applyFilter);category.addEventListener('change',applyFilter);
  window.addEventListener('pagehide',()=>dispose(),{once:true});
  start();
})();
