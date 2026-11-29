import { FallbackImage } from "@/components/ui/fallback-image";

const pillars = [
    {
        number: "01",
        title: "International Connections",
        description: "Connecting international markets to African destinations."
    },
    {
        number: "02",
        title: "Cargo Distribution",
        description: "Cross-border cargo distribution across African destinations."
    },
    {
        number: "03",
        title: "Nationwide Reach",
        description: "Delivering cargo throughout Nigeria, including remote communities."
    },
    {
        number: "04",
        title: "Reliable Delivery",
        description: "Moving cargo safely, efficiently, reliably, and seamlessly."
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
                                <strong>DYSTY CARGO NETWORK</strong> is a multi-destination cargo and logistics company
                                providing international air cargo services, freight forwarding, cross-border cargo
                                distribution, and nationwide delivery solutions.
                            </p>
                            <p>
                                With a network designed to connect international markets to African destinations and
                                deliver cargo throughout Nigeria, DYSTY bridges the gap between global shipping and
                                local accessibility.
                            </p>
                            <p>
                                From international air cargo to interstate transportation and last-mile delivery to
                                remote communities, our commitment is to move cargo safely, efficiently, reliably,
                                and seamlessly to its destination.
                            </p>
                        </div>
                    </div>

                    <div className="about-visual-frame reveal-section">
                        <div className="about-visual-img-wrap">
                            <FallbackImage
                                alt="Large international container terminal and intermodal cargo infrastructure"
                                fallbackSrc="https://placehold.co/1200x900/071F43/FFFFFF?text=DYSTY+Terminal+Operations"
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

                <div className="about-pillars-bar reveal-section">
                    <div className="pillar-cell">
                        <span className="pillar-num">OUR MISSION</span>
                        <h3 className="pillar-title">To connect international markets and local communities</h3>
                        <p className="pillar-desc">
                            Through reliable, accessible, and efficient cargo and logistics solutions.
                        </p>
                    </div>
                    <div className="pillar-cell">
                        <span className="pillar-num">OUR VISION</span>
                        <h3 className="pillar-title">To become a trusted international cargo and logistics network</h3>
                        <p className="pillar-desc">
                            Recognized for connecting continents and delivering to every destination, regardless of distance.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
