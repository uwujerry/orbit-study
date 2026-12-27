// An original page can belong to more than one subject.
const volumes = Array.from({ length: 34 }, (_, i) => i + 1)
const shelfPages = Object.fromEntries(
  [...'PCBE'].map(s => [s, volumes.filter(p => p === 2 ? s === 'P' : Q.some(q => q.p === p && q.s === s))])
)

function topics(p, s = '') {
  const list = Q.filter(q => q.p === p && (!s || s === q.s))
  return [...new Set(list.map(q => q.t))].join('、') || '都卜勒效應補充'
}

const LIB_CX = 630

function libTiers() {
  const atlasChapters = (typeof atlasData !== 'undefined' && Array.isArray(atlasData.items))
    ? atlasData.items.slice(4).map((it, offset) => {
        const idx = offset + 4
        const unitName = atlasData.units?.[it.unit - 1] || '地科'
        return {
          kind: 'atlas',
          tierId: 'A',
          roman: 'I',
          idx,
          code: 'CH.' + pad(offset + 1),
          badge: pad(offset + 1),
          title: it.title,
          unit: unitName,
          ps: it.ps || '',
          sub: `${unitName}${it.ps ? ' · ' + it.ps : ''}`
        }
      })
    : []

  const noteEntries = (s, roman) => shelfPages[s].map(p => ({
    kind: 'note',
    tierId: s,
    roman,
    s,
    p,
    code: 'P.' + pad(p),
    badge: pad(p),
    title: topics(p, s),
    sub: `${subjects[s]} · 原筆記第 ${pad(p)} 頁`
  }))

  return [
    { id: 'A', roman: 'I', en: 'ATLAS', name: '地科筆記', unitLabel: `${pad(atlasChapters.length)} 篇`, desc: `${atlasChapters.length} 篇講義章節 · 點書背閱讀`, items: atlasChapters },
    { id: 'P', roman: 'II', en: 'PHYSICA', name: '物理', unitLabel: `${pad(shelfPages.P.length)} 頁`, desc: `${shelfPages.P.length} 頁手寫原筆記 · 點書背翻閱`, items: noteEntries('P', 'II') },
    { id: 'C', roman: 'III', en: 'CHEMIA', name: '化學', unitLabel: `${pad(shelfPages.C.length)} 頁`, desc: `${shelfPages.C.length} 頁手寫原筆記 · 點書背翻閱`, items: noteEntries('C', 'III') },
    { id: 'B', roman: 'IV', en: 'BIOLOGIA', name: '生物筆記', unitLabel: `${biology.units.length} 單元`, desc: `單元筆記與 ${shelfPages.B.length} 頁手寫原筆記`, items: [...biology.catalog(), ...noteEntries('B', 'IV')] },
    { id: 'E', roman: 'V', en: 'TERRA', name: '地科原頁', unitLabel: `${pad(shelfPages.E.length)} 頁`, desc: `${shelfPages.E.length} 頁手寫原筆記 · 點書背翻閱`, items: noteEntries('E', 'V') }
  ]
}

let libMetaMap = new Map()

function libPt(rx, ry, cy, a, dy = 0) {
  return [LIB_CX + rx * Math.cos(a), cy + ry * Math.sin(a) + dy]
}

function libArc(rx, ry, cy, a0, a1, dy = 0) {
  const [x0, y0] = libPt(rx, ry, cy, a0, dy)
  const [x1, y1] = libPt(rx, ry, cy, a1, dy)
  const large = Math.abs(a1 - a0) > Math.PI ? 1 : 0
  const sweep = a1 >= a0 ? 1 : 0
  return `M${x0.toFixed(2)} ${y0.toFixed(2)} A${rx} ${ry} 0 ${large} ${sweep} ${x1.toFixed(2)} ${y1.toFixed(2)}`
}

function libRibbon(rx, ry, cy, a0, a1, dyTop, dyBot) {
  const [x0t, y0t] = libPt(rx, ry, cy, a0, dyTop)
  const [x1t, y1t] = libPt(rx, ry, cy, a1, dyTop)
  const [x1b, y1b] = libPt(rx, ry, cy, a1, dyBot)
  const [x0b, y0b] = libPt(rx, ry, cy, a0, dyBot)
  const large = Math.abs(a1 - a0) > Math.PI ? 1 : 0
  return `M${x0t.toFixed(2)} ${y0t.toFixed(2)} A${rx} ${ry} 0 ${large} 1 ${x1t.toFixed(2)} ${y1t.toFixed(2)} L${x1b.toFixed(2)} ${y1b.toFixed(2)} A${rx} ${ry} 0 ${large} 0 ${x0b.toFixed(2)} ${y0b.toFixed(2)}Z`
}

