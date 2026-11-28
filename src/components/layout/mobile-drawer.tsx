"use client";

import { Markup } from "@/components/shared/markup";

const markup = "<div aria-hidden=\"true\" class=\"mobile-drawer\" id=\"mobileDrawer\">\n<div class=\"mobile-drawer-top\">\n<span style=\"font-family: var(--font-display); font-weight: 800; letter-spacing: 0.16em; font-size: 0.8rem; color: var(--cargo-orange);\">DYSTY CARGO NETWORK</span>\n<button aria-label=\"Close menu\" class=\"mobile-close-btn\" id=\"closeMobileDrawer\" type=\"button\">\n<svg fill=\"none\" height=\"20\" stroke=\"currentColor\" stroke-width=\"2\" viewbox=\"0 0 24 24\" width=\"20\">\n<line x1=\"18\" x2=\"6\" y1=\"6\" y2=\"18\"></line>\n<line x1=\"6\" x2=\"18\" y1=\"6\" y2=\"18\"></line>\n</svg>\n</button>\n</div>\n<ul class=\"mobile-nav-list\">\n<li><a data-drawer-link=\"\" href=\"#home\"><span>01</span> Home</a></li>\n<li><a data-drawer-link=\"\" href=\"#services\"><span>02</span> Services</a></li>\n<li><a data-drawer-link=\"\" href=\"#about\"><span>03</span> About</a></li>\n<li><a data-drawer-link=\"\" href=\"#coverage\"><span>04</span> Coverage</a></li>\n<li><a data-drawer-link=\"\" href=\"#contact\"><span>05</span> Contact</a></li>\n</ul>\n<div>\n<button class=\"btn btn-primary\" data-open-inquiry=\"\" style=\"width: 100%;\" type=\"button\">\n        Instant Rate Calculator\n        <svg fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" viewbox=\"0 0 24 24\">\n<line x1=\"5\" x2=\"19\" y1=\"12\" y2=\"12\"></line>\n<polyline points=\"12 5 19 12 12 19\"></polyline>\n</svg>\n</button>\n</div>\n</div>";

export function MobileDrawer() {
  return <Markup html={markup} />;
}
