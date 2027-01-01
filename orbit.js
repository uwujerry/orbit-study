const courses=['PHYSICS','CHEMISTRY','BIOLOGY','EARTH SCIENCE']
const sections=['INDEX','ARCHIVE','REVIEW','ANALYSIS','LIBRARY']
const pad=n=>String(n).padStart(2,'0')
function updateClock(){
  const el=document.querySelector('#now')
  if(!el)return
  const d=new Date()
  el.innerHTML=pad(d.getHours())+':'+pad(d.getMinutes())+'<span>'+d.toLocaleDateString('en-GB',{weekday:'short'}).toUpperCase()+' · '+pad(d.getDate())+' '+d.toLocaleDateString('en-GB',{month:'short'}).toUpperCase()+'</span>'
}
setInterval(updateClock,5000)
const orbitTouch = matchMedia('(any-pointer: coarse)')
function paperSky(){
  const sky=document.querySelector('#sky')
  if(!sky)return
  // head() applies the next route before replacing the previous scene.
  if(document.body.dataset.page !== (sky.closest('.library') ? 'notes' : 'home'))return
  const w=sky.clientWidth,h=sky.clientHeight,dpr=Math.min(orbitTouch.matches ? 1.25 : 2,devicePixelRatio)
  const key=[w,h,dpr,document.body.classList.contains('dark'),document.body.classList.contains('blackgold')].join('/')
  if(sky.dataset.rendered===key)return
  sky.dataset.rendered=key
  sky.width=w*dpr;sky.height=h*dpr
  const c=sky.getContext('2d')
  c.scale(dpr,dpr)
  const styles=getComputedStyle(sky),ink=styles.color,blue=styles.getPropertyValue('--primary')
  let s=617
  function rand(){s=48271*s%2147483647;return s/2147483647}
  function scatter(){return rand()+rand()+rand()+rand()-2}
  function dot(x,y,r,alpha,col){
    c.fillStyle=col;c.globalAlpha=alpha;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()
  }
  for(let i=0;i<w*h/(orbitTouch.matches?930:620);i++)dot(rand()*w,rand()*h,.23+rand()**5*1.3,.16+rand()*.72,rand()<.965?ink:blue)
  const small=w<720||h>w
  for(let j=0;j<(orbitTouch.matches?2200:small?3400:6600);j++){
    const t=rand(),u=(t-.43),belt=rand()<.25?1:0
    const z=(h*.115*(1-t)+10)*(belt?.39:1)*scatter()
    const x=w*(.45+.75*t-.18*u*u)+z+(belt?28:0)
    const y=h*(-.06+.7*t+.8*t*t)-z*.42+(small?-.06*h:0)
    dot(x,y,.25+rand()**2*.91,.2+rand()*.7,rand()<.94?ink:blue)
  }
}
const polar=(r,a)=>[r*Math.cos(a),.88*r*Math.sin(a)]
function arc(r,a,b){
  return 'M'+polar(r,a)+' A'+r+' '+(.88*r)+' 0 '+(Math.abs(a-b)>Math.PI?1:0)+' '+(a<b?1:0)+' '+polar(r,b)
}
function planet(r,a,size){
  const [x,y]=polar(r,a)
  return '<circle cx="'+x+'" cy="'+y+'" r="'+size+'"/>'
}
function core(){
  let lines=''
  for(let j=0;j<6;j++){
    const r=72+j*13
    let particles=''
    const count=orbitTouch.matches?12+j:19+j*2
    for(let k=0;k<count;k++)particles+=planet(r,k*2*Math.PI/count+j*.7,k%7===1?2.8:k%4===0?2:1.15)
    lines+='<ellipse rx="'+r+'" ry="'+r*.88+'" stroke="var(--paper)" opacity=".68" stroke-width=".68" fill="none"/><g transform="scale(1 .88)"><g class="drift" style="--duration:'+(48+j*10)+'s;animation-direction:'+(j%2?'reverse':'normal')+'"><g transform="scale(1 1.13636)">'+particles+'</g></g></g>'
  }
  return '<ellipse rx="146" ry="128.5" fill="var(--blue)"/><g fill="var(--paper)">'+lines+'<ellipse rx="57" ry="50"/></g><g fill="var(--blue)"><path d="M-11 -17 Q-15 -19 -15 -13V13 Q-15 19 -10 16 L16 3 Q22 0 16 -3Z"/><path d="M24 -27l2 7 7 2-7 2-2 7-2-7-7-2 7-2z"/></g>'
}
function medallion(){
  let mesh=''
  for(let j=0;j<48;j++){
    mesh+='<path d="M'+polar(292,.131*j)+'L'+polar(292,.131*(j+14))+'"/>'
  }
  return '<svg class="mini" aria-hidden="true" viewBox="-360 -305 775 615"><g stroke="currentColor" fill="none" stroke-width="2.5"><g opacity=".4">'+mesh+'</g>'+[180,220,250,294,320].map(r=>'<ellipse rx="'+r+'" ry="'+.88*r+'"/>').join('')+'</g><path d="M0 0L399 -300" stroke="var(--primary)" stroke-width="5"/><g fill="var(--primary)">'+planet(320,-.707,11)+'</g>'+core()+'</svg>'
}
function buildWheel(){
  const wheel=document.querySelector('#wheel')
  if(!wheel)return
  const small=wheel.clientWidth<780
  wheel.classList.toggle("compact",small)
  const names=[...Object.values(subjects),...Object.values(navs).slice(1)]
  const english=[...courses,...sections.slice(1)]
  const commands=names.map((name,i)=>i<4?"go('book','"+Object.keys(subjects)[i]+"')":"go('"+Object.keys(navs)[i-3]+"')")
  let orbit='',labels='',beads='',net=''
  const theta=-.748
  for(let i=0;i<8;i++){
    const lower=i>=4,r=540-42*(i%4*2+(lower?1:0))
    const a=lower?Math.PI-.43:Math.PI+.66
    const b=small?(lower?Math.PI-.88:Math.PI+.97):a
    const letterR=r+(lower?-1:1)*(small?14:10)
    const from=b+(lower?.68:-.68),to=b+(lower?-.68:.68)
    orbit+='<ellipse class="dashed" rx="'+r+'" ry="'+r*.88+'"/><path d="'+arc(r,theta,.024)+'" class="segment"/>'
    beads+=planet(r,theta,i%2?3.1:4.2)
    labels+=`<g class="rail" tabindex="0" role="button" aria-label="${names[i]}${i<4?'題庫':''}" onclick="${commands[i]}" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.dispatchEvent(new MouseEvent('click'))}" onpointerenter="spot(${i})" onpointerleave="spot()" onfocus="spot(${i})" onblur="spot()">
      <path class="hit" d="${arc(r+(lower?-1:1)*(small?24:13),b-135/r,b+135/r)}"/>
      <path class="trace" d="${arc(r,Math.PI,lower?0:2*Math.PI)}"/>
      <path id="line${i}" fill="none" d="${arc(letterR,from,to)}"/>
      <text text-anchor="middle"><textPath href="#line${i}" startOffset="50%">${small?'':'<tspan class="en">'+pad(i+1)+'　'+english[i]+'　</tspan>'}<tspan class="zh">${names[i]}</tspan></textPath></text>
    </g>`
  }
  for(let i=0;i<27;i++)net+='<path d="M'+polar(235,i*2*Math.PI/27)+'L'+polar(235,(i+7)*2*Math.PI/27)+'"/>'
  const pending=db.run&&!db.run.finished
  wheel.innerHTML=`<svg role="group" aria-label="星軌選單" viewBox="-600 -528 1200 1056">
    <g class="paths">${orbit}<path class="axis" d="M0 0L${polar(2400,theta)}"/><path d="M0 0L${polar(560,theta)}" stroke="var(--primary)" stroke-width="1.8"/></g>
    <g fill="var(--primary)">${beads}</g><g class="mesh">${net}</g>
    ${labels}
    <g class="startDisk" aria-hidden="true">${core()}</g>
  </svg><button class="ignite" aria-label="${pending?'繼續練習':'開始練習'}" onclick="${pending?"go('quiz')":"mix()"}"></button>
  <button class="caption" onclick="${pending?"go('quiz')":"mix()"}">${pending?'繼續練習':'開始練習'}<small>${pending?db.run.name+' · '+db.run.items.filter(x=>x.h).length+' / '+db.run.items.length:'四科混合 · 10 題'}</small></button>`
  paperSky()
}
function spot(i){
  const summary=document.querySelector('#readout')
  if(!summary)return
  const active=i!=null
  document.querySelector('#wheel').classList.toggle('lit',active)
  const s=Object.keys(subjects)[i],l=s?sub(s):Q
  const v=s?'book':Object.keys(navs)[i-3]||'chart'
  summary.onclick=()=>go(v,s||'')
  const lines=[subjects[s]+' · 已練習','全部題庫 · 已練習','複習清單 · 待複習','學習分析 · 正確率','圖書館 · 原始筆記']
  const fig=i===5?cnt(Q,practice)+' 題':i===6?rate(db.hist):i===7?'34 頁':pad(cnt(l,done))+' <i>/</i> '+l.length
  summary.innerHTML='<strong>'+fig+'</strong><small>'+(active?lines[s?0:i-3]:'學習進度 · 已練習')+'</small>'
}
function landing(){
  return `<section class="skyPage" aria-label="orbit 首頁"><canvas id="sky" aria-hidden="true"></canvas>
  <h1 class="orbitMark" aria-label="orbit"><svg viewBox="0 0 168 124" aria-hidden="true">
    <path id="orbitTitleArc" d="M8 121 Q75 53 164 15" fill="none"/>
    <text text-anchor="middle"><textPath href="#orbitTitleArc" startOffset="50%">ORBIT</textPath></text>
  </svg></h1>
  <button id="now" aria-label="開啟讀書計時器" onclick="studyTimer.open()"></button><div id="wheel"></div>
  <div class="sHome"><button class="examHome" onclick="go('exam112')">112 自然錯題本 ↗</button><button class="examHome" onclick="go('climate')">氣候與天文錯題本</button><button class="examHome" onclick="go('hazards')">天然災害錯題本</button><button class="examHome" onclick="go('ocean')">海洋錯題本 ↗</button><button class="examHome" onclick="go('exam')">113 自然錯題本 ↗</button></div>
  <button id="readout"  aria-label="查看分析" onclick="go('chart')"></button>
  </section>`
}
let resizeJob
addEventListener('resize',()=>{
  clearTimeout(resizeJob)
  resizeJob=setTimeout(()=>{
    const wheel=document.querySelector('#wheel')
    if(wheel && wheel.classList.contains('compact')!==(wheel.clientWidth<780))buildWheel()
    else paperSky()
  },orbitTouch.matches?120:50)
})
function obDial(pct=30,compact=false){
  const rOuter=112,circ=2*Math.PI*rOuter,dash=(Math.max(4,Math.min(100,pct))/100*circ).toFixed(1)
  let dots='',coreRings=''
  for(let ring=0;ring<(compact?4:6);ring++){
    const r=compact?(52+ring*13):(48+ring*10),count=24+ring*6
    for(let k=0;k<count;k++){
      const a=k*2*Math.PI/count+ring*.4
      dots+=`<circle cx="${(r*Math.cos(a)).toFixed(1)}" cy="${(r*Math.sin(a)).toFixed(1)}" r="${k%5===0?1.05:.6}" fill="currentColor" opacity=".28"/>`
    }
  }
  for(let j=0;j<5;j++)coreRings+=`<circle r="${13+j*5.2}" fill="none" stroke="var(--dial-fg,#f6f3ec)" stroke-width=".6" opacity=".72"/>`
  return `<svg viewBox="-126 -126 252 252" aria-hidden="true">${dots}<circle r="112" fill="none" stroke="currentColor" stroke-width=".7" opacity=".24"/><circle r="112" fill="none" stroke="var(--primary)" stroke-width="2.2" stroke-dasharray="${dash} ${circ.toFixed(1)}" transform="rotate(-90)" stroke-linecap="round"/><ellipse rx="96" ry="56" transform="rotate(-38)" fill="none" stroke="currentColor" stroke-width=".95" opacity=".72"/><circle r="66" fill="none" stroke="currentColor" stroke-width=".9" opacity=".65"/><line x1="0" y1="0" x2="96" y2="-74" stroke="var(--primary)" stroke-width="1.6"/><circle cx="52" cy="-40" r="3.4" fill="var(--primary)"/><circle cx="74" cy="-57" r="2.4" fill="var(--primary)"/><circle cx="-46" cy="-47" r="2.5" fill="currentColor"/><circle cx="24" cy="61" r="2.2" fill="currentColor"/><circle r="39" fill="var(--primary)"/>${coreRings}<circle r="10" fill="var(--dial-fg,#f6f3ec)"/><circle r="3.2" fill="var(--primary)"/></svg>`
}

