import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import CountUp from './reactbits/CountUp.jsx'
import { Edge } from './powder.jsx'
import { useApp, calm } from './ctx.jsx'
const dev = n => String(n).replace(/\d/g, d => '०१२३४५६७८९'[d])
export default function Heritage() {
  const { t, lang } = useApp(), ref = useRef(null), yr = useRef(null), y = useRef(1958), L = useRef(lang); L.current = lang
  const show = () => { if (yr.current) yr.current.textContent = L.current === 'mr' ? dev(Math.round(y.current)) : Math.round(y.current) }
  useGSAP(() => {
    show()
    if (calm()) return
    const st = { trigger: '.sky', start: 'top 70%', end: 'bottom 85%', scrub: .5 }, o = { y: 1958 }
    gsap.to(o, { y: 2026, ease: 'none', scrollTrigger: st, onUpdate: () => { y.current = o.y; show() } })
    gsap.fromTo('.sun', { yPercent: 95 }, { yPercent: -15, ease: 'none', scrollTrigger: st })
    gsap.utils.toArray('.hill').forEach((h, i) => gsap.fromTo(h, { y: 130 - i * 34 }, { y: 0, ease: 'none', scrollTrigger: st }))
  }, { scope: ref })
  useGSAP(show, [lang])
  return <section className="heritage" id="about" ref={ref}>
    <Edge color="#D42A22" />
    <div className="sky">
      <div className="sun" />
      <p className="year" ref={yr} aria-hidden="true">१९५८</p>
      <svg className="hills" viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <path className="hill" fill="#B01A20" d="M0 220 90 190 210 198 260 130 300 112 540 108 590 128 650 200 790 226 880 170 930 158 1120 156 1160 172 1240 232 1440 200V600H0z"/>
        <path className="hill" fill="#85101F" d="M0 290 120 262 250 280 380 250 470 190 510 178 560 176 900 178 960 200 1040 268 1200 290 1330 250 1440 270V600H0z"/>
        <path className="hill" fill="#4B0F38" d="M0 350C160 310 300 340 460 352S780 390 980 350s320-30 460 4V600H0z"/>
      </svg>
    </div>
    <div className="heritage-copy">
      <h2>{t('सहा दशकं झाली. चव तीच, साताऱ्याची.', 'Six decades on, it still tastes like Satara.')}</h2>
      <p>{t(<>आज तीन युनिट्समध्ये <b><CountUp to={55000} separator="," duration={1.6} /></b> चौ. फूट जागेत मसाले बनतात, <b>6</b> देशांत जातात आणि D Mart पासून तुमच्या दारापर्यंत पोहोचतात.</>,
        <>Today three units covering <b><CountUp to={55000} separator="," duration={1.6} /></b> sq ft make masalas that ship to <b>6</b> countries, sit on D Mart shelves and come to your door.</>)}</p>
      <p className="cert">{t('ISO 22000 प्रमाणित. FSSAI परवाना क्र. 11524996000388.', 'ISO 22000 certified. FSSAI licence no. 11524996000388.')}</p>
    </div>
  </section>
}
