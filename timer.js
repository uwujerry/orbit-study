// Store wall-clock timestamps so a backgrounded tab need not count ticks.
const studyTimer=(()=>{
 const key='orbitStudy.timer.v1',pageTitle=document.title
 const defaults={mode:'down',duration:1500000,elapsed:0,since:null,sound:true,done:false}
 let state={...defaults},audio,previous=''
 function load(){
   try{state={...defaults,...JSON.parse(localStorage.getItem(key)||'{}')}}catch{}
 }
 function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{}}
 load()
 const dialog=document.createElement('dialog')
 dialog.id='timerPanel'
 dialog.setAttribute('aria-labelledby','timerName')
 document.body.append(dialog)
 const el=id=>dialog.querySelector('#'+id)
 const running=()=>state.since!==null
 const used=()=>state.elapsed+(running()?Math.max(0,Date.now()-state.since):0)
 const countdown=()=>state.mode==='down'
 const seconds=()=>countdown()?Math.max(0,Math.ceil((state.duration-used())/1000)):Math.floor(used()/1000)
 const format=n=>pad(Math.floor(n/60))+':'+pad(n%60)
 const active=()=>running()||state.elapsed>0||state.done
 const status=()=>state.done?'時間到':running()?(countdown()?'倒數中':'計時中'):active()?'已暫停':''
 function button(){
   return icon('timer')+'<span>'+(active()?format(seconds()):'')+'</span>'
 }
 const marks=Array.from({length:60},(_,i)=>`<path transform="rotate(${i*6})" d="M0 -115V-${i%5===0?103:110}" stroke-width="${i%5===0?1.5:1}"/>`).join('')
 dialog.innerHTML=`<div class="timerHead"><h2 id="timerName">讀書計時器</h2><button id="leaveTimer" class="square" aria-label="關閉計時器">${icon('close')}</button></div>
 <div class="timerTabs"><button id="modeDown">倒數</button><button id="modeUp">碼錶</button></div>
 <div class="dial">
  <svg viewBox="-125 -125 250 250" aria-hidden="true" fill="none" stroke="currentColor">
   <circle r="120" stroke="var(--line)"/><g opacity=".63">${marks}</g>
   <circle id="sweep" r="120" pathLength="1" stroke-dasharray="1 1" stroke="var(--primary)" stroke-width="2.3" transform="rotate(-90)"/>
   <g id="needle"><circle cy="-120" r="4" fill="var(--primary)" stroke="none"/></g>
  </svg>
  <div class="dialFace">
   <small id="timerStatus" role="status"></small>
   <div id="setClock"><input id="mins" type="text" maxlength="3" inputmode="numeric" aria-label="分鐘" autocomplete="off"><b>:</b><input id="secs" type="text" maxlength="2" inputmode="numeric" aria-label="秒數" autocomplete="off"></div>
   <div role="timer" id="digits"></div>
   <small id="timerUnits">分　 · 　秒</small>
  </div>
 </div>
 <div id="shortcuts">${[5,25,50,110].map(n=>`<button data-min="${n}">${n} 分</button>`).join('')}</div>
 <div class="timerActions"><button class="outline" id="resetTimer">重設</button><button class="btn" id="switchTimer"></button></div>
 <div class="timerFoot"><label><input id="chime" type="checkbox"> 到時響鈴</label><button id="minimize" class="link">收合計時器</button></div>`
 const mins=el('mins'),secs=el('secs'),start=el('switchTimer'),bell=el('chime')
 function prepareAudio(){
   if(!state.sound||!countdown())return
   try{
     const Audio=window.AudioContext||window.webkitAudioContext
     audio??=new Audio()
     if(audio.state!=='running')audio.resume().catch(()=>{})
   }catch{}
 }
 function ring(){
   if(!state.sound||!audio)return
   for(const [i,hz] of [523.25,659.25,783.99].entries()){
     const o=audio.createOscillator(),g=audio.createGain(),at=audio.currentTime+i*.25
     o.frequency.value=hz
     g.gain.setValueAtTime(0,at)
     g.gain.linearRampToValueAtTime(.14,at+.03)
     g.gain.exponentialRampToValueAtTime(.0001,at+1.6)
     o.connect(g).connect(audio.destination)
     o.start(at);o.stop(at+1.65)
   }
 }
 function paint(force=false){
   const n=seconds(),reading=format(n),label=status()
   const sig=label+reading+state.mode+state.duration
   if(!force&&previous===sig)return
   previous=sig
   document.querySelectorAll('.timeKey').forEach(b=>{
     b.innerHTML=button()
     b.title=active()?label+' '+reading:'計時器'
     b.classList.toggle('timing',active())
     b.classList.toggle('paused',!running())
   })
   document.title=active()?(state.done?'時間到':reading)+' · '+pageTitle:pageTitle
   el('digits').textContent=reading
   const ratio=countdown()?Math.min(1,used()/Math.max(1,state.duration)):n%60/60
   el('needle').setAttribute('transform','rotate('+ratio*360+')')
   el('sweep').setAttribute('stroke-dashoffset',countdown()?ratio:1-ratio)
   const setting=countdown()&&!active()
   el('timerStatus').textContent=label||(countdown()?'設定時間':'碼錶')
   el('digits').hidden=setting
   el('setClock').hidden=!setting
   el('shortcuts').hidden=!setting
   el('timerUnits').textContent=setting?'分　 · 　秒':countdown()?'目標 '+format(state.duration/1000):'分　 · 　秒'
   el('modeDown').setAttribute('aria-pressed',countdown())
   el('modeUp').setAttribute('aria-pressed',!countdown())
   el('modeDown').disabled=el('modeUp').disabled=active()&&!state.done
   for(const b of dialog.querySelectorAll('[data-min]'))b.setAttribute('aria-pressed',Number(b.dataset.min)*60000===state.duration)
   bell.checked=state.sound
   bell.parentElement.hidden=!countdown()
   start.disabled=setting&&state.duration<=0
   start.textContent=state.done?'再來一次':running()?'暫停':active()?'繼續':'開始'
   el('minimize').textContent=state.done?'完成':'收合計時器'
 }
 function syncFields(){
   mins.value=pad(Math.floor(state.duration/60000))
   secs.value=pad(state.duration/1000%60)
   mins.classList.toggle('long',mins.value.length>2)
 }
 function tick(){
   if(running()&&countdown()&&used()>=state.duration){
     state.elapsed=state.duration;state.since=null;state.done=true
     save();ring()
     if(!document.hidden&&!dialog.open)dialog.showModal()
   }
   paint()
 }
 function open(){
   tick();syncFields();paint(true)
   if(!dialog.open)dialog.showModal()
 }
 function reset(mode=state.mode){
   state={...state,mode,since:null,elapsed:0,done:false,duration:state.duration||defaults.duration}
   syncFields();save();paint(true)
 }
 function hide(){
   if(state.done)reset()
   dialog.close()
 }
 function toggleRun(){
   if(state.done)reset()
   if(running()){
     if(countdown()&&used()>=state.duration)return tick()
     state.elapsed=used();state.since=null
   }else{
     if(countdown()&&!state.duration)return
     prepareAudio();state.since=Date.now()
   }
   save();paint(true)
 }
 function edit(){
   state.duration=(Number(mins.value)*60+Number(secs.value))*1000
   mins.classList.toggle('long',mins.value.length>2)
   if(state.duration)save()
   paint(true)
 }
 for(const field of [mins,secs]){
   field.onfocus=()=>field.select()
   field.oninput=()=>{
     field.value=field.value.replace(/\D/g,'')
     if(field===secs&&Number(field.value)>59)field.value='59'
     edit()
   }
   field.onblur=()=>{field.value=pad(Number(field.value));edit()}
   field.onkeydown=e=>{if(e.key==='Enter'){field.blur();toggleRun()}}
 }
 for(const b of dialog.querySelectorAll('[data-min]')) b.onclick=()=>{
   state.duration=Number(b.dataset.min)*60000;reset()
 }
 start.onclick=toggleRun
 bell.onchange=()=>{state.sound=bell.checked;prepareAudio();save()}
 el('modeDown').onclick=()=>reset('down')
 el('modeUp').onclick=()=>reset('up')
 el('resetTimer').onclick=()=>reset()
 el('minimize').onclick=el('leaveTimer').onclick=hide
 dialog.oncancel=e=>{e.preventDefault();hide()}
 dialog.onclick=e=>{
   if(e.target!==dialog)return
   const r=dialog.getBoundingClientRect()
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)hide()
 }
 addEventListener('storage',e=>{if(e.key===key){load();syncFields();tick()}})
 document.addEventListener('visibilitychange',()=>{
   if(!document.hidden){tick();if(state.done&&!dialog.open)open()}
 })
 syncFields();tick()
 if(state.done&&!dialog.open)open()
 setInterval(()=>{if(running())tick()},200)
 return {open,button}
})()
