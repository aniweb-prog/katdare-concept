import { useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Lenis from 'lenis'
import '@fontsource-variable/anek-devanagari/wdth.css'
import './style.css'
import { Provider, useApp, img, calm } from './ctx.jsx'
import { STORE } from './data.js'
import ClickSpark from './reactbits/ClickSpark.jsx'
import CurvedLoop from './reactbits/CurvedLoop.jsx'
import Hero from './Hero.jsx'
import Story from './Story.jsx'
import Dabba from './Dabba.jsx'
import Shelf from './Shelf.jsx'
import Heritage from './Heritage.jsx'
import Cart from './Cart.jsx'
gsap.registerPlugin(ScrollTrigger, useGSAP)

function Nav() {
  const { t, lang, setLang, cart, setOpen } = useApp(), n = Object.values(cart).reduce((a, b) => a + b, 0)
  return <header className="nav">
    <a href="#top" className="logo"><img src={img('logo', 300)} alt="काटदरे" onError={e => e.currentTarget.replaceWith('काटदरे')} /></a>
    <nav><a href="#dabba">{t('मसाले', 'Masalas')}</a><a href="#shelf">{t('लोणची आणि कॉम्बो', 'Pickles and combos')}</a><a href="#about">{t('आमच्याबद्दल', 'About')}</a></nav>
    <div className="nav-r"><button onClick={() => setLang(lang === 'mr' ? 'en' : 'mr')} lang={lang === 'mr' ? 'en' : 'mr'}>{lang === 'mr' ? 'English' : 'मराठी'}</button>
      <button className="bag" onClick={() => setOpen(true)}>{t('बास्केट', 'Basket')}{n > 0 && <b key={n}>{n}</b>}</button></div>
  </header>
}
function Foot() {
  const { t } = useApp()
  return <footer className="foot">
    <CurvedLoop marqueeText={t('चोखंदळ ग्राहकांची पसंती', 'The choice of people who know their masala')} speed={1.4} scrollBoost={.5} curveAmount={220} fontSize={118} fontWeight={800} separator="✹" separatorColor="#E4431B" color="#FFBE0B" />
    <div className="foot-in">
      <p className="call">{t('ऑर्डर किंवा चौकशीसाठी', 'For orders and questions')}<a href="tel:+919960807190">+91 99608 07190</a></p>
      <ul><li><a href={`${STORE}/collections/all`}>{t('सर्व उत्पादने', 'All products')}</a></li><li><a href={`${STORE}/pages/contact-us`}>{t('संपर्क', 'Contact')}</a></li><li><a href="https://www.instagram.com/katdarefoodproducts">Instagram</a></li><li><a href="https://www.facebook.com/katdarefoodproducts">Facebook</a></li></ul>
      <p className="demo">{t('हा काटदरे फूड प्रॉडक्ट्ससाठी केलेला डिझाइन प्रस्ताव आहे, अधिकृत वेबसाइट नाही. अधिकृत साइट: ', 'This is a design proposal for Katdare Food Products, not the official website. Official site: ')}<a href={STORE}>katdarefoods.in</a></p>
    </div>
  </footer>
}
function App() {
  const { lang, open } = useApp()
  useEffect(() => { document.documentElement.lang = lang; ScrollTrigger.refresh() }, [lang])
  useEffect(() => {
    document.fonts.ready.then(() => ScrollTrigger.refresh())
    if (calm()) return
    const l = new Lenis({ anchors: true }); window.__lenis = l; l.on('scroll', ScrollTrigger.update)
    const f = s => l.raf(s * 1000); gsap.ticker.add(f); gsap.ticker.lagSmoothing(0)
    return () => { gsap.ticker.remove(f); l.destroy() }
  }, [])
  useEffect(() => { const l = window.__lenis; open ? l?.stop() : l?.start() }, [open])
  return <ClickSpark shape="dot" sparkColor={['#E4431B', '#FFBE0B', '#B5121B', '#1D6B45']} sparkCount={18} sparkRadius={70} sparkWidth={4} gravity={1} randomness={1} duration={800}>
    <Nav /><main><Hero /><Story /><Dabba /><Shelf /><Heritage /></main><Foot /><Cart />
  </ClickSpark>
}
createRoot(document.getElementById('root')).render(<Provider><App /></Provider>)
