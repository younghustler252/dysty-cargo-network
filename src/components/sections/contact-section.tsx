import { Markup } from "@/components/shared/markup";

const markup = `
<section aria-labelledby="contactHeading" class="contact-section" id="contact">
<div class="contact-bg">
<img alt="International port gantry cranes and cargo terminal infrastructure" loading="lazy" onerror="this.src='https://placehold.co/1920x900/06152D/FFFFFF?text=DYSTY+Cargo+Network'" src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&amp;fit=crop&amp;w=2000&amp;q=85"/>
</div>
<div aria-hidden="true" class="contact-scrim"></div>
<div class="container contact-layout reveal-section">
<!-- Left Column: Headline, Subcopy & 2x2 Architectural Contact Cards -->
<div>
<div class="section-index section-index--on-dark">05 / Dispatch &amp; Contact</div>
<h2 class="contact-heading" id="contactHeading">Wherever Cargo Needs to Go.</h2>
<p class="contact-subcopy">
            From international air and ocean freight forwarding to direct nationwide delivery across Nigeria, reach our cargo dispatch desk directly or launch an instant rate estimate.
          </p>
<!-- 2x2 Placeholder Contact Cards (Ready for Owner Replacement) -->
<div class="contact-cards-grid">
<!-- Card 1: Headquarters & Cargo Terminal -->
<!-- PLACEHOLDER CONTACT: Replace with official Lagos terminal street address -->
<div class="contact-info-card">
<div>
<div class="contact-card-label">Headquarters &amp; Cargo Terminal</div>
<p class="contact-card-value">
                  Plot 14, Airport Road Cargo Corridor, Ikeja, Lagos, Nigeria
                </p>
</div>
<div>
<span class="placeholder-tag">[Placeholder — Update Address]</span>
</div>
</div>
<!-- Card 2: 24/7 Dispatch Hotline -->
<!-- PLACEHOLDER CONTACT: Replace telephone numbers with live dispatch lines -->
<div class="contact-info-card">
<div>
<div class="contact-card-label">24/7 Dispatch Hotline</div>
<a class="contact-card-link" href="tel:+2348000000000">+234 (0) 800 000 0000</a>
<a class="contact-card-link" href="tel:+2348000000001">+234 (0) 800 000 0001</a>
</div>
<div>
<span class="placeholder-tag">[Placeholder — Update Phone]</span>
</div>
</div>
<!-- Card 3: Cargo Desk & Quotes Email -->
<!-- PLACEHOLDER CONTACT: Replace email addresses with official DYSTY inboxes -->
<div class="contact-info-card">
<div>
<div class="contact-card-label">Cargo Desk &amp; Quotes Email</div>
<a class="contact-card-link" href="mailto:dispatch@dystycargo.com">dispatch@dystycargo.com</a>
<a class="contact-card-link" href="mailto:quotes@dystycargo.com">quotes@dystycargo.com</a>
</div>
<div>
<span class="placeholder-tag">[Placeholder — Update Email]</span>
</div>
</div>
<!-- Card 4: Operating Hours -->
<!-- PLACEHOLDER CONTACT: Update terminal & clearance support schedule if needed -->
<div class="contact-info-card">
<div>
<div class="contact-card-label">Operating Hours</div>
<p class="contact-card-value">
                  Mon – Sat: 07:00 – 21:00 WAT
                </p>
<p style="font-size: 0.82rem; color: rgba(255, 255, 255, 0.72); margin-top: 0.25rem;">
                  24/7 Air &amp; Port Clearance Support
                </p>
</div>
<div>
<span class="placeholder-tag">[Placeholder — Confirm Hours]</span>
</div>
</div>
</div>
</div>
<!-- Right Column: Glassmorphic Direct Dispatch Inquiry Form Card -->
<div class="dispatch-form-card">
<div class="dispatch-form-header">
<span class="section-index section-index--on-dark" style="margin-bottom: 0.35rem;">Direct Dispatch Desk</span>
<h3 class="dispatch-form-title">Send a Direct Freight Inquiry</h3>
<p class="dispatch-form-subtitle">
              Connect straight with our operations coordinators for custom routing, charter space, or commercial haulage.
            </p>
</div>
<form id="directDispatchForm" novalidate="">
<div class="inquiry-grid">
<div class="field-group">
<label class="field-label" for="directName">Name / Company</label>
<input class="field-input" id="directName" name="directName" placeholder="Full name or organization" required="" type="text"/>
</div>
<div class="field-group">
<label class="field-label" for="directContact">Email / Phone</label>
<input class="field-input" id="directContact" name="directContact" placeholder="name@company.com or +234..." required="" type="text"/>
</div>
<div class="field-group">
<label class="field-label" for="directDivision">DYSTY Division</label>
<select class="field-input" id="directDivision" name="directDivision">
<option value="DYSTY AIR">DYSTY AIR — International Air Cargo</option>
<option value="DYSTY ROAD">DYSTY ROAD — Road Freight &amp; Haulage</option>
<option value="DYSTY EXPRESS">DYSTY EXPRESS — Parcels &amp; Express</option>
<option value="DYSTY NATIONWIDE">DYSTY NATIONWIDE — Door-to-Door Nigeria</option>
</select>
</div>
<div class="field-group">
<label class="field-label" for="directRoute">Origin → Destination</label>
<input class="field-input" id="directRoute" name="directRoute" placeholder="e.g. London / Guangzhou → Lagos / Abuja" required="" type="text"/>
</div>
<div class="field-group field-group--full">
<label class="field-label" for="directBrief">Cargo Brief</label>
<textarea class="field-input" id="directBrief" name="directBrief" placeholder="Describe commodity type, approximate weight/dimensions, and target dispatch date..." required=""></textarea>
</div>
<div class="field-group field-group--full dispatch-actions-stack">
<button class="btn btn-primary" style="width: 100%;" type="submit">
                  Send Direct Dispatch Message
                  <svg fill="none" stroke="currentColor" stroke-width="2.2" viewbox="0 0 24 24">
<line x1="5" x2="19" y1="12" y2="12"></line>
<polyline points="12 5 19 12 12 19"></polyline>
</svg>
</button>
<button class="btn btn-outline-light" data-open-inquiry="" style="width: 100%;" type="button">
                  Launch Instant Freight Rate Calculator (USD / NGN)
                </button>
</div>
</div>
<div aria-live="polite" class="inquiry-status" id="directDispatchStatus" role="status"></div>
</form>
</div>
</div>
</section>
`;

export function ContactSection() {
  return <Markup html={markup} />;
}
