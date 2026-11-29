export function HeroSection() {
    return (
        <section aria-label="Cargo and logistics services across Nigeria" className="hero" id="home">
            <div className="hero-webgl-stage" id="hero3dStage" />
            <div aria-hidden="true" className="hero-scrim" />
            <div aria-hidden="true" className="hero-frame-lines">
                <div className="hero-rail-left" />
                <div className="hero-rail-right">
                    <span><span className="index-highlight">01</span> — 05</span>
                    <span className="hero-rail-tick" />
                    <span>FREIGHT CORRIDOR</span>
                </div>
            </div>

            <div className="container hero-stage">
                <div className="hero-editorial-block">
                    <div className="hero-eyebrow hero-anim">
                        <span className="hero-eyebrow-line" />
                        <span className="hero-eyebrow-label">01 // Cargo &amp; Logistics Network</span>
                    </div>
                    <h1 className="hero-headline hero-anim">
                        Cargo &amp; Logistics.
                        <span className="hero-headline-accent">Global Reach. Local Delivery.</span>
                    </h1>
                    <p className="hero-subcopy hero-anim">
                        International air cargo, freight forwarding, cross-border cargo distribution, and nationwide
                        delivery connecting international markets to African destinations and communities across Nigeria.
                    </p>

                    <div className="hero-tracker-box hero-anim">
                        <form className="hero-tracker-form" id="heroWaybillForm">
                            <input
                                aria-label="Waybill Tracking ID"
                                className="hero-tracker-input"
                                id="heroWaybillInput"
                                placeholder="Track Waybill ID (e.g. DYSTY-2026-NG)"
                                type="text"
                            />
                            <button className="hero-tracker-btn" type="submit">Track Cargo</button>
                        </form>
                        <div className="hero-tracker-hint">
                            <span>Try sample:</span>
                            <button className="sample-waybill-chip" data-sample-waybill="DYSTY-2026-NG" type="button">
                                DYSTY-2026-NG
                            </button>
                            <span>•</span>
                            <button className="sample-waybill-chip" data-sample-waybill="DYSTY-AIR-409" type="button">
                                DYSTY-AIR-409
                            </button>
                        </div>
                    </div>

                    <div className="hero-actions hero-anim">
                        <button className="btn btn-primary" data-open-inquiry="" type="button">
                            Calculate Freight Rate
                            <svg fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                                <line x1="5" x2="19" y1="12" y2="12" />
                                <polyline points="12 5 19 12 12 19" />
                            </svg>
                        </button>
                        <a className="btn btn-outline-light" href="#services">Explore Divisions</a>
                    </div>
                </div>
            </div>

            <div aria-hidden="true" className="hero-3d-badge">
                <span className="pulse-dot" />
                <span>INTERACTIVE CARGO NETWORK • MOVE CURSOR TO INSPECT • SCROLL TO EXPLORE</span>
            </div>

            <div className="hero-service-strip">
                <div className="container">
                    <div className="strip-grid">
                        <a className="strip-cell" href="#division-air">
                            <div className="strip-cell-top">
                                <span className="strip-cell-title"><span className="strip-cell-num">01</span> DYSTY AIR</span>
                                <span aria-hidden="true" className="strip-cell-arrow">↗</span>
                            </div>
                            <p className="strip-cell-desc">International air cargo</p>
                        </a>
                        <a className="strip-cell" href="#division-road">
                            <div className="strip-cell-top">
                                <span className="strip-cell-title"><span className="strip-cell-num">02</span> DYSTY ROAD</span>
                                <span aria-hidden="true" className="strip-cell-arrow">↗</span>
                            </div>
                            <p className="strip-cell-desc">Road freight and haulage</p>
                        </a>
                        <a className="strip-cell" href="#division-express">
                            <div className="strip-cell-top">
                                <span className="strip-cell-title"><span className="strip-cell-num">03</span> DYSTY EXPRESS</span>
                                <span aria-hidden="true" className="strip-cell-arrow">↗</span>
                            </div>
                            <p className="strip-cell-desc">Parcels and express delivery</p>
                        </a>
                        <a className="strip-cell" href="#division-nationwide">
                            <div className="strip-cell-top">
                                <span className="strip-cell-title"><span className="strip-cell-num">04</span> DYSTY NATIONWIDE</span>
                                <span aria-hidden="true" className="strip-cell-arrow">↗</span>
                            </div>
                            <p className="strip-cell-desc">Door-to-door Nigerian delivery</p>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