function libSeed(s) {
  let n = s
  return () => ((n = (n * 16807) % 2147483647) / 2147483647)
}

function libPerson(x, y, s = 1, flip = false) {
  return `<g class="libWalker" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${flip ? -s : s} ${s})" pointer-events="none" aria-hidden="true">
    <circle cx="0" cy="-12.2" r="1.55" fill="var(--lib-highlight)"/>
    <path d="M-2.2 -9.8 Q0 -10.4 2.2 -9.8 L3.1 -2.2 Q0 -1.2 -3.1 -2.2Z" fill="#14131c" stroke="var(--lib-accent)" stroke-width=".65"/>
    <path class="feet" d="M-1.2 -2.2V0M1.2 -2.2V0" stroke="var(--lib-highlight)" stroke-width=".75"/>
  </g>`
}

function telescope() {
  return `<g class="libDais" role="button" tabindex="0" transform="translate(${LIB_CX} 577) scale(1.1)"><title></title><ellipse rx="97" ry="100" cy="-90" fill="transparent"/>
    <path d="M-168 0V22 A168 74 0 0 0 168 22 V0Z" fill="var(--lib-ped-side,#2936b9)" stroke="var(--lib-ped-side-stroke,#5362e7)"/>
    <path id="lib-daisArc" fill="none" d="M-168 15 A168 74 0 0 0 168 15"/>
    <text class="daisInscription" text-anchor="middle"><textPath href="#lib-daisArc" startOffset="50%">ORBIT · BIBLIOTHECA</textPath></text>
    <ellipse rx="168" ry="74" fill="var(--lib-ped-top,#303ed0)" stroke="var(--lib-ped-top-stroke,#6372ed)"/>
    ${[61,93,115,139,156].map((r,i)=>`<ellipse rx="${r}" ry="${r*.44}" fill="none" stroke="var(--lib-ped-ink,#f6f2e9)" stroke-width=".6" opacity=".55"/>`).join('')}
    <g transform="scale(1 .44)" fill="var(--lib-ped-ink,#f5f2ec)">${Array.from({length:108},(_,i)=>{
      const a=i*2.4, r=[93,115,139,156][i%4]
      return `<circle cx="${r*Math.cos(a)}" cy="${r*Math.sin(a)}" r="${i%3+1}"/>`
    }).join('')}</g>
    <ellipse rx="43" ry="19" fill="#efede5"/>
    <g pointer-events="none">
      <ellipse rx="42" ry="16" fill="#16151f" stroke="url(#lib-whiteRim)" stroke-width="1.4"/>
      <path d="M-32 0Q-4 -10 -4 -31H4Q4 -10 32 0Q0 14 -32 0Z" fill="#121118" stroke="var(--lib-accent)" stroke-width="1.1"/>
      <g class="armillary" transform="translate(0 -82)">
        <g transform="rotate(-22)">
          <circle r="69" fill=" #19191f" stroke="url(#lib-whiteRim)" stroke-width="1.8"/>
          <circle r="63" fill="none" stroke="var(--lib-accent)" stroke-width=".85" opacity=".7"/>
          <g class="armillaryRing" fill="none" stroke="var(--lib-accent)">
            <ellipse rx="28" ry="63" stroke-width=".95" opacity=".82"/>
            <ellipse rx="53" ry="63" stroke-width=".8" opacity=".62"/>
            <ellipse rx="63" ry="17" stroke-width="1"/>
            <ellipse rx="63" ry="34" transform="rotate(24)" stroke-width=".85" opacity=".78"/>
            <path d="M0 -84V84M-78 0H78" stroke-width=".85" opacity=".65"/>
            <ellipse rx="86" ry="24" transform="rotate(-15)" stroke="url(#lib-blueGrad)" stroke-width="2.7"/>
          </g>
          <circle r="6" fill="var(--lib-orb-core,#3447e2)" stroke="#0c0c11" stroke-width="1"/>
          <circle cx="71" cy="-30" r="4.6" fill="url(#lib-blueGrad)"/>
          <circle cx="-57" cy="24" r="3" fill="var(--lib-highlight,#efebe4)"/>
          <circle cy="-84" r="3.6" fill="var(--lib-highlight)"/>
          <circle cy="84" r="2.8" fill="var(--lib-accent)"/>
        </g>
      </g>
    </g>
  </g>`
}

