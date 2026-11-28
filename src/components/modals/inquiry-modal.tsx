import { Markup } from "@/components/shared/markup";

const markup = `
<div aria-hidden="true" aria-labelledby="inquiryModalTitle" aria-modal="true" class="modal-backdrop" id="inquiryModal" role="dialog">
<div class="modal-panel">
<div class="modal-top">
<div>
<span class="section-index section-index--on-dark" style="margin-bottom: 0.25rem;">Instant Estimator &amp; Cargo Desk</span>
<h2 class="modal-title" id="inquiryModalTitle">Calculate Rate &amp; Book Freight</h2>
</div>
<button aria-label="Close inquiry modal" class="modal-close-btn" id="closeInquiryModal" type="button">
<svg fill="none" height="18" stroke="currentColor" stroke-width="2" viewbox="0 0 24 24" width="18">
<line x1="18" x2="6" y1="6" y2="18"></line>
<line x1="6" x2="18" y1="6" y2="18"></line>
</svg>
</button>
</div>
<!-- Live Algorithmic Freight Rate Readout -->
<div class="rate-estimator-card">
<div>
<div style="font-family: var(--font-mono); font-size: 0.7rem; color: rgba(255,255,255,0.68); letter-spacing: 0.1em;">ESTIMATED FREIGHT CHARGE</div>
<div id="estimatedRateDisplay" style="font-family: var(--font-display); font-size: 1.75rem; font-weight: 800; color: var(--cargo-orange); line-height: 1.15; margin-top: 0.2rem;">$680.00</div>
<div id="estimatedTransitDisplay" style="font-family: var(--font-mono); font-size: 0.72rem; color: rgba(255,255,255,0.75); margin-top: 0.25rem;">Est. Transit: 3–5 Business Days • Includes Handling</div>
</div>
<div aria-label="Select Currency" class="currency-toggle-group" role="group">
<button class="currency-btn is-active" data-currency="USD" type="button">USD ($)</button>
<button class="currency-btn" data-currency="NGN" type="button">NGN (₦)</button>
</div>
</div>
<form id="cargoInquiryForm" novalidate="">
<div class="inquiry-grid">
<div class="field-group">
<label class="field-label" for="divisionSelect">DYSTY Division</label>
<select class="field-input" id="divisionSelect" name="divisionSelect">
<option value="DYSTY AIR">DYSTY AIR — International Air Cargo</option>
<option value="DYSTY ROAD">DYSTY ROAD — Road Freight &amp; Haulage</option>
<option value="DYSTY EXPRESS">DYSTY EXPRESS — Parcels &amp; Express Delivery</option>
<option value="DYSTY NATIONWIDE">DYSTY NATIONWIDE — Door-to-Door Nigerian Delivery</option>
</select>
</div>
<div class="field-group">
<label class="field-label" for="corridorTierSelect">Corridor Tier</label>
<select class="field-input" id="corridorTierSelect" name="corridorTierSelect">
<option value="International Cargo">International Cargo</option>
<option value="Africa-Wide Distribution">Africa-Wide Distribution</option>
<option value="Nationwide Nigeria Delivery">Nationwide Nigeria Delivery</option>
</select>
</div>
<div class="field-group field-group--full">
<div style="display: flex; justify-content: space-between; align-items: center;">
<label class="field-label" for="cargoWeightRange">Estimated Cargo Weight</label>
<span id="cargoWeightLabel" style="font-family: var(--font-mono); font-size: 0.78rem; font-weight: 700; color: var(--cargo-orange);">100 KG</span>
</div>
<input id="cargoWeightRange" max="5000" min="10" step="10" style="accent-color: #F47721; cursor: pointer; margin-top: 0.25rem;" type="range" value="100"/>
</div>
<div class="field-group">
<label class="field-label" for="clientName">Name or Organization</label>
<input class="field-input" id="clientName" name="clientName" placeholder="Enter your name or company" required="" type="text"/>
</div>
<div class="field-group">
<label class="field-label" for="clientEmail">Email Address</label>
<input class="field-input" id="clientEmail" name="clientEmail" placeholder="name@organization.com" required="" type="email"/>
</div>
<div class="field-group field-group--full">
<label class="field-label" for="cargoBrief">Origin, Destination &amp; Cargo Notes</label>
<textarea class="field-input" id="cargoBrief" name="cargoBrief" placeholder="Specify origin city/country, Nigerian or African destination, and cargo description..." required=""></textarea>
</div>
<div class="field-group field-group--full" style="margin-top: 0.35rem;">
<button class="btn btn-primary" style="width: 100%;" type="submit">
              Lock Estimate &amp; Submit Freight Inquiry
              <svg fill="none" stroke="currentColor" stroke-width="2.2" viewbox="0 0 24 24">
<line x1="5" x2="19" y1="12" y2="12"></line>
<polyline points="12 5 19 12 12 19"></polyline>
</svg>
</button>
</div>
</div>
<div aria-live="polite" class="inquiry-status" id="inquiryStatus" role="status"></div>
</form>
</div>
</div>
`;

export function InquiryModal() {
  return <Markup html={markup} />;
}
