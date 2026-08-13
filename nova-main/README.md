# NOVA ONE — 3D Product Launch Page

A high-end, visually immersive 3D product launch landing page for a fictional smart productivity device. Built with React, TypeScript, Vite, Three.js, and Tailwind CSS.

## Requirements

- **Node.js** LTS (v18 or later)
- **npm** (comes with Node.js)
- **VS Code** (recommended editor)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The dev server starts automatically. Open the URL shown in your terminal.

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

### Type Check

```bash
npm run typecheck
```

---

## Project Structure

```
nova-one/
├── public/
│   ├── models/          ← Place 3D models here (GLB/GLTF)
│   ├── images/          ← Place local images here
│   ├── icons/           ← Place custom icons here
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── navigation/  ← Navigation bar + mobile menu
│   │   ├── product/     ← 3D product model, canvas, particles
│   │   └── ui/          ← MagneticButton, ScrollProgress, StickyCTA, SpotlightCard
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── Story.tsx
│   │   ├── Features.tsx
│   │   ├── Technology.tsx
│   │   ├── Testimonials.tsx
│   │   ├── Pricing.tsx
│   │   └── FinalCTA.tsx
│   ├── hooks/           ← useReducedMotion, useScrollProgress, useScrolledPast
│   ├── lib/             ← constants (all product data), product-context
│   ├── services/        ← analytics + payment abstractions
│   ├── types/           ← TypeScript types
│   ├── utils/           ← pricing calculations
│   ├── App.tsx
│   └── main.tsx
├── .env.example
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Customization

All product data lives in **`src/lib/constants.ts`** — this is the single source of truth.

### Product Name

Edit `BRAND.productName` and `BRAND.name` in `src/lib/constants.ts`.

### Pricing

Edit the `MODELS`, `FINISHES`, `STORAGE`, and `PROTECTION` arrays in `src/lib/constants.ts`.

- **MODELS**: Product tiers (name, price, features)
- **FINISHES**: Color options (name, hex color, metalness, roughness, price add-on)
- **STORAGE**: Storage tiers (label, price add-on)
- **PROTECTION**: Case options (label, price add-on)

### Product Colors (3D)

Each finish in `FINISHES` has a `color` (hex), `metalness` (0–1), and `roughness` (0–1) that control the 3D material. When a user selects a finish in the pricing configurator, the 3D model updates in real time.

### Feature Text

Edit the `FEATURES` array in `src/lib/constants.ts` (title, body, eyebrow, icon name).

### Testimonials

Edit the `TESTIMONIALS` array in `src/lib/constants.ts`.

### CTA Text

Edit `BRAND.tagline`, `BRAND.heroSubtext`, and the CTA labels in the section components (`Hero.tsx`, `FinalCTA.tsx`, `StickyCTA.tsx`).

### Story Sections

Edit the `STORY_SECTIONS` and `NARRATIVE_LINES` arrays in `src/lib/constants.ts`.

---

## 3D Model

The product is built procedurally from Three.js primitives (boxes, cylinders, spheres) in `src/components/product/ProductModel.tsx`. No external model file is required.

### Replacing with a Real 3D Model

1. Place your `.glb` file at `public/models/nova-one.glb`
2. The app will automatically detect and load it
3. If the file doesn't exist, the procedural model is used as fallback

The `ProductModel.tsx` component checks for the GLB file at runtime and falls back gracefully.

---

## Images

Store local images in `public/images/` and reference them as:

```
/images/your-image.jpg
```

Do not use absolute filesystem paths (e.g., `C:\Users\...`).

---

## Analytics

The analytics service (`src/services/analytics.ts`) is a lightweight abstraction that logs events to the console in development and is a no-op in production until you configure a provider.

### Connecting a Provider

Set the `VITE_ANALYTICS_PROVIDER` environment variable in `.env`:

```
VITE_ANALYTICS_PROVIDER=ga      # Google Analytics
VITE_ANALYTICS_PROVIDER=plausible
VITE_ANALYTICS_PROVIDER=posthog
VITE_ANALYTICS_PROVIDER=mixpanel
```

Then add the provider's script tag to `index.html`. The `track()` function will automatically dispatch to the correct provider.

### Tracked Events

- `hero_cta_clicked`
- `product_explored`
- `hotspot_clicked`
- `pricing_model_selected`
- `pricing_finish_selected`
- `pricing_storage_selected`
- `pricing_protection_selected`
- `configure_clicked`
- `purchase_clicked`
- `nav_link_clicked`

---

## Checkout / Payments

The payment service (`src/services/payment.ts`) is a placeholder abstraction. In its default state, the "Buy" button opens a data URL showing the order summary — **no real payment is processed**.

### Connecting Stripe (or another provider)

1. Set `VITE_PAYMENT_PROVIDER=stripe` in `.env`
2. Set `VITE_STRIPE_PUBLISHABLE_KEY` in `.env`
3. Implement the `createCheckoutSession` method in `src/services/payment.ts` to call your backend endpoint that creates a Stripe Checkout Session
4. The method should return `{ success: true, url: checkoutUrl }`

The `CheckoutItem` type (in `src/types/index.ts`) defines the payload sent to checkout:

```typescript
{
  product: string;     // e.g. "NOVA ONE PRO"
  variant: string;     // e.g. "nova-one-pro"
  finish: string;      // e.g. "Titanium"
  storage: string;     // e.g. "256 GB"
  accessories: string; // e.g. "Premium Case"
  quantity: number;
  total: number;
}
```

---

## Accessibility

- **Keyboard navigation**: All interactive elements are focusable
- **Focus states**: Visible ring on all focusable elements
- **ARIA labels**: On buttons, navigation, sections
- **Reduced motion**: Respects `prefers-reduced-motion` — disables cinematic animations
- **WebGL fallback**: Shows a message if WebGL is not supported
- **Contrast**: Text colors meet WCAG AA contrast ratios on all backgrounds

---

## Performance

- 3D canvas is lazy-loaded with `React.lazy` + `Suspense`
- Mobile: reduced DPR, fewer particles, disabled antialiasing
- Adaptive DPR and adaptive events via Drei
- Scroll-driven animations use `requestAnimationFrame`
- 3D product is hidden outside hero/story sections to save GPU

---

## Tech Stack

- **React 18** + **TypeScript**
- **Vite** — build tool & dev server
- **Tailwind CSS** — styling
- **Three.js** + **React Three Fiber** + **Drei** — 3D rendering
- **Framer Motion** — animations
- **Lucide React** — icons

---

## License

This is a fictional demo project for showcase purposes. NOVA ONE is not a real product.