function dome() {
  const tiers = libTiers()
  libMetaMap = new Map()

  const touch = orbitTouch.matches
  const rnd = libSeed(2026)
  const tierGeom = tiers.map((t, i) => ({
    t,
    i,
    rx: 760 - i * 96,
    ry: 340 - i * 44,
    cy: 384 + i * 42,
    aL: Math.PI,
    aR: 2 * Math.PI - 0.46 + i * 0.012
  }))

  const wall = tierGeom.map(({rx,cy},i) => {
    const x = LIB_CX - rx
    const w = i === 4 ? 0 : 96
    return `<rect x="${x}" y="${cy}" width="${w}" height="${640-cy}" fill="url(#orbitBrick)" mask="url(#wallFade)"/>`
  }).join('')
  let fgOrbits = ''
  let rows = ''

  for (const g of tierGeom) {
    const { t, i, rx, ry, cy, aL, aR } = g
    const isBlueTier = i === 3

    // Foreground orbital continuation from right edge clockwise through bottom to left edge
    const fgStart = aR
    const fgEnd = aL + Math.PI * 2
    fgOrbits += `<path d="${libArc(rx, ry, cy, fgStart, fgEnd)}" fill="none" stroke="var(--lib-accent)" stroke-width=".95" opacity="${(0.48 + i * 0.05).toFixed(2)}"/>`
    fgOrbits += `<path d="${libArc(rx - 10, ry - 5, cy, fgStart + 0.04, fgEnd - 0.06)}" fill="none" stroke="var(--txt)" stroke-width=".6" stroke-dasharray="1.3 6.5" opacity=".25"/>`

    // Spread the planets around the full ellipse, including its hidden back arc.
    const beadCount = touch ? 11 + (4 - i) : 18 + (4 - i) * 2
    for (let k = 0; k < beadCount; k++) {
      const ang = fgStart + ((k + rnd() * .85) / beadCount) * 2 * Math.PI
      const [bx, by] = libPt(rx, ry, cy, ang)
      const br = k % 9 === 0 ? 4.1 : 1.25 + rnd() * 1.45
      fgOrbits += `<circle class="orbitDot" data-row="${i}" data-angle="${ang}" opacity="${ang > fgEnd ? 0 : 1}" cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="${br.toFixed(2)}" fill="${k % 9 === 0 ? 'var(--lib-dot-hi,#596fff)' : 'var(--lib-dot,#394ad9)'}" stroke="var(--lib-dot-rim,#dcdfff)" stroke-width=".34"/>`
    }

    // Built gallery ribbons
    const niche = libRibbon(rx, ry, cy, aL, aR, -38, 0)
    const prev = tierGeom[i - 1]
    const slab = prev
      ? libArc(prev.rx,prev.ry,prev.cy,prev.aL,prev.aR) + libArc(rx,ry,cy,aR,aL,-38).replace('M','L') + 'Z'
      : libRibbon(rx,ry,cy,aL,aR,-56,-38)
    const floor = libRibbon(rx, ry, cy, aL, aR, 0, 0.6)

    // Dense rhythmic woodcut filler spines + interactive clickable spines
    const itemList = t.items
    const spanStart = Math.max(aL + 0.16, 2 * Math.PI - Math.acos((16 - LIB_CX) / rx > -1 ? (16 - LIB_CX) / rx : -1))
    const spanEnd = aR - 0.09
    const slotStep = itemList.length > 1 ? (spanEnd - spanStart) / itemList.length : 0

    let filler = ''
    // Fill left edge and right edge and gaps with woodcut books
    const fillStep = touch ? .021 : Math.max(0.011, 0.016 - (4 - i) * 0.001)
    for (let fa = aL + 0.02; fa < aR - 0.018; fa += fillStep) {
      const [fx, fy] = libPt(rx, ry, cy, fa)
      const fw = Math.max(3.2, 6.2 * Math.max(0.55, Math.abs(Math.sin(fa))))
      const fh = 19 + rnd() * 14
      filler += `M${(fx-fw/2).toFixed(1)} ${fy.toFixed(1)}v-${fh.toFixed(1)}h${fw.toFixed(1)}v${fh.toFixed(1)}`
    }

    let interactive = ''
    itemList.forEach((item, idx) => {
      const ang = itemList.length === 1 ? (spanStart + spanEnd) / 2 : spanStart + slotStep * (idx + 0.5)
      const [bx, by] = libPt(rx, ry, cy, ang)
      const key = `${t.id}:${idx}`
      libMetaMap.set(key, { ...item, tier: t })

      const w = i === 0 ? 11.5 : 15
      const h = (i === 0 ? 28 : 30) + rnd() * 6
      const ivory = (idx + i) % 3 === 0
      const hitW = Math.max(w + 4, slotStep * rx * 0.68 * Math.abs(Math.sin(ang)) + 10)
      const aria = `${t.roman} ${t.name}，${item.code}，${item.title}`
      const action = `peek(this,'${key}',true)`

      interactive += `<g class="volume${ivory ? ' ivory' : ''}" transform="translate(${bx.toFixed(1)} ${by.toFixed(1)})" role="button" tabindex="0" aria-label="${escAttr(aria)}"
        onclick="${action}" onkeydown="if(event.key===' '||event.key==='Enter'){event.preventDefault();${action}}"
        onpointerenter="if(event.pointerType!=='touch')peek(this,'${key}')" onpointerleave="leaveBook()" onfocus="if(this.matches(':focus-visible'))peek(this,'${key}')" onblur="leaveBook()">
        <g class="spine">
          <rect x="${(-w / 2).toFixed(1)}" y="${(-h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}"/>
          <path d="M${(-w / 2 + 1).toFixed(1)} ${(-h + 4.5).toFixed(1)}H${(w / 2 - 1).toFixed(1)}M${(-w / 2 + 1).toFixed(1)} ${(-4.5).toFixed(1)}H${(w / 2 - 1).toFixed(1)}" fill="none" stroke-width=".7"/>
          ${i > 0 ? `<text x="0" y="${(-h / 2 + 3.2).toFixed(1)}" text-anchor="middle">${item.badge}</text>` : ''}
        </g>
        <rect class="volHit" x="${(-Math.min(26, hitW) / 2).toFixed(1)}" y="${(-h - 6).toFixed(1)}" width="${Math.min(26, hitW).toFixed(1)}" height="${(h + 10).toFixed(1)}" fill="transparent"/>
      </g>`
    })

    // Minimalist architectural human silhouettes for monumental scale
    let people = ''
    if (i === 2) {
      const [p1x, p1y] = libPt(rx, ry, cy, Math.PI * 1.29, -38)
      people += libPerson(p1x, p1y, 0.92)
    } else if (i === 3) {
      const [p2x, p2y] = libPt(rx, ry, cy, Math.PI * 1.46, -38)
      const [p3x, p3y] = libPt(rx, ry, cy, Math.PI * 1.71, -38)
      people += libPerson(p2x, p2y, 1.0, true) + libPerson(p3x, p3y, 0.95)
    } else if (i === 4) {
      const [p4x, p4y] = libPt(rx, ry, cy, Math.PI * 1.33, -38)
      const [p5x, p5y] = libPt(rx, ry, cy, Math.PI * 1.58, -38)
      people += libPerson(p4x, p4y, 1.05) + libPerson(p5x, p5y, 1.02, true)
    }


    rows += `<g class="tier${isBlueTier ? ' tierBlue' : ''}" style="--i:${i}" data-rx="${rx}" data-ry="${ry}" data-cy="${cy}" data-edge="${aR}">
      <path class="shelfGap" d="${niche}" fill="var(--lib-niche)" stroke="none" stroke-width=".8"/>
      <path class="slabClick" role="button" tabindex="0" aria-label="開啟${t.name}書目" onkeydown="if(event.key===' '||event.key==='Enter'){event.preventDefault();openCatalog('${t.id}')}" d="${slab}" fill="${isBlueTier ? 'url(#lib-blueGrad)' : 'var(--lib-slab)'}" stroke="${isBlueTier ? '#0c0c11' : 'none'}" stroke-width="1" onclick="openCatalog('${t.id}')"/>
      <path d="${floor}" fill="${'#19191e'}" stroke="none" stroke-width=".65" pointer-events="none"/>
      <path d="${filler}" pointer-events="none" fill="none" stroke="#aaa9b0" stroke-width=".55" opacity=".8"/>
      ${interactive}
      ${people}
    </g>`
  }

  return `<svg class="hall" viewBox="0 0 1440 770" preserveAspectRatio="none" role="group" aria-label="環形圖書館">
    <defs>
      <pattern id="orbitBrick" width="22" height="10" patternUnits="userSpaceOnUse">
        <rect width="22" height="10" fill="#17171c"/>
        <path d="M0 0H22M0 5H22M0 0V5M11 5V10" stroke="#454550" stroke-width=".58"/>
      </pattern>
      <linearGradient id="wallLight" x2="0" y2="1">
        <stop stop-color="white"/><stop offset="1" stop-color="black"/>
      </linearGradient>
      <mask id="wallFade"><rect x="-150" y="375" width="450" height="265" fill="url(#wallLight)"/></mask>
      <linearGradient id="lib-blueGrad"><stop stop-color="var(--lib-grad-a,#2839c9)"/><stop offset="1" stop-color="var(--lib-grad-b,#3544d7)"/></linearGradient>
      <linearGradient id="lib-whiteRim"><stop stop-color="#efebe4"/><stop offset="1" stop-color="#cccad3"/></linearGradient>
    </defs>
    ${wall}
    ${fgOrbits}
    ${rows}
    ${telescope()}
  </svg>`
}

