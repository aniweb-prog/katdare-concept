import { useRef, useState } from 'react'
import gsap from 'gsap'
import { DABBA, STORE } from './data.js'
import { Heap } from './powder.jsx'
import { Pack, rupee, useApp, calm } from './ctx.jsx'
export default function Dabba() {
  const { t, add, setOpen } = useApp()
  const [on, setOn] = useState(3), [bg, setBg] = useState(DABBA[3].bg)
  const root = useRef(null), wipe = useRef(null), rot = useRef(-120), busy = useRef(null), item = DABBA[on]
  const pick = (i, el) => {
    if (i === on) return
    const next = DABBA[i], quick = calm()
    busy.current?.progress(1)
    if (i > 0) { // turn the dabba so the chosen bowl faces the pack
      let d = (-(i - 1) * 60 - rot.current) % 360; if (d > 180) d -= 360; if (d < -180) d += 360
      rot.current += d
      gsap.to(root.current.querySelector('.ring'), { '--rot': rot.current + 'deg', duration: quick ? 0 : 1.1, ease: 'back.out(1.2)' })
    }
    const r = root.current.getBoundingClientRect(), b = el.getBoundingClientRect()
    const at = `${b.left + b.width / 2 - r.left}px ${b.top + b.height / 2 - r.top}px`
    wipe.current.style.background = next.bg
    busy.current = gsap.fromTo(wipe.current, { clipPath: `circle(0px at ${at})` }, { clipPath: `circle(${Math.hypot(r.width, r.height)}px at ${at})`, duration: quick ? 0 : .9, ease: 'power2.inOut',
      onComplete: () => { setBg(next.bg); gsap.set(wipe.current, { clipPath: 'circle(0px at 50% 50%)' }) } })
    setOn(i)
    if (!quick) requestAnimationFrame(() => {
      gsap.fromTo('.dabba-pack .pack', { y: -160, rotate: 18, opacity: 0 }, { y: 0, rotate: 0, opacity: 1, duration: .8, ease: 'bounce.out', delay: .15 })
      gsap.fromTo('.dabba-info h3', { fontStretch: '75%', opacity: 0 }, { fontStretch: '100%', opacity: 1, duration: .6, delay: .25, ease: 'power3.out' })
    })
  }
  return <section className="dabba" id="dabba" ref={root} style={{ background: bg, color: item.ink }}>
    <div className="wipe" ref={wipe} />
    <h2>{t('मसाल्याचा डबा उघडा', 'Open the masala dabba')}</h2>
    <div className="dabba-grid">
      <div className="tin" role="group" aria-label={t('मसाला निवडा', 'Choose a masala')}>
        <div className="ring" style={{ '--rot': '-120deg' }}>
          {DABBA.map((m, i) => <button key={m.id} className={`bowl ${i ? '' : 'mid'}`} style={{ '--a': (i - 1) * 60 + 'deg' }} aria-pressed={i === on} onClick={e => pick(i, e.currentTarget)}>
            <span className="cup"><Heap rgb={m.powder} /></span><span className="tag">{t(...m.short)}</span></button>)}
        </div>
      </div>
      <div className="dabba-pack"><Pack key={item.id} id={item.id} name={t(item.mr, item.en)} /></div>
      <div className="dabba-info" aria-live="polite">
        <h3>{t(item.mr, item.en)}</h3>
        <p>{t(...item.use)}</p>
        <p className="price">{rupee(item.price)} <span>{item.size}</span></p>
        <div className="row"><button className="btn inv" style={{ background: item.ink, color: bg }} onClick={() => { add(item.id); setOpen(true) }}>{t('बास्केटमध्ये टाका', 'Add to basket')}</button>
          <a href={`${STORE}/products/${item.handle}`} target="_blank" rel="noreferrer">{t('सर्व साइझ बघा', 'See all sizes')}</a></div>
      </div>
    </div>
  </section>
}
