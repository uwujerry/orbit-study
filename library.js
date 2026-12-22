// An original page can belong to more than one subject.
const volumes = Array.from({ length: 34 }, (_, i) => i + 1)
const shelfPages = Object.fromEntries(
  [...'PCBE'].map(s => [s, volumes.filter(p => p === 2 ? s === 'P' : Q.some(q => q.p === p && q.s === s))])
)

function topics(p, s = '') {
  const list = Q.filter(q => q.p === p && (!s || s === q.s))
  return [...new Set(list.map(q => q.t))].join('、') || '都卜勒效應補充'
}

const LIB_CX = 620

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
    { id: 'B', roman: 'IV', en: 'BIOLOGIA', name: '生物', unitLabel: `${pad(shelfPages.B.length)} 頁`, desc: `${shelfPages.B.length} 頁手寫原筆記 · 點書背翻閱`, items: noteEntries('B', 'IV') },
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
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${flip ? -s : s} ${s})" pointer-events="none" aria-hidden="true">
    <circle cx="0" cy="-12.2" r="1.55" fill="var(--lib-gold-hi)"/>
    <path d="M-2.2 -9.8 Q0 -10.4 2.2 -9.8 L3.1 -2.2 Q0 -1.2 -3.1 -2.2Z" fill="#14131c" stroke="var(--lib-gold)" stroke-width=".65"/>
    <path d="M-1.2 -2.2V0M1.2 -2.2V0" stroke="var(--lib-gold-hi)" stroke-width=".75"/>
  </g>`
}

function telescope() {
  return `<g class="libDais" role="button" tabindex="0" transform="translate(${LIB_CX} 568)"><title></title><ellipse rx="97" ry="100" cy="-90" fill="transparent"/>
    <ellipse rx="238" ry="118" cy="6" fill="url(#lib-stageGlow)" pointer-events="none"/>
    <ellipse rx="164" ry="75" cy="30" fill="#060609" stroke="var(--lib-gold-lo)" stroke-width=".9"/>
    <path d="M-162 0V28 A162 74 0 0 0 162 28 V0Z" fill="#111018" stroke="url(#lib-goldRim)" stroke-width="1.4"/>
    <path id="lib-daisArc" fill="none" d="M-158 17 A158 72 0 0 0 158 17"/>
    <text class="daisInscription" text-anchor="middle"><textPath href="#lib-daisArc" startOffset="50%">ORBIT · BIBLIOTHECA</textPath></text>
    <ellipse rx="162" ry="74" fill="url(#lib-daisTop)" stroke="url(#lib-goldRim)" stroke-width="2.1"/>
    <ellipse rx="154" ry="70" fill="none" stroke="var(--lib-gold)" stroke-width=".6" opacity=".45"/>
    <ellipse rx="116" ry="53" fill="none" stroke="var(--lib-gold)" stroke-width=".7" opacity=".42"/>
    <g stroke="none">
      <circle cx="82" cy="24" r="3.4" fill="url(#lib-goldGrad)"/>
      <circle cx="-54" cy="48" r="2.7" fill="var(--paper)"/>
      <circle cx="-74" cy="-16" r="2.2" fill="url(#lib-goldGrad)"/>
      <circle cx="104" cy="-26" r="2.1" fill="var(--paper)" opacity=".85"/>
      <circle cx="-18" cy="-42" r="2.6" fill="url(#lib-goldGrad)"/>
    </g>
    <g pointer-events="none">
      <ellipse rx="42" ry="16" fill="#16151f" stroke="url(#lib-goldRim)" stroke-width="1.4"/>
      <path d="M-32 0Q-4 -10 -4 -31H4Q4 -10 32 0Q0 14 -32 0Z" fill="#121118" stroke="var(--lib-gold)" stroke-width="1.1"/>
      <g class="armillary" transform="translate(0 -92)">
        <g transform="rotate(-22)">
          <circle r="69" fill="rgba(12,12,17,.45)" stroke="url(#lib-goldRim)" stroke-width="1.8"/>
          <circle r="63" fill="none" stroke="var(--lib-gold)" stroke-width=".85" opacity=".7"/>
          <g class="armillaryRing" fill="none" stroke="var(--lib-gold)">
            <ellipse rx="28" ry="63" stroke-width=".95" opacity=".82"/>
            <ellipse rx="53" ry="63" stroke-width=".8" opacity=".62"/>
            <ellipse rx="63" ry="17" stroke-width="1"/>
            <ellipse rx="63" ry="34" transform="rotate(24)" stroke-width=".85" opacity=".78"/>
            <path d="M0 -84V84M-78 0H78" stroke-width=".85" opacity=".65"/>
            <ellipse rx="86" ry="24" transform="rotate(-15)" stroke="url(#lib-goldGrad)" stroke-width="2.7"/>
          </g>
          <circle r="8.2" fill="url(#lib-goldGrad)" stroke="#0c0c11" stroke-width="1"/>
          <circle cx="71" cy="-30" r="4.6" fill="url(#lib-goldGrad)"/>
          <circle cx="-57" cy="24" r="3" fill="var(--paper)"/>
          <circle cy="-84" r="3.6" fill="var(--lib-gold-hi)"/>
          <circle cy="84" r="2.8" fill="var(--lib-gold)"/>
        </g>
      </g>
    </g>
  </g>`
}

function dome() {
  const tiers = libTiers()
  libMetaMap = new Map()

  const rnd = libSeed(2026)
  const tierGeom = tiers.map((t, i) => ({
    t,
    i,
    rx: 670 - i * 76,
    ry: Math.round((670 - i * 76) * 0.47),
    cy: 408 + i * 32,
    aL: Math.PI - 0.06 - i * 0.025,
    aR: 2 * Math.PI - 0.32
  }))

  let outerEchoes = `<g class="libEchoes" pointer-events="none" aria-hidden="true">
    <path d="${libArc(724, 342, 396, Math.PI * 1.12, Math.PI * 1.48)}" fill="none" stroke="var(--lib-gold)" stroke-width=".65" stroke-dasharray="14 9 3 9" opacity=".32"/>
    <path d="${libArc(752, 355, 390, Math.PI * 1.62, Math.PI * 1.88)}" fill="none" stroke="var(--lib-gold)" stroke-width=".7" stroke-dasharray="4 10" opacity=".28"/>
    <path d="${libArc(718, 340, 412, Math.PI * 0.28, Math.PI * 0.56)}" fill="none" stroke="var(--txt)" stroke-width=".55" stroke-dasharray="2 8" opacity=".22"/>
  </g>`

  let fgOrbits = ''
  let rows = ''

  for (const g of tierGeom) {
    const { t, i, rx, ry, cy, aL, aR } = g
    const isGoldTier = i === 3

    // Foreground orbital continuation from right edge clockwise through bottom to left edge
    const fgStart = aR
    const fgEnd = aL + Math.PI * 2
    fgOrbits += `<path d="${libArc(rx, ry, cy, fgStart, fgEnd)}" fill="none" stroke="var(--lib-gold)" stroke-width=".95" opacity="${(0.48 + i * 0.05).toFixed(2)}"/>`
    fgOrbits += `<path d="${libArc(rx - 10, ry - 5, cy, fgStart + 0.04, fgEnd - 0.06)}" fill="none" stroke="var(--txt)" stroke-width=".6" stroke-dasharray="1.3 6.5" opacity=".25"/>`

    // Shimmering gold orbital beads denser around bottom foreground
    const beadCount = 28 + (4 - i) * 3
    for (let k = 0; k < beadCount; k++) {
      const u = rnd()
      const biased = u < 0.55
        ? 0.5 + (rnd() - 0.5) * 0.42
        : u
      const ang = fgStart + biased * (fgEnd - fgStart)
      const [bx, by] = libPt(rx, ry, cy, ang)
      const br = ang > Math.PI * 2.3 && ang < Math.PI * 2.72
        ? 1.8 + rnd() * 1.9
        : 1.0 + rnd() * 1.7
      fgOrbits += `<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="${br.toFixed(2)}" fill="url(#lib-goldGrad)" opacity="${(0.55 + rnd() * 0.45).toFixed(2)}"/>`
    }

    // Built gallery ribbons
    const niche = libRibbon(rx, ry, cy, aL, aR, -38, 0)
    const slab = libRibbon(rx, ry, cy, aL, aR, -64, -38)
    const floor = libRibbon(rx, ry, cy, aL, aR, 0, 5)

    // Dense rhythmic woodcut filler spines + interactive clickable spines
    const itemList = t.items
    const spanStart = aL + 0.13
    const spanEnd = aR - 0.09
    const slotStep = itemList.length > 1 ? (spanEnd - spanStart) / itemList.length : 0

    let filler = ''
    // Fill left edge and right edge and gaps with woodcut books
    const fillStep = Math.max(0.011, 0.016 - (4 - i) * 0.001)
    for (let fa = aL + 0.02; fa < aR - 0.018; fa += fillStep) {
      const [fx, fy] = libPt(rx, ry, cy, fa)
      const fw = Math.max(3.2, 6.2 * Math.max(0.55, Math.abs(Math.sin(fa))))
      const fh = 19 + rnd() * 14
      const light = rnd() < 0.44
      filler += `<rect x="${(fx - fw / 2).toFixed(1)}" y="${(fy - fh).toFixed(1)}" width="${fw.toFixed(1)}" height="${fh.toFixed(1)}" fill="${light ? '#dcd0b8' : '#1b1a24'}" stroke="${light ? 'rgba(13,13,19,.85)' : 'rgba(217,180,82,.3)'}" stroke-width=".55" opacity=".78"/>`
    }

    let interactive = ''
    itemList.forEach((item, idx) => {
      const ang = itemList.length === 1 ? (spanStart + spanEnd) / 2 : spanStart + slotStep * (idx + 0.5)
      const [bx, by] = libPt(rx, ry, cy, ang)
      const key = `${t.id}:${idx}`
      libMetaMap.set(key, item)

      const w = i === 0 ? 11.5 : 15
      const h = (i === 0 ? 28 : 30) + rnd() * 6
      const ivory = (idx + i) % 3 === 0
      const hitW = Math.max(w + 4, slotStep * rx * 0.68 * Math.abs(Math.sin(ang)) + 10)
      const aria = `${t.roman} ${t.name}，${item.code}，${item.title}`
      const action = item.kind === 'atlas'
        ? `location.hash='#earth/${item.idx}'`
        : `readBook(${item.p},'${item.s}')`

      interactive += `<g class="volume${ivory ? ' ivory' : ''}" transform="translate(${bx.toFixed(1)} ${by.toFixed(1)})" role="button" tabindex="0" aria-label="${escAttr(aria)}"
        onclick="${action}" onkeydown="if(event.key===' '||event.key==='Enter'){event.preventDefault();${action}}"
        onpointerenter="if(event.pointerType!=='touch')peek(this,'${key}')" onpointerleave="unpeek()" onfocus="peek(this,'${key}')" onblur="unpeek()">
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


    rows += `<g class="tier${isGoldTier ? ' tierGold' : ''}" style="--i:${i}" data-rx="${rx}" data-ry="${ry}" data-cy="${cy}" data-start="${spanStart}" data-end="${spanEnd}">
      <path d="${niche}" fill="var(--lib-niche)" stroke="rgba(217,180,82,.35)" stroke-width=".8"/>
      <path class="slabClick" role="button" tabindex="0" aria-label="開啟${t.name}書目" onkeydown="if(event.key===' '||event.key==='Enter'){event.preventDefault();openCatalog('${t.id}')}" d="${slab}" fill="${isGoldTier ? 'url(#lib-goldGrad)' : 'var(--lib-slab)'}" stroke="${isGoldTier ? '#0c0c11' : 'rgba(217,180,82,.55)'}" stroke-width="1" onclick="openCatalog('${t.id}')"/>
      ${i === 0 ? `<path d="${libArc(rx, ry, cy, aL, aR, -64)}" fill="none" stroke="url(#lib-goldGrad)" stroke-width="3.6" pointer-events="none"/>` : ''}
      ${isGoldTier ? `<path d="${libArc(rx, ry, cy, aL, aR, -61)}" fill="none" stroke="rgba(255,244,210,.55)" stroke-width=".85" pointer-events="none"/>` : ''}
      <path d="${floor}" fill="${isGoldTier ? '#8a661b' : '#111018'}" stroke="rgba(217,180,82,.42)" stroke-width=".65" pointer-events="none"/>
      <g pointer-events="none">${filler}</g>
      ${interactive}
      ${people}
    </g>`
  }

  return `<svg class="hall" viewBox="-185 0 1610 770" role="group" aria-label="黑金古典環形圖書館">
    <defs>
      <linearGradient id="lib-goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f7e2a0"/>
        <stop offset="52%" stop-color="#d9b452"/>
        <stop offset="100%" stop-color="#8a661b"/>
      </linearGradient>
      <linearGradient id="lib-goldRim" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#755615"/>
        <stop offset="28%" stop-color="#f5dc93"/>
        <stop offset="54%" stop-color="#c49937"/>
        <stop offset="78%" stop-color="#faeaaf"/>
        <stop offset="100%" stop-color="#755615"/>
      </linearGradient>
      <radialGradient id="lib-daisTop" cx="50%" cy="42%" r="62%">
        <stop offset="0%" stop-color="#262333"/>
        <stop offset="65%" stop-color="#121119"/>
        <stop offset="100%" stop-color="#09090d"/>
      </radialGradient>
      <radialGradient id="lib-stageGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#d9b452" stop-opacity=".14"/>
        <stop offset="65%" stop-color="#d9b452" stop-opacity=".035"/>
        <stop offset="100%" stop-color="#d9b452" stop-opacity="0"/>
      </radialGradient>
    </defs>
    ${outerEchoes}
    ${fgOrbits}
    ${rows}
    ${telescope()}
  </svg>`
}