function escAttr(str) {
  return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
}

let shelfCloseTimer
function leaveBook() {
  if ($('#bookLabel')?.dataset.pinned) return
  clearTimeout(shelfCloseTimer)
  shelfCloseTimer = setTimeout(unpeek, 260)
}
function peek(el, key, pin = false) {
  const lab = $('#bookLabel')
  const item = libMetaMap.get(key)
  if (!lab || !item || (lab.dataset.pinned && !pin)) return
  if (pin) lab.dataset.pinned = 'yes'
  clearTimeout(shelfCloseTimer)
  if (!lab.hidden && lab.dataset.book === key) return
  const tier = item.tier
  const entries = tier.items.filter(it => !item.unit || it.unit === item.unit)
  const active = entries.findIndex(it => it.code === item.code)
  lab.dataset.book = key
  const box = el.querySelector('.volHit').getBoundingClientRect()
  const parent = lab.parentElement.getBoundingClientRect()
  lab.innerHTML = `<div class="tipTitle">${esc(item.unit || tier.name)}<button aria-label="關閉單元" onclick="unpeek()">×</button></div>
    <div class="tipList">${entries.map((it,i)=>`<button aria-current="${active===i}" type="button"><small>${it.badge}</small>${esc(it.title)}</button>`).join('')}</div>`
  lab.querySelectorAll('.tipList button').forEach((button,i)=>{
    const it = entries[i]
    button.onclick = () => {
      unpeek()
      openCatalogItem(it.kind, it.idx ?? it.p, it.s)
    }
  })
  lab.hidden = false
  const list = lab.querySelector('.tipList')
  const down = innerHeight - box.bottom - 8
  const up = box.top - 68
  const above = down < lab.offsetHeight && up > down
  list.style.maxHeight = Math.min(270,Math.max(50,(above ? up : down) - lab.querySelector('.tipTitle').offsetHeight - 4))+'px'
  list.scrollTop = list.children[active].offsetTop - list.offsetTop - list.clientHeight / 3
  lab.style.left = Math.min(parent.width - lab.offsetWidth - 8, Math.max(8, box.left-parent.left+box.width/2-lab.offsetWidth/2))+'px'
  const below = box.bottom - parent.top
  lab.style.top = (above ? box.top-parent.top-lab.offsetHeight : below)+'px'
}
function unpeek() {
  clearTimeout(shelfCloseTimer)
  const lab = $('#bookLabel')
  if (lab) {
    lab.hidden = true
    delete lab.dataset.pinned
  }
}

