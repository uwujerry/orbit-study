const atlas=(()=>{
 const {items,pages,units}=atlasData
 const scans=[211,222,223,224,225,226,227,234,235,238,239,240]
 const src=n=>n>=1200?'climate/'+scans[n-1200]+(n===1211?'.jpeg':'.webp'):n>=1144?'hazards/'+n+'.webp':n>1000?'sea/'+n+'.webp':'atlas/'+String(n).padStart(3,'0')+'.webp'
 const label=n=>n>=1200?'地科原頁 P.'+scans[n-1200]:n>=1144?'天然災害手寫訂正 P.'+[195,196,197,199,200][n-1144]:n>1000?'海洋訂正 P.'+[166,167,168,169,170,173,174,175][n-1136]:'講義 '+pages[n-1]
 const link=(i,name=items[i].title)=>`<a href="#earth/${i}">${name}</a>`
 function contents(i){
  return `<aside class="atNav"><a href="#earth" class="atName">地科筆記</a>
   <div class="atSpecial"><a href="#climate">氣候與天文錯題本</a><a href="#hazards">天然災害錯題本</a>${[1,2,3].map(n=>link(n)).join('')}</div>
   <small>CONTENTS</small>
   ${units.map((u,j)=>`<details ${items[i].unit===j+1?'open':''}><summary>${u}</summary>${items.map((x,k)=>x.unit===j+1?link(k):'').join('')}</details>`).join('')}
   <button data-img="1">講義原頁　<i>215</i></button><a href="#library">回到圖書館</a></aside>`
 }
 function figure(n,txt){
  return `<figure><button data-img="${n}" aria-label="放大${label(n)}"><img loading="lazy" src="${src(n)}" alt="${label(n)}　${txt}"></button><figcaption>${label(n)}　·　點圖放大</figcaption></figure>`
 }
 function intro(){
  const last=db.atlasLast
  return `${last&&items[last]?link(last,'續讀　'+items[last].title):''}
    <h2>二十分鐘複習</h2>
    <div class="atList">${['核對手寫重點與勘誤','讀海洋錯題，說出判斷理由','做前五題，再展開解析'].map((s,j)=>link(j+1,'<i>'+[5,8,7][j]+' min</i>'+s)).join('')}</div>
    <h2>觸類旁通</h2><div class="atList">${link(32,'<i>P.234–235</i>鋒面系統')}${link(33,'<i>P.238–240</i>月相與日月食')}</div>
    <h2>從錯題回到觀念</h2><p><a href="#climate">氣候與天文錯題本</a></p><p><a href="#hazards">天然災害錯題本 · 8 題</a></p>
    <p>${link(22,'海水密度')}　／　${link(24,'湧升流與海霧')}　／　${link(25,'月球公轉與潮時')}　／　${link(19,'雲底高度')}　／　${link(6,'恆星亮度')}</p>
    <h2>全書目錄</h2>${units.map((u,j)=>`<h3>${u}</h3><div class="atList">${items.map((t,k)=>t.unit===j+1?link(k,'<i>'+t.ps+'</i>'+t.title):'').join('')}</div>`).join('')}`
 }
 function render(){
  const [,idx,part]=location.hash.match(/^#earth(?:\/(\d+)(?:-([0-9-]+))?)?$/)||[]
  const i=items[+idx]?+idx:0,x=items[i],u=x.unit,was=!!$('.atBook')
  if(i){db.atlasLast=i;save()}
  app.innerHTML=`<section class="atBook ${was?'turn':'enter'}">
   <button class="atToggle" aria-expanded="false" onclick="atlas.toggle()">☰　章節目錄</button>${contents(i)}
   <article class="atPaper"><div class="atHead"><div><small>EARTH SCIENCE　·　${u?units[u-1]+'　／　'+x.ps:'學測自然'}</small><h1>${x.title}</h1></div><a href="#earth" aria-label="地科總覽">${medallion()}</a></div>
   <div class="atBody">${i?x.html:intro()}</div>
   <footer>${i?link(i-1,'上一篇'):'<a href="#library">圖書館</a>'}${link(0,'總覽')}${i<items.length-1?link(i+1,'下一篇'):link(3,'混合複測')}</footer>
   </article></section>`
  const mid=window.matchMedia("(max-width:850px)").matches
  const active=$('.atNav a[href="#earth/'+i+'"]')
  if(active){active.setAttribute('aria-current','page');$('.atNav').scrollTop=Math.max(0,active.offsetTop-330)}
  const body=$('.atBody')
  if([27,28].includes(i))body.querySelector('h2[id="隨堂練習"]').insertAdjacentHTML('beforebegin','<a class="seaRead" href="#hazards">重練天然災害錯題</a>')
  if(atlasFigure(i))body.querySelector("h2").insertAdjacentHTML("afterend",atlasFigure(i))
  if(earthSupplements[i]) (body.querySelector('[id="隨堂練習"]')||body.appendChild(document.createElement('div'))).insertAdjacentHTML('beforebegin',earthSupplements[i])
  if(x.related){
   $('.atPaper').insertAdjacentHTML('beforeend',`<div class="atMargin"><small>延伸閱讀</small>${x.related.map(k=>'<p>'+link(k)+'</p>').join('')}<a href="#climate">錯題重練 ↗</a></div>`)
  }else if(u){
   const pic=body.querySelector('.photoBtn'),n=+pic.dataset.img
   const p=pages.indexOf(x.ps.split('–')[0])+1
   pic.remove()
   $('.atPaper').insertAdjacentHTML('beforeend',`<div class="atMargin"><small>講義圖版</small>${[...new Set([n,p])].filter(Boolean).map(v=>figure(v,x.title)).join('')}<button data-img="${p||n}">翻閱本章原頁</button></div>`)
  }else{
   body.querySelectorAll('.photoBtn').forEach(b=>b.outerHTML=figure(+b.dataset.img,x.title))
   if(!i) $('.atPaper').insertAdjacentHTML('beforeend','<div class="atMargin"><small>手寫總整理</small>'+figure(214,'海氣交互作用')+figure(215,'氣候與海水運動')+'</div>')
  }
  const originals=({14:[223,227],25:[238,240],29:[211,222,223,226,227],30:[224,225],32:[234,235],33:[238,239,240]})[i]
  if(originals) $('.atMargin').insertAdjacentHTML('beforeend','<small>講義與手寫原頁</small>'+originals.map(p=>figure(1200+scans.indexOf(p),x.title)).join(''))
  if(mid&&$(".atMargin")){const rail=$(".atMargin");(body.querySelector("p,ol,ul,table,.atDiagram")||body.firstElementChild)?.after(rail)}
  body.querySelectorAll('table').forEach(t=>{let box=document.createElement('div');box.className='atTable';t.replaceWith(box);box.append(t)})
  body.querySelectorAll('[data-input]').forEach(d=>{
   let j=d.dataset.input
   d.innerHTML=`<textarea data-field="a${j}" aria-label="第 ${j} 題答案" placeholder="寫下你的推理"></textarea><select data-field="c${j}" aria-label="第 ${j} 題信心"><option value="">作答信心</option><option>確定</option><option>不確定</option><option>猜</option></select>`
  })
  db.atlasFields??={}
  body.querySelectorAll('[data-field]').forEach(el=>{
   const k=el.dataset.field,prop=el.type==='checkbox'?'checked':'value'
   el[prop]=db.atlasFields[k]??(prop==='checked'?false:'')
   el.oninput=el.onchange=()=>{db.atlasFields[k]=el[prop];save()}
  })
  $('.atBook').onclick=e=>{
   const step=e.target.closest('[data-step]')
   if(step){
    const n=Number(step.dataset.step)
    body.querySelectorAll('[data-step]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn===step)))
    body.querySelectorAll('[data-draw]').forEach(g=>g.classList.toggle('qOff',+g.dataset.draw>n))
    body.querySelectorAll('[data-exact]').forEach(g=>{
     g.classList.toggle('qOn',+g.dataset.exact===n)
     g.classList.toggle('qOff',+g.dataset.exact!==n)
    })
    return
   }
   const pic=e.target.closest('[data-img]')
   if(pic)return scan(+pic.dataset.img)
   if(e.target.closest('.atNav a')&&$('.atBook.show'))toggle()
  }
  if(part)requestAnimationFrame(()=>document.getElementById('case-'+part)?.scrollIntoView())
 }
 function toggle(){
  const on=$('.atBook').classList.toggle('show')
  $('.atToggle').setAttribute('aria-expanded',on)
  $('.atToggle').textContent=on?'✕　關閉目錄':'☰　章節目錄'
 }
 function scan(n){
  const start=n>=1200?1200:n>=1144?1144:n>1000?1136:1,end=n>=1200?1211:n>=1144?1148:n>1000?1143:215
  modal.className='reader'
  modal.setAttribute('aria-label',label(n))
  modal.innerHTML=`<div class="readerHead"><button class="square" aria-label="關閉原頁" onclick="modal.close()">${icon('close')}</button>
   <select aria-label="選擇原頁" onchange="atlas.scan(+this.value)">${Array.from({length:end-start+1},(_,i)=>`<option value="${start+i}" ${start+i===n?'selected':''}>${label(start+i)}</option>`).join('')}</select>
   <button class="timeKey" aria-label="計時器" onclick="studyTimer.open()">${studyTimer.button()}</button>
   <button class="link" id="magnify" onclick="enlarge()">${icon('search')} 放大</button></div>
   <div id="leaf"><img src="${src(n)}" alt="${label(n)}" onclick="enlarge()"></div>
   <div class="readerFoot"><button class="outline" onclick="atlas.scan(${n-1})" ${n===start?'disabled':''}>上一頁</button><span>${n-start+1} / ${end-start+1}</span><button class="outline" onclick="atlas.scan(${n+1})" ${n===end?'disabled':''}>下一頁</button></div>`
  if(!modal.open)modal.showModal()
  modal.onkeydown=e=>{
   if(e.target.tagName==='SELECT'||$('#leaf').classList.contains('big'))return
   if(e.key==='ArrowRight'&&n<end)scan(n+1)
   if(e.key==='ArrowLeft'&&n>start)scan(n-1)
  }
  modal.onclose=()=>{modal.className='';modal.onclose=modal.onkeydown=null;modal.removeAttribute('aria-label')}
 }
 return {render,scan,toggle,original:p=>scan(1200+scans.indexOf(p))}
})()
