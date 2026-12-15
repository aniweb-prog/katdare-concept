import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Chilli, Garlic, Onion, Seeds } from './Ingredients.jsx'
import { Edge } from './powder.jsx'
import { ALL, STORE } from './data.js'
import { Pack, rupee, useApp, calm } from './ctx.jsx'
// [component, x%, y%, size (vmin), rotation] measured from the centre of the stage
const BITS = [[Onion, -36, -20, 30, -14], [Garlic, 34, -24, 25, 16], [Chilli, 30, 24, 40, -24], [Seeds, -30, 27, 24, 10], [Chilli, -15, -35, 26, 150],
  [Garlic, -44, 12, 14, -30], [Onion, 44, 6, 16, 24], [Seeds, 13, -37, 15, 60], [Chilli, -8, 37, 28, 12], [Seeds, 42, 37, 14, 0], [Chilli, -45, -38, 22, 70]]
const COL = ['#B5121B', '#E4431B', '#8E0D18', '#D62718', '#FF7A2E', '#FFBE0B']
export default function Story() {
  const { t, add, setOpen } = useApp(), root = useRef(null), cv = useRef(null), a1 = ALL.a1
  const grains = useRef([])
  useEffect(() => { grains.current = Array.from({ length: 4200 }, (_, i) => ({ a: Math.random() * 6.283, r: Math.random() ** .6, s: 1.2 + Math.random() * 3.4, c: i % 40 === 0 ? 5 : i % 5, w: (Math.random() - .5) * 2.4 })) }, [])
  useGSAP(() => {
    const draw = p => {
      const c = cv.current; if (!c) return
      const dpr = Math.min(devicePixelRatio || 1, 1.5), W = c.clientWidth, H = c.clientHeight
      if (c.width !== Math.round(W * dpr)) c.width = Math.round(W * dpr)
      if (c.height !== Math.round(H * dpr)) c.height = Math.round(H * dpr)
      const x = c.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H)
      if (p <= 0) return
      // burst outwards, then the grains fall and settle into a mound under the pack
      const out = 1 - (1 - Math.min(1, p / .5)) ** 3, fall = Math.max(0, (p - .42) / .58), f = fall * fall * (3 - 2 * fall)
      const R = Math.hypot(W, H) * .46, small = W <= 820, mw = Math.min(W * .48, 560), base = H * (small ? .66 : .95)
      for (const g of grains.current) {
        const an = g.a + g.w * out * .6, bx = W / 2 + Math.cos(an) * g.r * R * out, by = H / 2 + Math.sin(an) * g.r * R * out
        const u = Math.sin(g.a) * g.r, mx = W / 2 + u * mw * (1 + g.w * .06), top = Math.cos(Math.min(1, Math.abs(u)) * 1.57) ** 1.6 * H * (small ? .13 : .24)
        const my = base - top * Math.sqrt(Math.abs(Math.cos(g.a * 3 + g.w)))* ((g.w + 1.2) / 2.4) ** .5
        x.fillStyle = COL[g.c]; const s = g.s * (1 + f * (small ? .5 : 1))
        x.fillRect(bx + (mx - bx) * f, by + (my - by) * f, s, s)
      }
    }
    if (calm()) { root.current.classList.add('still'); requestAnimationFrame(() => draw(1)); return }
    const st = { p: 0 }, bits = gsap.utils.toArray('.bit')
    const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root.current, start: 'top top', end: '+=320%', pin: '.stage', scrub: .6 } })
    gsap.set('.cap2,.cap3', { autoAlpha: 0 })
    gsap.from(bits, { x: i => Math.sign(BITS[i][1]) * innerWidth * .5, y: i => Math.sign(BITS[i][2]) * innerHeight * .4, rotate: i => BITS[i][4] + 160, stagger: .03, ease: 'power2.out', scrollTrigger: { trigger: root.current, start: 'top 75%', end: 'top -15%', scrub: .6 } })
    tl.to({}, { duration: .6 })
      .to('.cap1', { autoAlpha: 0, scale: .8, duration: .2 })
      .addLabel('grind')
      .to('.orbit', { rotate: 400, duration: 1.2, ease: 'power2.in' }, 'grind')
      .to(bits, { left: '50%', top: '50%', scale: .15, duration: 1.2, ease: 'power2.in' }, 'grind')
      .fromTo('.cap2', { autoAlpha: 0, fontStretch: '75%' }, { autoAlpha: 1, fontStretch: '125%', duration: .5 }, 'grind+=.15')
      .to('.cap2', { autoAlpha: 0, scale: 1.6, duration: .2 }, 'grind+=1')
      .set('.orbit', { autoAlpha: 0 }, 'grind+=1.2')
      .to(st, { p: 1, duration: 1.5, onUpdate: () => draw(st.p) }, 'grind+=1.12')
      .fromTo('.story-pack', { scale: 0, rotate: -50, autoAlpha: 0 }, { scale: 1, rotate: -5, autoAlpha: 1, duration: .8, ease: 'back.out(1.4)' }, 'grind+=1.5')
      .fromTo('.cap3', { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: .35 }, 'grind+=2.1')
      .to({}, { duration: .6 })
    const onR = () => draw(st.p); addEventListener('resize', onR); return () => removeEventListener('resize', onR)
  }, { scope: root })
  return <section className="story" ref={root}>
    <Edge color="#4B0F38" />
    <div className="stage">
      <div className="orbit" aria-hidden="true">{BITS.map(([B, x, y, s, r], i) => <div className="bit" key={i} style={{ left: 50 + x + '%', top: 50 + y + '%', '--s': s, transform: `translate(-50%,-50%) rotate(${r}deg)` }}><B /></div>)}</div>
      <canvas ref={cv} aria-hidden="true" />
      <h2 className="cap cap1">{t('कांदा, लसूण, लाल मिरची, धणे.', 'Onion, garlic, red chilli, coriander.')}</h2>
      <p className="cap cap2">{t('सगळं एकत्र.', 'All of it, together.')}</p>
      <div className="story-pack"><Pack id="a1" name={t(a1.mr, a1.en)} /></div>
      <div className="cap3"><h3>{t(a1.mr, a1.en)}</h3><p>{t(...a1.use)}</p>
        <button className="btn haldi" onClick={() => { add('a1'); setOpen(true) }}>{t(`बास्केटमध्ये टाका, ${rupee(a1.price)}`, `Add to basket, ${rupee(a1.price)}`)}</button></div>
    </div>
  </section>
}
