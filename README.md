# VistaShelf &mdash; Bespoke Product Detail Experience

**VistaShelf** is a production-grade, visually stunning **Product Detail Experience** (PDP) built with React (Vite), React Router v6, Tailwind CSS, and Framer Motion. 

Rather than standard storefront layouts, VistaShelf is modeled after physical artisan galleries, using editorial layouts, tactile animations, and sharp dark typography to showcase premium desk implements.

🚀 **[View Live Demo](#)**  
*(Replace the `#` above with your hosted URL once deployed, e.g., Vercel or Netlify)*

---

## 🛠️ Tech Stack & Architecture

- **React** (Vite)
- **React Router v6** (Minimalist `/` launchpad and `/product/:id` routing)
- **Tailwind CSS v3** (Custom theme configuration, absolute focus borders, hidden scrollbars)
- **Framer Motion v11** (Fluid transitions and spring animations)
- **Lucide React** (Vector icons)

```
src/
  components/
    details/
      AccordionSection.jsx      # Auto-height expandable details container
      SpecTable.jsx             # Technical details structured grid
    gallery/
      ImageGallery.jsx          # Desktop magnifier / Mobile touch swipe container
      Thumbnail.jsx             # Sliding active border previews
      ZoomViewer.jsx            # Desktop relative mouse coordinates lens
    layout/
      Navbar.jsx                # Sticky header, cart notification badge, error simulator
      Footer.jsx                # Premium links and newsletters
      Breadcrumbs.jsx           # Minimalist visual history tracer
    product/
      ProductHeader.jsx         # Title, ratings, real-time stock
      PriceBlock.jsx            # Dynamic original/discounted currency tags
      VariantSelector.jsx       # Custom finish swatches and sizes
      QuantitySelector.jsx      # Tactile counter limits
      AddToCartButton.jsx       # Morphing process confirmation states
    related/
      RelatedProducts.jsx       # Companion suggestions filtering
      ProductCard.jsx           # Staggered card grid item with layoutId link
    ui/
      Skeleton.jsx              # Pulse loading skeletons
      Badge.jsx                 # Status tags (success, warnings, archive)
      StarRating.jsx            # Precise sub-pixel fractional fills via linear gradients
      ErrorState.jsx            # Custom fallback cards with action retries
  data/
    products.json               # 8 premium curated products database
    api.js                      # Simulated async fetch (delay + 10% failures)
  hooks/
    useProduct.js               # API lifecycle managers (data, loading, error, retry)
    useMediaQuery.js            # Viewport breakpoint event listener
  pages/
    ProductLaunchpad.jsx        # Grid listing linking to PDPs
    ProductDetailPage.jsx       # Master details page controller
    NotFoundPage.jsx            # Custom 404 archive
  App.jsx                       # Routing configs and global state hooks
  main.jsx                      # Entrypoint bootstrap
```

---

## 🛠️ Local Development & Quick Start

Follow these steps to run the project locally:

### 1. Install Dependencies
```bash
npm install
```

### 2. Launch Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Build Production Bundle
```bash
npm run build
```
Generates clean, minified production assets in the `dist/` directory.

---