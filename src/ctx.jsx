import { createContext, useContext, useState } from 'react'
import { CDN, FILES } from './files.js'
const C = createContext()
export const useApp = () => useContext(C)
export function Provider({ children }) {
  const [lang, setLang] = useState('mr')
  const [cart, setCart] = useState({})
  const [open, setOpen] = useState(false)
  const t = (mr, en) => (lang === 'mr' ? mr : en)
  const add = (id, n = 1) => setCart(c => {
    const q = (c[id] || 0) + n, next = { ...c, [id]: q }
    if (q <= 0) delete next[id]
    return next
  })
  return <C.Provider value={{ lang, setLang, t, cart, add, open, setOpen }}>{children}</C.Provider>
}
const local = import.meta.env.VITE_LOCAL_IMAGES
export const img = (id, w = 900) => (local ? `./img/${FILES[id]}` : `${CDN}${FILES[id]}?width=${w}`)
export function Pack({ id, name, w, className = '', ...rest }) {
  const [bad, setBad] = useState(false)
  if (bad) return <span className={`pack pack-missing ${className}`} role="img" aria-label={name} {...rest}><b>{name}</b></span>
  return <img className={`pack ${className}`} src={img(id, w)} alt={name} draggable="false" onError={() => setBad(true)} {...rest} />
}
export const rupee = n => '₹' + Math.round(n).toLocaleString('en-IN')
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches
