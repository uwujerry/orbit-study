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
const LIB_BREAKS = [0.22, 0.29, 0.33, 0.40, 0.45]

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
let libTierMap = new Map()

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
  const ticks = Array.from({ length: 90 }, (_, i) => {
    const a = i * Math.PI / 45
    const r0 = i % 5 ? 143 : 134
    return `<path d="M${(r0 * Math.cos(a)).toFixed(1)} ${(0.456 * r0 * Math.sin(a)).toFixed(1)}L${(151 * Math.cos(a)).toFixed(1)} ${(0.456 * 151 * Math.sin(a)).toFixed(1)}"/>`
  }).join('')
  const comb = Array.from({ length: 14 }, (_, i) => {
    const t = 0.25 + i * 0.052
    const x = t * 152, y = -t * 27.5
    return `<path d="M${x.toFixed(1)} ${y.toFixed(1)}l-1.5 -5.8"/>`
  }).join('')
  return `<g class="libDais" transform="translate(${LIB_CX} 568)">
    <ellipse rx="238" ry="118" cy="6" fill="url(#lib-stageGlow)" pointer-events="none"/>
    <ellipse rx="164" ry="75" cy="30" fill="#060609" stroke="var(--lib-gold-lo)" stroke-width=".9"/>
    <path d="M-162 0V28 A162 74 0 0 0 162 28 V0Z" fill="#111018" stroke="url(#lib-goldRim)" stroke-width="1.4"/>
    <path id="lib-daisArc" fill="none" d="M-158 17 A158 72 0 0 0 158 17"/>
    <text class="daisInscription" text-anchor="middle"><textPath href="#lib-daisArc" startOffset="50%">ORBIT · BIBLIOTHECA</textPath></text>
    <ellipse rx="162" ry="74" fill="url(#lib-daisTop)" stroke="url(#lib-goldRim)" stroke-width="2.1"/>
    <ellipse rx="154" ry="70" fill="none" stroke="var(--lib-gold)" stroke-width=".6" opacity=".45"/>
    <g stroke="var(--lib-gold)" fill="none" opacity=".78" stroke-width=".65">${ticks}
      ${[34, 62, 92, 118, 129, 152].map((r, idx) => `<ellipse rx="${r}" ry="${(r * 0.456).toFixed(1)}" ${idx % 2 ? 'stroke-dasharray="1.3 5.2" opacity=".7"' : 'opacity=".58"'}/>`).join('')}
      <path d="M-130 0H130M0 59V-59" opacity=".32"/>
    </g>
    <g stroke="var(--lib-gold-hi)" stroke-width=".9" opacity=".7">${comb}</g>
    <g stroke="none">
      <circle cx="82" cy="24" r="3.4" fill="url(#lib-goldGrad)"/>
      <circle cx="-54" cy="48" r="2.7" fill="var(--paper)"/>
      <circle cx="-74" cy="-16" r="2.2" fill="url(#lib-goldGrad)"/>
      <circle cx="104" cy="-26" r="2.1" fill="var(--paper)" opacity=".85"/>
      <circle cx="-18" cy="-42" r="2.6" fill="url(#lib-goldGrad)"/>
    </g>
    <path d="M0 0L625 -113" stroke="url(#lib-goldGrad)" stroke-width="1.8" stroke-linecap="round"/>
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

function libMasonry(tierGeom) {
  const rnd = libSeed(4049)
  let out = '<g class="libMasonry" pointer-events="none" aria-hidden="true">'
  const steps = tierGeom.map((g, i) => {
    const [x, y] = libPt(g.rx, g.ry, g.cy, g.aL)
    return { x, y, i, g }
  })
  // Render stepped obsidian ashlar wall descending down-left to foreground edge
  for (let i = 0; i < steps.length; i++) {
    const st = steps[i]
    const nextX = i < steps.length - 1 ? steps[i + 1].x : st.x + 82
    const topY = st.y - 62 + i * 2
    const botY = 668 + i * 6
    const w = Math.max(46, nextX - st.x + 14)
    const x0 = Math.max(-10, st.x - 16)
    const poly = `M${x0.toFixed(1)} ${topY.toFixed(1)} L${(x0 + w).toFixed(1)} ${(topY + 14).toFixed(1)} L${(x0 + w).toFixed(1)} ${botY} L${x0.toFixed(1)} ${(botY - 8).toFixed(1)}Z`
    out += `<path d="${poly}" fill="#14141c" stroke="rgba(217,180,82,.5)" stroke-width=".95"/>`
    // Classical pilaster fluting lines
    out += `<path d="M${(x0 + 8).toFixed(1)} ${(topY + 12).toFixed(1)}V${(botY - 12)} M${(x0 + 13).toFixed(1)} ${(topY + 14).toFixed(1)}V${(botY - 11)}" stroke="rgba(217,180,82,.18)" stroke-width=".65"/>`
    // Ashlar stone mortar courses
    const rows = 8
    for (let r = 1; r < rows; r++) {
      const yy = topY + 16 + r * ((botY - topY - 22) / rows)
      out += `<path d="M${x0.toFixed(1)} ${yy.toFixed(1)}L${(x0 + w).toFixed(1)} ${(yy + 5).toFixed(1)}" stroke="rgba(217,180,82,.22)" stroke-width=".65"/>`
      const splits = r % 2 ? [0.35, 0.72] : [0.22, 0.56, 0.85]
      for (const sp of splits) {
        const sx = x0 + w * sp
        const nextYy = yy + (botY - topY - 22) / rows
        out += `<path d="M${sx.toFixed(1)} ${(yy + sp * 5).toFixed(1)}V${(nextYy + sp * 5).toFixed(1)}" stroke="rgba(217,180,82,.17)" stroke-width=".6"/>`
      }
    }
    // Tier 3 burnished gold bevel where gold balcony meets masonry
    if (i === 3) {
      out += `<path d="M${x0.toFixed(1)} ${(topY + 26).toFixed(1)}L${(x0 + w).toFixed(1)} ${(topY + 38).toFixed(1)}" stroke="url(#lib-goldGrad)" stroke-width="3.2"/>`
    }
    // Kintsugi gold cracks branching across masonry
    if (i === 0 || i === 2 || i === 4) {
      const cx0 = x0 + w * (0.28 + rnd() * 0.25)
      const cy0 = topY + 38 + rnd() * 34
      out += `<path class="kintsugi" d="M${cx0.toFixed(1)} ${cy0.toFixed(1)} l11 16 l-6 18 l14 21 l-5 15 M${(cx0 + 11).toFixed(1)} ${(cy0 + 16).toFixed(1)} l14 8 l9 -5"/>`
    }
  }
  out += '</g>'
  return out
}

function libFracture(tierGeom) {
  const rnd = libSeed(9917)
  let out = '<g class="libFracture" pointer-events="none" aria-hidden="true">'
  // Subtle jagged gold break edge & flying masonry/parchment shards down-right
  for (const g of tierGeom) {
    const [ex, ey] = libPt(g.rx, g.ry, g.cy, g.aR)
    const jag = `M${(ex - 4).toFixed(1)} ${(ey - 64).toFixed(1)} l10 9 l-8 11 l12 10 l-9 12 l8 11 l-6 11 l9 9`
    out += `<path d="${jag}" fill="none" stroke="url(#lib-goldGrad)" stroke-width="1.65" stroke-linejoin="miter"/>`
    // Tumbling shards fanning diagonally down-right from each broken edge
    const count = 8
    for (let k = 0; k < count; k++) {
      const dist = 14 + k * (15 + rnd() * 14) + rnd() * 18
      const spread = (rnd() - 0.18) * 65 + k * 9
      const sx = ex + dist * 0.92 + (rnd() - 0.5) * 18
      const sy = ey - 32 + dist * 0.72 + spread * 0.55
      if (sx > 1425 || sy > 770) continue
      const rot = Math.round((rnd() - 0.5) * 130)
      const mode = rnd()
      const floatWrap = k >= 3 && k <= 5 && rnd() < 0.55
      let piece = ''
      if (mode < 0.34) {
        // Fluttering curved antique parchment page
        const pw = 9 + rnd() * 11, ph = 12 + rnd() * 12
        piece = `<g transform="translate(${sx.toFixed(1)} ${sy.toFixed(1)}) rotate(${rot})">
          <path d="M${(-pw/2).toFixed(1)} ${(-ph/2).toFixed(1)} Q0 ${(-ph/2 - 3.5).toFixed(1)} ${(pw/2).toFixed(1)} ${(-ph/2 + 2).toFixed(1)} L${(pw/2 - 2).toFixed(1)} ${(ph/2).toFixed(1)} Q0 ${(ph/2 - 3).toFixed(1)} ${(-pw/2 - 1).toFixed(1)} ${(ph/2 - 1).toFixed(1)}Z" fill="#efe4ce" stroke="#18171c" stroke-width=".55" opacity="${(0.62 + rnd() * 0.3).toFixed(2)}"/>
          <path d="M${(-pw*0.3).toFixed(1)} ${(-ph*0.12).toFixed(1)}H${(pw*0.28).toFixed(1)}M${(-pw*0.3).toFixed(1)} ${(ph*0.12).toFixed(1)}H${(pw*0.2).toFixed(1)}" stroke="rgba(138,102,27,.45)" stroke-width=".55"/>
        </g>`
      } else if (mode < 0.72) {
        // Broken dark obsidian stone chunk with gilded crack rim
        const bw = 6 + rnd() * 14, bh = 5 + rnd() * 11
        piece = `<polygon transform="translate(${sx.toFixed(1)} ${sy.toFixed(1)}) rotate(${rot})" points="${(-bw/2).toFixed(1)},${(-bh/2).toFixed(1)} ${(bw*0.4).toFixed(1)},${(-bh*0.6).toFixed(1)} ${(bw*0.6).toFixed(1)},${(bh*0.3).toFixed(1)} ${(-bw*0.25).toFixed(1)},${(bh*0.55).toFixed(1)}" fill="#16151f" stroke="var(--lib-gold)" stroke-width=".75" opacity="${(0.75 + rnd() * 0.25).toFixed(2)}"/>`
      } else {
        // Metallic gold-leaf splinter
        const gw = 3 + rnd() * 7, gh = 2 + rnd() * 5
        piece = `<polygon transform="translate(${sx.toFixed(1)} ${sy.toFixed(1)}) rotate(${rot})" points="0,${(-gh).toFixed(1)} ${gw.toFixed(1)},0 0,${(gh*0.7).toFixed(1)} ${(-gw*0.7).toFixed(1)},${(gh*0.2).toFixed(1)}" fill="url(#lib-goldGrad)" opacity="${(0.65 + rnd() * 0.32).toFixed(2)}"/>`
      }
      if (floatWrap) {
        out += `<g class="floatShard" style="--fd:${(6 + rnd() * 5).toFixed(1)}s;--fdelay:-${(rnd() * 5).toFixed(1)}s">${piece}</g>`
      } else {
        out += piece
      }
    }
  }
  out += '</g>'
  return out
}

function dome() {
  const tiers = libTiers()
  libMetaMap = new Map()
  libTierMap = new Map()
  tiers.forEach(t => libTierMap.set(t.id, t))

  const rnd = libSeed(2026)
  const tierGeom = tiers.map((t, i) => ({
    t,
    i,
    rx: 670 - i * 76,
    ry: Math.round((670 - i * 76) * 0.47),
    cy: 408 + i * 32,
    aL: Math.PI - 0.06 - i * 0.025,
    aR: 2 * Math.PI - LIB_BREAKS[i]
  }))

  let outerEchoes = `<g class="libEchoes" pointer-events="none" aria-hidden="true">
    <path d="${libArc(724, 342, 396, Math.PI * 1.12, Math.PI * 1.48)}" fill="none" stroke="var(--lib-gold)" stroke-width=".65" stroke-dasharray="14 9 3 9" opacity=".32"/>
    <path d="${libArc(752, 355, 390, Math.PI * 1.62, Math.PI * 1.88)}" fill="none" stroke="var(--lib-gold)" stroke-width=".7" stroke-dasharray="4 10" opacity=".28"/>
    <path d="${libArc(718, 340, 412, Math.PI * 0.28, Math.PI * 0.56)}" fill="none" stroke="var(--txt)" stroke-width=".55" stroke-dasharray="2 8" opacity=".22"/>
    <path d="M${LIB_CX} 568L1420 424" stroke="var(--lib-gold)" stroke-width=".55" stroke-dasharray="2 8" opacity=".28"/>
  </g>`

  let fgOrbits = ''
  let rows = ''
  let pointerBeads = ''
  const rodAngle = Math.atan2(-113, 625)

  for (const g of tierGeom) {
    const { t, i, rx, ry, cy, aL, aR } = g
    const isGoldTier = i === 3

    // Foreground orbital continuation from right break clockwise through bottom to left edge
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

    // Exact line intersection with ellipse (x-LIB_CX)^2/rx^2 + (y-cy)^2/ry^2 = 1
    const cosR = Math.cos(rodAngle), sinR = Math.sin(rodAngle)
    const dy0 = 568 - cy
    const A = (cosR * cosR) / (rx * rx) + (sinR * sinR) / (ry * ry)
    const B = 2 * dy0 * sinR / (ry * ry)
    const C = (dy0 * dy0) / (ry * ry) - 1
    const disc = B * B - 4 * A * C
    if (disc > 0) {
      const s = (-B + Math.sqrt(disc)) / (2 * A)
      const px = LIB_CX + s * cosR
      const py = 568 + s * sinR
      pointerBeads += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${i === 3 ? 4.4 : 3.2}" fill="url(#lib-goldGrad)" stroke="#0c0c11" stroke-width=".8"/>`
    }

    // Built gallery ribbons
    const niche = libRibbon(rx, ry, cy, aL, aR, -38, 0)
    const slab = libRibbon(rx, ry, cy, aL, aR, -64, -38)
    const floor = libRibbon(rx, ry, cy, aL, aR, 0, 5)

    // Subtle Kintsugi gold cracks across dark balcony slabs
    let cracks = ''
    if (!isGoldTier) {
      const crackAngs = i === 0 ? [Math.PI * 1.24, Math.PI * 1.72] : i === 2 ? [Math.PI * 1.66] : i === 1 ? [Math.PI * 1.38] : []
      for (const ca of crackAngs) {
        const [kx, ky] = libPt(rx, ry, cy, ca, -62)
        cracks += `<path class="kintsugi" d="M${kx.toFixed(1)} ${ky.toFixed(1)} l6 8 l-5 8 l8 9 M${(kx + 6).toFixed(1)} ${(ky + 8).toFixed(1)} l9 3"/>`
      }
    }

    // Classical carved dentil ticks along underside cornice of each slab
    let dentils = ''
    const dStep = 0.035 + i * 0.008
    for (let da = aL + 0.03; da < aR - 0.02; da += dStep) {
      const [dx, dy] = libPt(rx, ry, cy, da, -38)
      dentils += `<path d="M${dx.toFixed(1)} ${(dy - 3.5).toFixed(1)}v3.5"/>`
    }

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

    // Subtle right-end clickable Roman numeral tier badge inside upper margin
    const [tx, ty] = libPt(rx, ry, cy, aR - 0.03, -51)

    rows += `<g class="tier${isGoldTier ? ' tierGold' : ''}" style="--i:${i}">
      <path d="${niche}" fill="var(--lib-niche)" stroke="rgba(217,180,82,.35)" stroke-width=".8"/>
      <path class="slabClick" d="${slab}" fill="${isGoldTier ? 'url(#lib-goldGrad)' : 'var(--lib-slab)'}" stroke="${isGoldTier ? '#0c0c11' : 'rgba(217,180,82,.55)'}" stroke-width="1" onclick="openCatalog('${t.id}')" onpointerenter="if(event.pointerType!=='touch')showTierMargo('${t.id}')" onpointerleave="resetMargo()"/>
      ${i === 0 ? `<path d="${libArc(rx, ry, cy, aL, aR, -64)}" fill="none" stroke="url(#lib-goldGrad)" stroke-width="3.6" pointer-events="none"/>` : ''}
      ${isGoldTier ? `<path d="${libArc(rx, ry, cy, aL, aR, -61)}" fill="none" stroke="rgba(255,244,210,.55)" stroke-width=".85" pointer-events="none"/>` : ''}
      <g stroke="${isGoldTier ? 'rgba(12,12,17,.45)' : 'rgba(217,180,82,.35)'}" stroke-width=".75" pointer-events="none">${dentils}</g>
      ${cracks}
      <path d="${floor}" fill="${isGoldTier ? '#8a661b' : '#111018'}" stroke="rgba(217,180,82,.42)" stroke-width=".65" pointer-events="none"/>
      <g pointer-events="none">${filler}</g>
      ${interactive}
      ${people}
      <g class="shelfTitle" role="button" tabindex="0" aria-label="開啟${t.name}書目" transform="translate(${(tx + 44).toFixed(1)} ${ty.toFixed(1)})" onclick="openCatalog('${t.id}')" onkeydown="if(event.key===' '||event.key==='Enter'){event.preventDefault();openCatalog('${t.id}')}" onpointerenter="if(event.pointerType!=='touch')showTierMargo('${t.id}')" onpointerleave="resetMargo()">
        <line x1="-34" y1="0" x2="0" y2="0" stroke="var(--lib-gold)" stroke-width=".85" opacity=".78"/>
        <circle cx="-34" cy="0" r="2.2" fill="url(#lib-goldGrad)"/>
        <text x="6" y="4"><tspan class="tierRoman">${t.roman}</tspan>　${t.name}<tspan dx="6" class="shelfCount">${t.unitLabel}</tspan></text>
      </g>
    </g>`
  }

  return `<svg class="hall" viewBox="0 0 1440 810" role="group" aria-label="黑金古典環形圖書館">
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
    ${libMasonry(tierGeom)}
    ${libFracture(tierGeom)}
    ${telescope()}
    <g pointer-events="none">${pointerBeads}</g>
  </svg>`
}

