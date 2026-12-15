import { useRef } from 'react'
import { SHELF } from './data.js'
import { Edge } from './powder.jsx'
import { Pack, rupee, useApp } from './ctx.jsx'
export default function Shelf() {
  const { t, add, setOpen } = useApp(), row = useRef(null), drag = useRef(null)
  const go = d => row.current.scrollBy({ left: d * row.current.clientWidth * .6, behavior: 'smooth' })
  return <section className="shelf" id="shelf">
    <Edge color="#fff" />
    <div className="shelf-head"><h2>{t('लोणची, पीठं आणि भेट देण्यासारखे डबे', 'Pickles, flours and boxes worth gifting')}</h2>
      <div className="arrows"><button onClick={() => go(-1)} aria-label={t('मागे', 'Back')}><svg viewBox="0 0 24 24"><path d="M15 4 7 12l8 8"/></svg></button><button onClick={() => go(1)} aria-label={t('पुढे', 'Next')}><svg viewBox="0 0 24 24"><path d="m9 4 8 8-8 8"/></svg></button></div></div>
    <div className="shelf-row" ref={row} tabIndex="0" role="region" aria-label={t('उत्पादने', 'Products')}
      onPointerDown={e => { if (e.pointerType === 'mouse' && !e.target.closest('button')) { drag.current = [e.clientX, row.current.scrollLeft]; row.current.classList.add('drag') } }}
      onPointerMove={e => { if (drag.current) row.current.scrollLeft = drag.current[1] - (e.clientX - drag.current[0]) }}
      onPointerUp={() => { drag.current = null; row.current.classList.remove('drag') }} onPointerLeave={() => { drag.current = null; row.current.classList.remove('drag') }}>
      {SHELF.map(x => <article key={x.id} className={x.big ? 'big' : ''}>
        <div className={`stand ${x.id}`}><Pack id={x.id} name={t(x.mr, x.en)} /></div>
        <div className="lbl"><h3>{t(x.mr, x.en)}</h3><p>{rupee(x.price)} {x.size && <span>{x.size}</span>}</p>
          <button onClick={() => { add(x.id); setOpen(true) }}>{t('बास्केटमध्ये टाका', 'Add to basket')}</button></div>
      </article>)}
    </div>
  </section>
}
