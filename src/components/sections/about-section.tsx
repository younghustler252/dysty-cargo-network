import { Markup } from "@/components/shared/markup";

const markup = `
<section aria-labelledby="aboutHeading" class="about-section" id="about">
<div class="container">
<div class="about-top-grid">
<div class="reveal-section">
<div class="section-index section-index--on-light">03 / Corporate Profile</div>
<h2 class="about-heading" id="aboutHeading">
              Connecting Global Markets to Local Communities
            </h2>
<div class="about-accent-rule"></div>
<div class="about-copy">
<p>
<strong>DYSTY Cargo Network</strong> is a multi-destination cargo and logistics company providing international air cargo services, freight forwarding, cross-border cargo distribution, and nationwide delivery solutions.
              </p>
<p>
                Our network is designed to connect international markets to African destinations and deliver cargo throughout Nigeria.
              </p>
</div>
</div>
<div class="about-visual-frame reveal-section">
<div class="about-visual-img-wrap">
<img alt="Large international container terminal and intermodal cargo infrastructure" loading="lazy" onerror="this.src='https://placehold.co/1200x900/071F43/FFFFFF?text=DYSTY+Terminal+Operations'" src="https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&amp;fit=crop&amp;w=1600&amp;q=85"/>
</div>
<div aria-hidden="true" class="about-visual-corner"></div>
</div>
</div>
<div class="about-pillars-bar reveal-section">
<div class="pillar-cell">
<span class="pillar-num">01</span>
<h3 class="pillar-title">Air Freight</h3>
<p class="pillar-desc">Scheduled international air cargo intake from global trade origins.</p>
</div>
<div class="pillar-cell">
<span class="pillar-num">02</span>
<h3 class="pillar-title">Freight Forwarding</h3>
<p class="pillar-desc">Coordinated multi-modal routing, consolidation, and documentation handling.</p>
</div>
<div class="pillar-cell">
<span class="pillar-num">03</span>
<h3 class="pillar-title">Cross-Border Distribution</h3>
<p class="pillar-desc">Structured regional freight movement into African commercial destinations.</p>
</div>
<div class="pillar-cell">
<span class="pillar-num">04</span>
<h3 class="pillar-title">Nationwide Delivery</h3>
<p class="pillar-desc">Direct door-to-door distribution and commercial haulage across Nigeria.</p>
</div>
</div>
</div>
</section>
`;

export function AboutSection() {
  return <Markup html={markup} />;
}
