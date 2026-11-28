import { Markup } from "@/components/shared/markup";

const markup = `
<div aria-hidden="true" aria-labelledby="waybillModalTitle" aria-modal="true" class="modal-backdrop" id="waybillModal" role="dialog">
<div class="modal-panel" style="max-width: 560px;">
<div class="modal-top">
<div>
<span class="section-index section-index--on-dark" style="margin-bottom: 0.25rem;">Waybill Telemetry</span>
<h2 class="modal-title" id="waybillModalTitle">DYSTY-2026-NG</h2>
</div>
<button aria-label="Close waybill modal" class="modal-close-btn" id="closeWaybillModal" type="button">
<svg fill="none" height="18" stroke="currentColor" stroke-width="2" viewbox="0 0 24 24" width="18">
<line x1="18" x2="6" y1="6" y2="18"></line>
<line x1="6" x2="18" y1="6" y2="18"></line>
</svg>
</button>
</div>
<p id="waybillCorridorText" style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--cargo-orange); margin-bottom: 1.25rem;">
        CORRIDOR: INTERNATIONAL CARGO → NIGERIA NATIONWIDE DELIVERY
      </p>
<div id="waybillEventsList" style="display: flex; flex-direction: column; gap: 1rem; border-left: 2px solid var(--cargo-orange); padding-left: 1.15rem;">
<!-- Populated via JS -->
</div>
</div>
</div>
`;

export function WaybillModal() {
  return <Markup html={markup} />;
}
