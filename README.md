# DYSTY Cargo Network

A Next.js App Router website for DYSTY Cargo Network, based on the supplied original design.

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Global CSS design system
- Three.js r128 and GSAP 3.12 loaded from public CDNs for the 3D and motion effects

## Getting started

Use Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

```text
src/
  app/
    globals.css             # Global design tokens, layout and responsive styles
    layout.tsx              # Root layout, metadata and font loading
    page.tsx                # Home page route
  components/
    layout/
      brand-logo.tsx        # Reusable DYSTY logo
      site-header.tsx       # Desktop header and navigation
      mobile-drawer.tsx     # Mobile navigation drawer
      site-footer.tsx       # Footer and footer navigation
    sections/
      hero-section.tsx      # Hero, waybill entry and service shortcuts
      services-section.tsx # Four service division cards
      about-section.tsx     # Company profile and service pillars
      coverage-section.tsx  # Freight corridor presentation and globe
      contact-section.tsx   # Contact details and dispatch inquiry form
    modals/
      inquiry-modal.tsx     # Freight rate estimator and inquiry modal
      waybill-modal.tsx     # Waybill status presentation modal
    scripts/
      dysty-scripts.tsx     # Client-side loader for legacy motion scripts
    shared/
      markup.tsx            # Temporary renderer for preserved original HTML
    site-shell.tsx          # Page composition only
  app/globals.css           # Existing design system (kept global for now)
public/js/dysty.js          # Existing interactions, estimator, tracking demo and 3D scenes
docs/original-design.html  # Original supplied HTML reference
```

## Refactoring notes

The page is now divided into named layout, section, modal, and script-loader components. The header and footer use a shared React `BrandLogo` component. The original design and its CSS class names are preserved.

To reduce migration risk, the five large content sections and the two modal bodies still render their original HTML through the small `Markup` helper. This is an intentional intermediate step: each section now has a clear home, and those files can be converted from HTML strings to declarative JSX independently without changing the page composition. The legacy interactions remain in `public/js/dysty.js` for now.

## Useful scripts

```bash
npm run dev       # local development
npm run build     # production build
npm run start     # serve production build
npm run lint      # ESLint
npm run typecheck # TypeScript check
```

## Important integration notes

- Quote and contact forms currently show client-side confirmation only. They are not connected to an email service, CRM, or backend.
- The waybill tracker uses demonstration records and a generic fallback. It is not live shipment tracking.
- Freight estimator rates and rules are frontend demonstration values and must be confirmed by DYSTY before commercial use.
- Three.js, GLTFLoader and GSAP are loaded from CDNs, so the 3D experience requires network access to those CDNs.
- Contact details in the design are placeholders and must be replaced with verified company details before launch.
