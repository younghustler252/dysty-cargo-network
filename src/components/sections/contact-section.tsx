export function ContactSection() {
    return (
        <section aria-labelledby="contactHeading" className="contact-section" id="contact">
            <div className="contact-bg">
                <img
                    alt="International port gantry cranes and cargo terminal infrastructure"
                    loading="lazy"
                    onError={(event) => {
                        event.currentTarget.src = "https://placehold.co/1920x900/06152D/FFFFFF?text=DYSTY+Cargo+Network";
                    }}
                    src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=2000&q=85"
                />
            </div>
            <div aria-hidden="true" className="contact-scrim" />

            <div className="container contact-layout reveal-section">
                <div>
                    <div className="section-index section-index--on-dark">05 / Dispatch &amp; Contact</div>
                    <h2 className="contact-heading" id="contactHeading">Wherever Cargo Needs to Go.</h2>
                    <p className="contact-subcopy">
                        From international air and ocean freight forwarding to direct nationwide delivery across Nigeria,
                        reach our cargo dispatch desk directly or launch an instant rate estimate.
                    </p>

                    <div className="contact-cards-grid">
                        <div className="contact-info-card">
                            <div>
                                <div className="contact-card-label">Headquarters &amp; Cargo Terminal</div>
                                <p className="contact-card-value">
                                    Plot 14, Airport Road Cargo Corridor, Ikeja, Lagos, Nigeria
                                </p>
                            </div>
                            <div><span className="placeholder-tag">[Placeholder — Update Address]</span></div>
                        </div>

                        <div className="contact-info-card">
                            <div>
                                <div className="contact-card-label">24/7 Dispatch Hotline</div>
                                <a className="contact-card-link" href="tel:+2348000000000">+234 (0) 800 000 0000</a>
                                <a className="contact-card-link" href="tel:+2348000000001">+234 (0) 800 000 0001</a>
                            </div>
                            <div><span className="placeholder-tag">[Placeholder — Update Phone]</span></div>
                        </div>

                        <div className="contact-info-card">
                            <div>
                                <div className="contact-card-label">Cargo Desk &amp; Quotes Email</div>
                                <a className="contact-card-link" href="mailto:dispatch@dystycargo.com">dispatch@dystycargo.com</a>
                                <a className="contact-card-link" href="mailto:quotes@dystycargo.com">quotes@dystycargo.com</a>
                            </div>
                            <div><span className="placeholder-tag">[Placeholder — Update Email]</span></div>
                        </div>

                        <div className="contact-info-card">
                            <div>
                                <div className="contact-card-label">Operating Hours</div>
                                <p className="contact-card-value">Mon – Sat: 07:00 – 21:00 WAT</p>
                                <p style={{ fontSize: "0.82rem", color: "rgba(255, 255, 255, 0.72)", marginTop: "0.25rem" }}>
                                    24/7 Air &amp; Port Clearance Support
                                </p>
                            </div>
                            <div><span className="placeholder-tag">[Placeholder — Confirm Hours]</span></div>
                        </div>
                    </div>
                </div>

                <div className="dispatch-form-card">
                    <div className="dispatch-form-header">
                        <span className="section-index section-index--on-dark" style={{ marginBottom: "0.35rem" }}>
                            Direct Dispatch Desk
                        </span>
                        <h3 className="dispatch-form-title">Send a Direct Freight Inquiry</h3>
                        <p className="dispatch-form-subtitle">
                            Connect straight with our operations coordinators for custom routing, charter space, or
                            commercial haulage.
                        </p>
                    </div>

                    <form id="directDispatchForm" noValidate>
                        <div className="inquiry-grid">
                            <div className="field-group">
                                <label className="field-label" htmlFor="directName">Name / Company</label>
                                <input className="field-input" id="directName" name="directName" placeholder="Full name or organization" required type="text" />
                            </div>
                            <div className="field-group">
                                <label className="field-label" htmlFor="directContact">Email / Phone</label>
                                <input className="field-input" id="directContact" name="directContact" placeholder="name@company.com or +234..." required type="text" />
                            </div>
                            <div className="field-group">
                                <label className="field-label" htmlFor="directDivision">DYSTY Division</label>
                                <select className="field-input" id="directDivision" name="directDivision">
                                    <option value="DYSTY AIR">DYSTY AIR — International Air Cargo</option>
                                    <option value="DYSTY ROAD">DYSTY ROAD — Road Freight &amp; Haulage</option>
                                    <option value="DYSTY EXPRESS">DYSTY EXPRESS — Parcels &amp; Express</option>
                                    <option value="DYSTY NATIONWIDE">DYSTY NATIONWIDE — Door-to-Door Nigeria</option>
                                </select>
                            </div>
                            <div className="field-group">
                                <label className="field-label" htmlFor="directRoute">Origin → Destination</label>
                                <input className="field-input" id="directRoute" name="directRoute" placeholder="e.g. London / Guangzhou → Lagos / Abuja" required type="text" />
                            </div>
                            <div className="field-group field-group--full">
                                <label className="field-label" htmlFor="directBrief">Cargo Brief</label>
                                <textarea className="field-input" id="directBrief" name="directBrief" placeholder="Describe commodity type, approximate weight/dimensions, and target dispatch date..." required />
                            </div>
                            <div className="field-group field-group--full dispatch-actions-stack">
                                <button className="btn btn-primary" style={{ width: "100%" }} type="submit">
                                    Send Direct Dispatch Message
                                    <svg fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                                        <line x1="5" x2="19" y1="12" y2="12" />
                                        <polyline points="12 5 19 12 12 19" />
                                    </svg>
                                </button>
                                <button className="btn btn-outline-light" data-open-inquiry="" style={{ width: "100%" }} type="button">
                                    Launch Instant Freight Rate Calculator (USD / NGN)
                                </button>
                            </div>
                        </div>
                        <div aria-live="polite" className="inquiry-status" id="directDispatchStatus" role="status" />
                    </form>
                </div>
            </div>
        </section>
    );
}
