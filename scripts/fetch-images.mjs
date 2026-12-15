// Downloads the product photos into public/img so the site no longer needs Katdare's CDN.
// Afterwards build with: VITE_LOCAL_IMAGES=1 npm run build (and host the dist folder).
import { mkdir, writeFile } from 'node:fs/promises'
import { FILES, CDN } from '../src/files.js'
await mkdir('public/img', { recursive: true })
for (const f of Object.values(FILES)) {
  const r = await fetch(`${CDN}${f}?width=900`)
  if (!r.ok) { console.log('failed', r.status, f); continue }
  await writeFile(`public/img/${f}`, Buffer.from(await r.arrayBuffer()))
  console.log('saved', f)
}
