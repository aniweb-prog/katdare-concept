import { useEffect, useRef } from 'react'
let seed = 7
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)

// Heap of ground spice seen from above, lit from the top left.
export function Heap({ rgb, size = 260 }) {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current.getContext('2d'), im = c.createImageData(size, size), d = im.data, R = size / 2
    const f1 = rnd() * 6, f2 = rnd() * 6
    const hgt = (x, y) => { const r = Math.hypot(x, y); return Math.cos(Math.min(1, r) * 1.5) * .75 + Math.sin(x * 5 + f1) * Math.cos(y * 4 + f2) * .07 + Math.sin(x * 11 + y * 9 + f2) * .02 }
    for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
      const x = (i - R) / R, y = (j - R) / R, r = Math.hypot(x, y), k = (j * size + i) * 4
      if (r > 1) continue
      const gx = (hgt(x + .02, y) - hgt(x - .02, y)) * 25, gy = (hgt(x, y + .02) - hgt(x, y - .02)) * 25
      let l = .9 + (gx * .3 + gy * .42) * .38 * 1 + (rnd() - .5) * .3
      if (rnd() > .985) l += .4; if (rnd() > .985) l -= .35
      l *= 1 - Math.max(0, r - .78) * 1.7
      for (let q = 0; q < 3; q++) d[k + q] = Math.max(0, Math.min(255, rgb[q] * l + Math.max(0, l - 1) * 46))
      d[k + 3] = 255 * Math.min(1, (1 - r) * R)
    }
    c.putImageData(im, 0, 0)
  }, [rgb, size])
  return <canvas ref={ref} width={size} height={size} aria-hidden="true" />
}

// Section edge that looks like spilt powder instead of a straight line.
export function Edge({ color }) {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current.getContext('2d'), W = 2000, H = 150; c.clearRect(0, 0, W, H); c.fillStyle = color
    const a = rnd() * 9
    const y = x => 92 + Math.sin(x / 210 + a) * 22 + Math.sin(x / 83 + a * 2) * 9 + Math.sin(x / 31) * 3
    for (let x = 0; x < W; x++) c.fillRect(x, y(x) + rnd() * 5, 1, H)
    for (let i = 0; i < 5200; i++) { const x = rnd() * W, s = 1 + rnd() * 2.6; c.fillRect(x, y(x) - rnd() ** 3.2 * 85 + 2, s, s) }
  }, [color])
  return <canvas ref={ref} width="2000" height="150" className="edge" aria-hidden="true" />
}
