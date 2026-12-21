document.addEventListener('DOMContentLoaded',()=>{
  const s=Store.get(), total=WORDS.length, known=Store.knownIds().length, streak=Store.liveStreak();
  const pct=Math.round(known/total*100);
  const set=(id,v)=>{const e=document.getElementById(id);if(e)e.dataset.val=v;if(e)e.textContent=v};
  set('st-streak',streak);set('st-known',known);set('st-quiz',s.quizBest);
  document.getElementById('st-total').textContent=total;
  document.getElementById('st-pct').textContent=pct+'%';
  const fill=document.querySelector('.bar i');
  document.querySelectorAll('[data-lc]').forEach(e=>e.textContent=WORDS.filter(w=>w.l===e.dataset.lc).length+' từ vựng');
  window.addEventListener('dl:words',()=>{
    document.getElementById('st-total').textContent=WORDS.length;
    document.querySelectorAll('[data-lc]').forEach(e=>e.textContent=WORDS.filter(w=>w.l===e.dataset.lc).length+' từ vựng');
  });

  if(!window.gsap||!window.ScrollTrigger){fill.style.transform='scaleX('+pct/100+')';return}
  gsap.registerPlugin(ScrollTrigger);
  const mm=gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)',()=>{
    // hero entrance
    const tl=gsap.timeline({defaults:{ease:'power3.out'}});
    tl.from('.hero .eyebrow',{y:20,opacity:0,duration:.6})
      .from('.hero h1',{y:40,opacity:0,duration:.9},'-=.35')
      .from('.hero .lead',{y:24,opacity:0,duration:.7},'-=.55')
      .from('.hero .actions .btn',{y:20,opacity:0,duration:.6,stagger:.1},'-=.45')
      .from('.hero .stat',{y:36,opacity:0,duration:.7,stagger:.1},'-=.9')
      .from('.flagline',{scaleX:0,transformOrigin:'left',duration:.8},'-=.6')
      .to(fill,{scaleX:Math.max(pct,2)/100,duration:1.1,ease:'power2.out'},'-=.6');
    // count up
    document.querySelectorAll('[data-count]').forEach(el=>{
      const end=+el.dataset.val,o={v:0};
      gsap.to(o,{v:end,duration:1.2,delay:.6,ease:'power2.out',onUpdate:()=>el.textContent=Math.round(o.v)});
    });

    // roadmap
    gsap.to('.road-line i',{scaleY:1,ease:'none',scrollTrigger:{trigger:'.road',start:'top 70%',end:'bottom 70%',scrub:.5}});
    gsap.utils.toArray('.step').forEach(el=>{
      gsap.from(el,{y:48,opacity:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 85%',toggleActions:'play none none reverse'}});
      gsap.from(el.querySelector('.dot'),{scale:0,duration:.5,ease:'back.out(2)',scrollTrigger:{trigger:el,start:'top 80%',toggleActions:'play none none reverse'}});
    });
    // feature cards
    gsap.set('.card',{opacity:0,y:40});
    ScrollTrigger.batch('.card',{start:'top 88%',onEnter:b=>gsap.to(b,{opacity:1,y:0,duration:.7,stagger:.12,ease:'power3.out',overwrite:true})});
    gsap.from('.sec-head',{y:30,opacity:0,duration:.7,ease:'power3.out',stagger:.1,scrollTrigger:{trigger:'#features .sec-head',start:'top 85%'}});
    gsap.from('.cta',{y:40,opacity:0,scale:.98,duration:.8,ease:'power3.out',scrollTrigger:{trigger:'.cta',start:'top 88%'}});
  });
  mm.add('(prefers-reduced-motion: reduce)',()=>{fill.style.transform='scaleX('+pct/100+')';gsap.set('.road-line i',{scaleY:1})});
});
