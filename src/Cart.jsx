import { useEffect, useRef, useState } from 'react'
import { ALL, OFFERS } from './data.js'
import { Pack, rupee, useApp } from './ctx.jsx'
export default function Cart() {
  const { t, cart, add, open, setOpen } = useApp(), ref = useRef(null), [note, setNote] = useState(false)
  useEffect(() => { const d = ref.current; if (open && !d.open) d.showModal(); if (!open && d.open) d.close(); if (!open) setNote(false) }, [open])
  const ids = Object.keys(cart), sub = ids.reduce((s, id) => s + ALL[id].price * cart[id], 0)
  const off = sub > 4000 ? .2 : sub > 2000 ? .1 : 0, next = OFFERS.find(o => sub <= o.at), prev = OFFERS.filter(o => sub > o.at).pop()
  return <dialog ref={ref} className="cart" aria-label={t('तुमची बास्केट', 'Your basket')} onClose={() => setOpen(false)} onClick={e => e.target === ref.current && setOpen(false)}>
    <div className="cart-in" data-lenis-prevent>
      <header><h2>{t('तुमची बास्केट', 'Your basket')}</h2><button className="x" onClick={() => setOpen(false)} aria-label={t('बंद करा', 'Close')}><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19"/></svg></button></header>
      <div className="meter"><p>{prev && <b>{t(prev.mr + ' मिळाली. ', prev.en + ' unlocked. ')}</b>}{next && t(`${next.mr} मिळवण्यासाठी अजून ${rupee(next.at - sub + 1)} ची खरेदी करा.`, `Add ${rupee(next.at - sub + 1)} more for ${next.en.toLowerCase()}.`)}</p>
        <div className="bar"><i style={{ width: Math.min(100, next ? sub / next.at * 100 : 100) + '%' }} /></div></div>
      <ul>{ids.map(id => <li key={id}><Pack id={id} w={200} name="" /><div><b>{t(ALL[id].mr, ALL[id].en)}</b><span>{rupee(ALL[id].price)} {ALL[id].size}</span></div>
        <div className="qty"><button onClick={() => add(id, -1)} aria-label={t('एक कमी करा', 'Remove one')}>−</button><span>{cart[id]}</span><button onClick={() => add(id)} aria-label={t('एक वाढवा', 'Add one')}>+</button></div></li>)}</ul>
      {!ids.length && <p className="empty">{t('बास्केट रिकामी आहे. डब्यातून एखादा मसाला निवडा.', 'Your basket is empty. Pick a masala from the dabba.')}</p>}
      {!!ids.length && <footer>{off > 0 && <p><span>{t('सूट', 'Discount')}</span><span>−{rupee(sub * off)}</span></p>}<p className="tot"><span>{t('एकूण', 'Total')}</span><span>{rupee(sub * (1 - off))}</span></p>
        <button className="btn" onClick={() => setNote(true)}>{t('ऑर्डर करा', 'Check out')}</button>
        {note && <p role="status" className="note">{t('हा डिझाइन डेमो आहे, त्यामुळे ऑर्डर होणार नाही. खऱ्या साइटवर इथून Shopify चेकआउट उघडेल.', 'This is a design demo, so no order is placed. On the real site this opens the Shopify checkout.')}</p>}</footer>}
    </div>
  </dialog>
}
