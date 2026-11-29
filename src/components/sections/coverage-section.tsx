const corridorTiers = [
    {
        code: "01",
        id: "international",
        title: "International Cargo",
        summary: "International air cargo services connecting global markets to African destinations."
    },
    {
        code: "02",
        id: "africa",
        title: "Africa-Wide Distribution",
        summary: "Cross-border cargo distribution connecting destinations across Africa."
    },
    {
        code: "03",
        id: "nigeria",
        title: "Nationwide Nigeria Delivery",
        summary: "Interstate transportation, door-to-door delivery, and last-mile service to communities throughout Nigeria."
    }
];

export function CoverageSection() {
    return (
        <section aria-labelledby="coverageHeading" className="coverage-section" id="coverage">
            <div className="container">
                <div className="coverage-grid">
                    <div className="reveal-section">
                        <div className="section-index section-index--on-dark">04 / Our Network</div>
                        <h2 className="coverage-heading" id="coverageHeading">Connecting Markets &amp; Destinations</h2>
                        <p className="coverage-lead">
                            A network designed to connect international markets to African destinations and deliver
                            cargo throughout Nigeria, from major destinations to remote communities.
                        </p>

                        <div aria-label="DYSTY Freight Corridor Tiers" className="corridor-tiers" role="tablist">
                            {corridorTiers.map((tier, index) => (
                                <button
                                    aria-selected={index === 0}
                                    className={index === 0 ? "corridor-tier-btn is-active" : "corridor-tier-btn"}
                                    data-corridor={tier.id}
                                    key={tier.id}
                                    role="tab"
                                    type="button"
                                >
                                    <span className="tier-code">{tier.code}</span>
                                    <div className="tier-content">
                                        <h3 className="tier-name">{tier.title}</h3>
                                        <p className="tier-summary">{tier.summary}</p>
                                    </div>
                                    <span aria-hidden="true" className="tier-dot" />
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="corridor-canvas reveal-section">
                        <div className="canvas-header">
                            <span>3D Cargo Network Globe</span>
                            <span className="canvas-active-tier" id="activeTierReadout">01 // International Cargo</span>
                        </div>
                        <div aria-label="Interactive 3D Cargo Network Globe" id="globe3dContainer" />
                        <div className="canvas-footer">
                            <span>Drag globe to inspect • Select a tier to explore routes</span>
                            <span
                                style={{
                                    color: "var(--cargo-orange)",
                                    fontFamily: "var(--font-display)",
                                    fontWeight: 700,
                                    fontSize: "0.74rem",
                                    letterSpacing: "0.14em"
                                }}
                            >
                                GLOBAL • AFRICA • NIGERIA
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
