const pillars = [
    {
        number: "01",
        title: "Air Freight",
        description: "Scheduled international air cargo intake from global trade origins."
    },
    {
        number: "02",
        title: "Freight Forwarding",
        description: "Coordinated multi-modal routing, consolidation, and documentation handling."
    },
    {
        number: "03",
        title: "Cross-Border Distribution",
        description: "Structured regional freight movement into African commercial destinations."
    },
    {
        number: "04",
        title: "Nationwide Delivery",
        description: "Direct door-to-door distribution and commercial haulage across Nigeria."
    }
];

export function AboutSection() {
    return (
        <section aria-labelledby="aboutHeading" className="about-section" id="about">
            <div className="container">
                <div className="about-top-grid">
                    <div className="reveal-section">
                        <div className="section-index section-index--on-light">03 / Corporate Profile</div>
                        <h2 className="about-heading" id="aboutHeading">
                            Connecting Global Markets to Local Communities
                        </h2>
                        <div className="about-accent-rule" />
                        <div className="about-copy">
                            <p>
                                <strong>DYSTY Cargo Network</strong> is a multi-destination cargo and logistics company
                                providing international air cargo services, freight forwarding, cross-border cargo
                                distribution, and nationwide delivery solutions.
                            </p>
                            <p>
                                Our network is designed to connect international markets to African destinations and
                                deliver cargo throughout Nigeria.
                            </p>
                        </div>
                    </div>

                    <div className="about-visual-frame reveal-section">
                        <div className="about-visual-img-wrap">
                            <img
                                alt="Large international container terminal and intermodal cargo infrastructure"
                                loading="lazy"
                                onError={(event) => {
                                    event.currentTarget.src = "https://placehold.co/1200x900/071F43/FFFFFF?text=DYSTY+Terminal+Operations";
                                }}
                                src="https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1600&q=85"
                            />
                        </div>
                        <div aria-hidden="true" className="about-visual-corner" />
                    </div>
                </div>

                <div className="about-pillars-bar reveal-section">
                    {pillars.map((pillar) => (
                        <div className="pillar-cell" key={pillar.number}>
                            <span className="pillar-num">{pillar.number}</span>
                            <h3 className="pillar-title">{pillar.title}</h3>
                            <p className="pillar-desc">{pillar.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