function escAttr(str) {
  return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
}

function peek(el, key) {
  const lab = $('#bookLabel')
  const item = libMetaMap.get(key)
  if (!lab || !item) return
  const box = el.querySelector('.spine').getBoundingClientRect()
  const parent = lab.parentElement.getBoundingClientRect()
  lab.innerHTML = `<div class="tipTitle">${esc(item.title)}</div><div class="tipMeta">${item.roman} · ${esc(item.sub)}</div>`
  lab.hidden = false
  lab.style.left = Math.min(parent.width - lab.offsetWidth - 8, Math.max(8, box.x - parent.x + box.width / 2 - lab.offsetWidth / 2)) + 'px'
  lab.style.top = Math.max(6, box.y - parent.y - lab.offsetHeight - 14) + 'px'
}

function unpeek() {
  const lab = $('#bookLabel')
  if (lab) lab.hidden = true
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
          const action = it.kind === 'atlas'
            ? `openCatalogItem('atlas',${it.idx})`
            : `openCatalogItem('note',${it.p},'${it.s}')`
          const right = it.kind === 'atlas' ? (it.ps || it.unit) : `第 ${pad(it.p)} 頁`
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
  if (kind === 'atlas') {
    location.hash = '#earth/' + num
  } else {
    readBook(num, s)
  }
}

