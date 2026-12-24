const atlas=(()=>{
 const {items,pages}=atlasData
 const scans=[211,222,223,224,225,226,227,234,235,238,239,240]
 const themes=[
  {id:1,latin:'HISTORIA',name:'地球的歷史',pages:'P.2–10',lead:'追蹤早期地球大氣演變與地層判讀原則，從沉積、切穿到同位素定年，建立地質時間的因果順序。'},
  {id:2,latin:'ASTRONOMIA',name:'天文',pages:'P.20–62 · P.238–240',lead:'涵蓋恆星亮度與光度、太陽系、宇宙膨脹、天球座標、周日與周年運動、四季變化及月相日月食，把星等與仰角判讀一次串聯。'},
  {id:3,latin:'GEOLOGIA',name:'地質',pages:'P.74–90',lead:'從地震波描繪固體地球分層，對照三類板塊邊界特徵，最後聚焦臺灣東北與南方的雙海溝板塊構造。'},
  {id:4,latin:'ATMOSPHAERA',name:'大氣',pages:'P.104–124 · P.234–235',lead:'整理大氣溫壓垂直分層、飽和曲線與雲霧成因、氣壓梯度力與風向判讀、地面天氣圖與冷暖滯留鋒剖面。'},
  {id:5,latin:'OCEANUS',name:'海洋',pages:'P.138–165',lead:'拆解海水溫鹽密結構、波浪淺化與海岸侵蝕、臺灣周圍海流與湧升流、潮汐週期，以及赤道海氣交互與聖嬰現象。'},
  {id:6,latin:'CALAMITAS',name:'天然災害',pages:'P.178–194',lead:'聚焦臺灣最常考的颱風路徑結構與地震定位，透過互動步驟圖練習由 S-P 時間差反推震央與規模震度判別。'},
  {id:7,latin:'CLIMA',name:'氣候與永續',pages:'P.206–219',lead:'結合米蘭科維奇天文週期、太陽能量收支與正負回饋機制，釐清溫室效應、全球暖化與永續資源的時間尺度。'},
  {id:0,latin:'COMPENDIUM',name:'總整理與複測',pages:'P.242–253',lead:'收錄講義最後 12 頁手寫重點與勘誤、海洋錯題訂正弱點，以及依學測觀念改寫的地科混合複測，適合考前二十分鐘快速掃描。'}
 ]
 const src=n=>n>=1200?'climate/'+scans[n-1200]+(n===1211?'.jpeg':'.webp'):n>=1144?'hazards/'+n+'.webp':n>1000?'sea/'+n+'.webp':'atlas/'+String(n).padStart(3,'0')+'.webp'
 const label=n=>n>=1200?'地科原頁 P.'+scans[n-1200]:n>=1144?'天然災害手寫訂正 P.'+[195,196,197,199,200][n-1144]:n>1000?'海洋訂正 P.'+[166,167,168,169,170,173,174,175][n-1136]:'講義 '+(pages[n-1]||('#'+n))
 const link=(i,name=items[i]?.title||'')=>`<a href="#earth/${i}">${name}</a>`
 const themeOf=u=>themes.find(t=>t.id===u)||themes[0]
 const psOf=(x,i)=>x.ps||(i===1?'P.242–253':i===2?'P.166–175':'混合複測')
 const chaptersOf=u=>items.map((x,idx)=>({x,idx})).filter(v=>v.idx>0&&v.x.unit===u)
 const totalCount=()=>items.length-1
 const visited=new Set()
 const excerptCache=new Map()
 let unitQuery=''

 function excerptOf(i){
  if(excerptCache.has(i))return excerptCache.get(i)
  const box=document.createElement('div')
  box.innerHTML=items[i]?.html||''
  box.querySelectorAll('table,svg,math,details,button,.atSteps').forEach(el=>el.remove())
  const paras=[...box.querySelectorAll('p,li')].map(el=>el.textContent.replace(/\s+/g,' ').trim()).filter(Boolean)
  const txt=(paras.join(' ')||box.textContent.replace(/\s+/g,' ').trim()).slice(0,128)
  excerptCache.set(i,txt)
  return txt
 }

 function figure(n,txt){
  return `<figure><button type="button" data-img="${n}" aria-label="放大${label(n)}"><img loading="lazy" src="${src(n)}" alt="${label(n)}　${txt}"></button><figcaption>${label(n)}　·　點圖放大</figcaption></figure>`
 }

 function renderThemes(){
  if(db.atlasLast&&items[db.atlasLast])visited.add(db.atlasLast)
  const total=totalCount(),seen=visited.size,pct=total?Math.max(8,Math.round(seen*100/total)):10
  const last=db.atlasLast&&items[db.atlasLast]?db.atlasLast:0
  app.innerHTML=`<section class="obPage">
   <div class="obMain">
    <div class="obEyebrow"><span>TERRA</span><span class="obCrumbSep">·</span><span>05</span></div>
    <h1 class="obH1">地科筆記</h1>
    <div class="obMetaRow">
     <div class="obMetaLeft"><span>${total} 篇　·　7 大單元與總整理　·　附原頁講義</span></div>
     ${last?`<a class="obGhostLink" href="#earth/${last}">續讀：${items[last].title} →</a>`:''}
    </div>
    <div class="obLead">全冊學測地科筆記按「主題 → 章節 → 內文」三層整理。先點選一個主題展開章節目錄，再進入想複習的篇目，內文附章內小標題目錄、右側卷目樹與講義原頁檢視。</div>
    <div class="obThemataHead"><span class="obThemataLabel">THEMATA · 主題</span></div>
    <div class="obThemata" role="list" aria-label="地科筆記主題目錄">
     ${themes.map(t=>{
      const cnt=chaptersOf(t.id).length
      return `<a class="obThemeRow" role="listitem" href="#earth/unit/${t.id}">
       <span class="obThemeLatin">${t.latin}</span>
       <span class="obThemeTitle">${t.name}</span>
       <span class="obThemeCount">${cnt} 篇</span>
      </a>`
     }).join('')}
    </div>
    <div class="obThemataFoot">
     <button type="button" class="obGhostLink" onclick="atlas.scan(1)">翻閱 215 張講義原頁 ↗</button>
     <a class="obGhostLink" href="#climate">氣候與天文錯題本 ↗</a>
     <a class="obGhostLink" href="#hazards">天然災害錯題本 ↗</a>
     <button type="button" class="obGhostLink" onclick="go('ocean')">海洋錯題本 ↗</button>
     <a class="obGhostLink" href="#library">回到圖書館</a>
    </div>
   </div>
   <aside class="obRail" aria-label="迷你進度星盤">
    <button type="button" class="obDialBtn" onclick="go('home')" aria-label="回到星盤首頁" title="回到星盤首頁">${obDial(pct)}</button>
    <div class="obDialMeta"><b>${pad(seen)} / ${total}</b>TERRA · 地科筆記</div>
   </aside>
  </section>`
 }

 function renderUnit(u){
  const t=themeOf(u),all=chaptersOf(u),q=unitQuery.trim().toLowerCase()
  const list=all.filter(({x,idx})=>!q||(x.title+' '+psOf(x,idx)+' '+excerptOf(idx)).toLowerCase().includes(q))
  const seenInUnit=all.filter(({idx})=>visited.has(idx)).length
  const pct=all.length?Math.max(12,Math.round(seenInUnit*100/all.length)):20
  app.innerHTML=`<section class="obPage">
   <div class="obMain">
    <div class="obEyebrow">
     <a href="#earth">TERRA · 05</a><span class="obCrumbSep">/</span><span>${t.name}</span>
    </div>
    <h1 class="obH1">${t.name}</h1>
    <div class="obMetaRow">
     <div class="obMetaLeft"><span>${all.length} 篇　·　${t.pages}</span></div>
     <a class="obGhostLink" href="#earth">← 返回全部主題</a>
    </div>
    <div class="obLead">${t.lead}</div>
    <div class="obToolbar">
     <label class="obSearch">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
      <input id="atUnitSearch" type="search" aria-label="搜尋本單元章節" placeholder="搜尋「${t.name}」章節或關鍵字" value="${esc(unitQuery)}">
     </label>
    </div>
    <div class="obList">
     ${list.length?list.map(({x,idx})=>{
      const seen=visited.has(idx)
      return `<div class="obRow">
       <div class="obRowCode">${psOf(x,idx)}</div>
       <a class="obRowMain" href="#earth/${idx}">
        <span class="obRowTitle">${x.title}</span>
        <p class="obRowExcerpt">${esc(excerptOf(idx))}</p>
       </a>
       <div class="obRowAside"><span class="obStatus ${seen?'ok':''}">${seen?'已閱':'閱讀 →'}</span></div>
      </div>`
     }).join(''):`<p class="mut spacer">「${t.name}」內沒有符合「${esc(unitQuery)}」的章節。</p>`}
    </div>
   </div>
   <aside class="obRail" aria-label="迷你進度星盤">
    <a class="obDialBtn" href="#earth" aria-label="返回全部主題" title="返回全部主題">${obDial(pct)}</a>
    <div class="obDialMeta"><b>${pad(seenInUnit)} / ${pad(all.length)}</b>${t.latin}</div>
   </aside>
  </section>`
  const inp=$('#atUnitSearch')
  if(inp){
   inp.oninput=e=>{
    unitQuery=e.target.value
    renderUnit(u)
    const next=$('#atUnitSearch')
    if(next){next.focus();next.setSelectionRange(unitQuery.length,unitQuery.length)}
   }
  }
 }

 function renderChapter(i,part){
  const x=items[i],u=x.unit,t=themeOf(u),ps=psOf(x,i)
  const unitChs=chaptersOf(u),pos=unitChs.findIndex(v=>v.idx===i)
  const prevCh=pos>0?unitChs[pos-1]:null
  const nextCh=pos>=0&&pos<unitChs.length-1?unitChs[pos+1]:null
  db.atlasLast=i;save();visited.add(i)

  const total=totalCount(),pct=total?Math.max(12,Math.round(visited.size*100/total)):20
  const firstPage=x.ps?x.ps.split('–')[0]:''
  const pageIdx=firstPage?pages.indexOf(firstPage)+1:0
  const originals=({14:[223,227],25:[238,240],29:[211,222,223,226,227],30:[224,225],32:[234,235],33:[238,239,240]})[i]
  const defaultScan=pageIdx>0?pageIdx:(originals?1200+scans.indexOf(originals[0]):(i===1?204:i===2?1136:0))

  app.innerHTML=`<section class="obPage is-reading obEarthRead">
   <article class="obMain">
    <div class="obEyebrow">
     <a href="#earth">TERRA · 05</a><span class="obCrumbSep">/</span>
     <a href="#earth/unit/${t.id}">${t.name}</a><span class="obCrumbSep">/</span>
     <span>${ps}</span>
    </div>
    <h1 class="obH1">${x.title}</h1>
    <div class="obMetaRow">
     <div class="obMetaLeft"><strong>${t.name}</strong><span>${ps}</span></div>
     ${defaultScan?`<button type="button" class="obGhostLink" data-img="${defaultScan}">翻閱本章原頁 ↗</button>`:''}
    </div>
    <div id="atCapita"></div>
    <div class="atBody">${x.html}</div>
    <div id="atExtra"></div>
    <footer class="obChFoot">
     <div>${prevCh?`<a class="obChNav" href="#earth/${prevCh.idx}"><small>← 上一篇</small><span>${prevCh.x.title}</span></a>`:''}</div>
     <a class="obGhostLink" href="#earth/unit/${t.id}">回「${t.name}」目錄</a>
     <div style="display:flex;justify-content:flex-end;">${nextCh?`<a class="obChNav is-next" href="#earth/${nextCh.idx}"><small>下一篇 →</small><span>${nextCh.x.title}</span></a>`:''}</div>
    </footer>
   </article>
   <aside class="obVolWrap" aria-label="卷目與星盤">
    <div role="navigation" class="obVolumen" aria-label="VOLUMEN 卷目">
     <div class="obVolHead">VOLUMEN · 卷目</div>
     ${themes.map(th=>{
      const chs=chaptersOf(th.id),on=th.id===t.id
      return `<div class="obVolGroup">
       <a class="obVolUnit ${on?'on':''}" href="#earth/unit/${th.id}">
        <span>${th.name}</span><span class="obVolCnt">${chs.length}</span>
       </a>
       ${on?`<div class="obVolList">${chs.map(c=>`<a class="obVolItem" href="#earth/${c.idx}" ${c.idx===i?'aria-current="page"':''}>${c.x.title}</a>`).join('')}</div>`:''}
      </div>`
     }).join('')}
     <div class="obVolFooter">
      <button type="button" data-img="1">講義原頁 · 215 張 ↗</button>
      <a href="#library">回到圖書館</a>
     </div>
    </div>
    <a class="obCompactDial" href="#earth" aria-label="返回全部主題" title="返回全部主題">${obDial(pct,true)}</a>
   </aside>
  </section>`

  const body=$('.atBody')
  if([27,28].includes(i)){
   const pr=body.querySelector('h2[id="隨堂練習"]')
   if(pr)pr.insertAdjacentHTML('beforebegin','<p><a class="seaRead" href="#hazards">重練天然災害錯題 →</a></p>')
  }
  if(typeof atlasFigure==='function'&&atlasFigure(i)){
   const h2=body.querySelector('h2')
   if(h2)h2.insertAdjacentHTML('afterend',atlasFigure(i))
  }
  if(typeof earthSupplements!=='undefined'&&earthSupplements[i]){
   (body.querySelector('[id="隨堂練習"]')||body.appendChild(document.createElement('div'))).insertAdjacentHTML('beforebegin',earthSupplements[i])
  }

  /* Gather handout thumbnails & related links into the clean bottom strip */
  const thumbs=[],extra=$('#atExtra')
  if(!x.related&&u){
   const pic=body.querySelector('.photoBtn')
   if(pic){
    const n=+pic.dataset.img
    pic.remove()
    ;[...new Set([n,pageIdx])].filter(Boolean).forEach(v=>thumbs.push(v))
   }
  }else if(!u){
   body.querySelectorAll('.photoBtn').forEach(b=>{b.outerHTML=figure(+b.dataset.img,x.title)})
  }
  if(originals)originals.forEach(p=>thumbs.push(1200+scans.indexOf(p)))

  if(extra&&(thumbs.length||x.related)){
   let extraHtml='<div class="obExtraStrip">'
   if(thumbs.length){
    extraHtml+=`<span class="obExtraLabel">講義與手寫原頁</span><div class="obThumbGrid">${thumbs.map(v=>figure(v,x.title)).join('')}</div>`
   }
   if(x.related){
    extraHtml+=`<span class="obExtraLabel">延伸閱讀</span><div class="obRelLinks">${x.related.map(k=>link(k)).join('')}<a href="#climate">氣候與天文錯題重練 ↗</a></div>`
   }
   extraHtml+='</div>'
   extra.innerHTML=extraHtml
  }

  /* Wrap tables and bind practice inputs to db.atlasFields */
  body.querySelectorAll('table').forEach(tbl=>{
   if(tbl.parentElement?.classList.contains('atTable'))return
   const box=document.createElement('div');box.className='atTable';tbl.replaceWith(box);box.append(tbl)
  })
  body.querySelectorAll('[data-input]').forEach(d=>{
   const j=d.dataset.input
   d.innerHTML=`<textarea data-field="a${j}" aria-label="第 ${j} 題答案" placeholder="寫下你的推理"></textarea><select data-field="c${j}" aria-label="第 ${j} 題信心"><option value="">作答信心</option><option>確定</option><option>不確定</option><option>猜</option></select>`
  })
  db.atlasFields??={}
  body.querySelectorAll('[data-field]').forEach(el=>{
   const k=el.dataset.field,prop=el.type==='checkbox'?'checked':'value'
   el[prop]=db.atlasFields[k]??(prop==='checked'?false:'')
   el.oninput=el.onchange=()=>{db.atlasFields[k]=el[prop];save()}
  })

  /* Build Oblivaria CAPITA in-page section TOC */
  const headings=[...body.querySelectorAll('h2,h3')],capSlot=$('#atCapita')
  if(capSlot&&headings.length){
   capSlot.innerHTML=`<div role="navigation" class="obCapita" aria-label="章節小標題目錄"><span class="obCapitaLabel">CAPITA</span><div class="obCapitaList">${headings.map((h,idx)=>{
    if(!h.id)h.id=`at-sec-${i}-${idx}`
    return `<button type="button" class="${h.tagName==='H3'?'obCapH3':'obCapH2'}" data-jump="${h.id}">${h.textContent.trim()}</button>`
   }).join('')}</div></div>`
   capSlot.querySelectorAll('[data-jump]').forEach(btn=>{
    btn.onclick=()=>document.getElementById(btn.dataset.jump)?.scrollIntoView({behavior:'smooth',block:'start'})
   })
  }

  /* Delegate step controls and handout scan buttons */
  $('.obEarthRead').onclick=e=>{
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
  }

  if(part)requestAnimationFrame(()=>document.getElementById('case-'+part)?.scrollIntoView())
 }

 function render(){
  const unitMatch=location.hash.match(/^#earth\/unit\/(\d+)$/)
  if(unitMatch){
   unitQuery=''
   return renderUnit(Number(unitMatch[1]))
  }
  const [,idx,part]=location.hash.match(/^#earth(?:\/(\d+)(?:-([0-9-]+))?)?$/)||[]
  if(idx&&+idx>0&&items[+idx])return renderChapter(+idx,part)
  renderThemes()
 }

 function toggle(){}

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