function ensureCatalogDialog() {
  let dlg = document.querySelector('#libCatalog')
  if (dlg) return dlg
  dlg = document.createElement('dialog')
  dlg.id = 'libCatalog'
  dlg.setAttribute('aria-labelledby', 'libCatTitle')
  dlg.addEventListener('click', e => {
    if (e.target === dlg) dlg.close()
  })
  document.body.appendChild(dlg)
  return dlg
}

function openCatalog(tierId = 'ALL') {
  unpeek()
  const dlg = ensureCatalogDialog()
  const tiers = libTiers()
  const tabs = [{ id: 'ALL', label: '全部' }, ...tiers.map(t => ({ id: t.id, label: t.name }))]
  const activeTier = tiers.find(t => t.id === tierId)
  const visibleTiers = activeTier ? [activeTier] : tiers

  const rowsHtml = visibleTiers.map(t => `
    <section class="catGroup">
      <h3><span><em>${t.roman}</em>　${t.name}</span><small>${t.en} · ${t.unitLabel}</small></h3>
      <div class="catRows">
        ${t.items.map(it => {
          const action = it.kind === 'bio' ? `openCatalogItem('bio',${it.idx})` : it.kind === 'atlas'
            ? `openCatalogItem('atlas',${it.idx})`
            : `openCatalogItem('note',${it.p},'${it.s}')`
          const right = it.kind === 'bio' ? it.sub : it.kind === 'atlas' ? (it.ps || it.unit) : `第 ${pad(it.p)} 頁`
          return `<button type="button" class="catRow" onclick="${action}">
            <span class="catCode">${it.code}</span>
            <span class="catTitle">${esc(it.title)}</span>
            <span class="catSub">${esc(right)}</span>
          </button>`
        }).join('')}
      </div>
    </section>
  `).join('')

  dlg.innerHTML = `
    <div class="catHead">
      <div>
        <small class="caps">CATALOGUS · 書目</small>
        <h2 id="libCatTitle">${activeTier ? `${activeTier.roman} · ${activeTier.name}` : '全館書目總覽'}</h2>
      </div>
      <button type="button" class="square" aria-label="關閉書目" onclick="document.querySelector('#libCatalog').close()">${icon('close')}</button>
    </div>
    <div class="catTabs" role="tablist">
      ${tabs.map(tab => `<button type="button" role="tab" aria-selected="${tab.id === tierId}" class="${tab.id === tierId ? 'on' : ''}" onclick="openCatalog('${tab.id}')">${tab.label}</button>`).join('')}
    </div>
    <div class="catBody">${rowsHtml}</div>
  `
  if (!dlg.open) dlg.showModal()
  dlg.querySelector('.catBody').scrollTop = 0
}

