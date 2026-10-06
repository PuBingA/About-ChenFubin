(function(){
  const intro=document.getElementById('intro');
  const enter=document.getElementById('enterButton');
  const finishIntro=()=>{if(!intro)return;intro.classList.add('dismissed');document.body.classList.remove('intro-active');try{sessionStorage.setItem('portfolio-entered','1')}catch(e){};window.setTimeout(()=>{intro.hidden=true},900)};
  if(intro){let seen=Boolean(location.hash);try{seen=seen||sessionStorage.getItem('portfolio-entered')==='1'}catch(e){}if(seen){intro.hidden=true;document.body.classList.remove('intro-active');if(location.hash){document.querySelectorAll('.reveal').forEach(item=>item.classList.add('visible'));window.setTimeout(()=>{const target=document.getElementById(decodeURIComponent(location.hash.slice(1)));target?.scrollIntoView({behavior:'instant',block:'start'})},50)}}else{enter?.addEventListener('click',finishIntro);intro.addEventListener('keydown',e=>{if(e.key==='Escape')finishIntro()});window.setTimeout(()=>enter?.focus(),80)}}
  const progress=document.querySelector('.scroll-progress');
  const updateProgress=()=>{if(!progress)return;const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%'};
  window.addEventListener('scroll',updateProgress,{passive:true});window.addEventListener('resize',updateProgress);updateProgress();
  const items=document.querySelectorAll('.reveal');
  if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}})},{threshold:.1,rootMargin:'0px 0px -30px 0px'});items.forEach(item=>observer.observe(item))}else items.forEach(item=>item.classList.add('visible'));
  const tabs=[...document.querySelectorAll('.collection-tab')];
  function activate(tab){tabs.forEach(button=>{const selected=button===tab;button.classList.toggle('active',selected);button.setAttribute('aria-selected',String(selected));button.tabIndex=selected?0:-1;const panel=document.getElementById('panel-'+button.dataset.tab);if(panel)panel.hidden=!selected})}
  tabs.forEach((tab,index)=>{tab.addEventListener('click',()=>activate(tab));tab.addEventListener('keydown',e=>{let next;if(e.key==='ArrowRight')next=(index+1)%tabs.length;else if(e.key==='ArrowLeft')next=(index-1+tabs.length)%tabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;else return;e.preventDefault();activate(tabs[next]);tabs[next].focus()})});
})();
