import { useEffect, useRef } from 'react'
import { calm } from './ctx.jsx'
const REDS = ['#B5121B', '#D62718', '#8E0D18', '#E4431B', '#C41C1A', '#6E0A16']

// A word written in chilli powder. Pointer blows the grains, scrolling scatters them.
export default function SpiceWord({ word }) {
  const ref = useRef(null)
  useEffect(() => {
    const cv = ref.current, ctx = cv.getContext('2d'), host = cv.parentElement
    let W, H, dpr, g = [], raf = 0, live = true, seen = true, mx = -999, my = -999, start = 0, vx = 0, vy = 0
    const still = calm()
    const build = () => {
      W = host.clientWidth; H = host.clientHeight; dpr = Math.min(devicePixelRatio || 1, 2)
      cv.width = W * dpr; cv.height = H * dpr
      const o = document.createElement('canvas'); o.width = W; o.height = H
      const c = o.getContext('2d', { willReadFrequently: true })
      const font = s => `800 ${s}px "Anek Devanagari Variable"`
      c.font = font(200)
      const size = Math.min(200 * (W * (W < 700 ? .93 : Math.min(.9, H / W * 1.5))) / c.measureText(word).width, H * .62)
      c.font = font(size); c.textAlign = 'center'; c.textBaseline = 'alphabetic'
      const m = c.measureText(word), top = W < 700 ? H * .15 : Math.max(96, H * .13)
      c.fillText(word, W / 2, top + m.actualBoundingBoxAscent)
      const d = c.getImageData(0, 0, W, H).data, pts = []
      const step = W < 700 ? 2 : 3
      for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) if (d[(y * W + x) * 4 + 3] > 120) pts.push(x, y)
      const n = pts.length / 2, cap = W < 700 ? 7000 : 17000, keep = Math.min(1, cap / n)
      g = []
      for (let i = 0; i < n; i++) {
        if (Math.random() > keep) continue
        const tx = pts[i * 2] + (Math.random() - .5) * step * 1.6, ty = pts[i * 2 + 1] + (Math.random() - .5) * step * 1.6
        const a = Math.random() * 6.283, r = Math.random()
        g.push({ tx, ty, x: still ? tx : W / 2 + Math.cos(a) * r * W * .12, y: still ? ty : H * 1.05 + r * 60, vx: 0, vy: 0,
          s: (W < 700 ? 1.8 : 2.6) + Math.random() * (W < 700 ? 1.4 : 2.4), c: i % REDS.length, d: Math.random() * 500 + Math.abs(tx - W / 2) / W * 700, a, k: .4 + Math.random() })
      }
      // stray grains around the word
      for (let i = 0; i < (W < 700 ? 120 : 420); i++) {
        const q = g[(Math.random() * g.length) | 0]; if (!q) break
        const a = Math.random() * 6.283, r = 10 + Math.random() ** 2 * 120
        g.push({ ...q, tx: q.tx + Math.cos(a) * r, ty: q.ty + Math.sin(a) * r * .6, s: 1 + Math.random() * 1.8 })
      }
      g.sort((a, b) => a.c - b.c); start = performance.now()
    }
    const frame = now => {
      raf = 0; if (!live || !seen) return
      const el = now - start, p = still ? 0 : Math.min(1, Math.max(0, scrollY / (H * .8)))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H)
      let col = -1; const R = W < 700 ? 60 : 105
      for (const q of g) {
        if (!still && el > q.d) {
          const dx = q.x - mx, dy = q.y - my, dd = dx * dx + dy * dy
          if (dd < R * R) { const l = Math.sqrt(dd) || 1, f = (1 - l / R) * 3.2; q.vx += dx / l * f + vx * .05; q.vy += dy / l * f + vy * .05 }
          q.vx = (q.vx + (q.tx - q.x) * .022) * .84; q.vy = (q.vy + (q.ty - q.y) * .022) * .84
          q.x += q.vx; q.y += q.vy
        }
        if (q.c !== col) { col = q.c; ctx.fillStyle = REDS[col] }
        const e = p * p * q.k
        ctx.fillRect(q.x + Math.cos(q.a) * e * W * .5, q.y + Math.sin(q.a) * e * H * .35 + e * H * .5, q.s, q.s)
      }
      vx *= .8; vy *= .8
      if (!still) raf = requestAnimationFrame(frame)
    }
    const go = () => { if (!raf) raf = requestAnimationFrame(frame) }
    const move = e => { const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; if (mx > -900) { vx = x - mx; vy = y - my } mx = x; my = y }
    const out = () => { mx = my = -999 }
    let lastW = 0, tm
    const ro = new ResizeObserver(() => { if (host.clientWidth === lastW) return; lastW = host.clientWidth; clearTimeout(tm); tm = setTimeout(() => { if (live) { build(); go() } }, 60) })
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) go() })
    document.fonts.load('800 100px "Anek Devanagari Variable"', word).catch(() => {}).then(() => { if (live) { ro.observe(host); io.observe(cv) } })
    host.addEventListener('pointermove', move); host.addEventListener('pointerleave', out)
    return () => { live = false; cancelAnimationFrame(raf); clearTimeout(tm); ro.disconnect(); io.disconnect(); host.removeEventListener('pointermove', move); host.removeEventListener('pointerleave', out) }
  }, [word])
  return <canvas ref={ref} className="spice-word" aria-hidden="true" />
}