function openCatalogItem(kind, num, s = '') {
  const dlg = document.querySelector('#libCatalog')
  if (dlg && dlg.open) dlg.close()
  if (kind === 'bio') {
    location.hash = num ? '#bio/unit/' + num : '#bio'
  } else if (kind === 'atlas') {
    location.hash = '#earth/' + num
  } else {
    readBook(num, s)
  }
}

// The shelves stay fixed. Only the foreground arcs and gallery paths carry motion.
function galleryMotion(hall) {
  const rows = Array.from(hall.querySelectorAll('.tier'), row => {
    const { rx, ry, cy, edge } = row.dataset
    return { rx:+rx, ry:+ry, cy:+cy, edge:+edge }
  })
  const dots = Array.from(hall.querySelectorAll('.orbitDot'), node => {
    const index = +node.dataset.row
    const {rx, ry, cy, edge} = rows[index]
    const span = 3 * Math.PI - edge
    const start = +node.dataset.angle - edge
    const speed = .039 * Math.pow(760 / rx, 1.5)
    const x0 = node.cx.baseVal.value, y0 = node.cy.baseVal.value
    const shift = node.transform.baseVal.appendItem(hall.createSVGTransform())
    let alpha = -1
    return time => {
      const phase = (start + time * speed) % (2 * Math.PI)
      const visibility = Math.max(0, Math.min(1,phase * 16,(span-phase) * 16))
      if (alpha !== visibility) node.style.opacity = alpha = visibility
      if (!visibility) return
      const a = edge + phase
      shift.setTranslate(LIB_CX + rx * Math.cos(a) - x0, cy + ry * Math.sin(a) - y0)
    }
  })
  const walkers = Array.from(hall.querySelectorAll('.libWalker'), (node, i) => {
    const {rx,ry,cy} = node.closest('.tier').dataset
    const translate = node.transform.baseVal.getItem(0)
    const origin = 2 * Math.PI - Math.acos((translate.matrix.e - LIB_CX) / rx)
    const feet = node.querySelector('.feet')
    return time => {
      const swing = time * (.135 + i * .009)
      const a = origin + (i % 2 ? -1 : 1) * .18 * Math.sin(swing)
      const stride = Math.sin((a - origin) * rx * .53)
      const [x,y] = libPt(+rx,+ry,+cy,a,-40)
      translate.setTranslate(x, y - .48 * Math.abs(stride))
      feet.setAttribute('d', 'M-1 -2l' + (-stride*1.45) + ' 2M1 -2l' + (stride*1.45) + ' 2')
    }
  })
  const ring = hall.querySelector('.armillaryRing').transform.baseVal.appendItem(hall.createSVGTransform())
  let lastWalk = -1
  return time => {
    ring.setRotate(time * 10, 0, 0)
    dots.forEach(draw => draw(time))
    if (time - lastWalk < .06) return
    lastWalk = time
    walkers.forEach(draw => draw(time))
  }
}

