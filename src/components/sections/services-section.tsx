import { Markup } from "@/components/shared/markup";

const markup = `
<section aria-labelledby="servicesHeading" class="services-section" id="services">
<div class="container">
<div class="services-header reveal-section">
<div>
<div class="section-index section-index--on-light">02 / Divisions</div>
<h2 class="services-heading" id="servicesHeading">Cargo Without Boundaries</h2>
</div>
<p class="services-lead">
            Connected logistics solutions for international shipping, regional distribution, and nationwide delivery.
          </p>
</div>
<div class="services-editorial-grid">
<!-- 01 / DYSTY AIR -->
<article class="service-card service-card--air tilt-card reveal-section" id="division-air">
<div class="service-media">
<span class="service-index-tag">01 / DYSTY AIR</span>
<img alt="International cargo freighter loading operations on terminal tarmac" loading="lazy" onerror="this.src='https://placehold.co/1200x720/071F43/FFFFFF?text=DYSTY+AIR'" src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&amp;fit=crop&amp;w=1400&amp;q=85"/>
</div>
<div class="service-body">
<div>
<div class="service-header-row">
<h3 class="service-title">DYSTY AIR</h3>
<button aria-label="Inquire about DYSTY AIR" class="service-arrow-link" data-division="DYSTY AIR" data-open-inquiry="" type="button">↗</button>
</div>
<p class="service-tagline">International air cargo.</p>
<p class="service-desc">
                  Time-definite air freight forwarding connecting global commercial origins to African destinations with structured customs coordination and onward distribution.
                </p>
</div>
</div>
</article>
<!-- 02 / DYSTY ROAD -->
<article class="service-card service-card--road tilt-card reveal-section" id="division-road">
<div class="service-media">
<span class="service-index-tag">02 / DYSTY ROAD</span>
<img alt="Heavy commercial road freight convoy moving along transit corridor" loading="lazy" onerror="this.src='https://placehold.co/900x720/071F43/FFFFFF?text=DYSTY+ROAD'" src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&amp;fit=crop&amp;w=1200&amp;q=85"/>
</div>
<div class="service-body">
<div>
<div class="service-header-row">
<h3 class="service-title">DYSTY ROAD</h3>
<button aria-label="Inquire about DYSTY ROAD" class="service-arrow-link" data-division="DYSTY ROAD" data-open-inquiry="" type="button">↗</button>
</div>
<p class="service-tagline">Road freight and haulage.</p>
<p class="service-desc">
                  Dedicated commercial haulage and cross-border overland freight capacity engineered for industrial, wholesale, and palletized cargo movements.
                </p>
</div>
</div>
</article>
<!-- 03 / DYSTY EXPRESS -->
<article class="service-card service-card--express tilt-card reveal-section" id="division-express">
<div class="service-media">
<span class="service-index-tag">03 / DYSTY EXPRESS</span>
<img alt="Precision parcel sorting and express cargo handling facility" loading="lazy" onerror="this.src='https://placehold.co/900x720/071F43/FFFFFF?text=DYSTY+EXPRESS'" src="https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&amp;fit=crop&amp;w=1200&amp;q=85"/>
</div>
<div class="service-body">
<div>
<div class="service-header-row">
<h3 class="service-title">DYSTY EXPRESS</h3>
<button aria-label="Inquire about DYSTY EXPRESS" class="service-arrow-link" data-division="DYSTY EXPRESS" data-open-inquiry="" type="button">↗</button>
</div>
<p class="service-tagline">Parcels and express delivery.</p>
<p class="service-desc">
                  Expedited parcel dispatch for priority commercial consignments, business documents, and time-sensitive packages with disciplined chain-of-custody.
                </p>
</div>
</div>
</article>
<!-- 04 / DYSTY NATIONWIDE -->
<article class="service-card service-card--nationwide tilt-card reveal-section" id="division-nationwide">
<div class="service-media">
<span class="service-index-tag">04 / DYSTY NATIONWIDE</span>
<img alt="Commercial distribution fleet and logistics terminal for nationwide Nigerian delivery" loading="lazy" onerror="this.src='https://placehold.co/1200x720/071F43/FFFFFF?text=DYSTY+NATIONWIDE'" src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&amp;fit=crop&amp;w=1400&amp;q=85"/>
</div>
<div class="service-body">
<div>
<div class="service-header-row">
<h3 class="service-title">DYSTY NATIONWIDE</h3>
<button aria-label="Inquire about DYSTY NATIONWIDE" class="service-arrow-link" data-division="DYSTY NATIONWIDE" data-open-inquiry="" type="button">↗</button>
</div>
<p class="service-tagline">Door-to-door Nigerian delivery.</p>
<p class="service-desc">
                  Comprehensive domestic logistics network linking international freight terminals and regional hubs directly to businesses and recipients across Nigeria.
                </p>
</div>
</div>
</article>
</div>
</div>
</section>
`;

export function ServicesSection() {
  return <Markup html={markup} />;
}
