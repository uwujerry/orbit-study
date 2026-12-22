function atlasFigure(i){
 const line=(x,y,a,b)=>`<path d="M${x} ${y} L${a} ${b}" stroke="currentColor" fill="none"/>`
 const text=(x,y,s)=>`<text text-anchor="middle" x="${x}" y="${y}" fill="currentColor">${s}</text>`
 let art,cap
 if(i===25){
  cap='理想半日潮｜從滿潮開始計時'
  const wave=Array.from({length:241},(_,j)=>(j?'L':'M')+(48+j*2.2)+' '+(114-57*Math.cos(Math.PI*j/120))).join('')
  art=`<path d="${wave}V179H48Z" fill="var(--tint)"/><path d="${wave}" fill="none" stroke="var(--primary)" stroke-width="3"/>
    ${line(26,114,598,114)}${[0,1,2].map((n)=>{const x=48+n*264,y=n===1?171:57;return `<path d="M${x} ${y}V190" stroke="currentColor" stroke-dasharray="3 5"/><circle cx="${x}" cy="${y}" r="6" fill="var(--primary)"/>${text(x,y-19,n===1?'乾潮':'滿潮')}${text(n===2?554:x,216,['0','約 6 時 12 分','12 時 25 分'][n])}`}).join('')}${text(127,146,'退潮')}${text(495,146,'漲潮')}`
 }else if(i===24){
  cap='沿岸湧升流｜表水離岸，深處冷水上湧'
  art=`<path d="M12 84H606V205H12Z" fill="var(--tint)"/>
  <path d="M12 71L65 25L108 55L127 46L168 84L235 196L319 206H12Z" fill="var(--bg)" stroke="currentColor"/>
  <path d="M163 84H606" stroke="currentColor"/>
  <g fill="none" stroke="var(--primary)" stroke-width="4"><path d="M222 58H547l-18 -10m18 10l-18 10M555 184H340Q274 184 236 103l-1 21m1-21l17 11M282 103H523l-16 -9m16 9l-16 9"/></g>
  ${text(80,107,'陸地')}${text(376,39,'表水往外海移動')}${text(443,155,'低溫、營養鹽豐富')}`
 }else if(i===22){
  cap='密度剖面示意｜橫軸向右密度增加，縱軸向下深度增加'
  art=[0,1,2].map(j=>`<g transform="translate(${j*205} 0)">${text(103,31,['穩定','等密度','不穩定'][j])}<path d="M28 188V54H179" stroke="currentColor" fill="none"/><path d="M${[49,101,154][j]} 55 L${[154,101,49][j]} 181" stroke="var(--primary)" stroke-width="4"/>${text(104,214,['上輕下重','上下相同','上重下輕'][j])}</g>`).join('')
 }else if(i===23){
  cap='波浪淺化示意｜由左向右傳，碎波前波長縮短、波高通常增加'
  const pts=Array.from({length:551},(_,j)=>[j+32,70-(12+27*(j/550)**3)*Math.sin(j*.032+j*j*.000057)])
  art=`<path d="M${pts.join(' L')}L582 122L32 196Z" fill="var(--tint)" stroke="var(--primary)" stroke-width="2"/>${text(91,136,'深水')}${text(510,119,'淺水')}${text(373,189,'海床逐漸抬升')}`
 }else return ''
 return `<figure class="atDiagram"><svg role="img" aria-label="${cap}" viewBox="0 0 624 240" style="font-size:22px;width:100%">${art}</svg><figcaption>${cap}</figcaption></figure>`
}