function escAttr(str) {
  return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
}

function showTierMargo(tierId) {
  const m = $('#libMargo')
  const t = libTierMap.get(tierId)
  if (!m || !t) return
  m.innerHTML = `<small class="caps">${t.roman} · ${t.en}</small><h1>${t.name}</h1><p class="libMeta">${t.desc}</p>`
}

function resetMargo() {
  const m = $('#libMargo')
  if (!m) return
  const atlasCount = libTierMap.get('A')?.items.length || 28
  m.innerHTML = `<small class="caps">ORBITA · BIBLIOTHECA</small><h1>圖書館</h1><p class="libMeta">34 頁原筆記 · ${atlasCount} 篇地科講義</p>`
}

function peek(el, key) {
  const lab = $('#bookLabel')
  const item = libMetaMap.get(key)
  if (!lab || !item) return
  showTierMargo(item.tierId)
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
  resetMargo()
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

function notes() {
  const last = db.shelf
  const atlasCount = (typeof atlasData !== 'undefined' && Array.isArray(atlasData.items)) ? atlasData.items.slice(4).length : 28
  app.innerHTML = `<section class="library">
    <canvas id="sky" aria-hidden="true"></canvas>
    <div class="bookcase">${dome()}<div id="bookLabel" hidden></div></div>
    <div class="libIntro">
      <div id="libMargo">
        <small class="caps">ORBITA · BIBLIOTHECA</small>
        <h1>圖書館</h1>
        <p class="libMeta">34 頁原筆記 · ${atlasCount} 篇地科講義</p>
      </div>
      <div class="libLinks">
        <button class="atlasEnter" onclick="location.hash='#earth'"><span>✧</span> 學測地科筆記 <i>${atlasCount} 篇</i></button>
        <button class="link" onclick="openCatalog('ALL')">${icon('book')} 書目總覽 · 依科翻閱</button>
        <button class="link" onclick="noteGrid();scrollTo(0,0)">${icon('grid')} 全部縮圖 · 34 頁</button>
        <button id="continuePage" class="link" onclick="resumeBook()" ${last ? '' : 'hidden'}>${icon('bookmark')} 續讀第 <span>${last?.p || 1}</span> 頁</button>
      </div>
    </div>
    <div class="smallShelf">
      ${[...'PCBE'].map((s, i) => `
        <section>
          <h2><span><em>${['II', 'III', 'IV', 'V'][i]}</em>　${subjects[s]}</span> <small>${['PHYSICA', 'CHEMIA', 'BIOLOGIA', 'TERRA'][i]}</small></h2>
          <div class="shelfStrip">${shelfPages[s].map((p, j) => `<button aria-label="${subjects[s]}第 ${p} 頁，${topics(p, s)}" style="--h:${72 + ((p * 37 + j * 7) % 20)}px" onclick="readBook(${p},'${s}')">${pad(p)}</button>`).join('')}</div>
        </section>
      `).join('')}
    </div>
  </section>`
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
