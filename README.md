# FetchBox

The FetchBox storefront foundation, built with the Next.js App Router, React 19,
TypeScript, GSAP, Lenis, and CSS modules.

## Requirements

- Node.js 22 LTS (22.12 or newer)
- npm

The `.nvmrc` file selects Node 22, and the package engine range prevents using a
different major version.

## Getting started

```powershell
npm install
npm run dev
```

## Checks

```powershell
npm run typecheck
npm test
npm run build
```

## Pages

- `/`
- `/products` and `/products/chicken-strips`, `/products/chicken-cubes`
- `/story`
- `/why-fetchbox`
- `/ingredients`
- `/contact`
- `/cart`

The cart is a session-scoped preview only; it has no prices or checkout. The
contact form does not send or store submissions until a delivery service is
configured.

## ReactBits preparation

The 15 prepared ReactBits effects are organized under `components/reactbits/`
and exported from its index. They are used in live site sections, not exposed
through a component showcase. Their original source documents remain in
`fetchbox-reactbits/`.

Original local SVG artwork in `public/reactbits/` is used for lifestyle
illustrations. Silk, Flying Posters, and Sticker Peel use WebGL2 and fall back
to static visuals when WebGL2 is unavailable.

## Brand scope

The initial catalog contains Chicken Strips and Chicken Cubes only. Product
content is limited to the approved freshly cooked and dehydrated preparation
and no-added-preservatives statements. Product pricing, nutrition, customer
testimonials, and unverified contact details are intentionally not included.
Ingredient sourcing details are not claimed until verified.

Illustrations are original inline SVGs; no stock or watermarked product images
are used. Section styling is kept in CSS modules, with shared design tokens in
`app/globals.css`.
