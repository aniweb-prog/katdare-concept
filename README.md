# काटदरे: website redesign concept

Pitch demo for Katdare Food Products (Satara). Not the official website, and it takes no orders.

## Run
    npm install
    npm run dev      # development
    npm run build    # dist/index.html, one file that opens with a double click

## Product photos
Photos and logo load from Katdare's own Shopify CDN, so the demo needs internet.
To keep copies in the project: `npm run images`, then `VITE_LOCAL_IMAGES=1 npm run build` and host `dist`.
Use beyond the pitch needs Katdare's permission.

## Where things are
- `src/data.js`: products, prices, offers (copied from katdarefoods.in on 15 Dec 2026)
- `src/SpiceWord.jsx`: hero word written in chilli powder (canvas)
- `src/Story.jsx`: scroll scene, ingredients become the masala (GSAP ScrollTrigger)
- `src/Dabba.jsx`: interactive masala dabba
- `src/reactbits/`: CurvedLoop, CountUp, ClickSpark and Magnet from React Bits (MIT + Commons Clause: fine inside a website, not for resale as components)

Marathi/English copy sits next to each other in every `t('मराठी', 'English')` call.

## Confirm with the client
- A-1 Kanda Lasun ingredients shown (onion, garlic, red chilli, coriander) are read from the pack artwork
- Usage lines for each masala are suggestions written for this concept
- For production, connect the basket to Shopify (Storefront API or a custom theme)
