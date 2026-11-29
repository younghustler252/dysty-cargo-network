# DYSTY Cargo Network

A Next.js App Router implementation of the DYSTY Cargo Network website, based on the supplied HTML design.

## Stack

- Next.js 15 (App Router)
- React 19
- TypeScript
- Global CSS (the original design system and responsive styles are preserved)
- Three.js r128 and GSAP 3.12 loaded from their public CDNs for the original 3D and motion effects

## Getting started

Use Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Useful scripts

```bash
npm run dev       # local development
npm run build     # production build
npm run start     # serve production build
npm run lint      # ESLint
npm run typecheck # TypeScript check
```

## Project structure

```text
src/
  app/
    globals.css   # original DYSTY styling and design tokens
    layout.tsx    # root layout, metadata and font loading
    page.tsx      # home page route
  components/
    site-shell.tsx # React components for the original site regions and client-side setup
docs/
  original-design.html # supplied standalone HTML retained as a reference
public/
  js/
    dysty.js      # existing interactions, estimator, tracking demo and Three.js scenes
```

## Important integration notes

- To preserve the supplied design and its DOM-based interactions during the framework migration, the major page regions are currently rendered through React components using the original HTML fragments. This gives the project a working Next.js App Router foundation; the next refactor can turn each section and form into fully declarative JSX components.
- The website's existing quote and contact forms currently show client-side confirmation only. They are not connected to an email service, CRM, or backend.
- The waybill tracker currently uses demonstration records and a generic fallback. It is **not live shipment tracking** and must be connected to DYSTY's actual logistics/waybill provider before being presented as operational tracking.
- The freight estimator uses the rates and rules in the supplied front-end script. Confirm these with DYSTY before publishing them as commercial quotes.
- Three.js, GLTFLoader and GSAP are loaded from CDNs. The 3D experience therefore requires network access to those CDNs.
- The supplied Unsplash image URLs are retained as remote image sources.

## Before production

1. Replace any placeholder contact details in the source design with verified company details.
2. Connect quote and dispatch forms to a secure server-side endpoint.
3. Integrate the real tracking provider and remove demonstration waybill responses.
4. Validate freight pricing, coverage claims, and service descriptions with DYSTY.
5. Consider self-hosting critical fonts, images, and animation libraries for reliability.
