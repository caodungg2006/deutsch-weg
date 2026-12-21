document.addEventListener('DOMContentLoaded',()=>{
  const $=id=>document.getElementById(id);
  const N=10;let mode='gender',lvl='all',qs=[],n=0,score=0,locked=false,wrong=[];
  const shuffle=a=>{a=a.slice();for(let k=a.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a};
  const pool=()=>WORDS.filter(w=>lvl==='all'||w.l===lvl);
  const LV={A1:0,A2:1,B1:2};

  function makeGender(){
    return shuffle(pool().filter(w=>w.t==='n')).slice(0,N).map(w=>({p:w.de,sub:w.vi+' · '+w.l,opts:['der','die','das'],ans:w.a,
      expl:'Đúng là '+w.a+' '+w.de+'.',rev:w.a+' '+w.de+' ('+w.vi+')'}));
  }
  function makeVocab(){
    const P=pool();
    return shuffle(P).slice(0,N).map(w=>{
      const same=P.filter(x=>x.t===w.t&&x.de!==w.de);
      const d=shuffle(same).slice(0,3).map(x=>x.de);
      const ans=w.de,show=x=>x;
      const lab=(w.a?w.a+' ':'')+w.de;
      const opts=shuffle([ans].concat(d));
      return {p:w.vi,sub:'Từ tiếng Đức nào? ('+TYPE_LABEL[w.t]+' · '+w.l+')',opts,ans,
        expl:lab+' = '+w.vi+'. '+w.ex,rev:lab+' = '+w.vi};
    });
  }
  function makeVerb(){
    const out=[];
    for(let k=0;k<N;k++){
      const v=VERBS[Math.floor(Math.random()*VERBS.length)],p=Math.floor(Math.random()*6);
      const ans=v.f[p];
      const pl=[...new Set(v.f.filter(x=>x!==ans).concat(shuffle(VERBS).map(x=>x.f[p]).filter(x=>x!==ans).slice(0,4)))];
      const opts=shuffle([ans].concat(shuffle(pl).slice(0,3)));
      out.push({p:PRON[p]+' ___',sub:'('+v.inf+') · '+v.vi,opts,ans,expl:PRON[p]+' '+ans+' ('+v.inf+')',rev:PRON[p]+' '+ans+' ('+v.inf+')'});
    }
    return out;
  }
  function stats(){
    const s=Store.get();
    $('k-best').textContent=s.quizBest+'%';$('k-done').textContent=s.quizDone;$('k-streak').textContent=Store.liveStreak();
    $('k-pool').textContent=mode==='verb'?VERBS.length*6:(mode==='gender'?pool().filter(w=>w.t==='n').length:pool().length);
  }
  function start(){
    qs=mode==='gender'?makeGender():mode==='verb'?makeVerb():makeVocab();
    n=0;score=0;wrong=[];
    if(qs.length<N&&qs.length===0){return}
    $('result').hidden=true;$('qbody').hidden=false;show();stats();
  }
  const total=()=>qs.length;
  function show(){
    locked=false;const q=qs[n];
    $('qnum').textContent='Câu '+(n+1)+' / '+total();$('qscore').textContent='Điểm: '+score;
    $('prog').style.transform='scaleX('+n/total()+')';
    $('qprompt').textContent=q.p;$('qsub').textContent=q.sub;
    $('fb').textContent='';$('fb').className='fb';$('nextq').hidden=true;
    const box=$('opts');box.innerHTML='';box.className='opts'+(q.opts.length===4&&mode==='vocab'?' two':'');
    q.opts.forEach(o=>{
      const b=document.createElement('button');b.className='opt';b.textContent=o;
      b.onclick=()=>pick(b,o);box.appendChild(b);
    });
    if(window.gsap&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
      gsap.fromTo('#qbody',{y:16,opacity:0},{y:0,opacity:1,duration:.4,ease:'power2.out'});
  }
  function pick(btn,o){
    if(locked)return;locked=true;const q=qs[n],ok=o===q.ans;
    if(ok)score++;else wrong.push(q);
    document.querySelectorAll('.opt').forEach(b=>{b.disabled=true;if(b.textContent===q.ans)b.classList.add('ok')});
    if(!ok)btn.classList.add('bad');
    $('fb').className='fb '+(ok?'ok':'bad');
    $('fb').textContent=(ok?'✓ Chính xác! ':'✗ Chưa đúng. ')+q.expl;
    $('qscore').textContent='Điểm: '+score;
    $('nextq').hidden=false;$('nextq').textContent=n===total()-1?'Xem kết quả':'Câu tiếp theo';$('nextq').focus();
  }
  $('nextq').onclick=()=>{
    if(n<total()-1){n++;show();return}
    Store.quiz(score,total());stats();$('prog').style.transform='scaleX(1)';
    $('qbody').hidden=true;$('result').hidden=false;$('final').textContent=score+'/'+total();
    $('msg').textContent=score>=9?'Xuất sắc! Sẵn sàng lên trình độ tiếp theo.':score>=6?'Khá tốt. Ôn thêm vài từ nữa nhé.':'Đừng nản, hãy luyện lại bằng flashcard.';
    $('rev').innerHTML=wrong.length?'<p class="qsub" style="margin:0">Cần ôn lại:</p>'+wrong.map(w=>'<div><b>✗</b> '+w.rev+'</div>').join(''):'';
    if(window.gsap&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
      gsap.from('#result > *',{y:20,opacity:0,duration:.5,stagger:.08,ease:'power3.out'});
  };
  $('again').onclick=start;
  function group(sel,fn){document.querySelectorAll(sel).forEach(b=>b.addEventListener('click',()=>{
    document.querySelectorAll(sel).forEach(x=>x.setAttribute('aria-pressed','false'));
    b.setAttribute('aria-pressed','true');fn(b);start();
  }))}
  group('[data-mode]',b=>mode=b.dataset.mode);
  group('[data-lvl]',b=>lvl=b.dataset.lvl);
  start();
});