function setupShelf(hall) {
  // Dark book outlines between the selectable spines share the nearest unit.
  hall.querySelectorAll('.shelfGap').forEach((gap, row) => {
    const books = [...gap.parentNode.querySelectorAll('.volume')]
    const coords = books.map(book => book.transform.baseVal.getItem(0).matrix)
    function selectNearby(e) {
      if (e.pointerType === 'touch' && e.type !== 'click') return
      const lab = $('#bookLabel')
      const pin = e.type === 'click'
      if (lab.dataset.pinned && !pin) return
      const point = new DOMPoint(e.clientX, e.clientY).matrixTransform(hall.getScreenCTM().inverse())
      let nearest = 0, distance = Infinity
      books.forEach((book, i) => {
        const {e:x, f:y} = coords[i]
        const d = Math.hypot(x-point.x, y-16-point.y)
        if (d < distance) { nearest = i; distance = d }
      })
      const key = 'APCBE'[row] + ':' + nearest
      if (pin || lab.hidden || lab.dataset.book !== key) peek(books[nearest], key, pin)
      clearTimeout(shelfCloseTimer)
      const rect = lab.getBoundingClientRect()
      if (e.clientX < rect.left + 10 || e.clientX > rect.right - 10) {
        const parent = lab.parentElement.getBoundingClientRect()
        lab.style.left = Math.max(6,Math.min(parent.width-rect.width-6,e.clientX-parent.left-rect.width/2))+'px'
      }
    }
    gap.addEventListener('pointermove', selectNearby)
    gap.addEventListener('click', selectNearby)
    gap.addEventListener('pointerleave', leaveBook)
  })
  const draw = galleryMotion(hall)
  let elapsed = 0
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const dial = hall.querySelector('.libDais')
  let paused = motion.matches, last = performance.now()
  let frame
  function toggleMotion(next) {
    paused = next
    dial.setAttribute('aria-label', paused ? '開始軌道與行人動畫' : '暫停軌道與行人動畫')
    dial.querySelector('title').textContent = dial.getAttribute('aria-label')
    hall.classList.toggle('paused', paused)
    syncPlayback()
  }
  // Do not keep requesting frames while reading, using a menu or on the small shelf.
  const label = hall.parentNode.querySelector('#bookLabel')
  const playback = new MutationObserver(syncPlayback)
  const size = new ResizeObserver(syncPlayback)
  function connect() {
    playback.observe(app, { childList: true })
    playback.observe(document.body, { attributes: true, subtree: true, attributeFilter: ['open'] })
    playback.observe(label, { attributes: true, attributeFilter: ['hidden'] })
    size.observe(hall)
    syncPlayback()
  }
  function syncPlayback() {
    cancelAnimationFrame(frame)
    if (!hall.isConnected) {
      playback.disconnect()
      size.disconnect()
      return
    }
    if (paused || !hall.clientWidth || document.querySelector('dialog[open]') ||
        (orbitTouch.matches && !label.hidden)) return
    last = performance.now()
    frame = requestAnimationFrame(tick)
  }
  draw(0)
  toggleMotion(paused)
  dial.addEventListener('click', () => toggleMotion(!paused))
  dial.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      toggleMotion(!paused)
    }
  })
  function tick(now) {
    if (!hall.isConnected) return
    frame = requestAnimationFrame(tick)
    if (now - last < 30) return
    const dt = Math.min(80, now - last)
    last = now
    elapsed += dt / 1000
    draw(elapsed)
  }
  return connect
}

// Build once off the live page. Reuse the original DOM, handlers and sky canvas.
let libraryView
function prepareLibrary() {
  if (libraryView) return libraryView
  const last = db.shelf
  const holder = document.createElement('div')
  holder.innerHTML = `<section class="library">
    <canvas id="sky" aria-hidden="true"></canvas>
    <div class="libTools" role="group" aria-label="圖書館工具">
      <button class="libNav" title="導覽選單" aria-label="導覽選單" aria-expanded="false" onclick="this.setAttribute('aria-expanded',this.getAttribute('aria-expanded')!=='true')"><svg viewBox="0 0 20 20" stroke="currentColor"><path d="M2 5H18 M2 10H14 M2 15H18"/></svg></button>
      <button title="學測地科筆記" aria-label="學測地科筆記" onclick="location.hash='#earth'">${icon("target")} 學測地科筆記</button>
      <button title="學測生物筆記" aria-label="學測生物筆記" onclick="location.hash='#bio'">${icon('book')} 學測生物筆記</button>
      <button title="書目總覽" aria-label="書目總覽" onclick="openCatalog('ALL')">${icon('book')} 書目總覽</button>
      <button title="全部縮圖" aria-label="全部縮圖" onclick="noteGrid();scrollTo(0,0)">${icon('grid')} 全部縮圖</button>
      <button id="continuePage" title="續讀" aria-label="續讀" onclick="resumeBook()" ${last ? '' : 'hidden'}>${icon('bookmark')} 續讀第 <span>${last?.p || 1}</span> 頁</button>
    </div>
    <div class="bookcase">${dome()}<div id="bookLabel" hidden onpointerenter="clearTimeout(shelfCloseTimer)" onpointerleave="leaveBook()" onfocusin="clearTimeout(shelfCloseTimer)" onfocusout="leaveBook()"></div></div>
    <div class="smallShelf">
      ${[...'PCBE'].map((s, i) => `
        <section>
          <h2><span><em>${['II', 'III', 'IV', 'V'][i]}</em>　${subjects[s]}</span> <small>${['PHYSICA', 'CHEMIA', 'BIOLOGIA', 'TERRA'][i]}</small></h2>
          <div class="shelfStrip">${shelfPages[s].map((p, j) => `<button aria-label="${subjects[s]}第 ${p} 頁，${topics(p, s)}" style="--h:${72 + ((p * 37 + j * 7) % 20)}px" onclick="openCatalog('${s}')">${pad(p)}</button>`).join('')}</div>
        </section>
      `).join('')}
    </div>
  </section>`
  holder.querySelector('.library').addEventListener('pointerdown', e => {
    if (!e.target.closest('.volume,.shelfGap,#bookLabel')) unpeek()
  })
  holder.querySelector('.library').onkeydown = e => {
    if (e.key === 'Escape') unpeek()
    if (e.key === 'ArrowDown' && e.target.closest('.volume')) {
      e.preventDefault()
      $('#bookLabel').dataset.pinned = 'yes'
      $('#bookLabel [aria-current=true]')?.focus()
    }
  }
  const root = holder.firstElementChild
  libraryView = { root, connect: setupShelf(root.querySelector('.hall')) }
  return libraryView
}

