import { Markup } from "@/components/shared/markup";

const markup = `
<section aria-label="Global Freight Experience 3D Hero" class="hero" id="home">
<!-- Real-time Three.js 3D DYSTY Semi-Truck & Highway Stage -->
<div class="hero-webgl-stage" id="hero3dStage"></div>
<!-- Directional Deep Navy Atmospheric Scrims -->
<div aria-hidden="true" class="hero-scrim"></div>
<!-- Integrated Architectural Route Rules & Waypoint Index -->
<div aria-hidden="true" class="hero-frame-lines">
<div class="hero-rail-left"></div>
<div class="hero-rail-right">
<span><span class="index-highlight">01</span> — 05</span>
<span class="hero-rail-tick"></span>
<span>FREIGHT CORRIDOR</span>
</div>
</div>
<!-- Oversized Editorial Hero Typography + Waybill Tracker -->
<div class="container hero-stage">
<div class="hero-editorial-block">
<div class="hero-eyebrow hero-anim">
<span class="hero-eyebrow-line"></span>
<span class="hero-eyebrow-label">01 // Global Freight Experience</span>
</div>
<h1 class="hero-headline hero-anim">
            Global Reach.
            <span class="hero-headline-accent">Local Delivery.</span>
</h1>
<p class="hero-subcopy hero-anim">
            Connecting international markets to African destinations and delivering cargo across Nigeria.
          </p>
<!-- Instant Shipment Waybill Tracker -->
<div class="hero-tracker-box hero-anim">
<form class="hero-tracker-form" id="heroWaybillForm">
<input aria-label="Waybill Tracking ID" class="hero-tracker-input" id="heroWaybillInput" placeholder="Track Waybill ID (e.g. DYSTY-2026-NG)" type="text"/>
<button class="hero-tracker-btn" type="submit">Track Cargo</button>
</form>
<div class="hero-tracker-hint">
<span>Try sample:</span>
<button class="sample-waybill-chip" data-sample-waybill="DYSTY-2026-NG" type="button">DYSTY-2026-NG</button>
<span>•</span>
<button class="sample-waybill-chip" data-sample-waybill="DYSTY-AIR-409" type="button">DYSTY-AIR-409</button>
</div>
</div>
<div class="hero-actions hero-anim">
<button class="btn btn-primary" data-open-inquiry="" type="button">
              Calculate Freight Rate
              <svg fill="none" stroke="currentColor" stroke-width="2.2" viewbox="0 0 24 24">
<line x1="5" x2="19" y1="12" y2="12"></line>
<polyline points="12 5 19 12 12 19"></polyline>
</svg>
</button>
<a class="btn btn-outline-light" href="#services">
              Explore Divisions
            </a>
</div>
</div>
</div>
<!-- Interactive 3D Rig Hint Pill -->
<div aria-hidden="true" class="hero-3d-badge">
<span class="pulse-dot"></span>
<span>3D FLEET TELEMETRY • MOVE CURSOR TO INSPECT • SCROLL TO DISPATCH</span>
</div>
<!-- Bottom Horizontal Service Strip Integrated into Hero Base -->
<div class="hero-service-strip">
<div class="container">
<div class="strip-grid">
<a class="strip-cell" href="#division-air">
<div class="strip-cell-top">
<span class="strip-cell-title"><span class="strip-cell-num">01</span> DYSTY AIR</span>
<span aria-hidden="true" class="strip-cell-arrow">↗</span>
</div>
<p class="strip-cell-desc">International air cargo</p>
</a>
<a class="strip-cell" href="#division-road">
<div class="strip-cell-top">
<span class="strip-cell-title"><span class="strip-cell-num">02</span> DYSTY ROAD</span>
<span aria-hidden="true" class="strip-cell-arrow">↗</span>
</div>
<p class="strip-cell-desc">Road freight and haulage</p>
</a>
<a class="strip-cell" href="#division-express">
<div class="strip-cell-top">
<span class="strip-cell-title"><span class="strip-cell-num">03</span> DYSTY EXPRESS</span>
<span aria-hidden="true" class="strip-cell-arrow">↗</span>
</div>
<p class="strip-cell-desc">Parcels and express delivery</p>
</a>
<a class="strip-cell" href="#division-nationwide">
<div class="strip-cell-top">
<span class="strip-cell-title"><span class="strip-cell-num">04</span> DYSTY NATIONWIDE</span>
<span aria-hidden="true" class="strip-cell-arrow">↗</span>
</div>
<p class="strip-cell-desc">Door-to-door Nigerian delivery</p>
</a>
</div>
</div>
</div>
</section>
`;

export function HeroSection() {
  return <Markup html={markup} />;
}
