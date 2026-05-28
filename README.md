# Vkcodez Agency — Design Agency Homepage

A modern, award-winning design agency homepage built with **Next.js 15 (App Router)**.
Features a professional dark/light theme, scroll animations, responsive layout, SEO metadata, and a functional contact form.

![Next.js](https://img.shields.io/badge/Next.js-15-000000?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19.0.1-61DAFB?logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.1.14-06B6D4?logo=tailwindcss)

---

## Features

✨ **Core Features:**
- **Next.js App Router** — Server Components + Client Components architecture
- **SEO Optimized** — Full `metadata` export (Open Graph, Twitter Card, canonical URL)
- **Dark Mode** — Toggle with `localStorage` persistence and zero FOUC (flash of unstyled content)
- **Image Optimization** — `next/image` for automatic WebP/AVIF, responsive srcset, lazy loading
- **Responsive Design** — Mobile-first with Tailwind CSS v4
- **Smooth Animations** — Motion library (`motion/react`) for scroll-triggered and entrance animations
- **Contact Form** — Functional with loading state + animated success message

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | **Next.js 15** (App Router) |
| UI Library | **React 19.0.1** |
| Styling | **Tailwind CSS 4.1.14** (via `@tailwindcss/postcss`) |
| Animations | **Motion 12.23.24** (`motion/react`) |
| Icons | **Lucide React 0.546** |
| Fonts | **next/font/google** — Inter + Playfair Display |
| Images | **next/image** — built-in optimization |

---

## Setup Instructions

### Prerequisites
- Node.js v18 or higher
- npm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/vkcodez/design-agency-homepage.git
   cd design-agency-homepage
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

```bash
npm run dev      # Start Next.js development server (with HMR)
npm run build    # Build optimized production bundle
npm run start    # Run production build locally
npm run lint     # Run ESLint via next lint
```

---

## Project Structure

```
design-agency-homepage/
├── src/
│   ├── app/                        # Next.js App Router
│   │   ├── layout.jsx              # Root layout: fonts, metadata, anti-flash script
│   │   ├── page.jsx                # Home page (assembles all sections)
│   │   └── globals.css             # Global styles + Tailwind CSS v4 config
│   ├── components/
│   │   ├── Navbar.jsx              # Navigation + dark mode toggle + mobile menu
│   │   ├── Hero.jsx                # Hero section with CTA buttons
│   │   ├── Services.jsx            # 4 service cards with icons
│   │   ├── Portfolio.jsx           # Project grid with next/image + hover effects
│   │   ├── Contact.jsx             # Contact form with validation + success state
│   │   ├── Footer.jsx              # Footer with social links
│   │   └── Image.jsx               # Reusable next/image wrapper with fade-in
│   ├── DarkModeContext.jsx         # React Context for dark/light theme state
│   └── data.js                     # Static data: services array, projects array
├── next.config.js                  # Next.js config (image remote patterns)
├── postcss.config.js               # PostCSS config for Tailwind v4
├── tailwind.config.js              # Tailwind config (darkMode: 'class')
└── package.json
```

---

## Key Implementation Details

### 1. Next.js App Router Architecture

The app uses the **App Router** (`src/app/`) with a clear Client/Server Component split:

- `layout.jsx` — **Server Component** — sets metadata, fonts, anti-flash script
- `page.jsx` — **Server Component** — composes the page
- All section components — **Client Components** (`'use client'`) — needed for hooks and Motion animations

### 2. Dark Mode (Zero FOUC)

Three-layer implementation prevents any flash of unstyled content:

```
1. Anti-flash <script> in layout.jsx <head>  → adds 'dark' class to <html> BEFORE React loads
2. DarkModeContext.jsx                        → initializes from localStorage synchronously
3. Tailwind @variant dark                     → CSS responds to .dark class on <html>
```

### 3. SEO Metadata (Next.js Metadata API)

All meta tags are defined as a typed `metadata` export in `layout.jsx`:

```javascript
export const metadata = {
  title: 'Vkcodez Agency — Award-Winning Digital Agency',
  openGraph: { ... },
  twitter: { ... },
  alternates: { canonical: 'https://vkcodez.agency' },
};
```

### 4. Image Optimization (`next/image`)

Portfolio images use `next/image` with `fill` + `sizes` for full automatic optimization:

```jsx
<Image
  src={project.imageUrl}
  alt={project.title}
  fill
  sizes="(max-width: 768px) 100vw, 50vw"
  className="object-cover"
/>
```

This generates WebP/AVIF formats, appropriate srcsets, and prevents layout shift automatically.

### 5. Font Optimization (`next/font`)

Fonts are loaded via `next/font/google` in the root layout — zero layout shift, no external network request at runtime:

```javascript
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });
```

---

## Sections

| Section | Description |
|---------|-------------|
| **Hero** | Agency name, tagline, two CTA buttons, decorative glow |
| **Services** | 4 cards: UI/UX Design, Web Development, Brand Identity, Digital Marketing |
| **Portfolio** | 4 projects in staggered grid with hover zoom (Fintech, E-commerce, Branding, Agency Site) |
| **Contact** | Form with name, email, message; HTML5 validation; animated success message |

---

## Assumptions & Notes

- **Client-side only dark mode** — theme preference stored in `localStorage`; SSR renders light mode then hydrates instantly
- **Contact form is mock** — `setTimeout` simulates a network request; backend integration needed for production
- **No i18n** — English only
- **Target browsers** — Chrome 90+, Firefox 88+, Safari 14+, modern mobile browsers

---

## License

Apache License 2.0

---

Built with ❤️ by Vkcodez Agency