function notes() {
  const { root, connect } = prepareLibrary()
  const resume = root.querySelector('#continuePage')
  resume.hidden = !db.shelf
  resume.querySelector('span').textContent = db.shelf?.p || 1
  root.querySelector('.libNav').setAttribute('aria-expanded','false')
  app.replaceChildren(root)
  unpeek()
  connect()
  if (orbitTouch.matches) {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (root.isConnected) paperSky()
    }))
  } else paperSky()
}

function warmLibrary() {
  if (orbitTouch.matches && document.body.dataset.page === 'home' && !libraryView) prepareLibrary()
}
if (orbitTouch.matches && innerWidth >= 761) {
  if (window.requestIdleCallback) window.requestIdleCallback(warmLibrary, { timeout: 1800 })
  else setTimeout(warmLibrary, 650)

}

function resumeBook() { readBook(db.shelf.p, db.shelf.s) }
let bookSet = '', pageNo = 1, dragFrom = null

function readBook(p, s = '') {
  unpeek()
  bookSet = s; pageNo = p
  const pages = s ? shelfPages[s] : volumes, i = pages.indexOf(p)
  const wasOpen = modal.open
  modal.className = 'reader'
  modal.setAttribute('aria-label', '原始筆記')
  modal.innerHTML = `<div class="readerHead">
    <button class="square" aria-label="關閉筆記" onclick="modal.close()">${icon('close')}</button>
    <strong>${s ? subjects[s] : '原始筆記'} · 第 ${p} 頁</strong>
    <select aria-label="跳至原頁" onchange="readBook(+this.value,bookSet)">${pages.map(n => `<option value="${n}" ${n === p ? 'selected' : ''}>第 ${n} 頁 · ${topics(n, s)}</option>`).join('')}</select>
    <button class="timeKey" aria-label="計時器" onclick="studyTimer.open()">${studyTimer.button()}</button>
    <button id="magnify" class="link" onclick="enlarge()">${icon('search')} 放大</button>
  </div>
  <div id="leaf"><img alt="第 ${p} 頁，${topics(p, s)}" onclick="enlarge()" src="note/${p}.jpg"></div>
  <div class="readerFoot">
    <button class="outline" onclick="flip(-1)" ${i === 0 ? 'disabled' : ''}>上一頁</button>
    <span aria-live="polite">${s ? subjects[s] + '　' : ''}${i + 1} / ${pages.length}</span>
    <button class="outline" onclick="flip(1)" ${i === pages.length - 1 ? 'disabled' : ''}>下一頁</button>
  </div>`
  if (!wasOpen) modal.showModal()
  modal.scrollTo(0, 0)
  if (wasOpen) modal.focus({ preventScroll: true })
  db.shelf = { p, s }; save()
  const leaf = $('#leaf')
  leaf.ontouchstart = e => { dragFrom = e.touches.length === 1 ? e.touches[0] : null }
  leaf.ontouchend = e => {
    if (!dragFrom || leaf.classList.contains('big') || window.visualViewport?.scale > 1) return
    const t = e.changedTouches[0], dx = t.clientX - dragFrom.clientX, dy = t.clientY - dragFrom.clientY
    if (Math.abs(dx) > 55 && Math.abs(dx) > 1.5 * Math.abs(dy)) { if (e.cancelable) e.preventDefault(); flip(dx < 0 ? 1 : -1) }
    dragFrom = null
  }
  modal.onkeydown = e => {
    if (e.target.tagName === 'SELECT' || leaf.classList.contains('big')) return
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); flip(e.key === 'ArrowLeft' ? -1 : 1) }
  }
  modal.onclose = () => {
    modal.className = ''; modal.removeAttribute('aria-label'); modal.onkeydown = null; modal.onclose = null
    const resume = $('#continuePage')
    if (resume) { resume.hidden = false; resume.querySelector('span').textContent = db.shelf.p }
    unpeek()
  }
}

function flip(dir) {
  const pages = bookSet ? shelfPages[bookSet] : volumes, next = pages[pages.indexOf(pageNo) + dir]
  if (next) readBook(next, bookSet)
}

function enlarge() {
  const leaf = $('#leaf'), big = leaf.classList.toggle('big')
  $('#magnify').innerHTML = icon('search') + (big ? ' 縮小' : ' 放大')
  leaf.scrollTo(0, 0)
}
