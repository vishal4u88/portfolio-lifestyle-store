# 🛍️ Lumora — Lifestyle Store

<p align="center">
  <a href="https://portfolio-lifestyle-store.vercel.app"><strong>🔗 Live Demo → portfolio-lifestyle-store.vercel.app</strong></a>
</p>

<p align="center">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-15-black?logo=next.js" />
  <img alt="React" src="https://img.shields.io/badge/React-19-149eca?logo=react" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript" />
  <img alt="Tailwind" src="https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwindcss" />
  <img alt="Deployed on Vercel" src="https://img.shields.io/badge/Deploy-Vercel-black?logo=vercel" />
</p>

**Lumora** is a modern lifestyle e-commerce storefront built with **Next.js 15
(App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS**. It features
a browsable catalog, category filtering, product detail pages, a working cart
(persisted to `localStorage`), and a checkout-ready flow — all driven by demo
data, no backend or database required.

---

## ✨ Features

- **Home** — hero, featured products, newsletter signup.
- **Shop** — full catalog with category filter tabs and add-to-cart.
- **Product detail** — gallery, description, ratings, related products.
- **Cart** — add/remove/quantity, subtotal, persisted across reloads.
- **About** — brand story and values.
- **Responsive** — mobile nav, adaptive grid, touch-friendly controls.

---

## 📸 Screenshots

> Add captured images to `public/screenshots/` and reference them here.

| Home | Shop |
|------|------|
| ![Home](public/screenshots/home.png) | ![Shop](public/screenshots/shop.png) |

---

## 🧱 Tech Stack

- **Framework:** Next.js 15 (App Router) · React 19 · TypeScript
- **Styling:** Tailwind CSS
- **State:** React Context (cart) + `localStorage`
- **Icons:** lucide-react
- **Deploy:** Vercel (static)

---

## 🚀 Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
```

### Production build

```bash
npm run build
npm run start
```

---

## 🚢 Deployment

**🔗 Deployment URL:** https://portfolio-lifestyle-store.vercel.app

Static Next.js build — **no environment variables required**.

| Variable | Value (production) |
|----------|--------------------|
| — | No environment variables needed (demo data, client cart) |

```bash
vercel        # preview
vercel --prod # production
```

---

## 📂 Project Structure

```
portfolio-lifestyle-store/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx                # Home
│   │   ├── shop/page.tsx           # Catalog
│   │   ├── product/[id]/page.tsx   # Product detail (SSG)
│   │   ├── cart/page.tsx           # Cart
│   │   ├── about/page.tsx          # Brand story
│   │   └── globals.css
│   ├── components/
│   │   ├── Nav.tsx  Footer.tsx  Hero.tsx
│   │   ├── ProductGrid.tsx  AddToCartButton.tsx  Newsletter.tsx
│   └── lib/
│       ├── data.ts                 # products + categories
│       └── cart.tsx                # CartProvider + useCart
├── package.json · tailwind.config.ts · tsconfig.json
```

All products live in `src/lib/data.ts` — edit to customize the catalog.

---

## 📈 Future Improvements

- Real payment integration (Stripe).
- Product search and sorting.
- Wishlist and saved addresses.
- Admin to manage inventory.
- Real product imagery (currently gradient placeholders).

---

Built with ❤️ by Vishal Jha.
