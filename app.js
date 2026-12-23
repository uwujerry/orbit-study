const $=s=>document.querySelector(s),app=$('#app'),modal=$('#modal'),subjects={P:'物理',C:'化學',B:'生物',E:'地科'},navs={home:'星盤首頁',book:'全部題庫',review:'複習清單',chart:'學習分析',notes:'圖書館'},letters='ABCDE',key='orbitStudy81-v1',qBy=id=>Q.find(q=>q.id===id),day=()=>{let d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000}
let db={hist:[],stars:[],run:null,dark:false},view='home',filter='',mode='',term='',topic='',lastList=[],alarm
function warn(){$('#warning').textContent='此瀏覽器無法儲存進度。關閉頁面前請留意紀錄可能遺失。'}
try{Object.assign(db,JSON.parse(localStorage.getItem(key)||'{}'))}catch{warn()}
function save(){try{localStorage.setItem(key,JSON.stringify(db))}catch{warn()}}
function toast(msg){clearTimeout(alarm);$('#toast').textContent=msg;alarm=setTimeout(()=>$('#toast').textContent='',2200)}
function toggle(){db.dark=!db.dark;save();theme()}
function theme(){document.body.classList.toggle('dark',db.dark);$('#theme').innerHTML=icon(db.dark?'sun':'moon');paperSky()}
function head(){
  document.body.dataset.page=view
  theme()
  const menu=view==='home'?{overview:'練習總覽',...navs}:navs
  $('nav').innerHTML=Object.entries(menu).map(([k,v],i)=>`<button class="${(view===k||view==='earth'&&k==='notes')?'active':''}" aria-label="${v}" title="${v}" onclick="go('${k}')">${icon(k==='overview'?'grid':k)}<i>${pad(i)}</i><span>${v}</span></button>`).join('')
}
const latest=q=>db.hist.findLast(h=>h.id===q.id),done=q=>!!latest(q),miss=q=>latest(q)?.ok===false,weak=q=>done(q)&&latest(q).conf!=='確定',star=q=>db.stars.includes(q.id),due=q=>latest(q)?.due!=null&&latest(q).due<=day(),practice=q=>miss(q)||weak(q)||due(q),cnt=(l,fn)=>l.filter(fn).length,sub=s=>Q.filter(q=>q.s===s),rate=l=>{const h=l.filter(x=>typeof x.ok==='boolean');return h.length?Math.round(100*cnt(h,x=>x.ok)/h.length)+'%':'—'},pct=l=>Math.round(cnt(l,done)*100/l.length),tag=q=>'<span class="tag '+q.s+'">'+subjects[q.s]+'</span>',track=p=>'<div class="track"><div style="width:'+p+'%"></div></div>',esc=s=>s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),text=q=>q.stem.split('<table')[0].replace(/<[^>]+>/g,'')
function go(v,s='',m=''){
 if(v!=='earth' && location.hash.startsWith('#earth') && v!=='notes' && v!=='ocean' && v!=='exam')history.replaceState(null,'',location.pathname+location.search)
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
 view=v;filter=s;mode=m;term='';topic='';head();({home,overview,chart,earth:atlas.render,climate:climate.dashboard,hazards:hazards.dashboard,ocean:ocean.dashboard,exam:exam113.dashboard,notes,review:bank,book:bank,quiz,summary})[v]();window.scrollTo(0,0)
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
app.innerHTML=`<section id="details">
<div class="row title"><h2>練習總覽</h2><button class="btn" onclick="${pending?"go('quiz')":"mix()"}">${icon('play',true)} ${pending?'繼續練習':'四科混合練習'}</button></div>
<div class="metrics">${[['已練習',cnt(Q,done)+' / '+Q.length,'book'],['完成率',p+'%','chart'],['正確率',rate(h),'chart'],['待複習',focus.length+' 題','review'],['今日作答',cnt(h,x=>x.day===day())+' 題次','chart']].map(([title,n,v])=>`<button onclick="go('${v}')"><small>${title}</small><b>${n}</b></button>`).join('')}</div>
<div class="row sec"><h2>分科練習</h2><button class="link" onclick="go('book')">${icon('grid')} 全部 81 題</button></div>
<div class="list">${Object.entries(subjects).map(([s,v],i)=>`<button class="item course" onclick="go('book','${s}')"><span class="latin">${courses[i]}</span><b>${v}</b><span class="grow">${track(pct(sub(s)))}</span><small>已練 ${cnt(sub(s),done)} / ${sub(s).length} 題</small></button>`).join('')}</div>
<div class="row sec"><h2>${focus.length?'優先複習':'建議先練'}</h2><button class="link" onclick="start(['${rec.map(q=>q.id).join("','")}'].map(qBy),'重點練習')">${icon('play')} 練習這 ${rec.length} 題</button></div>
<div class="panel list">${rec.map(q=>`<button class="item" onclick="single('${q.id}')">${tag(q)}<span class="grow clip"><b>${q.t}</b>　<small>${q.id}</small></span><small class="hide">原筆記第 ${q.p} 頁 · 第 ${q.q} 題</small><span class="pill">${focus.length?statusOf(q):q.m===1?'單選':'選 '+q.m+' 項'}</span></button>`).join('')}</div><p class="hint spacer">收錄你筆記中的 81 題，含同題組題目。作答紀錄僅儲存在這個瀏覽器。</p></section>`}
function statusOf(q){return !done(q)?'未作答':miss(q)?'答錯':weak(q)?latest(q).conf:due(q)?'已到期':q.manual?'已核對':'答對'}
const examJump=`<a class="eJump" href="#climate">12.23　／　地科 · 氣候與天文錯題本</a><a class="eJump" href="#hazards">12.22　／　地科 · 天然災害錯題本</a><a class="eJump" href="#earth">地科　／　學測地科筆記</a><button class="eJump" onclick="go('ocean')">12.21　／　地科 · 海洋錯題本 ↗</button><button class="eJump" onclick="go('exam')">113 學測自然　／　估分與錯題重練 ↗</button>`
function heading(){
 const i=Object.keys(navs).indexOf(view)
 return `<div class="pageName"><small>${sections[i]} · ${pad(i)}</small><h1>${navs[view]}</h1></div><button class="backStar" aria-label="回到星盤" onclick="go('home')">${medallion()}</button>`
}
function bank(){
const rev=view==='review',modes=rev?{'':'待複習',due:'今天到期',miss:'答錯',weak:'不確定或猜',star:'收藏',future:'尚未到期'}:{'':'全部',fresh:'未作答',past:'已作答',manual:'自我核對',star:'收藏'}
app.innerHTML=`<div class="row title">${heading()}<button class="btn" id="random" onclick="start(shuffle(lastList).slice(0,10),'隨機練習')"></button></div>${examJump}<p class="mut spacer">${rev?'答錯、猜或不確定的題目可立即重練。確定答對後，依序間隔 1、3、7 天再測。':'依原筆記整理，部分題幹已精簡。選好科目與單元，或直接點題目練習。'}</p>
<div class="actions tools">${Object.entries({'':'全科',...subjects}).map(([s,v])=>`<button class="chip ${s===filter?'on':''}" onclick="filter='${s}';topic='';bank()">${v}</button>`).join('')}</div>
<div class="actions tools"><input type="search" aria-label="搜尋題目" placeholder="搜尋題號、單元或關鍵字" value="${esc(term)}" oninput="term=this.value;results()"><select aria-label="單元" onchange="topic=this.value;results()"><option value="">全部單元</option>${[...new Set(Q.filter(q=>!filter||q.s===filter).map(q=>q.t))].map(t=>'<option '+(topic===t?'selected':'')+'>'+t+'</option>').join('')}</select><select aria-label="作答狀態" onchange="mode=this.value;results()">${Object.entries(modes).map(([k,v])=>`<option value="${k}" ${k===mode?'selected':''}>${v}</option>`).join('')}</select></div><div id="results"></div>`
results()}
function results(){let rev=view==='review';let f={due,miss,weak,star,future:q=>latest(q)?.due>day(),fresh:q=>!done(q),past:done,manual:q=>q.manual}[mode]||(rev?practice:()=>true)
lastList=Q.filter(q=>(!filter||q.s===filter)&&(!topic||q.t===topic)&&f(q)&&(q.id+q.t+text(q)+q.opts.join('')).toLowerCase().includes(term.trim().toLowerCase()))
let n=lastList.length;$('#random').disabled=!n;$('#random').innerHTML=icon('shuffle')+' 隨機練習'+(n?' '+Math.min(10,n)+' 題':'')
$('#results').innerHTML=`<div class="row"><small>共 ${n} 題</small>${n?'<button class="link" onclick="start(lastList,\'依序練習\')">依序練習</button>':''}</div><div class="panel list">${n?lastList.map(q=>`<div class="row bankRow"><button class="item grow" onclick="single('${q.id}')">${tag(q)}<span class="grow clip"><b>${q.id}　${q.t}</b><span class="subline clip">${esc(text(q))}</span></span><small class="hide">原頁 ${q.p} · 第 ${q.q} 題</small><small class="${miss(q)?'bad':''}">${mode==='future'?latest(q).due-day()+' 天後':statusOf(q)}</small></button>${bookmark(q)}</div>`).join(''):`<div class="empty"><h3>${rev&&!mode&&!term&&!filter&&!topic?'目前沒有待複習的題目':'沒有符合的題目'}</h3><button class="outline" onclick="go('book')">查看全部題庫</button></div>`}</div>`}
function bookmark(q){return `<button class="square ${star(q)?'saved':''}" aria-label="${star(q)?'取消收藏':'收藏'}" aria-pressed="${star(q)}" onclick="mark('${q.id}',this)">${icon('bookmark',star(q))}</button>`}
function mark(id,el){let q=qBy(id);db.stars=star(q)?db.stars.filter(i=>i!==id):db.stars.concat(id);save();el.outerHTML=bookmark(q);if(view==='review'||view==='book')results();toast(star(q)?'已收藏':'已取消收藏')}
function pop(title,html){modal.innerHTML=`<div class="row"><b>${title}</b><button class="square" aria-label="關閉" onclick="modal.close()">${icon('close')}</button></div>${html}`;modal.showModal();modal.scrollTo(0,0)}
function photo(url,label){pop(label+' · 點圖縮放','<img class="noteimg" alt="'+label+'" src="'+url+'" onclick="this.classList.toggle(\'zoom\')">')}
function note(p){photo('note/'+p+'.jpg','原筆記第 '+p+' 頁')}
function noteGrid(){app.innerHTML=heading()+'<p class="mut spacer"><button class="link" onclick="notes()">回到環形書架</button>　34 頁原始筆記，點選即可翻閱。</p><div class="notes">'+Array.from({length:34},(_,i)=>`<button class="panel" onclick="readBook(${i+1})"><img ${i<8?'':'loading="lazy" '}decoding="async" alt="筆記縮圖" src="note/${i+1}.jpg">第 ${i+1} 頁<small>${Q.filter(q=>q.p===i+1).map(q=>q.id).join(' · ')||'補充筆記'}</small></button>`).join('')+'</div>'}
function chart(){let h=db.hist,counts={},errors={};h.forEach(x=>{if(x.ok===false){let t=x.reason||'未標記';counts[t]=(counts[t]||0)+1;let key=qBy(x.id).t;errors[key]=(errors[key]||0)+1}})
app.innerHTML=heading()+examJump+`<p class="mut spacer">紀錄 ${h.length} 次作答，已練 ${cnt(Q,done)} / 81 題。正確率依每次整題全對計算，排除 4 題自我核對題。</p><div class="cards">${Object.entries(subjects).map(([s,v])=>{let hist=h.filter(x=>x.id[0]===s);return `<div class="panel ${s}"><div class="row"><h2>${v}</h2><button onclick="go('book','${s}')" class="link">分科練習</button></div><div class="stat">${rate(hist)} <small>正確率</small></div>${track(pct(sub(s)))}<div class="row"><small>已練 ${cnt(sub(s),done)} / ${sub(s).length} 題</small><small>目前答錯 ${cnt(sub(s),miss)} 題</small></div></div>`}).join('')}</div><div class="cards sec">${[errors,counts].map((o,i)=>`<div class="panel"><h2>${i?'錯因統計':'失分單元'}</h2>${Object.entries(o).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<div class="row spacer"><span>${k}</span><b>${v} 次</b></div>`).join('')||'<p class="mut spacer">目前沒有答錯紀錄。</p>'}</div>`).join('')}</div><div class="row sec"><h2>近期作答</h2><button class="link" onclick="go('review')">複習清單</button></div><div class="panel list">${h.slice(0).reverse().slice(0,30).map(x=>`<button class="item" onclick="single('${x.id}')">${tag(qBy(x.id))}<span class="grow clip">${x.id}　${qBy(x.id).t}</span><small class="hide">${x.ans}　${x.conf}　${x.sec} 秒</small><small class="${x.ok===false?'bad':''}">${x.ok===null?'自行核對':x.ok?'答對':'答錯'}</small></button>`).join('')||'<p class="empty">完成第一題後，這裡會顯示作答紀錄。</p>'}</div>`}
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
 app.innerHTML=`<div class="quiz"><div class="row"><button class="outline" onclick="exitQuiz()">${icon('close')} 暫停離開</button><button class="link" onclick="navQ()">${icon('grid')}${run.pos+1} / ${total} 題</button><div class="flex tally">${icon('timer')}<span id="clock">${time(x.sec)}</span></div></div>${track(complete*100/total)}
 <div class="panel"><div class="row"><div class="actions">${tag(q)}<b>${q.id}</b><span class="pill">${q.m===1?'單選':'選 '+q.m+' 項'}</span>${q.manual?'<small>自我核對 · 不計分</small>':''}</div><div class="actions"><button class="link" onclick="note(${q.p})">${icon('book')} 原頁 ${q.p} · 第 ${q.q} 題</button>${bookmark(q)}</div></div>
 <div class="stem">${q.stem}</div>${q.img?`<button class="pic" aria-label="放大題圖" onclick="photo('${q.img}','${q.id} 題圖')"><img src="${q.img}" alt="${q.t} 題圖"></button>`:''}
 ${q.opts.map((a,i)=>{let c=letters[i],on=x.ans.includes(c),right=q.key.includes(c);return `<button class="ans ${on?'chosen':''} ${h&&!q.manual?(right?'ok':on?'bad':''):''}" ${h?'disabled':''} aria-pressed="${on}" onclick="pick('${c}')"><span>${c}</span><span class="grow">${a}</span>${h&&!q.manual&&(right||on)?icon(right?'check':'close'):''}</button>`}).join('')}
 ${h?`<div class="feedback" id="feedback"><div class="row"><b class="${q.manual?'saved':h.ok?'ok':'bad'}">${q.manual?'自我核對':h.ok?'答對了':'再看一下這題'}</b><span>作答 ${x.ans}　參考 ${q.key}</span></div><p><b>${q.t}</b>　${q.why}</p>${h.ok===false?`<small>哪一步卡住了？</small><div class="actions">${['觀念不熟','讀錯題意','列式錯誤','計算粗心','看錯圖表'].map(r=>`<button class="chip ${h.reason===r?'on':''}" onclick="reason('${r}')">${r}</button>`).join('')}</div>`:''}</div><div class="row end"><button class="link" onclick="note(${q.p})">查看手寫訂正</button><button class="btn" onclick="nextQ()">${complete===total?'查看結果':'下一題'}</button></div>`:`<div class="row divider"><div class="actions"><small>把握度</small>${['確定','不確定','猜'].map(c=>`<button class="outline ${x.conf===c?'on':''}" onclick="confidence('${c}')">${c}</button>`).join('')}</div><button class="btn" ${!x.conf||x.ans.length!==q.m?'disabled':''} onclick="submit()">${q.manual?'核對答案':'送出答案'}</button></div><div class="hint end">已選 ${x.ans.length} / ${q.m} 項　${x.conf?'':'選好答案及把握度後送出。'}原筆記含訂正。</div>`}
 </div></div>`}
function summary(){
 let r=db.run,h=r.items.map(x=>db.hist[x.h-1]),again=h.filter(x=>x.ok===false||x.conf!=='確定')
 app.innerHTML=`<div class="quiz"><h1>練習完成</h1><div class="panel"><div class="row"><div><small>整題正確率</small><div class="stat">${rate(h)}</div></div><div><small>作答時間</small><div class="stat">${time(h.reduce((s,v)=>s+v.sec,0))}</div></div></div><p class="spacer">答對 ${cnt(h,x=>x.ok)} 題　答錯 ${cnt(h,x=>x.ok===false)} 題　自行核對 ${cnt(h,x=>x.ok===null)} 題</p><div class="actions"><button class="outline" onclick="exitQuiz()">返回${r.from?navs[r.from.view]:'首頁'}</button>${again.length?`<button class="btn" onclick="start(['${again.map(x=>x.id).join("','")}'].map(qBy),'加強練習')">重練錯題與不確定題 · ${again.length}</button>`:'<button class="btn" onclick="mix()">再抽 10 題</button>'}</div></div><h2 class="sec">本次訂正</h2><div class="panel list">${h.map((x,i)=>`<button class="item" onclick="jump(${i})">${tag(qBy(x.id))}<span class="grow">${x.id}　${qBy(x.id).t}<small class="subline">${x.conf} · ${x.sec} 秒　${x.reason}</small></span><b class="${x.ok===null?'saved':x.ok?'ok':'bad'}">${x.ok===null?'核對':x.ok?'答對':'答錯'}</b></button>`).join('')}</div></div>`}

addEventListener('hashchange',()=>{
 if(modal.open)modal.close()
 go(location.hash.startsWith('#earth')?'earth':location.hash==='#climate'?'climate':location.hash==='#hazards'?'hazards':location.hash==='#ocean'?'ocean':location.hash==='#exam113'?'exam':location.hash==='#library'?'notes':'home')
})
go(location.hash.startsWith('#earth')?'earth':location.hash==='#climate'?'climate':location.hash==='#hazards'?'hazards':location.hash==='#ocean'?'ocean':location.hash==='#exam113'?'exam':location.hash==='#library'?'notes':'home')
