# Rey Florist Cianjur

Digital storefront and e-commerce web application for **Rey Florist Cianjur** (`Jl. Siliwangi No. 45, Sawah Gede, Cianjur` · seberang Sekolah Mardi Yuana / area Joglo).

## Tech Stack

- **React 19** + **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router v7** (`/` landing page & `/shop` catalog)
- **Zustand v5** (persisted `localStorage` shopping cart)
- **Framer Motion** (editorial reveals, spring drawer & modal transitions, reduced-motion aware)
- **Lucide React** & **React Hot Toast**

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Preview

```bash
npm run build
npm run preview
```

## Deployment Notes (Vercel)

`vercel.json` is preconfigured with SPA rewrites so direct navigation and browser refresh on `/shop` and query routes (`/shop?category=birthday`) resolve cleanly to `index.html`.

## Replacing Sample Assets & Business Data

All catalog entries, sample wrapping options, and sample add-on prices are centralized in:

- `src/data/products.js`
- `src/data/categories.js`
- `src/config/whatsappConfig.js` & `src/utils/whatsapp.js` (Admin WhatsApp: `6289502278388`)
- `public/images/` (`logo/`, `hero/`, `products/`, `gallery/`, `wrapping/`)

Replace illustrative photos and sample estimates once official Rey Florist product photography, pricing, operating hours, delivery coverage, verified customer testimonials, and official Instagram handle are confirmed by the business owner.
