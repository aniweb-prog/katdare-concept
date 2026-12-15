import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import SpiceWord from './SpiceWord.jsx'
import Magnet from './reactbits/Magnet.jsx'
import { Pack, useApp } from './ctx.jsx'
export default function Hero() {
  const { t } = useApp(), ref = useRef(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.hero-packs > *', { yPercent: 130, rotate: i => [-30, 12, 30][i], duration: 1.3, ease: 'back.out(1.3)', stagger: .12, delay: .9 })
      gsap.to('.hero-packs', { yPercent: -22, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true } })
    })
  }, { scope: ref })
  return <section className="hero" ref={ref} id="top">
    <SpiceWord word="झणझणीत" />
    <div className="hero-packs">
      <div className="hp l"><Pack id="goda" name={t('गोडा मसाला', 'Goda Masala')} /></div>
      <div className="hp r"><Pack id="mango" name={t('आंबा लोणचे', 'Mango Pickle')} /></div>
      <div className="hp c"><Pack id="a1" name={t('ए-वन कांदा लसूण मसाला', 'A-1 Kanda Lasun Masala')} /></div>
    </div>
    <div className="hero-copy">
      <h1>{t('साताऱ्याची झणझणीत चव, १९५८ पासून.', 'Satara’s kind of spicy, since 1958.')}</h1>
      <Magnet padding={50} magnetStrength={5}><a className="btn" href="#dabba">{t('मसाले बघा', 'See the masalas')}</a></Magnet>
    </div>
    <p className="hero-side">{t('मसाले, चटण्या, लोणची आणि पीठं. साताऱ्याच्या काटदरेंकडून, रोजच्या जेवणासाठी.', 'Masalas, chutneys, pickles and flours. From Katdare of Satara, for everyday cooking.')}</p>
  </section>
}