function positionBooks(hall) {
  const rows = Array.from(hall.querySelectorAll('.tier'), row => {
    const { rx, ry, cy, start, end } = row.dataset
    const books = Array.from(row.querySelectorAll('.volume'))
    return { rx: +rx, ry: +ry, cy: +cy, start: +start, span: end - start, books }
  })
  return phase => {
    for (const { rx, ry, cy, start, span, books } of rows) {
      books.forEach((book, i) => {
        const u = ((i + 0.5) / books.length + phase % 1 + 1) % 1
        const [x, y] = libPt(rx, ry, cy, start + span * u)
        book.setAttribute('transform', 'translate(' + x.toFixed(2) + ' ' + y.toFixed(2) + ')')
      })
    }
  }
}

function setupShelf(hall) {
  const draw = positionBooks(hall)
  let phase = 0, drag = null, moved = false
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const dial = hall.querySelector('.libDais')
  let paused = motion.matches, holdUntil = 0, last = performance.now()
  function toggleMotion(next) {
    paused = next
    dial.setAttribute('aria-label', paused ? '開始旋轉書架' : '暫停旋轉書架')
    dial.querySelector('title').textContent = dial.getAttribute('aria-label')
    hall.classList.toggle('paused', paused)
  }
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
    requestAnimationFrame(tick)
    if (now - last < 30) return
    const dt = Math.min(50, now - last)
    last = now
    if (paused || drag || now < holdUntil || !hall.clientWidth ||
        document.querySelector('dialog[open]') ||
        hall.querySelector('.tier:hover, .tier:focus-within')) return
    phase = (phase + dt / 125000) % 1
    draw(phase)
  }
  requestAnimationFrame(tick)
  hall.addEventListener('wheel', e => {
    if (e.ctrlKey || e.metaKey) return
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY
    e.preventDefault()
    unpeek()
    phase += Math.max(-100, Math.min(100, delta * (e.deltaMode ? 16 : 1))) / 3200
    draw(phase)
    holdUntil = performance.now() + 1400
  }, { passive: false })
  hall.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0) return
    moved = false
    e.target.setPointerCapture(e.pointerId)
    drag = { id: e.pointerId, x: e.clientX, phase, width: hall.getBoundingClientRect().width }
  })
  hall.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return
    const dx = e.clientX - drag.x
    if (!moved && Math.abs(dx) < 7) return
    if (!moved) {
      moved = true
      hall.setPointerCapture(e.pointerId)
      hall.classList.add('turning')
      unpeek()
    }
    phase = drag.phase + dx / drag.width
    draw(phase)
  })
  function stop(e) {
    if (drag?.id !== e.pointerId || (e.type === 'lostpointercapture' && e.target !== hall)) return
    holdUntil = performance.now() + 1800
    drag = null
    hall.classList.remove('turning')
  }
  hall.addEventListener('pointerup', stop)
  hall.addEventListener('pointercancel', stop)
  hall.addEventListener('lostpointercapture', stop)
  hall.addEventListener('click', e => {
    if (moved && e.detail) {
      e.preventDefault()
      e.stopPropagation()
    }
  }, true)
}

