"use client";

import { Markup } from "@/components/shared/markup";

const markup = "<div aria-hidden=\"true\" aria-labelledby=\"waybillModalTitle\" aria-modal=\"true\" class=\"modal-backdrop\" id=\"waybillModal\" role=\"dialog\">\n<div class=\"modal-panel\" style=\"max-width: 560px;\">\n<div class=\"modal-top\">\n<div>\n<span class=\"section-index section-index--on-dark\" style=\"margin-bottom: 0.25rem;\">Waybill Telemetry</span>\n<h2 class=\"modal-title\" id=\"waybillModalTitle\">DYSTY-2026-NG</h2>\n</div>\n<button aria-label=\"Close waybill modal\" class=\"modal-close-btn\" id=\"closeWaybillModal\" type=\"button\">\n<svg fill=\"none\" height=\"18\" stroke=\"currentColor\" stroke-width=\"2\" viewbox=\"0 0 24 24\" width=\"18\">\n<line x1=\"18\" x2=\"6\" y1=\"6\" y2=\"18\"></line>\n<line x1=\"6\" x2=\"18\" y1=\"6\" y2=\"18\"></line>\n</svg>\n</button>\n</div>\n<p id=\"waybillCorridorText\" style=\"font-family: var(--font-mono); font-size: 0.78rem; color: var(--cargo-orange); margin-bottom: 1.25rem;\">\n        CORRIDOR: INTERNATIONAL CARGO → NIGERIA NATIONWIDE DELIVERY\n      </p>\n<div id=\"waybillEventsList\" style=\"display: flex; flex-direction: column; gap: 1rem; border-left: 2px solid var(--cargo-orange); padding-left: 1.15rem;\">\n<!-- Populated via JS -->\n</div>\n</div>\n</div>";

export function WaybillModal() {
  return <Markup html={markup} />;
}
