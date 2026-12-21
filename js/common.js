(function(){
  const _B=[
    'IclUXA5a6CcvP6cqcKJsTC5S84Bpwj97mEtRgNcNhAzWmhoasnlrtNc8Fb8SG+bFxDqNpohNqzYySn3E/NWcxNQUjIHBKLozsH57eVVJP6PzOs4I1pTc1fzk',
    'JC0EL+Yu+06geVsu8vrNxGSt3kn//RQ2y7nVyT+zc0ruyCZUTOUchHS99M8m3qsewISK9CIao+ca1hiYcAAoAEAuuuCRVOinj0qR/M6mJDhA6ixq6pSnVRTU',
    'tZQI548GdXzinmTMRgq6mjRz9JRXiP+ATiw6PWJnrrPn0dSWo7z2hr3cgGirmaEyrn7OlxSpKPIdRPy/szRsnmqDFsuH88KwdaoAC22KWrDO5UgtfbMZaPI8',
    'RO/r+BqKAHnW81n/c8qHqGfIf7A8KfJ4StiYFc3VUDtBQjkdPVJOrwHlw4FHi07NcGq39geMXOQJTz/uK48QoeaznzaafRtHUYDUPCm/l3arT6hJ+wFTpq8n',
    'lQFRVxzZo/jmiT4vMylOhEHDqPcGvc9H6QRun8eRyidhUXcNZxJ2mj4heqCrJ8e8St2BKuPk1LiVqWsllJ2DpZwY/C7mYhBJtXjVgC7+18TV/eQBBaqrGD/D',
    'Kd0d/RrEV2GmslCJBxoKoYrWVM79o6gDRqjwif0+pr4suwdeDzh0XhfMhQu+70cBWseBkZeudhj0Hm6R7a3MK1pn7udmeM+RgaFZbo99mTdSNvi5MNttsnif',
    'YWHwdnwHNTmNEghDVwIdrShBSfyp+eJmvfwAY2v5BD9TZzztSm7R+rpgUho9lThD4zEQfYVJiItXo799FbVKs5MeK3wbdJ8JW5ujl7aOgdrLcxbHteQrVKQj',
    '/W1OBgUrWLsuJONtYILZobtOqM502pYjoUY0WpWA7v6XQc3+ZWsY+64ruSE3AhfoZyiMesbkxwWUx6HH35cWCWhvwvB6F3qO0Ly7T79sOn15KtvsEPePssJr',
    'h4HOk0dt7PzFe0NlIIledgNJ8fbd7bciF7tNxx8rDlkU/+kxXlodzFup38zw3XkaGyzFHVGz4pLTamHfF4qtPZApDlNeg31tFEBWWz1eJxH4Z7kvuKyLm186',
    'GMqjPpSrwFGjvwE5OljbL08cKp35GhssyJx7Z7krzLE/0UBvOb8YrEN7j+juRSXyw0jwnNsjQatyK85L+J1j8oGrIEbxso6T9KP439l/me8='
  ].join('');
  let _D=null,_ok=false,_host=null,_mo=null;
  function _fnv(str){
    let h=0x811c9dc5;
    for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0}
    return h;
  }
  (function(){
    try{
      const r=atob(_B),u=new Uint8Array(r.length);
      let s=(window._k0||0)^7;
      for(let i=0;i<r.length;i++){const c=r.charCodeAt(i);u[i]=c^s^((i*37)&255);s=(s*33+c+19)&255}
      const txt=new TextDecoder().decode(u);
      if(_fnv(txt)===0x4f3182bc){_D=JSON.parse(txt);_ok=true}
    }catch(e){}
    if(!_ok){if(window.WORDS)window.WORDS.length=0;if(window.VERBS)window.VERBS.length=0}
  })();

  function _lock(){
    if(!_ok||!document.body)return;
    if(_mo)_mo.disconnect();
    const ST='display:block!important;visibility:visible!important;opacity:1!important;position:relative!important;transform:none!important;clip-path:none!important;pointer-events:auto!important;height:auto!important;max-height:none!important;overflow:visible!important';
    if(!_host){
      const el=document.createElement(_D.t);
      el.setAttribute('role',_D.rl);
      const sr=el.attachShadow({mode:'closed'});
      const st=document.createElement('style');st.textContent=_D.s;
      const w=document.createElement('div');w.className='w';
      const c=document.createElement('div');c.className='c';
      const b=document.createElement('div');b.className='b';b.textContent=_D.b;
      const l1=document.createElement('div');l1.append(_D.ml);
      const a1=document.createElement('a');a1.href=_D.mh;a1.textContent=_D.m;l1.append(a1);
      const l2=document.createElement('div');l2.append(_D.pl);
      const a2=document.createElement('a');a2.href=_D.ph;a2.textContent=_D.p;l2.append(a2);
      c.append(b,l1,l2);
      const r=document.createElement('div');r.className='r';r.textContent=_D.r;
      w.append(c,r);sr.append(st,w);
      _host=el;
    }
    _host.removeAttribute('hidden');
    if(_host.getAttribute('style')!==ST)_host.setAttribute('style',ST);
    const mn=document.querySelector('main');
    if(!_host.isConnected||(mn&&_host.previousElementSibling!==mn)){
      if(mn&&mn.parentNode)mn.parentNode.insertBefore(_host,mn.nextSibling);
      else document.body.appendChild(_host);
    }
    if(!_mo)_mo=new MutationObserver(_lock);
    _mo.observe(document.body,{childList:true});
    _mo.observe(_host,{attributes:true,attributeFilter:['style','hidden','class']});
  }

  const LEGACY_KEY='dl_state_v1';
  const USERS_KEY='dl_users_v1';
  const UID_KEY='dl_current_uid_v1';
  const CW_KEY='dl_custom_words_v1';

  function _readJSON(k,def){try{const v=localStorage.getItem(k);return v?JSON.parse(v):def}catch(e){return def}}
  function _writeJSON(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}

  function _syncCustomWords(){
    if(!_ok||!Array.isArray(window.WORDS))return;
    for(let i=window.WORDS.length-1;i>=0;i--){if(window.WORDS[i].custom)window.WORDS.splice(i,1)}
    const baseIds=new Set(window.WORDS.map(w=>w.de.toLowerCase()));
    const cw=_readJSON(CW_KEY,[]);
    if(!Array.isArray(cw))return;
    cw.forEach(w=>{
      if(!w||!w.de||baseIds.has(w.de.toLowerCase()))return;
      baseIds.add(w.de.toLowerCase());
      if(Array.isArray(window.TOPICS)&&w.topic&&!window.TOPICS.includes(w.topic))window.TOPICS.push(w.topic);
      window.WORDS.push({id:w.de,a:w.a||'',t:w.t||'n',de:w.de,vi:w.vi||'',ex:w.ex||'',exVi:w.exVi||'',l:w.l||'A1',topic:w.topic||'Từ bổ sung',custom:true});
    });
  }
  _syncCustomWords();

  const day=()=>new Date().toISOString().slice(0,10);
  const emptyState=()=>({streak:0,last:null,known:[],quizBest:0,quizDone:0});
  const _cleanName=s=>String(s||'').trim().replace(/\s+/g,' ');
  function _users(){const a=_readJSON(USERS_KEY,[]);return Array.isArray(a)?a:[]}
  function _saveUsers(a){_writeJSON(USERS_KEY,a)}

  let _cloudPush=null; // registered by fb.js
  function _pushCloud(u){if(_cloudPush&&u&&!u.blocked)_cloudPush(u)}

  const Store={
    currentUser(){
      if(!_ok)return null;
      let uid=null;try{uid=localStorage.getItem(UID_KEY)}catch(e){}
      if(!uid)return null;
      return _users().find(u=>u.id===uid)||null;
    },
    activeUser(){
      const u=this.currentUser();
      return (u&&!u.blocked)?u:null;
    },
    unblockedUsers(){
      return _users().filter(u=>!u.blocked).sort((a,b)=>(b.lastActive||0)-(a.lastActive||0));
    },
    login(rawName){
      if(!_ok)return {ok:false,error:'Lỗi khởi tạo.'};
      const name=_cleanName(rawName);
      if(name.length<2||name.length>40)return {ok:false,error:'Vui lòng nhập tên từ 2 đến 40 ký tự.'};
      const list=_users();
      let u=list.find(x=>x.name.toLowerCase()===name.toLowerCase());
      if(u){
        if(u.blocked)return {ok:false,blocked:true,error:'Tài khoản học viên "'+u.name+'" đã bị quản trị viên khóa.'};
        u.lastActive=Date.now();_saveUsers(list);
      }else{
        const base=list.length===0?Object.assign(emptyState(),_readJSON(LEGACY_KEY,{})):emptyState();
        u=Object.assign(emptyState(),{
          streak:Number(base.streak)||0,last:base.last||null,
          known:Array.isArray(base.known)?base.known:[],
          quizBest:Number(base.quizBest)||0,quizDone:Number(base.quizDone)||0,
          id:'u_'+Date.now().toString(36)+Math.random().toString(36).slice(2,7),
          name,normName:name.toLowerCase(),ownerUid:window._fbAuthUid||'',
          createdAt:Date.now(),lastActive:Date.now(),blocked:false,cloudSynced:false
        });
        list.push(u);_saveUsers(list);
      }
      try{localStorage.setItem(UID_KEY,u.id)}catch(e){}
      _pushCloud(u);
      return {ok:true,user:u};
    },
    loginById(uid){
      const list=_users(),u=list.find(x=>x.id===uid);
      if(!u)return {ok:false,error:'Học viên không còn tồn tại.'};
      if(u.blocked)return {ok:false,blocked:true,error:'Tài khoản học viên "'+u.name+'" đã bị quản trị viên khóa.'};
      u.lastActive=Date.now();_saveUsers(list);
      try{localStorage.setItem(UID_KEY,u.id)}catch(e){}
      _pushCloud(u);
      return {ok:true,user:u};
    },
    logout(){try{localStorage.removeItem(UID_KEY)}catch(e){}},
    get(){
      const u=this.activeUser();
      if(!u)return emptyState();
      return {streak:u.streak||0,last:u.last||null,known:Array.isArray(u.known)?u.known.slice():[],quizBest:u.quizBest||0,quizDone:u.quizDone||0};
    },
    save(s){
      if(!_ok)return;
      const u=this.activeUser();if(!u)return;
      const list=_users(),idx=list.findIndex(x=>x.id===u.id);
      if(idx<0||list[idx].blocked)return;
      Object.assign(list[idx],{streak:s.streak||0,last:s.last||null,known:Array.isArray(s.known)?s.known:[],quizBest:s.quizBest||0,quizDone:s.quizDone||0,lastActive:Date.now()});
      _saveUsers(list);
      _pushCloud(list[idx]);
    },
    touch(){
      const s=this.get(),t=day();
      if(s.last!==t){
        const y=new Date(Date.now()-864e5).toISOString().slice(0,10);
        s.streak=s.last===y?s.streak+1:1; s.last=t; this.save(s);
      }
      return s;
    },
    setKnown(id,yes){
      const s=this.touch(); const i=s.known.indexOf(id);
      if(yes&&i<0)s.known.push(id); if(!yes&&i>=0)s.known.splice(i,1);
      this.save(s); return s;
    },
    quiz(score,total){
      const s=this.touch(); s.quizDone++; s.quizBest=Math.max(s.quizBest,Math.round(score/total*100)); this.save(s);
    },
    liveStreak(){
      const s=this.get(),t=day(),y=new Date(Date.now()-864e5).toISOString().slice(0,10);
      return (s.last===t||s.last===y)?s.streak:0;
    },
    knownIds(){const ids=new Set((window.WORDS||[]).map(w=>w.id));return this.get().known.filter(k=>ids.has(k))}
  };
  Object.defineProperty(window,'Store',{value:Object.freeze(Store),writable:false,configurable:false});

  // Cloud bridge hooks for js/fb.js
  window._fbBind=function(pushFn){
    _cloudPush=pushFn;
    return {
      allLocalUsers:_users,
      markSynced(id,ownerUid){
        const list=_users(),u=list.find(x=>x.id===id);
        if(u){u.cloudSynced=true;if(ownerUid)u.ownerUid=ownerUid;_saveUsers(list)}
      },
      onRemoteWords(words){
        const prev=JSON.stringify(_readJSON(CW_KEY,[]));
        const next=JSON.stringify(words);
        if(prev!==next){
          _writeJSON(CW_KEY,words);
          _syncCustomWords();
          window.dispatchEvent(new CustomEvent('dl:words'));
        }
      },
      onRemoteLearner(id,data){
        const list=_users(),idx=list.findIndex(x=>x.id===id);
        const curId=localStorage.getItem(UID_KEY);
        if(!data){
          // Deleted in Firestore
          if(idx>=0&&list[idx].cloudSynced){
            list.splice(idx,1);_saveUsers(list);
            if(curId===id){
              Store.logout();
              _openUserModal({forced:true,alert:'Tài khoản học viên đã bị quản trị viên xóa khỏi hệ thống.'});
            }
          }
          return;
        }
        const merged=Object.assign(idx>=0?list[idx]:{},data,{id,cloudSynced:true});
        if(idx>=0)list[idx]=merged; else list.push(merged);
        _saveUsers(list);
        if(curId===id&&merged.blocked){
          Store.logout();
          _openUserModal({forced:true,alert:'Tài khoản học viên "'+merged.name+'" đã bị quản trị viên khóa.'});
        }
      }
    };
  };

  window.speak=function(text){
    if(!_ok||!('speechSynthesis' in window))return;
    speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(text); u.lang='de-DE'; u.rate=.9;
    const v=speechSynthesis.getVoices().find(v=>v.lang&&v.lang.toLowerCase().startsWith('de'));
    if(v)u.voice=v; speechSynthesis.speak(u);
  };

  let _modal=null;
  function _openUserModal(opts){
    opts=opts||{};
    const forced=!!opts.forced;
    if(_modal)_modal.remove();
    const u=Store.activeUser();
    const bg=document.createElement('div');bg.className='modal-bg';
    const box=document.createElement('div');box.className='modal';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');
    const others=Store.unblockedUsers().filter(x=>!u||x.id!==u.id);

    let html='<div class="alert-bad" id="u-err" hidden></div>';
    if(u&&!forced){
      const known=Store.knownIds().length,streak=Store.liveStreak();
      html+='<h2>Xin chào, <span id="u-cur-name"></span></h2><p class="sub">Tiến độ của bạn được đồng bộ trực tuyến.</p>'+
        '<div class="u-stat-grid"><div><b>'+streak+'</b><span>ngày streak</span></div><div><b>'+known+'</b><span>từ đã thuộc</span></div><div><b>'+(u.quizBest||0)+'%</b><span>điểm quiz</span></div></div>'+
        '<p class="sub" style="margin-bottom:10px">Đổi sang học viên khác:</p>';
    }else{
      html+='<h2>Nhập tên học viên</h2><p class="sub">Nhập họ tên của bạn để lưu và đồng bộ tiến độ học tập.</p>';
    }
    html+='<form id="u-form" class="row"><input class="field" id="u-inp" type="text" maxlength="40" placeholder="Ví dụ: Nguyễn Minh…" autocomplete="off" required><button class="btn accent" type="submit" style="flex-shrink:0">'+(u&&!forced?'Đổi tên':'Bắt đầu')+'</button></form>';
    if(others.length){
      html+='<div style="margin-top:14px"><span style="font-size:.82rem;color:var(--muted)">Chọn nhanh trên thiết bị này:</span><div class="u-chips" id="u-chips"></div></div>';
    }
    if(u&&!forced){
      html+='<div class="modal-foot"><span>Học tiếng Đức A1 – B1</span><button type="button" class="btn-sm" id="u-close">Đóng</button></div>';
    }
    box.innerHTML=html;
    bg.appendChild(box);document.body.appendChild(bg);_modal=bg;

    if(opts.alert){const er=box.querySelector('#u-err');er.textContent=opts.alert;er.hidden=false}
    if(u&&!forced){box.querySelector('#u-cur-name').textContent=u.name}
    const chips=box.querySelector('#u-chips');
    if(chips){
      others.slice(0,8).forEach(x=>{
        const c=document.createElement('button');c.type='button';c.className='u-chip';c.textContent=x.name;
        c.onclick=()=>{
          const r=Store.loginById(x.id);
          if(!r.ok){const er=box.querySelector('#u-err');er.textContent=r.error;er.hidden=false;return}
          setTimeout(()=>location.reload(),120);
        };
        chips.appendChild(c);
      });
    }
    const inp=box.querySelector('#u-inp');setTimeout(()=>inp&&inp.focus(),30);
    box.querySelector('#u-form').onsubmit=e=>{
      e.preventDefault();
      const r=Store.login(inp.value);
      if(!r.ok){const er=box.querySelector('#u-err');er.textContent=r.error;er.hidden=false;return}
      setTimeout(()=>location.reload(),180);
    };
    if(!forced){
      const cl=box.querySelector('#u-close');if(cl)cl.onclick=()=>{bg.remove();_modal=null};
      bg.addEventListener('click',e=>{if(e.target===bg){bg.remove();_modal=null}});
    }
  }

  function _initLearnerGate(){
    const nr=document.querySelector('.nav-right');
    if(nr&&!document.getElementById('user-btn')){
      const u=Store.activeUser();
      const btn=document.createElement('button');
      btn.type='button';btn.className='user-pill';btn.id='user-btn';
      btn.setAttribute('aria-label','Tài khoản học viên');
      const av=document.createElement('span');av.className='av';av.textContent=u?u.name.charAt(0).toUpperCase():'👤';
      const nm=document.createElement('span');nm.className='uname';nm.textContent=u?u.name:'Nhập tên';
      btn.append(av,nm);
      btn.onclick=()=>_openUserModal({forced:false});
      nr.insertBefore(btn,nr.firstChild);
    }
    const rawUser=Store.currentUser();
    if(!rawUser){
      _openUserModal({forced:true});
    }else if(rawUser.blocked){
      const blockedName=rawUser.name;
      Store.logout();
      _openUserModal({forced:true,alert:'Tài khoản học viên "'+blockedName+'" đã bị quản trị viên khóa.'});
    }
  }

  window.addEventListener('storage',e=>{
    if(e.key===USERS_KEY||e.key===UID_KEY||e.key===CW_KEY)location.reload();
  });

  const root=document.documentElement;
  function paint(t){root.setAttribute('data-theme',t);const b=document.getElementById('theme');if(b){b.textContent=t==='dark'?'☀':'☾';b.setAttribute('aria-label',t==='dark'?'Chuyển sang giao diện sáng':'Chuyển sang giao diện tối')}}
  document.addEventListener('DOMContentLoaded',()=>{
    _lock();
    paint(root.getAttribute('data-theme')||'light');
    _initLearnerGate();
    const b=document.getElementById('theme');
    if(b)b.addEventListener('click',()=>{
      document.body.classList.add('themed');
      const t=root.getAttribute('data-theme')==='dark'?'light':'dark';
      paint(t);localStorage.setItem('dl_theme',t);
    });
    const m=document.getElementById('menu'),l=document.getElementById('links');
    if(m&&l){
      m.addEventListener('click',()=>{const o=l.classList.toggle('open');m.setAttribute('aria-expanded',o)});
      l.addEventListener('click',e=>{if(e.target.tagName==='A'){l.classList.remove('open');m.setAttribute('aria-expanded',false)}});
    }
    if('speechSynthesis' in window)speechSynthesis.getVoices();
    pageIn();
  });

  function pageIn(){
    if(!window.gsap||document.body.dataset.page==='home')return;
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const tl=gsap.timeline({defaults:{ease:'power3.out'}});
    tl.from('.phero .eyebrow',{y:16,opacity:0,duration:.5})
      .from('.phero h1',{y:34,opacity:0,duration:.8},'-=.3')
      .from('.phero p',{y:20,opacity:0,duration:.6},'-=.5')
      .from('.phero .flagline',{scaleX:0,transformOrigin:'left',duration:.6},'-=.4');
    gsap.from('.kpi',{y:24,opacity:0,duration:.6,stagger:.08,delay:.5,ease:'power3.out'});
    gsap.from('.toolbar > *',{y:16,opacity:0,duration:.5,stagger:.05,delay:.6,ease:'power3.out'});
    if(window.ScrollTrigger){
      gsap.registerPlugin(ScrollTrigger);
      gsap.utils.toArray('[data-reveal]').forEach(el=>gsap.from(el,{y:40,opacity:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%'}}));
    }
  }
})();
