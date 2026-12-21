document.addEventListener('DOMContentLoaded',()=>{
  const $=id=>document.getElementById(id);
  const F={lvl:'all',type:'all',topic:'all',q:'',hide:false,view:'cards'};
  let list=[],i=0;
  const card=$('card');
  const isKnown=id=>Store.get().known.includes(id);
  const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');

  // topics
  $('topic').innerHTML='<option value="all">Mọi chủ đề</option>'+TOPICS.map(t=>'<option>'+t+'</option>').join('');
  $('k-total').textContent=WORDS.length;

  function filtered(){
    const q=norm(F.q.trim());
    return WORDS.filter(w=>
      (F.lvl==='all'||w.l===F.lvl)&&
      (F.type==='all'||(['der','die','das'].includes(F.type)?w.a===F.type:w.t===F.type))&&
      (F.topic==='all'||w.topic===F.topic)&&
      (!F.hide||!isKnown(w.id))&&
      (!q||norm(w.de).includes(q)||norm(w.vi).includes(q)));
  }
  function stats(){
    const known=Store.knownIds().length;
    $('k-known').textContent=known;$('k-streak').textContent=Store.liveStreak();
    $('lvlstats').innerHTML=['A1','A2','B1'].map(l=>{
      const all=WORDS.filter(w=>w.l===l),k=all.filter(w=>isKnown(w.id)).length;
      return '<div class="lvl-row"><b>'+l+'</b><div class="bar"><i style="--p:'+(k/all.length)+'"></i></div><span>'+k+'/'+all.length+'</span></div>';
    }).join('');
  }
  function build(keep){
    list=filtered();if(!keep)i=0;if(i>=list.length)i=0;
    $('k-shown').textContent=list.length;
    $('empty').hidden=list.length>0;
    render();renderList();stats();
  }
  function label(w){return w.a||TYPE_LABEL[w.t]}
  function render(){
    card.classList.remove('flip');
    $('v-cards').style.visibility=list.length?'visible':'hidden';
    if(!list.length)return;
    const w=list[i];
    card.dataset.g=w.a||w.t;
    $('f-lvl').textContent=w.l;$('b-lvl').textContent=w.l;
    $('f-art').textContent=label(w);$('f-word').textContent=w.de;
    $('b-art').textContent=(w.a?w.a+' ':'')+w.de;$('b-vi').textContent=w.vi;
    $('b-ex').textContent=w.ex;$('b-exvi').textContent=w.exVi;
    $('f-topic').textContent=w.topic;
    $('mark').textContent=isKnown(w.id)?'✓ Đã thuộc':'';
    $('count').textContent=(i+1)+' / '+list.length;
  }
  function renderList(){
    const box=$('v-list');box.innerHTML='';
    if(F.view!=='list')return;
    list.forEach(w=>{
      const r=document.createElement('div');r.className='vrow';
      r.innerHTML='<span class="lv">'+w.l+'</span><span class="w"><small class="'+(w.a||w.t)+'">'+(w.a||(w.t==='v'?'v.':'adj.'))+'</small>'+w.de+'</span><span class="m">'+w.vi+'<i>'+w.ex+'</i></span>';
      const s=document.createElement('button');s.className='icon-btn';s.textContent='🔊';s.setAttribute('aria-label','Nghe '+w.de);
      s.onclick=()=>speak((w.a?w.a+' ':'')+w.de);
      const k=document.createElement('button');k.className='icon-btn'+(isKnown(w.id)?' on':'');k.textContent='✓';k.setAttribute('aria-label','Đánh dấu đã thuộc '+w.de);
      k.onclick=()=>{const on=!isKnown(w.id);Store.setKnown(w.id,on);k.classList.toggle('on',on);stats()};
      r.append(s,k);box.appendChild(r);
    });
    if(window.gsap&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
      gsap.from('.vrow:nth-child(-n+14)',{y:18,opacity:0,duration:.4,stagger:.03,ease:'power2.out'});
  }
  const flip=()=>card.classList.toggle('flip');
  const go=d=>{if(!list.length)return;i=(i+d+list.length)%list.length;render();
    if(window.gsap&&!matchMedia('(prefers-reduced-motion: reduce)').matches)gsap.fromTo('.scene',{x:d*30,opacity:.3},{x:0,opacity:1,duration:.35,ease:'power2.out'})};
  card.addEventListener('click',flip);
  $('prev').onclick=()=>go(-1);$('next').onclick=()=>go(1);
  $('say').onclick=()=>{const w=list[i];speak((w.a?w.a+' ':'')+w.de)};
  $('say2').onclick=()=>speak(list[i].ex);
  function mark(yes){
    const w=list[i];Store.setKnown(w.id,yes);
    if(F.hide&&yes){build(true)}else{stats();go(1)}
  }
  $('yes').onclick=()=>mark(true);$('no').onclick=()=>mark(false);
  $('shuffle').onclick=()=>{for(let k=list.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[list[k],list[j]]=[list[j],list[k]]}i=0;render()};
  document.addEventListener('keydown',e=>{
    if(F.view!=='cards'||['INPUT','SELECT'].includes(e.target.tagName))return;
    if(e.key===' '&&e.target===document.body){e.preventDefault();flip()}
    if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1);
  });
  document.querySelectorAll('#lvls button').forEach(b=>b.onclick=()=>{
    document.querySelectorAll('#lvls button').forEach(x=>x.setAttribute('aria-pressed','false'));
    b.setAttribute('aria-pressed','true');F.lvl=b.dataset.v;build();
  });
  document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{
    document.querySelectorAll('[data-view]').forEach(x=>x.setAttribute('aria-pressed','false'));
    b.setAttribute('aria-pressed','true');F.view=b.dataset.view;
    $('v-cards').hidden=F.view!=='cards';$('v-list').hidden=F.view!=='list';build(true);
  });
  $('type').onchange=e=>{F.type=e.target.value;build()};
  $('topic').onchange=e=>{F.topic=e.target.value;build()};
  $('hide').onchange=e=>{F.hide=e.target.checked;build()};
  $('q').oninput=e=>{F.q=e.target.value;build()};
  window.addEventListener('dl:words',()=>{$('topic').innerHTML='<option value="all">Mọi chủ đề</option>'+TOPICS.map(t=>'<option>'+t+'</option>').join('');$('k-total').textContent=WORDS.length;build(true)});
  build();
});