function notes() {
  const last = db.shelf
  app.innerHTML = `<section class="library">
    <canvas id="sky" aria-hidden="true"></canvas>
    <div class="libTools" role="group" aria-label="圖書館工具">
      <button onclick="location.hash='#earth'">學測地科筆記</button>
      <button onclick="openCatalog('ALL')">${icon('book')} 書目總覽</button>
      <button onclick="noteGrid();scrollTo(0,0)">${icon('grid')} 全部縮圖</button>
      <button id="continuePage" onclick="resumeBook()" ${last ? '' : 'hidden'}>${icon('bookmark')} 續讀第 <span>${last?.p || 1}</span> 頁</button>
    </div>
    <div class="bookcase">${dome()}<div id="bookLabel" hidden></div></div>
    <div class="smallShelf">
      ${[...'PCBE'].map((s, i) => `
        <section>
          <h2><span><em>${['II', 'III', 'IV', 'V'][i]}</em>　${subjects[s]}</span> <small>${['PHYSICA', 'CHEMIA', 'BIOLOGIA', 'TERRA'][i]}</small></h2>
          <div class="shelfStrip">${shelfPages[s].map((p, j) => `<button aria-label="${subjects[s]}第 ${p} 頁，${topics(p, s)}" style="--h:${72 + ((p * 37 + j * 7) % 20)}px" onclick="readBook(${p},'${s}')">${pad(p)}</button>`).join('')}</div>
        </section>
      `).join('')}
    </div>
  </section>`
  setupShelf(app.querySelector(".hall"))
  paperSky()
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

addEventListener('resize', () => { if (document.querySelector('.library')) paperSky() })
