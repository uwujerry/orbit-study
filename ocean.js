const ocean=makeWorkbook('ocean',question=>{
question(166,1,'分層與湧升流','海溫與鹽度的緯度分布','C','B','北半球開放海域，從高緯走向赤道，哪張圖最能代表海表溫度（虛線）和鹽度（實線）的變化？','A|B|C|D|E|F','先看橫軸，最右端是赤道。你選的 C 也有鹽度高峰，問題在高峰的位置。海溫大致向赤道升高，鹽度則在約 20°～30° 的副熱帶最高。赤道多雨，鹽度反而降低。','latitude')
question(166,4,'分層與湧升流','海水密度與穩定度','C','B','比較五個海域的密度剖面，哪一區最不容易發生垂直對流？深度向下增加，密度向右增加。','A|B|C|D|E','C 的直線表示各深度密度相同，水團被推動後，幾乎沒有回到原位的浮力。B 上輕下重，密度差又比 A 大。把表水壓下去，它會受到向上的淨浮力，分層最穩。','density')
question(166,5,'分層與湧升流','湧升流與海陸風','CDE','BDE','與鄰近海域相比，關於湧升流，哪些敘述正確？','一般海流的垂直流速與水平流速相當|風或地形都可能造成湧升流|湧升區的表層海水密度通常較低|其他條件相近時，白天吹向陸地的海風較強|表層海水通常有較多營養鹽','你保留 D、E 是對的。表水被風吹離或海流受地形影響時，下層水能向上補充。這股水較冷，在鹽度相近時密度較大。白天海面較冷也會使海陸溫差變大。')
question(167,6,'海流與風場','冬季海流與水溫','D','B','冬季在北緯 25° 由西向東測得甲、乙、丙、丁四地海溫。依臺灣周圍海流判斷，哪張圖最合理？','A|B|C|D|E|F','先比較甲、乙。甲靠近中國沿岸，冬季受南下冷流影響較大，因此甲低於乙。丙靠近黑潮，水溫高。D 把甲、乙的高低畫反，丁也畫得太冷。','current')
question(167,7,'分層與湧升流','湧升流、霧與溶氧','BE','AE','湧升流海域相較周圍海域，常有哪些特徵？','海面容易形成霧|表層海水的溶氧量增加|表層海水鹽度降低|表層海水較透明|混合層厚度變薄','冷海面讓上方暖濕空氣降到露點，容易成霧。注意「氧氣能溶多少」和「水中實際有多少氧」是兩件事。下層水中的氧可能已被分解作用消耗。湧升使斜溫層頂部上移，表面混合層常變薄。')
question(167,10,'海流與風場','西風帶與表面洋流','E','B','日本福島附近有輻射物質外洩。只考慮大尺度環流，哪個推論合理？','進入西風帶的輻射塵主要往南飄|距離相同時，西風帶使福島以東上空的輻射塵濃度較西側高|外海污染物會沿黑潮主流一路往北|臺灣東岸一定比美國西岸先測得污染|該緯度海水會大量下沉，把污染物送入全球深層環流','先看傳送介質。空氣中的輻射塵隨中緯度西風往東，符合 B。海洋中的表層物質可隨黑潮延伸及北太平洋洋流往東。北太平洋中緯度並非全球深層水主要形成區。')
question(168,15,'潮汐推理','月球公轉反向','AB','BD','假設月球公轉方向與現在相反，速率不變，地球自轉等其他條件不變，哪些敘述正確？','月亮變成西升東落|月亮每天約提早 50 分鐘出現|月亮依然東升，但潮汐時間不變|半日潮地區每天對應的滿潮約提早 50 分鐘|只有半日潮地區受影響','你已選對 B。地球自轉主導每天的東升西落，月球公轉方向只改變每天相對的時間差。改成反向後，地球提早轉到對準月球的位置，月出和對應的滿潮時刻都約提早 50 分鐘。')
question(169,21,'鹽度計算','混合後的重量比','字跡較淡','A','黑潮水鹽度 33‰，河水鹽度 1‰。充分混合後測得 25‰，黑潮水與河水的重量比是多少？','3∶1|2∶3|1∶1|3∶2|1∶2','你的紅筆算式已正確。設黑潮水占全部重量的 x，則 33x＋1(1－x)＝25，解得 x＝3/4。題目求的是兩種水的重量比，河水占 1/4，所以 (3/4)∶(1/4)＝3∶1。驗算時，25 比較接近 33，黑潮水應較多。')
question(173,5,'海流與風場','風、海流與海嘯','CD','BC','依高中課程的一般風浪與海流模型，風在海面造成的作用，哪些敘述錯誤？','其他條件相同，強風可形成較長、較快的風浪|風吹出的表面海流一定比風速快|強烈颱風有時可激起海嘯波|離岸風可能引發湧升流|長時間固定方向的風，才可以形成風成流','表面海流通常比風慢得多，B 錯。颱風主要帶來風浪及暴潮，一般地震海嘯由海床突然位移引發。D 是正確敘述，因為表水離開海岸後，下層海水可上來補位。')
question(173,7,'波浪與海岸','海岬折射與侵蝕','A','C','一列波浪從外海往海岬前進。下圖哪組箭頭與海岸線，能同時表示近岸波浪前進方向和一段時間後的岸形？','A|B|C|D|E','你選 A 已經抓到波浪往海岬集中。再比岸形，波浪能量集中會使海岬受侵蝕、向陸地退縮，海岸線趨於平直。A 把海岬畫得更突出，C 才是兩項都對。','cape')
question(174,11,'潮汐推理','月球公轉週期變兩倍','AD','DE','原圖相鄰兩次滿潮相隔 12 小時 25 分，若月球公轉週期變成原本的兩倍，距離不變，依題目簡化的半日潮模型，哪些正確？','潮汐週期變成 6 小時 12 分|滿潮水位變成 0.5 公尺|潮差變成 4 公尺|今天 6 點滿潮，明天對應的滿潮約在 6 點 25 分|每次退潮歷時約 6 小時 6 分','D 選對了。公轉變慢，減半的是每天約 50 分鐘的延後量。對應滿潮間隔約 24 小時 25 分。除以 2 是滿潮到下一次滿潮，約 12 小時 12 分。再除以 2 才是滿潮到乾潮，約 6 小時 6 分。','tide')
question(174,12,'波浪與海岸','日本海溝與海嘯近岸變化','CD','AD','日本宮城縣東方外海發生大地震並引起海嘯。關於板塊邊界及海嘯從外海傳到近岸的變化，哪些正確？','聚合型板塊邊界，大型逆斷層錯動|張裂型板塊邊界，大型正斷層錯動|錯動型板塊邊界，大型轉形斷層錯動|波速變慢，波長縮短，波高變高|波速變快，波長變長，波高變高','你答對了近岸變化 D。失分在「錯動」這個字，斷層錯動只表示兩側有相對位移。日本海溝有板塊隱沒，屬聚合型邊界，擠壓造成逆斷層，海床大範圍上下移動會擾動海水。')
question(174,14,'波浪與海岸','風浪的成長','B','E','關於風在海面上形成波浪，哪項敘述錯誤？','風在海面吹拂、形成波浪的區域稱為風域|颱風的風速與風向常變，會產生週期與波長不同的波浪|其他條件相同，吹送距離愈長，可產生的波浪週期愈長|風速愈快，可形成的波高愈高|風吹海面的時間愈長，形成的波浪波長愈短','B 描述不同時間、不同風況形成的波浪，可以並存。在波浪仍成長時，持續吹拂通常使主要波浪的週期與波長增加，E 把方向寫反。別跟波浪進淺水後波長縮短混在一起。')
question(175,15,'海流與風場','東北季風的來源','A','C','依圖中臺灣周圍的整體風場，當時最可能受哪個天氣系統影響？','颱風|太平洋高壓|大陸高壓|滯留鋒|聖嬰現象','先遮住色塊看箭頭。臺灣海峽到東部外海，多數箭頭都指向西南，代表風從東北方吹來。這是大陸高壓南下時常見的東北季風。強風區的紅色不能單獨證明有颱風。','wind')
question(175,16,'海流與風場','風速與波高判讀','B','A','依圖中預報，未來 24 小時，哪一條航線的預測波高相對較低？','A 航線|B 航線|C 航線|D 航線|E 航線','色塊表示風速，紫線和紅色數字表示示性波高。對照航線位置，A 靠近臺灣北端，約在 2 公尺區，B 伸入臺灣海峽較高的波浪區。這是比較題圖的相對波況。','route')

})
function makeWorkbook(name,populate,custom=null){
const hazard=name==='hazards',title=custom?custom.title:hazard?'天然災害錯題本':'海洋錯題本'
const items=[]
function question(p,n,group,t,a,key,stem,opts,why,chart=''){
 items.push({id:p+'-'+n,p,n,group,t,a,key,stem,opts:opts.split('|'),why,chart})
}
populate(question)
const files={169:[1139,1054,1536],166:[1136,1050,1536],167:[1137,1033,1536],168:[1138,1046,1536],173:[1141,1048,1535],174:[1142,1042,1536],175:[1143,1044,1536]}
const clips={'169-21':[885,976],'166-1':[289,578],'166-4':[1005,1273],'166-5':[1277,1470],'167-6':[46,307],'167-7':[303,436],'167-10':[706,1020],'168-15':[615,866],'173-5':[228,444],'173-7':[561,904],'174-11':[38,448],'174-12':[440,973],'174-14':[1033,1418],'175-15':[37,828],'175-16':[37,1021]}
const key=custom?custom.key:hazard?'orbit.hazards.v1':'orbit.sea.1221.v1'
let data={logs:{},skip:[]}
try{const old=JSON.parse(localStorage.getItem(key));if(old?.logs&&Array.isArray(old.skip))data=old}catch{}
function saveSea(){try{localStorage.setItem(key,JSON.stringify(data))}catch{warn()}}
const included=q=>!data.skip.includes(q.id)
const last=q=>data.logs[q.id]?.at(-1)
const due=q=>!last(q)?.ok||last(q).conf!=='確定'||last(q).due<=day()
const page=q=>`P.${q.p} · 第 ${q.n} 題`
function clip(p,x,y,w,h,desc){
 const [num,W,H]=files[p]
 return `<svg viewBox="${x} ${y} ${w} ${h}" width="100%" style="display:block;overflow:hidden" role="img" aria-label="${desc}"><image href="sea/${num}.webp" width="${W}" height="${H}"/></svg>`
}
function figure(q){
 if(custom)return q.chart
 if(hazard)return hazardFigure(q)
 let out=''
 if(q.chart==='current')out=`<div class="sMap">${clip(167,778,66,173,108,'甲靠近中國沿岸、乙靠近臺灣西北、丙在臺灣東側、丁最東')}</div>${clip(167,145,237,799,68,'海面溫度選項 A 至 F')}`
 if(q.chart==='latitude')out=clip(166,78,369,934,205,'海溫及鹽度選項 A 至 F')
 if(q.chart==='density')out=`<svg viewBox="0 0 800 224" role="img" aria-label="A 上層密度略小，B 上層密度明顯較小，C 上下一樣，D、E 上層密度較大"><text x="400" y="18" text-anchor="middle" font-size="17" fill="currentColor">密度（kg/m³）向右增加　·　深度（m）向下增加</text>${['M65 0V14L86 36V140','M48 0V14L122 36V140','M84 0V140','M89 0V14L71 36V140','M118 0V14L57 36V140'].map((d,i)=>`<g transform="translate(${i*160+8} 55)"><path fill="var(--tint)" stroke="currentColor" d="M28 0H140V140H28Z"/><g font-size="14" fill="currentColor" text-anchor="middle"><text x="48" y="-7">1025</text><text x="85" y="-7">1026</text><text x="122" y="-7">1027</text><text x="85" y="162">${'ABCDE'[i]}</text><text x="11" y="8">0</text><text x="10" y="34">200</text><text x="9" y="139">1000</text></g><path d="${d}" fill="none" stroke="var(--primary)" stroke-width="3"/></g>`).join('')}</svg>`
 if(q.chart==='cape')out=`<div class="sMap">${clip(173,817,562,141,131,'原本向海突出的海岬與從外海傳來的波浪')}</div>${clip(173,106,737,858,164,'原題選項圖由左至右 A 到 E')}<small>由左到右依序為 A、B、C、D、E</small>`
 if(q.chart==='tide')out=`<div class="sMap wide">${clip(174,622,66,361,157,'相鄰兩次滿潮間隔 12 小時 25 分')}</div>`
 if(['wind','route'].includes(q.chart))out=`<div class="sWind"><div>${clip(175,294,135,411,332,'臺灣周圍風向、風速與波高預報')}</div>${q.chart==='route'?`<div>${clip(175,736,695,254,322,'A 至 E 航線示意圖')}</div>`:''}</div><small>色塊表示風速，黑色箭頭表示風向，紫線與紅字表示示性波高（公尺）。</small>`
 return out?`<button class="sGraphic" aria-label="放大題圖" onclick="${name}.enlarge()">${out}</button><small>點圖放大</small>`:''
}
function enlarge(){
 pop('題圖 · 可左右滑動',`<div class="sZoom">${$('.sGraphic').innerHTML}</div>`)
}
let group='全部',series=[],index=0,ans='',conf='',reveal=false,rec=null
const groupList=['全部','待複習',...new Set(items.map(q=>q.group)),'已移出']
const getRows=()=>items.filter(q=>group==='已移出'?!included(q):included(q)&&(group==='全部'||q.group===group||(group==='待複習'&&due(q))))
function graphic(){
 let waves=''
 for(let i=0;i<16;i++){
 const path=Array.from({length:241},(_,j)=>{
 const x=j*2,y=104+i*4-38*Math.sin((x-i*4)/44)*Math.sin(x*Math.PI/480)-62*Math.exp(-(((x-260-i*3)/52)**2))
 return (j?'L':'M')+x+' '+y.toFixed(1)
 }).join('')
 waves+=`<path d="${path}" opacity="${1-i*.037}"/>`
 }
 return `<svg viewBox="0 0 480 180" fill="none" stroke="currentColor" aria-hidden="true">${waves}<circle cx="247" cy="22" r="5" fill="currentColor"/><path d="M247 22v142" stroke-dasharray="2 6"/></svg>`
}
function dashboard(){
 const active=items.filter(included),pending=active.filter(due)
 app.innerHTML=`<section class="exam sea">
 <div class="sHero"><div class="pageName"><small>${custom?.label||"EARTH SCIENCE"}　／　${custom?custom.date:hazard?"12.22":"12.21"}</small><h1>${title}</h1>
 <p>待複習 ${pending.length} 題　·　已練 ${active.filter(last).length}／${active.length} 題</p>
 <button class="btn" onclick="${name}.begin()" ${pending.length?'':'disabled'}>${pending.length?'重練待複習題目 ↗':'今天已完成'}</button></div><div class="sWaves">${custom?custom.art:graphic()}</div></div>
 ${custom?custom.notes(active,last):hazard?`<a class="seaRead" href="#earth/27">颱風筆記</a>　<a class="seaRead" href="#earth/28">地震與海嘯筆記</a>
 <div class="eFocus"><div><h3>颱風與地形</h3>在測站畫出風向，分辨向岸風和迎風坡。比較氣壓時先固定高度或位置。</div>
 <div><h3>斷層與震波</h3>先認出斷層面上方的岩塊。遇到多測站的敘述，把時間都換成相對於第一站的秒數。</div>
 <div><h3>圖表與計算</h3>圈出單位與起算時刻。分清抵達時間、發報時間和剩餘時間。</div></div>`:`<a class="seaRead" href="#earth/2">閱讀海洋訂正與弱點</a><div class="eFocus"><div><h3>01　冷水帶來了什麼？</h3>你能從葉綠素看出湧升流。接著把冷水的密度、實際溶氧和海面起霧分開判斷。</div>
 <div><h3>02　先找時間的起點與終點</h3>先分辨「滿潮到乾潮」和「滿潮到下一次滿潮」。遇到月球公轉改變，再調整每天的時間差。</div>
 <div><h3>03　看懂箭頭，再看岸形</h3>你在 P.168 判對了波浪折射方向。換成海岬圖時，還要再判斷能量集中後，岸線往哪裡退。</div></div>
 <details class="eGrade"><summary>與 113 學測比較　·　兩題重做答對</summary><p>P.170 第 24 題選 B、第 25 題選 ABE，對應 113 學測第 29、33 題。兩題這次都答對，已從今天的練習排除。P.169 第 20 題、P.173 第 10 題為粗心題，也不列入重練。下次換新情境再檢查。</p><button class="link" onclick="go('exam')">回看 113 學測 ↗</button></details>
 `}
 <div class="row eIndex"><h2>分題練習</h2><small>${custom?.label?"改編練習 · 僅記錄本站作答":custom?"依講義改編，僅統計本站作答。":"依原題整理，部分敘述精簡。"}${custom?"":hazard?'僅記錄本站重練結果。':'交卷後可對照原筆跡。'}</small></div>
 <div id="seaList"></div><p class="mut">在這台裝置的瀏覽器儲存。確定答對後，隔 1、3、7 天重練。移出的題目可隨時恢復。</p></section>`
 list()
}
function list(){
 let rows=getRows()
 $('#seaList').innerHTML=`<div class="eTools">${groupList.map(g=>`<button class="chip ${group===g?'on':''}" onclick="${name}.filter('${g}')" aria-pressed="${group===g}">${g}${g==='已移出'?' '+data.skip.length:''}</button>`).join('')}</div>
 ${rows.map((q,i)=>`<div class="sRow"><button class="eItem" onclick="${name}.start(${i})"><small>${page(q)}</small><span>${q.t}<small>${q.group}　·　${custom?.written?.(q)?'非選自評':q.key.length===1?'單選':'選 '+q.key.length+' 項'}</small></span><small class="${last(q)?due(q)?'bad':'ok':''}">${!last(q)?'未練':due(q)?'再練':'已答對'}</small><span>↗</span></button>
 <button class="sSkip" aria-label="${page(q)}${included(q)?'粗心移出':'恢復'}" onclick="${name}.skip('${q.id}')">${included(q)?'粗心，移出':'恢復'}</button></div>`).join('')||'<p>這裡目前沒有題目。</p>'}`
}
function skip(id){
 const q=items.find(q=>q.id===id),out=included(q),old=$('#seaList').getBoundingClientRect().top
 data.skip=out?[...data.skip,id]:data.skip.filter(k=>k!==id);saveSea();dashboard()
 window.scrollBy(0,$('#seaList').getBoundingClientRect().top-old)
 toast(out?'已移出，可在「已移出」中恢復':'已恢復')
}
function reset(){ans='';conf='';reveal=false;rec=null;render();window.scrollTo(0,0)}
function start(i){series=getRows();index=i;reset()}
function back(){dashboard();$('.eIndex').scrollIntoView({block:'start'})}
function render(){
 const q=series[index],m=q.key.length,[top,end]=clips[q.id]||[]
 const wrong=[...q.a].filter(c=>!q.key.includes(c)).join(''),lack=[...q.key].filter(c=>!q.a.includes(c)).join('')
 const written=custom?.written?.(q)
 const compact=q.opts[0]==='A'
 app.innerHTML=`<section class="quiz sea"><div class="row"><button class="link" onclick="${name}.back()">← ${title}</button><small>${index+1} ／ ${series.length}</small></div>
 <div class="panel"><div class="row"><b>${page(q)}</b><small>${written?'非選自評':m===1?'單選':'應選 '+m+' 項'}</small></div><div class="stem">${q.stem}</div>
 ${figure(q)}
 ${written?reveal?'':`<details class="eGrade"><summary>寫完後展開評分重點</summary><p>${q.why}</p><div>${q.opts.map((opt,i)=>`<button class="chip" data-letter="${'AB'[i]}" aria-pressed="false" onclick="${name}.pick('${'AB'[i]}')">${opt}</button>`).join('')}</div></details>`:`<div class="${compact?'ePick sLetters':''}">${q.opts.map((opt,i)=>{const c='ABCDEF'[i];return `<button class="${compact?'':'ans'} ${reveal&&q.key.includes(c)?'ok':reveal&&ans.includes(c)?'bad':''}" aria-pressed="${ans.includes(c)}" data-letter="${c}" onclick="${name}.pick('${c}')" ${reveal?'disabled':''}><span>${c}</span>${compact?'':`<span class="grow">${opt}</span>`}</button>`}).join('')}</div>`}
 ${!reveal?`<div class="sControls"><b>信心</b>${['確定','不確定','猜'].map(c=>`<button class="chip" data-cert="${c}" aria-pressed="false" onclick="${name}.conf('${c}')">${c}</button>`).join('')}<button class="btn" id="seaSend" onclick="${name}.submit()" disabled>送出答案</button></div><button class="link" onclick="${name}.peek()">只看訂正，不記錄</button>`:
 `<div class="feedback" id="seaFeedback"><div class="row"><b>${q.t}</b>${rec?`<b class="${rec.ok?'ok':'bad'}">${written?'自評':'本次 '+ans}　${rec.ok?'答對':'再練'}</b>`:''}</div>
 ${custom?custom.review(q):hazard?hazardReview(q):`<p>${q.p===169?'原答未判定':'原答 '+q.a}　→　正解 <b class="ok">${q.key}</b>${m>1?`　<span class="bad">多選 ${wrong}</span>　<span class="ok">漏選 ${lack}</span>`:''}</p>
 <p>${q.why}</p>
 <details class="sInk"><summary>對照原題與手寫訂正</summary>${clip(q.p,0,top,files[q.p][1],end-top,page(q)+'原答')}</details>
 `}${rec?`<small>${rec.stage?'已記錄，'+(rec.due-day())+' 天後複習。':'已記錄，留在待複習。'}</small>`:''}</div>
 <div class="row"><button class="link" onclick="${name}.reset()">再做一次</button><button class="btn" onclick="${name}.next()">${index+1<series.length?'下一題 →':'回到錯題本'}</button></div>`}</div></section>`
}
function sync(){
 document.querySelectorAll('[data-letter]').forEach(el=>{const on=ans.includes(el.dataset.letter);el.setAttribute('aria-pressed',on);el.classList.toggle('chosen',on)})
 document.querySelectorAll('[data-cert]').forEach(el=>{const on=conf===el.dataset.cert;el.setAttribute('aria-pressed',on);el.classList.toggle('on',on)})
 $('#seaSend').disabled=!conf||ans.length!==series[index].key.length
}
function pick(c){
 if(reveal)return
 const m=series[index].key.length
 if(ans.includes(c))ans=ans.replace(c,'')
 else if(m===1)ans=c
 else if(ans.length<m)ans=[...ans,c].sort().join('')
 else return toast('先取消一個已選的選項')
 sync()
}
function finish(){reveal=true;render();$('#seaFeedback').scrollIntoView({block:'nearest'})}
function submit(){
 const q=series[index]
 if(reveal||!conf||ans.length!==q.key.length)return
 const ok=ans===q.key,old=last(q)
 const stage=ok&&conf==='確定'?old?.date===day()&&old.stage?old.stage:Math.min(3,(old?.stage||0)+1):0
 rec={ans,conf,date:day(),ok,stage,due:day()+[0,1,3,7][stage]}
 ;(data.logs[q.id]??=[]).push(rec);saveSea();finish()
}
return {dashboard,skip,enlarge,back,reset,filter:g=>{group=g;list()},begin:()=>{group='待複習';start(0)},start,pick,conf:v=>{conf=v;sync()},submit,peek:finish,next:()=>{if(index+1<series.length){index++;reset()}else back()}}
}
