const exam113=(()=>{
const original='B CD BCE ABC CDE C CE D B D BDE B ABC C B D AC ACE ACE CD D AE BD AC C C B AD A BE C D ABC AE BD D A - E A - CD - B AB - AE ACE - BCE - ACE - AD C -'.split(' ')
const correct='B CD BDE ABC CDE E BE D E D BDE B ACE C C D AE ACE ACE CD D CE BD AC C C B AD B DE C D ABE BE BD C A - B B - CD - E BD - AD ABE - BCE - ACE - CD C -'.split(' ')
const topics={
3:['B','細胞學說','觀念','C 把紅血球的來源想成成熟紅血球直接分裂。人的成熟紅血球沒有細胞核，來自骨髓中的前驅細胞。D 的植物生長包含兩件事，細胞分裂增加數量，細胞伸長或膨大增加體積。'],
6:['B','雙股 DNA 的鹼基數','讀題','你在旁邊寫的 A＝2、T＝4，算對了題目給的那一股。再看最後一句，要算的是「此段雙股」。互補股的 A 有 4 個、T 有 2 個。合計 A＝T＝6，G＝C＝3，所以 G＋C＝A。每一對都是一個嘌呤配一個嘧啶，兩類一定等量。'],
7:['B','演化與天擇','讀題','C 描述細胞的來源，卻沒解釋消化尼龍的能力從何而來。題目要你用演化解釋適應。B 的遺傳變異提供差異，E 的天擇解釋有利性狀如何在特定環境中保留下來。'],
9:['B','分類階層','觀念','先從小排到大，種 → 屬 → 科 → 目。E 的「屬」緊接在種之上。B 前半句的物種較少合理，後半句的親緣疏遠卻寫反了。下次把有兩個敘述的選項拆開驗證。'],
13:['C','黃鐵礦與實驗數據','圖表','沿表 1 比較氧氣分壓和總鐵濃度，分壓較高時溶出的鐵較多，B 的方向相反。再看樣品 1，兩個比值分母相同，1.46 小於 1.74，表示有部分硫還沒氧化成硫酸根，支持 E。'],
15:['C','氣體密度與莫耳質量','觀念','同溫同壓、相同體積下，雜質的莫耳數相同，選莫耳質量最小的氣體。氮氣是 N₂，14 × 2＝28。氖氣是單原子氣體 Ne，只有 20.2。下次先寫化學式再代原子量。'],
17:['C','疏水性與揮發速率','圖表','粉末浮在水面吸熱，C 所說的懸浮在水中與題意不合。看圖 6 最陡的線，40 到 50 分鐘間每平方公尺質量約減少 0.2 公斤。用變化量除以 10 分鐘，速率大小約 0.02 kg／(m²·min)，符合 E。'],
22:['P','射束與光子能量','觀念','α 粒子是氦原子核，含 2 個質子和 2 個中子，A 把它當成一顆質子。光子的能量 E＝hf，所以 20 MeV 與 4 MeV 的 X 光光子頻率比是 5∶1，選 C。圖中只有 X 光在 15 公分處仍有曲線，E 也成立。'],
29:['E','海洋運動的時間尺度','觀念','先把各項換成時間單位。溫鹽環流繞全球要數百至上千年，聖嬰隔數年出現，潮汐以小時計，湧浪和風浪都以秒計，通常湧浪週期較長。由長到短是戊、乙、甲、丙、丁。'],
30:['E','凝結與下沉增溫','讀題','先圈「最不可能」。B 的暖空氣經過冷海面會降溫，可能冷到露點。D 高壓下沉、E 背風坡下沉，空氣受壓增溫，相對濕度下降。兩者都更難凝結。'],
33:['E','臺灣海峽的潮汐','觀念','西岸的潮差從海峽兩端往中部增大，東部外海開闊，潮差通常比西部中段小，C 把大小關係顛倒了。想像漲潮時潮波由海峽兩端進入，退潮時海水往南、北兩端流出，選 E。'],
34:['E','雲底高度與露點','圖表','每上升 1 公里，氣溫和露點的差距縮小 10－2＝8°C。雲底高度＝地面溫差 ÷ 8。甲要上升 6 ÷ 8＝0.75 公里，圖上僅 0.5。乙要 1 公里，戊要 2.5 公里，正好符合。丙、丁在圖示高度前就已達飽和。'],
36:['E','冰期與全球海面','圖表','先看橫軸，從右邊的兩萬年前讀到左邊的現在。陸地冰川消融會把陸上的儲水送進海洋，造成長期海面上升。降雨涉及水循環，單靠雨量增加無法說明海洋多出這麼多水。'],
39:['B','人工選育的限制','讀題','圖中賽跑秒數先下降再趨於平緩。長期選育會讓有利的遺傳變異逐漸被選盡，再選也難進步。題幹只提選育，沒有基因轉殖的證據。'],
40:['B','捕蠅草的水分與膨壓','讀題','把題幹的「內層流向外層」畫成箭頭。內層失水，膨壓變小。外層吸水，膨壓變大。選項先寫外層，再寫內層，照這順序讀就是大、小。'],
44:['P','冷次定律與磁力','觀念','分成接近、穿過中心、遠離三段。靠近時環圈排斥磁鐵，離開時環圈吸引磁鐵，兩段對向下移動的磁鐵都施加向上的阻力。正中心時磁通量變化率為零，電流換向，因此電流大小不會一路遞減。'],
45:['P','磁通量變化率','觀念','題幹限定磁力線只穿過甲。乙面積改變不影響磁通量，B 成立。甲的面積會影響穿過的磁通量，不能說電流一定不變。電阻固定，在相同位置加快磁鐵速度，磁通量變化率的大小增加，感應電流量值也增大，選 D。'],
47:['C','路易斯結構與雙鍵','觀念','把分子式展開成結構式再數鍵。二氧化碳 O＝C＝O 和乙烯 CH₂＝CH₂ 有雙鍵。正丙醇 CH₃－CH₂－CH₂－OH 的氧各連一個碳和一個氫，都是單鍵。'],
48:['C','醇類與氣體分離','觀念','正丙醇的羥基能和水形成氫鍵，正丙醇與水互溶，C 的分層不成立。二氧化碳能和氫氧化鈉反應，乙烯在此條件下不反應，因此能用鹼液除去二氧化碳，選 B。'],
54:['E','天文觀測與大氣窗口','讀題','先找地面觀測的限制。可見光及許多無線電波能穿過大氣，其他波段常得把儀器送到大氣外，這要等到太空時代。得獎紀錄無從證明當時科學家沒有想過其他波段，A 的推論超過證據。'],
38:['B','飼料轉化率','表達','你寫到生長加快，也有比較每單位增重需要的飼料。最後再寫一句，把兩張圖連起來。','有達成。相同日齡的肉雞更重，代表生長較快。每增加一單位體重所需的飼料從約 2.3 降到約 1.9，表示飼料轉成雞肉的效率提升。',3],
41:['B','同功構造','表達','捕蟲、以消化酶消化這兩個功能都有寫到。再補兩者捕器的演化來源，才能支持判斷。','是。兩種捕器都能捕捉昆蟲並分泌酵素消化。兩者親緣遠，捕器構造不同，相似的捕食功能各自演化而來。',3],
43:['B','實驗變因與預測','讀題','第一列的應變變因正確，但該列只觸發一次。第二列「時間」要寫清楚是哪兩次事件的間隔。「太久」也要改成題文給的門檻。','第一列填中肋和葉片間的儲存電量，以及充電後儲存電量隨時間減少。第二列填連續兩次觸發的時間間隔，以及間隔超過 20 秒時，累積電量小於 14 μC。',1],
46:['P','感應電流與對稱圖形','表達','你有畫正峰並標出約 9 秒，但文字只寫電流方向和最後的狀態。要再分別交代方向及圖形的原因。','磁鐵離開時，通過甲的磁通量大小減少。依冷次定律，感應電流為逆時針，取正值。因磁鐵等速，9 秒時 N 極離開環圈中心，後半曲線與前半曲線對 (6 秒，0) 呈點對稱。',2],
49:['C','電子莫耳數與成本','列式','卷面只看到小題標號。先做單位換算，再把混合物總量設成 1 mol。兩小題只要列式正確，各有 1 分。','(a) 正丙醇 1 mol 重 60 g，需 18 mol 電子。45 × 0.060 ÷ 18＝0.15 元／莫耳電子。\n(b) 設甲醇有 x mol，正丙醇有 (1－x) mol。6x＋18(1－x)＝10.8，解得 x＝0.6。甲醇與正丙醇莫耳數比為 3∶2。',0],
51:['C','反應式與原子守恆','表達','三個數值都對，末題判讀為「醣類」。y 只見係數 24，先保守少計 1 分。若閱卷採認你在反應式上的標註，這題可多 1 分。','先配鐵，兩邊鐵原子數相同，y＝24。再配氧，12＋x＝6＋3×24，得 x＝66。配氫，2×66＝12＋3×24＋z，得 z＝48。最後一題為醣類。',3],
53:['E','地球早期大氣','已答對','順序、氣體變化、氣溫趨勢皆符合評分要點。','丁 → 乙 → 甲 → 丙。只考慮光合作用時，二氧化碳減少，溫室效應減弱，全球氣溫下降。',4],
56:['E','大氣吸收與觀測','已答對','你已寫出波段、觀測高度和吸收紫外線的氣體。','紅外線。可在平流層進行觀測。臭氧層會吸收大部分相關波段的紫外線，限制地面觀測。',4]
}
const all=Object.keys(topics).map(Number),mc=n=>correct[n-1]!=='-',written=all.filter(n=>!mc(n))
const missed=all.filter(n=>mc(n)||topics[n][5]!==4)
const pts=(n,a=original[n-1])=>{
 const b=correct[n-1]
 if(!mc(n))return topics[n][5]
 if(a===b)return 2
 if(!a||b.length===1)return 0
 const k=[...'ABCDE'].filter(c=>a.includes(c)!==b.includes(c)).length
 return Math.max(0,10-4*k)/5
}
const sum=ns=>Number(ns.reduce((t,n)=>t+pts(n),0).toFixed(1))
const nums=Array.from({length:56},(_,i)=>i+1),choice=sum(nums.filter(mc)),free=sum(written),score=sum(nums)
const storage='orbit-113-logs-v1'
let logs={}
try{logs=JSON.parse(localStorage.getItem(storage))||{}}catch{}
const put=()=>{try{localStorage.setItem(storage,JSON.stringify(logs))}catch{warn()}}
const last=n=>logs[n]?.at(-1)
const needs=n=>!last(n)?.ok||last(n).conf!=='確定'||last(n).due<=day()
const filters={'全部':missed,'待複習':null,'地科':null,'生物':null,'物理':null,'化學':null,'非選':written,'20 分鐘':[6,30,34,40,43,49]}
let selected='全部',series=[],pos=0,answer='',conf='',revealed=false,mark=null
function rows(){
 if(selected==='待複習')return missed.filter(needs)
 return filters[selected]||missed.filter(n=>subjects[topics[n][0]]===selected)
}
const state=n=>!last(n)?'未重練':!last(n).ok?'再練':last(n).conf!=='確定'?'待確認':needs(n)?'已到期':'已掌握'
const stat=n=>`<span class="eState ${!last(n)?'mut':needs(n)?'bad':'ok'}">${state(n)}</span>`
const btn=(n,label)=>`<button class="link" onclick="exam113.open(${n})">${label}</button>`
function dashboard(){
 app.innerHTML=`<section class="exam">
 <div class="row title"><div class="pageName"><small>GSAT　／　113</small><h1>自然錯題本</h1></div><button class="btn" onclick="exam113.start('20 分鐘')">20 分鐘重練 · 6 題 ↗</button></div>
 <div class="eSummary"><div class="eScore"><small>原卷估分　／　128</small><div>${score}<em>約 11 級分</em></div>
 <p>選擇 ${choice}／96　非選估 ${free}／32</p>
 <small>113 年自然 11 級分從 80.4 分起。非選若少 1 分，會落在 10 級分。距 12 級分約 7.7 分。</small></div>
 <div><h3>第一部分 <small>每科 9 題，滿分 18</small></h3>
 ${['B','C','P','E'].map((s,i)=>{const v=sum(nums.slice(i*9,i*9+9));return `<button class="eBar" onclick="exam113.start('${subjects[s]}')"><span>${subjects[s]}</span><span><i style="width:${100*v/18}%"></i></span><b>${v}</b>↗</button>`}).join('')}</div></div>
 <div class="eFocus">
 <div><h3>01　多選最後一個選項</h3>12 題都多選一個、漏選一個，每題拿 0.4 分。最後兩個選項各找一句證據，再決定取捨。${btn(7,'練第 7 題')}</div>
 <div><h3>02　先圈出題目問的範圍</h3>第 6 題算對了單股，還差互補股。第 30 題先圈「最不可能」，第 40 題先畫水流方向。${btn(6,'練第 6 題')}</div>
 <div><h3>03　補強地科與電磁感應</h3>地科先算溫度和露點的差距。物理前 9 題有 8 題全對，集中補 44～46 題的磁通量與方向。${btn(34,'練第 34 題')}</div></div>
 <details class="eGrade"><summary>逐題批改與估分依據　·　56 題</summary>
 <p>以黑筆原答計分。選擇共 28 題全對，8 題單選錯，12 題多選各錯兩個選項。第壹部分 49.2／72，第貳部分選擇 11.6／24。</p>
 <div class="eAnswers">${nums.filter(mc).map(n=>`<div class="${pts(n)<2?'bad':''}"><small>${pad(n)}</small> ${original[n-1]} ${pts(n)<2?'→ '+correct[n-1]:'✓'}</div>`).join('')}</div>
 <h3>非選逐題估分　<small>點題號查看原筆跡和說明</small></h3>
 ${written.map(n=>`<button class="eGradeRow" onclick="exam113.review(${n})"><b>${pad(n)}　${pts(n)}／4</b><span>${topics[n][3]}</span>↗</button>`).join('')}
 <p>估分依卷面可辨識內容判斷，實際給分可能不同。第 43 題的時間門檻、第 46 題的圖形與第 51 題的配平過程都有判讀空間。若非選為 19～22 分，總分為 79.8～82.8，落在 10～11 級分。</p>
 <p>大考中心　<a target="_blank" rel="noopener" href="https://www.ceec.edu.tw/files/file_pool/1/0o051420394003729671/06-113學測自然答案.pdf">選擇題答案</a>　<a target="_blank" rel="noopener" href="https://www.ceec.edu.tw/xcepaper/cont?sid=0O106477240003759624&sq=&xsmsid=0J066588036013658199">非選評分原則</a>　<a target="_blank" rel="noopener" href="https://www.ceec.edu.tw/files/file_pool/1/0o058386657632830147/113學年度學科能力測驗考試成績相關統計資料說明會.pdf#page=3">級距</a></p></details>
 <div class="row title eIndex"><h2>原卷重練</h2><small>20 題選擇失分 · 6 題非選補強　／　已練 ${missed.filter(last).length} 題</small></div>
 <div id="eList"></div><p class="mut">重練紀錄存在這台裝置的瀏覽器，與原本 81 題分開統計。確定答對後，隔 1、3、7 天複習。</p></section>`
 list()
}
function list(){
 const ns=rows()
 $('#eList').innerHTML=`<div class="eTools">${Object.keys(filters).map(k=>`<button class="chip ${k===selected?'on':''}" aria-pressed="${k===selected}" onclick="exam113.filter('${k}')">${k}</button>`).join('')}</div>
 ${ns.length?ns.map(n=>`<button class="eItem" onclick="exam113.open(${n})"><span>${pad(n)}</span>${tag({s:topics[n][0]})}<span>${topics[n][1]}<small>${mc(n)?correct[n-1].length===1?'單選':'多選':'非選'} · ${topics[n][2]}　${last(n)?'已練 '+logs[n].length+' 次':''}</small></span>${stat(n)}<span>↗</span></button>`).join(''):'<p>今天已複習完畢，仍可從全部題目重練。</p>'}`
}
function start(k){selected=k;open(rows()[0])}
function open(n){
 series=rows()
 if(!series.includes(n))series=[n]
 pos=series.indexOf(n);reset()
}
function reset(){answer='';conf='';revealed=false;mark=null;render();window.scrollTo(0,0)}
function review(n){series=[n];pos=0;answer='';conf='';revealed=true;mark=null;render();window.scrollTo(0,0)}
function record(ok){
 const n=series[pos],prev=last(n)
 const streak=ok&&conf==='確定'?Math.min((prev?.streak||0)+1,3):0
 mark={ok,answer,conf,streak,due:day()+[0,1,3,7][streak],date:day()}
 ;(logs[n]??=[]).push(mark);put()
}
function submit(){
 const n=series[pos]
 if(!conf||(mc(n)&&answer.length!==correct[n-1].length)||revealed)return
 if(mc(n))record(answer===correct[n-1])
 revealed=true;render();$('#eFeedback').scrollIntoView({block:'nearest'})
}
function pick(c){
 const b=correct[series[pos]-1]
 if(revealed)return
 answer=b.length===1?c:answer.includes(c)?answer.replace(c,''):[...answer,c].sort().join('')
 sync()
}
function sync(){
 document.querySelectorAll('[data-eopt]').forEach(el=>el.setAttribute('aria-pressed',String(answer.includes(el.dataset.eopt))))
 document.querySelectorAll('[data-econf]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.econf===conf)))
 const n=series[pos],len=correct[n-1].length
 $('#eSend').disabled=!conf||(mc(n)&&answer.length!==len)
 if(mc(n))$('#eCount').textContent=len===1?'單選':'應選 '+len+' 項，已選 '+answer.length+' 項'
}
function compare(n,a){
 const b=correct[n-1]
 const diff=(x,y)=>[...x].filter(c=>!y.includes(c)).join('')
 return a!==b&&b.length>1?`<p class="eDiff"><span class="bad">多選 ${diff(a,b)}</span><span class="ok">漏選 ${diff(b,a)}</span></p>`:''
}
function render(){
 const n=series[pos],a=original[n-1],b=correct[n-1],is=mc(n),[s,title,type,why,model]=topics[n]
 const next=pos+1<series.length
 app.innerHTML=`<section class="exam ePractice">
 <div class="row"><button class="link" onclick="exam113.back()">← 113 自然錯題本</button><small>${pos+1} ／ ${series.length}</small></div>
 <h2>第 ${n} 題　${tag({s})}　${revealed?title:is?b.length===1?'單選題':'多選題':'非選擇題'}</h2>
 <div class="ePaper"><button class="eImg" aria-label="放大第 ${n} 題" onclick="photo('gsat113/${n}.png','第 ${n} 題')"><img src="gsat113/${n}.png" alt="113 學測自然第 ${n} 題原卷與題組資料"></button>
 <div class="eSide">${!revealed?`${is?`<h3 id="eCount"></h3><div class="ePick">${[...'ABCDE'].map(c=>`<button data-eopt="${c}" onclick="exam113.pick('${c}')">${c}</button>`).join('')}</div>`:`<h3>先寫下答案</h3><textarea rows="5" id="eText" placeholder="可在紙上作答，或在這裡寫下推理和算式。" aria-label="非選答案"></textarea>`}
 <h3>這題有把握嗎？</h3><div class="ePick">${['確定','不確定','猜'].map(c=>`<button data-econf="${c}" onclick="exam113.conf('${c}')">${c}</button>`).join('')}</div>
 <button id="eSend" class="btn" onclick="exam113.submit()">${is?'送出答案':'對照給分要點'}</button>
 <button class="link" onclick="exam113.peek()">只看訂正，不計入重練</button>`:
 `<div id="eFeedback">
 ${is?`<h3 class="${mark?.ok?'ok':''}">${mark?'本次 '+answer+'　'+pts(n,answer)+'／2 分':'原卷訂正'}</h3>
 ${mark&&answer!==a?compare(n,answer):''}<b>原答 ${a}　→　正解 ${b}</b>${compare(n,a)}
 <p>${why}</p>`:`<h3>原卷估分　${pts(n)}／4</h3><p>${why}</p>
 <button class="link" onclick="photo('gsat113/ink${n}.png','第 ${n} 題手寫原答')">看原筆跡 ↗</button>
 ${answer?`<p class="eModel">本次作答　${esc(answer)}</p>`:''}
 <h3>給分要點</h3><p class="eModel">${model}</p>
 ${conf&&!mark?'<div class="ePick"><button onclick="exam113.self(false)">還要練</button><button onclick="exam113.self(true)">完整答對</button></div>':''}`}
 ${mark?`<small>${mark.streak?'已記錄，'+(mark.due-day())+' 天後複習。':'已記錄，保留在待複習。'}</small>`:''}
 </div><button class="btn" onclick="exam113.next()">${next?'下一題 →':'回到錯題本'}</button><button class="link" onclick="exam113.reset()">再練一次</button>`}
 </div></div></section>`
 if(!revealed){sync();if(!is)$('#eText').oninput=e=>answer=e.target.value}
}
function back(){dashboard();$('.eIndex').scrollIntoView({block:'start'})}
return {dashboard,open,review,start,pick,conf:c=>{conf=c;sync()},submit,reset,back,
filter:k=>{selected=k;list()},self:ok=>{if(!mark){record(ok);render()}},
peek:()=>{conf='';revealed=true;render();$('#eFeedback').scrollIntoView({block:'nearest'})},
next:()=>{if(pos+1<series.length){pos++;reset()}else back()}}
})()
