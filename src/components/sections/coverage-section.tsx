import { Markup } from "@/components/shared/markup";

const markup = `
<section aria-labelledby="coverageHeading" class="coverage-section" id="coverage">
<div class="container">
<div class="coverage-grid">
<div class="reveal-section">
<div class="section-index section-index--on-dark">04 / Network Architecture</div>
<h2 class="coverage-heading" id="coverageHeading">
              Integrated Freight Corridors
            </h2>
<p class="coverage-lead">
              A unified cargo architecture linking global supply hubs with regional African distribution and final-mile delivery throughout Nigeria.
            </p>
<div aria-label="DYSTY Freight Corridor Tiers" class="corridor-tiers" role="tablist">
<button aria-selected="true" class="corridor-tier-btn is-active" data-corridor="international" role="tab" type="button">
<span class="tier-code">01</span>
<div class="tier-content">
<h3 class="tier-name">International Cargo</h3>
<p class="tier-summary">Global air and maritime freight intake connecting international origin markets into the DYSTY network.</p>
</div>
<span aria-hidden="true" class="tier-dot"></span>
</button>
<button aria-selected="false" class="corridor-tier-btn" data-corridor="africa" role="tab" type="button">
<span class="tier-code">02</span>
<div class="tier-content">
<h3 class="tier-name">Africa-Wide Distribution</h3>
<p class="tier-summary">Coordinated cross-border freight forwarding and regional cargo movement across African destinations.</p>
</div>
<span aria-hidden="true" class="tier-dot"></span>
</button>
<button aria-selected="false" class="corridor-tier-btn" data-corridor="nigeria" role="tab" type="button">
<span class="tier-code">03</span>
<div class="tier-content">
<h3 class="tier-name">Nationwide Nigeria Delivery</h3>
<p class="tier-summary">Dedicated linehaul and final-mile door-to-door distribution throughout Nigeria.</p>
</div>
<span aria-hidden="true" class="tier-dot"></span>
</button>
</div>
</div>
<!-- Interactive Draggable Three.js 3D Corridor Globe -->
<div class="corridor-canvas reveal-section">
<div class="canvas-header">
<span>3D Orbital Corridor Globe</span>
<span class="canvas-active-tier" id="activeTierReadout">01 // International Cargo</span>
</div>
<div aria-label="Interactive 3D Freight Corridor Globe" id="globe3dContainer"></div>
<div class="canvas-footer">
<span>Drag globe to inspect • Select a tier to isolate arcs</span>
<span style="color: var(--cargo-orange); font-family: var(--font-display); font-weight: 700; font-size: 0.74rem; letter-spacing: 0.14em;">GLOBAL • REGIONAL • LOCAL</span>
</div>
</div>
</div>
</div>
</section>
`;

export function CoverageSection() {
  return <Markup html={markup} />;
}
