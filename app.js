const $=s=>document.querySelector(s),app=$('#app'),modal=$('#modal'),subjects={P:'物理',C:'化學',B:'生物',E:'地科'},navs={home:'星盤首頁',book:'全部題庫',review:'複習清單',chart:'學習分析',notes:'圖書館'},letters='ABCDE',key='orbitStudy81-v1',qBy=id=>Q.find(q=>q.id===id),day=()=>{let d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000}
let db={hist:[],stars:[],run:null,dark:false},view='home',filter='',mode='',term='',topic='',lastList=[],alarm
function warn(){$('#warning').textContent='此瀏覽器無法儲存進度。關閉頁面前請留意紀錄可能遺失。'}
try{Object.assign(db,JSON.parse(localStorage.getItem(key)||'{}'))}catch{warn()}
function save(){try{localStorage.setItem(key,JSON.stringify(db))}catch{warn()}}
function toast(msg){clearTimeout(alarm);$('#toast').textContent=msg;alarm=setTimeout(()=>$('#toast').textContent='',2200)}
const themeLabels={light:'米白鈷藍',dark:'深夜墨藍',blackgold:'霧面黑金'}
function currentTheme(){return themeLabels[db.theme]?db.theme:(db.dark?'dark':'light')}
function setTheme(t){if(!themeLabels[t])return;db.theme=t;db.dark=t!=='light';save();theme();toast('已切換：'+themeLabels[t])}
function toggle(){const o=['light','dark','blackgold'];setTheme(o[(o.indexOf(currentTheme())+1)%o.length])}
function theme(){
  const t=currentTheme()
  document.body.classList.toggle('dark',t!=='light')
  document.body.classList.toggle('blackgold',t==='blackgold')
  $('#theme').innerHTML=icon(t==='light'?'moon':t==='dark'?'sun':'spark')
  $('#theme').title='切換色調（目前：'+themeLabels[t]+'）'
  paperSky()
}
function head(){
  document.body.dataset.page=view
  theme()
  const menu=view==='home'?{overview:'練習總覽',...navs}:{...navs,earth:'地科筆記'}
  $('nav').innerHTML=Object.entries(menu).map(([k,v],i)=>`<button class="${view===k?'active':''}" aria-label="${v}" title="${v}" onclick="${k==='earth'?"location.hash='#earth';if(view==='earth')atlas.render()":"go('"+k+"')"}">${icon(k==='overview'?'grid':k==='earth'?'book':k)}<i>${pad(i)}</i><span>${v}</span></button>`).join('')
}
const latest=q=>db.hist.findLast(h=>h.id===q.id),done=q=>!!latest(q),miss=q=>latest(q)?.ok===false,weak=q=>done(q)&&latest(q).conf!=='確定',star=q=>db.stars.includes(q.id),due=q=>latest(q)?.due!=null&&latest(q).due<=day(),practice=q=>miss(q)||weak(q)||due(q),cnt=(l,fn)=>l.filter(fn).length,sub=s=>Q.filter(q=>q.s===s),rate=l=>{const h=l.filter(x=>typeof x.ok==='boolean');return h.length?Math.round(100*cnt(h,x=>x.ok)/h.length)+'%':'—'},pct=l=>Math.round(cnt(l,done)*100/l.length),tag=q=>'<span class="tag '+q.s+'">'+subjects[q.s]+'</span>',track=p=>'<div class="track"><div style="width:'+p+'%"></div></div>',esc=s=>s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),text=q=>q.stem.split('<table')[0].replace(/<[^>]+>/g,'')
function go(v,s='',m=''){
 const linked=location.hash.match(/^#book\/([BCPE]\d+)$/)
 const target=linked && qBy(linked[1])
 if(linked) history.replaceState(null,'',location.pathname+location.search)
 if(target){v='book';s=target.s}
 if(v!=='bio' && location.hash.startsWith('#bio'))history.replaceState(null,'',location.pathname+location.search)
 if(v!=='earth' && location.hash.startsWith('#earth') && v!=='notes' && v!=='ocean' && v!=='exam')history.replaceState(null,'',location.pathname+location.search)
 if(v!=='exam112' && location.hash==='#exam112')history.replaceState(null,'',location.pathname+location.search)
 if(v==='exam112' && location.hash!=='#exam112')history.pushState(null,'','#exam112')
 if(v!=='climate' && location.hash==='#climate')history.replaceState(null,'',location.pathname+location.search)
 if(v==='climate' && location.hash!=='#climate')history.pushState(null,'','#climate')
 if(v!=='hazards' && location.hash==='#hazards')history.replaceState(null,'',location.pathname+location.search)
 if(v==='hazards' && location.hash!=='#hazards')history.pushState(null,'','#hazards')
 if(v!=='ocean' && location.hash==='#ocean')history.replaceState(null,'',location.pathname+location.search)
 if(v==='ocean' && location.hash!=='#ocean')history.pushState(null,'','#ocean')
 if(v!=='exam' && location.hash==='#exam113')history.replaceState(null,'',location.pathname+location.search)
 if(v==='exam' && location.hash!=='#exam113')history.pushState(null,'','#exam113')
 if(view==='notes' && v!=='notes' && location.hash==='#library') history.replaceState(null,'',location.pathname+location.search)
 if(v==='notes' && location.hash!=='#library')history.pushState(null,'','#library')
 const returning=v==='home' && view!=='home'
 view=v;filter=s;mode=m;term=target?target.id:'';topic='';head();({home,overview,chart,bio:biology.render,earth:atlas.render,exam112:exam112.dashboard,climate:climate.dashboard,hazards:hazards.dashboard,ocean:ocean.dashboard,exam:exam113.dashboard,notes,review:bank,book:bank,quiz,summary})[v]();window.scrollTo(0,0)
 if(returning) $('.skyPage').classList.add('returning')
}
function shuffle(l){let a=l.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function mix(){let a=Object.keys(subjects).map(s=>shuffle(sub(s).filter(q=>!q.manual)).sort((a,b)=>+done(a)-+done(b)));let qs=a.flatMap(l=>l.slice(0,2));start(shuffle(qs.concat(shuffle(a.flatMap(l=>l.slice(2))).sort((a,b)=>+done(a)-+done(b)).slice(0,2))),'四科混合')}
function home(){
 app.innerHTML=landing()
 buildWheel();updateClock();spot()
}
function overview(){
 const pending=db.run&&!db.run.finished,p=pct(Q),h=db.hist,focus=Q.filter(practice).sort((a,b)=>+miss(b)-+miss(a)||+due(b)-+due(a)),rec=focus.length?focus.slice(0,4):['P14','C15','B16','E07'].map(qBy)
 app.innerHTML=`<section class="obPage">
  <div class="obMain">
   <div class="obEyebrow"><span>INDEX</span><span class="obCrumbSep">·</span><span>00</span></div>
   <h1 class="obH1">練習總覽</h1>
   <div class="obMetaRow">
    <div class="obMetaLeft"><span>已練習 ${cnt(Q,done)} / ${Q.length} 題 · 正確率 ${rate(h)}</span></div>
    <button class="btn" onclick="${pending?"go('quiz')":"mix()"}">${icon('play',true)} ${pending?'繼續練習':'四科混合練習'}</button>
   </div>
   <div class="obKv" style="margin-top:32px;">
    <div class="obKvLabel">總覽指標</div>
    <div class="obKvBody"><div class="obStatStrip">
     <div class="obStatCell"><small>已練習</small><strong>${cnt(Q,done)}</strong></div>
     <div class="obStatCell"><small>完成率</small><strong>${p}%</strong></div>
     <div class="obStatCell"><small>正確率</small><strong>${rate(h)}</strong></div>
     <div class="obStatCell"><small>待複習</small><strong>${focus.length}</strong></div>
    </div></div>
   </div>
   <div class="obKv">
    <div class="obKvLabel">分科練習</div>
    <div class="obKvBody">
     ${Object.entries(subjects).map(([s,v])=>`<button class="obBarRow" onclick="go('book','${s}')"><span class="obBarName">${v}</span><span class="obBarTrack"><div style="width:${pct(sub(s))}%"></div></span><span class="obBarNum">${pad(cnt(sub(s),done))} / ${pad(sub(s).length)}</span></button>`).join('')}
    </div>
   </div>
   <div class="obKv">
    <div class="obKvLabel">${focus.length?'優先複習':'建議先練'}</div>
    <div class="obKvBody">
     <div class="obListBar"><span>${rec.length} 題精選</span><button class="obGhostLink" onclick="start(['${rec.map(q=>q.id).join("','")}'].map(qBy),'重點練習')">練習這 ${rec.length} 題 →</button></div>
     <div class="obList">${rec.map(q=>`<div class="obRow"><div class="obRowCode">${q.id}<em>·</em>${subjects[q.s]}</div><button class="obRowMain" onclick="single('${q.id}')"><span class="obRowTitle">${q.t}</span><p class="obRowExcerpt">${esc(text(q))}</p></button><div class="obRowAside"><span class="obStatus ${miss(q)?'bad':due(q)?'due':''}">${focus.length?statusOf(q):q.m===1?'單選':'選 '+q.m+' 項'}</span></div></div>`).join('')}</div>
     <p class="hint spacer">收錄 ${Q.length} 題，含同題組題目。作答紀錄僅儲存在這個瀏覽器。</p>
    </div>
   </div>
  </div>
  <aside class="obRail" aria-label="迷你進度星盤">
   <button class="obDialBtn" aria-label="回到星盤首頁" onclick="go('home')">${obDial(p)}</button>
   <div class="obDialMeta"><b>${pad(cnt(Q,done))} / ${Q.length}</b>ORBITA · ${p}%</div>
  </aside>
 </section>`
}
function statusOf(q){return !done(q)?'未作答':miss(q)?'答錯':weak(q)?latest(q).conf:due(q)?'已到期':q.manual?'已核對':'答對'}
function statusCls(q){return !done(q)?'':miss(q)?'bad':weak(q)||due(q)?'due':'ok'}
const examJump=`<div class="obJumpStrip"><a href="#bio">生物筆記 ↗</a><a href="#earth">地科筆記 · 三層主題版 ↗</a><a href="#exam112">112 自然錯題本</a><a href="#climate">12.23 氣候與天文錯題本</a><a href="#hazards">12.22 天然災害錯題本</a><button onclick="go('ocean')">12.21 海洋錯題本</button><button onclick="go('exam')">113 學測自然估分</button></div>`
function heading(){
 const i=Object.keys(navs).indexOf(view)
 return `<div class="pageName"><small>${sections[i]} · ${pad(i)}</small><h1>${navs[view]}</h1></div><button class="backStar" aria-label="回到星盤" onclick="go('home')">${medallion()}</button>`
}
function bank(){
 const rev=view==='review',i=Object.keys(navs).indexOf(view),p=pct(Q)
 const modes=rev?{'':'待複習',due:'今天到期',miss:'答錯',weak:'不確定或猜',star:'收藏',future:'尚未到期'}:{'':'全部',fresh:'未作答',past:'已作答',manual:'自我核對',star:'收藏'}
 app.innerHTML=`<section class="obPage">
  <div class="obMain">
   <div class="obEyebrow"><span>${sections[i]}</span><span class="obCrumbSep">·</span><span>${pad(i)}</span>${filter?`<span class="obCrumbSep">/</span><span>${subjects[filter]}</span>`:''}</div>
   <h1 class="obH1">${filter?subjects[filter]+(rev?'複習':'題庫'):navs[view]}</h1>
   <div class="obMetaRow">
    <div class="obMetaLeft"><span id="bankCount">全站收錄 ${Q.length} 題 · 已練 ${cnt(Q,done)} 題</span></div>
    <button class="btn" id="random" onclick="start(shuffle(lastList).slice(0,10),'隨機練習')"></button>
   </div>
   ${examJump}
   <div class="obLead">${rev?'答錯、猜或不確定的題目可立即重練。確定答對後，依序間隔 1、3、7 天再測。':'依原筆記整理，部分題幹已精簡。選好科目與單元，或直接點任一列進入練習。'}</div>
   <div class="obToolbar">
    <label class="obSearch">
     <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
     <input type="search" aria-label="搜尋題目" placeholder="搜尋題號、單元或關鍵字" value="${esc(term)}" oninput="term=this.value;results()">
    </label>
    <div class="obTabs" role="tablist" aria-label="科目篩選">
     ${Object.entries({'':'全科',...subjects}).map(([s,v])=>`<button class="obTab ${s===filter?'on':''}" onclick="filter='${s}';topic='';bank()">${v}</button>`).join('')}
    </div>
   </div>
   <div class="obFilterRow">
    <select aria-label="單元" onchange="topic=this.value;results()"><option value="">全部單元</option>${[...new Set(Q.filter(q=>!filter||q.s===filter).map(q=>q.t))].map(t=>'<option '+(topic===t?'selected':'')+'>'+t+'</option>').join('')}</select>
    <select aria-label="作答狀態" onchange="mode=this.value;results()">${Object.entries(modes).map(([k,v])=>`<option value="${k}" ${k===mode?'selected':''}>${v}</option>`).join('')}</select>
   </div>
   <div id="results"></div>
  </div>
  <aside class="obRail" aria-label="迷你進度星盤">
   <button class="obDialBtn" aria-label="回到星盤首頁" title="回到星盤首頁" onclick="go('home')">${obDial(p)}</button>
   <div class="obDialMeta"><b>${pad(cnt(Q,done))} / ${Q.length}</b>ORBITA · ${p}%</div>
  </aside>
 </section>`
 results()
}
function results(){
 const rev=view==='review'
 const f={due,miss,weak,star,future:q=>latest(q)?.due>day(),fresh:q=>!done(q),past:done,manual:q=>q.manual}[mode]||(rev?practice:()=>true)
 lastList=Q.filter(q=>(!filter||q.s===filter)&&(!topic||q.t===topic)&&f(q)&&(q.id+q.t+text(q)+q.opts.join('')).toLowerCase().includes(term.trim().toLowerCase()))
 const n=lastList.length
 $('#random').disabled=!n
 $('#random').innerHTML=icon('shuffle')+' 隨機練習'+(n?' '+Math.min(10,n)+' 題':'')
 if($('#bankCount'))$('#bankCount').textContent=`符合 ${n} 題 · 全站收錄 ${Q.length} 題`
 $('#results').innerHTML=`<div class="obListBar"><span>共 ${n} 題</span>${n?`<button class="obGhostLink" onclick="start(lastList,'依序練習')">依序練習 →</button>`:''}</div>
  <div class="obList">${n?lastList.map(q=>`<div class="obRow">
   <div class="obRowCode">${q.id}<em>·</em>${subjects[q.s]}</div>
   <button class="obRowMain" onclick="single('${q.id}')">
    <span class="obRowTitle">${q.t}</span>
    <p class="obRowExcerpt">${esc(text(q))}</p>
   </button>
   <div class="obRowAside">
    <span class="obStatus ${statusCls(q)}">${mode==='future'?latest(q).due-day()+' 天後':statusOf(q)}</span>
    ${bookmark(q)}
   </div>
  </div>`).join(''):`<div class="empty"><h3>${rev&&!mode&&!term&&!filter&&!topic?'目前沒有待複習的題目':'沒有符合的題目'}</h3><button class="outline" onclick="go('book')">查看全部題庫</button></div>`}</div>`
}
function bookmark(q){return `<button class="square ${star(q)?'saved':''}" aria-label="${star(q)?'取消收藏':'收藏'}" aria-pressed="${star(q)}" onclick="mark('${q.id}',this)">${icon('bookmark',star(q))}</button>`}
function mark(id,el){let q=qBy(id);db.stars=star(q)?db.stars.filter(i=>i!==id):db.stars.concat(id);save();el.outerHTML=bookmark(q);if(view==='review'||view==='book')results();toast(star(q)?'已收藏':'已取消收藏')}
function pop(title,html){modal.innerHTML=`<div class="row"><b>${title}</b><button class="square" aria-label="關閉" onclick="modal.close()">${icon('close')}</button></div>${html}`;modal.showModal();modal.scrollTo(0,0)}
function photo(url,label){pop(label+' · 點圖縮放','<img class="noteimg" alt="'+label+'" src="'+url+'" onclick="this.classList.toggle(\'zoom\')">')}
function note(p){photo('note/'+p+'.jpg','原筆記第 '+p+' 頁')}
function noteGrid(){app.innerHTML=heading()+'<p class="mut spacer"><button class="link" onclick="notes()">回到環形書架</button>　34 頁原始筆記，點選即可翻閱。</p><div class="notes">'+Array.from({length:34},(_,i)=>`<button class="panel" onclick="readBook(${i+1})"><img ${i<8?'':'loading="lazy" '}decoding="async" alt="筆記縮圖" src="note/${i+1}.jpg">第 ${i+1} 頁<small>${Q.filter(q=>q.p===i+1).map(q=>q.id).join(' · ')||'補充筆記'}</small></button>`).join('')+'</div>'}
function chart(){
 const h=db.hist,counts={},errors={},p=pct(Q)
 h.forEach(x=>{if(x.ok===false){let t=x.reason||'未標記';counts[t]=(counts[t]||0)+1;let k=qBy(x.id).t;errors[k]=(errors[k]||0)+1}})
 app.innerHTML=`<section class="obPage">
  <div class="obMain">
   <div class="obEyebrow"><span>ANALYSIS</span><span class="obCrumbSep">·</span><span>03</span></div>
   <h1 class="obH1">學習分析</h1>
   <div class="obMetaRow"><div class="obMetaLeft"><span>紀錄 ${h.length} 次作答 · 已練 ${cnt(Q,done)} / ${Q.length} 題 · 正確率 ${rate(h)}</span></div></div>
   ${examJump}
   <div class="obLead">正確率依每次整題全對計算，排除 4 題自我核對題。點擊下方科目即可進入該科題庫加強練習。</div>
   <div class="obKv">
    <div class="obKvLabel">總覽指標</div>
    <div class="obKvBody"><div class="obStatStrip">
     <div class="obStatCell"><small>已練習</small><strong>${cnt(Q,done)}</strong></div>
     <div class="obStatCell"><small>完成率</small><strong>${p}%</strong></div>
     <div class="obStatCell"><small>正確率</small><strong>${rate(h)}</strong></div>
     <div class="obStatCell"><small>待複習</small><strong>${cnt(Q,practice)}</strong></div>
    </div></div>
   </div>
   <div class="obKv">
    <div class="obKvLabel">各科進度</div>
    <div class="obKvBody">
     ${Object.entries(subjects).map(([s,v])=>{
      const hist=h.filter(x=>x.id[0]===s)
      return `<button class="obBarRow" onclick="go('book','${s}')"><span class="obBarName">${v}</span><span class="obBarTrack"><div style="width:${pct(sub(s))}%"></div></span><span class="obBarNum">${pad(cnt(sub(s),done))}/${pad(sub(s).length)} · ${rate(hist)}</span></button>`
     }).join('')}
    </div>
   </div>
   <div class="obKv">
    <div class="obKvLabel">失分與錯因</div>
    <div class="obKvBody">
     <div class="cards">${[errors,counts].map((o,i)=>`<div class="panel" style="border-top:0;padding:0 0 8px"><h3 style="margin-bottom:10px">${i?'錯因統計':'失分單元'}</h3>${Object.entries(o).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<div class="row" style="padding:7px 0;border-bottom:1px solid var(--line-soft)"><span>${k}</span><b>${v} 次</b></div>`).join('')||'<p class="mut">目前沒有答錯紀錄。</p>'}</div>`).join('')}</div>
    </div>
   </div>
   <div class="obKv">
    <div class="obKvLabel">近期作答</div>
    <div class="obKvBody">
     <div class="obListBar"><span>最近 ${Math.min(30,h.length)} 筆</span><button class="obGhostLink" onclick="go('review')">前往複習清單 →</button></div>
     <div class="obList">${h.slice(0).reverse().slice(0,30).map(x=>`<div class="obRow"><div class="obRowCode">${x.id}<em>·</em>${subjects[qBy(x.id).s]}</div><button class="obRowMain" onclick="single('${x.id}')"><span class="obRowTitle">${qBy(x.id).t}</span><p class="obRowExcerpt">作答 ${x.ans} · ${x.conf} · ${x.sec} 秒${x.reason?' · '+x.reason:''}</p></button><div class="obRowAside"><span class="obStatus ${x.ok===false?'bad':x.ok?'ok':'due'}">${x.ok===null?'自行核對':x.ok?'答對':'答錯'}</span></div></div>`).join('')||'<p class="mut">完成第一題後，這裡會顯示作答紀錄。</p>'}</div>
    </div>
   </div>
  </div>
  <aside class="obRail" aria-label="迷你進度星盤">
   <button class="obDialBtn" aria-label="回到星盤首頁" title="回到星盤首頁" onclick="go('home')">${obDial(p)}</button>
   <div class="obDialMeta"><b>${p}%</b>ANALYSIS · 完成率</div>
  </aside>
 </section>`
}
function single(id){start([qBy(id)],'單題練習')}
function start(list,name){
 if(!list.length)return
 if(db.run&&!db.run.finished&&!confirm('目前還有未完成的練習。開始新一組會保留已交卷的作答紀錄，並取代未完成的進度。'))return
 db.run={items:list.map(q=>({id:q.id,ans:'',conf:'',sec:0,h:null})),pos:0,name,from:view==='book'||view==='review'?{view,filter,mode,term,topic}:null};save();go('quiz')
}
const current=()=>db.run.items[db.run.pos]
function exitQuiz(){let back=db.run.from;if(back){view=back.view;filter=back.filter;mode=back.mode;term=back.term;topic=back.topic;head();bank();window.scrollTo(0,0)}else go('home')}
function jump(i){if(modal.open)modal.close();db.run.pos=i;save();go('quiz')}
function navQ(){pop('選擇題目', '<div class="numgrid">'+db.run.items.map((x,i)=>`<button class="chip ${x.h?(x.h.ok===null?'saved':x.h.ok?'ok':'bad'):''}" onclick="jump(${i})">${i+1}. ${x.id} ${x.h?(x.h.ok===null?'已核對':x.h.ok?'對':'錯'):''}</button>`).join('')+'</div>')}
const time=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')
setInterval(()=>{if(view==='quiz'&&!document.hidden&&!modal.open&&!current().h){let x=current();x.sec++;$('#clock').textContent=time(x.sec);if(x.sec%5===0)save()}},1000)
window.addEventListener('pagehide',save)
function pick(c){let x=current(),q=qBy(x.id);if(x.h)return
 if(x.ans.includes(c))x.ans=x.ans.replace(c,'')
 else if(q.m===1)x.ans=c
 else if(x.ans.length<q.m)x.ans=(x.ans+c).split('').sort().join('')
 else return toast('已選滿 '+q.m+' 項，先點選已選項目取消')
 save();quiz()}
function confidence(c){current().conf=c;save();quiz()}
function submit(){
 let x=current(),q=qBy(x.id);if(x.h||x.ans.length!==q.m||!x.conf)return
 let ok=q.manual?null:x.ans===q.key,prev=latest(q),s=prev?.step||0
 let good=ok!==false&&x.conf==='確定',step=good?(prev&&prev.day===day()&&s?s:Math.min(4,s+1)):0
 let h={id:x.id,ans:x.ans,conf:x.conf,day:day(),sec:x.sec,ok,step,due:step===4?null:day()+[1,1,3,7][step],reason:''}
 db.hist.push(h);x.h=db.hist.length;save();quiz()
 $('#feedback').scrollIntoView({block:'nearest'})
}
function reason(r){db.hist[current().h-1].reason=r;save();quiz()}
function nextQ(){let run=db.run,i=run.items.findIndex((x,j)=>j>run.pos&&!x.h);if(i<0)i=run.items.findIndex(x=>!x.h);if(i>=0)return jump(i);run.finished=true;save();go('summary')}
function quiz(){
 const run=db.run,x=current(),q=qBy(x.id),h=x.h?db.hist[x.h-1]:null,total=run.items.length,complete=run.items.filter(x=>x.h).length
 const dialPct=total?Math.max(10,Math.round(complete*100/total)):10
 app.innerHTML=`<section class="obPage">
  <div class="obMain quiz">
   <div class="obEyebrow"><span>PRACTICA</span><span class="obCrumbSep">·</span><span>${subjects[q.s]}</span><span class="obCrumbSep">/</span><span>${run.name}</span></div>
   <h1 class="obH1" style="font-size:clamp(26px,3.2vw,40px)">${q.t}</h1>
   <div class="obQuizTop" style="margin-top:20px;">
    <button class="obGhostLink" onclick="exitQuiz()">← 暫停離開</button>
    <button class="obGhostLink" onclick="navQ()">${run.pos+1} / ${total} 題 · 題號總覽</button>
    <div class="flex tally" style="font-size:14px;color:var(--mut)">${icon('timer')}<span id="clock">${time(x.sec)}</span></div>
   </div>
   ${track(complete*100/total)}
   <div class="panel" style="padding-top:6px;">
    <div class="obQuizMeta">
     <div class="actions"><strong>${q.id}</strong><span>${q.m===1?'單選題':'多選 · 應選 '+q.m+' 項'}</span>${q.manual?'<small>自我核對 · 不計分</small>':''}</div>
     <div class="actions">${q.url?`<a class="obGhostLink" href="${q.url}" target="_blank" rel="noopener">${q.source} ↗</a>`:`<button class="obGhostLink" onclick="note(${q.p})">原頁 ${q.p} · 第 ${q.q} 題 ↗</button>`}${bookmark(q)}</div>
    </div>
    <div class="stem">${q.stem}</div>${q.img?`<button class="pic" aria-label="放大題圖" onclick="photo('${q.img}','${q.id} 題圖')"><img src="${q.img}" alt="${q.t} 題圖"></button>`:''}
    ${q.opts.map((a,i)=>{let c=letters[i],on=x.ans.includes(c),right=q.key.includes(c);return `<button class="ans ${on?'chosen':''} ${h&&!q.manual?(right?'ok':on?'bad':''):''}" ${h?'disabled':''} aria-pressed="${on}" onclick="pick('${c}')"><span>${c}</span><span class="grow">${a}</span>${h&&!q.manual&&(right||on)?icon(right?'check':'close'):''}</button>`}).join('')}
    ${h?`<div class="feedback" id="feedback"><div class="row"><b class="${q.manual?'saved':h.ok?'ok':'bad'}">${q.manual?'自我核對':h.ok?'答對了':'再看一下這題'}</b><span>作答 ${x.ans}　參考 ${q.key}</span></div><p><b>${q.t}</b>　${q.why}</p>${h.ok===false?`<small>哪一步卡住了？</small><div class="actions">${['觀念不熟','讀錯題意','列式錯誤','計算粗心','看錯圖表'].map(r=>`<button class="chip ${h.reason===r?'on':''}" onclick="reason('${r}')">${r}</button>`).join('')}</div>`:''}</div><div class="obQuizBar">${q.url?`<a class="obGhostLink" href="${q.url}" target="_blank" rel="noopener">${q.source} ↗</a>`:`<button class="obGhostLink" onclick="note(${q.p})">查看手寫訂正 ↗</button>`}<button class="btn" onclick="nextQ()">${complete===total?'查看結果':'下一題 →'}</button></div>`:`<div class="obQuizBar"><div class="actions"><small>把握度</small>${['確定','不確定','猜'].map(c=>`<button class="outline ${x.conf===c?'on':''}" onclick="confidence('${c}')">${c}</button>`).join('')}</div><button class="btn" ${!x.conf||x.ans.length!==q.m?'disabled':''} onclick="submit()">${q.manual?'核對答案':'送出答案'}</button></div><div class="hint end">已選 ${x.ans.length} / ${q.m} 項　${x.conf?'':'選好答案及把握度後送出。'}${q.url?"指考閱讀練習第 "+q.q+" 題。":"原筆記含訂正。"}</div>`}
   </div>
  </div>
  <aside class="obRail" aria-label="作答進度星盤">
   <button class="obDialBtn" aria-label="題號總覽" title="開啟題號總覽" onclick="navQ()">${obDial(dialPct)}</button>
   <div class="obDialMeta"><b>${complete} / ${total}</b>PRACTICA · 本輪進度</div>
  </aside>
 </section>`
}
function summary(){
 const r=db.run,h=r.items.map(x=>db.hist[x.h-1]),again=h.filter(x=>x.ok===false||x.conf!=='確定')
 app.innerHTML=`<section class="obPage">
  <div class="obMain">
   <div class="obEyebrow"><span>PRACTICA</span><span class="obCrumbSep">/</span><span>完成</span></div>
   <h1 class="obH1">練習完成</h1>
   <div class="obMetaRow"><div class="obMetaLeft"><span>答對 ${cnt(h,x=>x.ok)} 題 · 答錯 ${cnt(h,x=>x.ok===false)} 題 · 自行核對 ${cnt(h,x=>x.ok===null)} 題</span></div></div>
   <div class="obKv" style="margin-top:28px;">
    <div class="obKvLabel">本次表現</div>
    <div class="obKvBody">
     <div class="obStatStrip" style="grid-template-columns:repeat(2,minmax(0,1fr));margin-bottom:20px;">
      <div class="obStatCell"><small>整題正確率</small><strong>${rate(h)}</strong></div>
      <div class="obStatCell"><small>作答時間</small><strong>${time(h.reduce((s,v)=>s+v.sec,0))}</strong></div>
     </div>
     <div class="actions"><button class="outline" onclick="exitQuiz()">返回${r.from?navs[r.from.view]:'首頁'}</button>${again.length?`<button class="btn" onclick="start(['${again.map(x=>x.id).join("','")}'].map(qBy),'加強練習')">重練錯題與不確定題 · ${again.length}</button>`:'<button class="btn" onclick="mix()">再抽 10 題</button>'}</div>
    </div>
   </div>
   <div class="obKv">
    <div class="obKvLabel">本次訂正</div>
    <div class="obKvBody"><div class="obList">${h.map((x,i)=>`<div class="obRow"><div class="obRowCode">${x.id}<em>·</em>${subjects[qBy(x.id).s]}</div><button class="obRowMain" onclick="jump(${i})"><span class="obRowTitle">${qBy(x.id).t}</span><p class="obRowExcerpt">${x.conf} · ${x.sec} 秒${x.reason?' · '+x.reason:''}</p></button><div class="obRowAside"><span class="obStatus ${x.ok===null?'due':x.ok?'ok':'bad'}">${x.ok===null?'核對':x.ok?'答對':'答錯'}</span></div></div>`).join('')}</div></div>
   </div>
  </div>
  <aside class="obRail" aria-label="迷你進度星盤">
   <button class="obDialBtn" aria-label="回到星盤首頁" onclick="go('home')">${obDial(100)}</button>
   <div class="obDialMeta"><b>${rate(h)}</b>COMPLETUM</div>
  </aside>
 </section>`
}

addEventListener('hashchange',()=>{
 if(modal.open)modal.close()
 go(location.hash.startsWith('#bio')?'bio':location.hash.startsWith('#earth')?'earth':location.hash==='#climate'?'climate':location.hash==='#hazards'?'hazards':location.hash==='#ocean'?'ocean':location.hash==='#exam112'?'exam112':location.hash==='#exam113'?'exam':location.hash==='#library'?'notes':'home')
})
go(location.hash.startsWith('#bio')?'bio':location.hash.startsWith('#earth')?'earth':location.hash==='#climate'?'climate':location.hash==='#hazards'?'hazards':location.hash==='#ocean'?'ocean':location.hash==='#exam112'?'exam112':location.hash==='#exam113'?'exam':location.hash==='#library'?'notes':'home')
