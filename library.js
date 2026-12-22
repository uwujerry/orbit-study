// An original page can belong to more than one subject.
const volumes=Array.from({length:34},(_,i)=>i+1)
const shelfPages=Object.fromEntries([...'PCBE'].map(s=>[s,volumes.filter(p=>p===2?s==='P':Q.some(q=>q.p===p&&q.s===s))]))
function topics(p,s=''){
 const list=Q.filter(q=>q.p===p&&(!s||s===q.s))
 return [...new Set(list.map(q=>q.t))].join('、')||'都卜勒效應補充'
}
function telescope(){
 const markers=Array.from({length:90},(_,i)=>{
  const a=i*Math.PI/45,r=i%5?137:130
  return `<path d="M${r*Math.cos(a)} ${.49*r*Math.sin(a)}L${146*Math.cos(a)} ${.49*146*Math.sin(a)}"/>`
 }).join('')
 return `<g transform="translate(464 605)" stroke="var(--primary)" stroke-width="1">
 <ellipse rx="157" ry="77" cy="15" fill="var(--bg)"/>
 <path d="M-157 0v15a157 77 0 0 0 314 0V0" fill="var(--blue)"/>
 <ellipse rx="157" ry="77" fill="var(--blue)"/>
 <g stroke="var(--paper)" fill="none" opacity=".87">${markers}
 ${[38,65,93,119,128,150].map((r,i)=>`<ellipse rx="${r}" ry="${r*.49}" ${i%2?'stroke-dasharray="1 5"':''}/>`).join('')}
 <path d="M-127 0H127M0 62V-62"/>
 </g><g fill="var(--paper)" stroke="none"><circle cx="77" cy="25.6" r="4"/><circle cx="-48" cy="53" r="3"/><circle cx="-60" cy="-12" r="3"/></g>
 <g stroke="currentColor" fill="var(--bg)" stroke-width="1.4">
 <ellipse rx="40" ry="16"/><path d="M-31 0Q-4 -9 -4 -30H4Q4 -9 31 0Q0 14 -31 0Z"/>
 <g transform="translate(0 -81) rotate(-24)">
 <circle r="68"/><circle r="63" fill="none"/>
 <g fill="none"><ellipse rx="27" ry="63"/><ellipse rx="53" ry="63"/>
 <ellipse rx="63" ry="18"/><ellipse rx="63" ry="35" transform="rotate(22)"/>
 <path d="M0 -82V82M-76 0H76"/><ellipse rx="84" ry="25" transform="rotate(-14)" stroke="var(--primary)" stroke-width="2.5"/></g>
 <circle r="7" fill="var(--blue)"/><circle cx="69" cy="-31" r="5" fill="var(--blue)"/>
 <circle cy="-82" r="4"/><circle cy="82" r="3"/>
 </g></g></g>`
}
function dome(){
 let rows='',orbits='',seed=2026
 const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
 for(const [i,s] of [...'PCBE'].entries()){
  const r=627-i*73,ry=r*.55,cy=464+i*47,cx=464
  const y=x=>cy-ry*Math.sqrt(Math.max(0,1-x*x/(r*r)))
  const edge=(dy=0)=>`M${cx-r} ${cy+dy} A${r} ${ry} 0 0 1 ${cx+.77*r} ${y(.77*r)+dy}`
  const ribbon=(top,bottom)=>`${edge(top)}v${bottom-top} A${r} ${ry} 0 0 0 ${cx-r} ${cy+bottom}Z`
  const pages=shelfPages[s],xs=-Math.min(cx-24,r*.79),xe=.74*r,dx=(xe-xs)/pages.length
  const railX=cx+.77*r,railY=y(.77*r)
  orbits+=`<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${ry}" fill="none" stroke="currentColor" stroke-width=".8" opacity=".56"/>
  <ellipse cx="${cx}" cy="${cy}" rx="${r-12}" ry="${ry-6}" fill="none" stroke="currentColor" stroke-dasharray="1 5" opacity=".68"/>`
  for(let k=0;k<55;k++){
   const a=rnd()*6.28
   orbits+=`<circle cx="${cx+r*Math.cos(a)}" cy="${cy+ry*Math.sin(a)}" r="${.6+rnd()*2.1}" fill="var(--primary)"/>`
  }
  let items=''
  for(const [j,p] of pages.entries()){
   const mid=xs+dx*(j+.5),base=y(mid)
   const n=Math.max(1,Math.floor((dx-32)/14)),gap=(dx-32)/(2*n)
   let side=''
   for(let k=-n;k<n;k++){
    const off=k*gap+(k<0?-16:16),e=off+gap-1
    const ht=28+rnd()*21,b=y(mid+off)-base,c=y(mid+e)-base
    side+=`<path d="M${off} ${b}V${b-ht}L${e} ${c-ht}V${c}Z" fill="${rnd()<.47?'currentColor':'var(--bg)'}" stroke="currentColor" stroke-width=".8"/>`
   }
   const h=54+rnd()*10,tilt=(y(mid+15)-y(mid-15))/30
   const name=subjects[s]+'，第 '+p+' 頁，'+topics(p,s)
   items+=`<g class="volume" transform="translate(${cx+mid} ${base})" role="button" tabindex="0" aria-label="${name}"
    onclick="readBook(${p},'${s}')" onkeydown="if(event.key===' '||event.key==='Enter'){event.preventDefault();readBook(${p},'${s}')}"
    onpointerenter="if(event.pointerType!=='touch')peek(this,${p},'${s}')" onpointerleave="unpeek()" onfocus="peek(this,${p},'${s}')" onblur="unpeek()">
    ${side}
    <g class="spine"><path d="M-15 ${-15*tilt}v-${h}l30 ${30*tilt}v${h}Z" />
    <path d="M-14 ${-h+6-14*tilt}l28 ${28*tilt}M-14 ${-7-14*tilt}l28 ${28*tilt}" fill="none"/>
    <text x="0" y="${-h/2+6}" text-anchor="middle">${pad(p)}</text></g>
    <path d="M${-dx/2} ${y(mid-dx/2)-base+3}v-70L${dx/2} ${y(mid+dx/2)-base-67}v70Z" fill="transparent"/>
   </g>`
  }
  rows+=`<g class="tier" style="--i:${i}">
   <path d="${ribbon(-72,-3)}" fill="var(--bg)" stroke="currentColor"/>
   <path d="${ribbon(-80,-72)}" fill="currentColor"/>
   <path d="${ribbon(0,17)}" fill="${i===2?'var(--blue)':'currentColor'}"/>
   <path d="${edge(21)}" fill="none" stroke="currentColor"/>
   ${items}
   <circle cx="${railX}" cy="${railY}" r="4.8" fill="var(--primary)"/>
   <g role="button" tabindex="0" aria-label="翻閱${subjects[s]}筆記" class="shelfTitle" transform="translate(${railX+9} ${railY})" onclick="readBook(${pages[0]},'${s}')" onkeydown="if(event.key===' '||event.key==='Enter'){event.preventDefault();readBook(${pages[0]},'${s}')}">
   <rect x="0" y="-24" width="117" height="45" fill="var(--bg)"/>
   <text x="9" y="7">${subjects[s]}<tspan dx="9" class="shelfCount">${pad(pages.length)} 頁</tspan></text></g>
  </g>`
 }
 return `<svg class="hall" viewBox="0 0 1200 830" role="group" aria-label="四科環形書架">${orbits}${rows}${telescope()}</svg>`
}
function peek(el,p,s){
 const lab=$('#bookLabel')
 if(!lab)return
 const box=el.querySelector('.spine').getBoundingClientRect(),parent=lab.parentElement.getBoundingClientRect()
 lab.innerHTML='<small>'+subjects[s]+' · 原筆記第 '+p+' 頁</small><br>'+topics(p,s)
 lab.hidden=false
 lab.style.left=Math.min(parent.width-lab.offsetWidth-6,Math.max(6,box.x-parent.x+box.width/2-lab.offsetWidth/2))+'px'
 lab.style.top=Math.max(2,box.y-parent.y-lab.offsetHeight-12)+'px'
}
function unpeek(){const lab=$('#bookLabel');if(lab)lab.hidden=true}
function notes(){
 const last=db.shelf
 app.innerHTML=`<section class="library">
  <canvas id="sky" aria-hidden="true"></canvas>
  <div class="bookcase">${dome()}<div id="bookLabel" hidden></div></div>
  <div class="libIntro">
    <small>ORBIT · BIBLIOTHECA</small><h1>圖書館</h1>
    <button class="atlasEnter" onclick="location.hash='#earth'"><span>✧</span> 學測地科筆記 <i>28 篇</i></button>
    <button class="link" onclick="noteGrid();scrollTo(0,0)">${icon('grid')} 全部縮圖 · 34 頁</button>
    <button id="continuePage" class="link" onclick="resumeBook()" ${last?'':'hidden'}>${icon('bookmark')} 續讀第 <span>${last?.p||1}</span> 頁</button>
  </div>
  <div class="smallShelf">${[...'PCBE'].map((s,i)=>`<section><h2>${subjects[s]} <small>${courses[i]}</small></h2><div>${shelfPages[s].map((p,j)=>`<button aria-label="${subjects[s]}第 ${p} 頁，${topics(p,s)}" style="--h:${73+((p*37+j*7)%22)}px" onclick="readBook(${p},'${s}')">${pad(p)}</button>`).join('')}</div></section>`).join('')}</div>
 </section>`
 paperSky()
}
function resumeBook(){readBook(db.shelf.p,db.shelf.s)}
let bookSet='',pageNo=1,dragFrom=null
function readBook(p,s=''){
 unpeek()
 bookSet=s;pageNo=p
 const pages=s?shelfPages[s]:volumes,i=pages.indexOf(p)
 const wasOpen=modal.open
 modal.className='reader'
 modal.setAttribute('aria-label','原始筆記')
 modal.innerHTML=`<div class="readerHead">
 <button class="square" aria-label="關閉筆記" onclick="modal.close()">${icon('close')}</button>
 <strong>${s?subjects[s]:'原始筆記'} · 第 ${p} 頁</strong>
 <select aria-label="跳至原頁" onchange="readBook(+this.value,bookSet)">${pages.map(n=>`<option value="${n}" ${n===p?'selected':''}>第 ${n} 頁 · ${topics(n,s)}</option>`).join('')}</select>
 <button class="timeKey" aria-label="計時器" onclick="studyTimer.open()">${studyTimer.button()}</button><button id="magnify" class="link" onclick="enlarge()">${icon('search')} 放大</button></div>
 <div id="leaf"><img alt="第 ${p} 頁，${topics(p,s)}" onclick="enlarge()" src="note/${p}.jpg"></div>
 <div class="readerFoot">
 <button class="outline" onclick="flip(-1)" ${i===0?'disabled':''}>上一頁</button>
 <span aria-live="polite">${s?subjects[s]+'　':''}${i+1} / ${pages.length}</span>
 <button class="outline" onclick="flip(1)" ${i===pages.length-1?'disabled':''}>下一頁</button>
 </div>`
 if(!wasOpen)modal.showModal()
 modal.scrollTo(0,0)
 if(wasOpen)modal.focus({preventScroll:true})
 db.shelf={p,s};save()
 const leaf=$('#leaf')
 leaf.ontouchstart=e=>{dragFrom=e.touches.length===1?e.touches[0]:null}
 leaf.ontouchend=e=>{
   if(!dragFrom||leaf.classList.contains('big')||window.visualViewport?.scale>1)return
   const t=e.changedTouches[0],dx=t.clientX-dragFrom.clientX,dy=t.clientY-dragFrom.clientY
   if(Math.abs(dx)>55&&Math.abs(dx)>1.5*Math.abs(dy)){if(e.cancelable)e.preventDefault();flip(dx<0?1:-1)}
   dragFrom=null
 }
 modal.onkeydown=e=>{
   if(e.target.tagName==='SELECT'||leaf.classList.contains('big'))return
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();flip(e.key==='ArrowLeft'?-1:1)}
 }
 modal.onclose=()=>{
   modal.className='';modal.removeAttribute('aria-label');modal.onkeydown=null;modal.onclose=null
   const resume=$('#continuePage')
   if(resume){resume.hidden=false;resume.querySelector('span').textContent=db.shelf.p}
   unpeek()
 }
}
function flip(dir){
 const pages=bookSet?shelfPages[bookSet]:volumes,next=pages[pages.indexOf(pageNo)+dir]
 if(next)readBook(next,bookSet)
}
function enlarge(){
 const leaf=$('#leaf'),big=leaf.classList.toggle('big')
 $('#magnify').innerHTML=icon('search')+(big?' 縮小':' 放大')
 leaf.scrollTo(0,0)
}
addEventListener('resize',()=>{if(document.querySelector('.library'))paperSky()})
