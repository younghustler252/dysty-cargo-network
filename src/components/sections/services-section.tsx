const services = [
    {
        id: "division-air",
        number: "01",
        name: "DYSTY AIR",
        category: "air",
        image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=85",
        fallback: "https://placehold.co/1200x720/071F43/FFFFFF?text=DYSTY+AIR",
        alt: "International cargo freighter loading operations on terminal tarmac",
        tagline: "International air cargo.",
        description: "Time-definite air freight forwarding connecting global commercial origins to African destinations with structured customs coordination and onward distribution."
    },
    {
        id: "division-road",
        number: "02",
        name: "DYSTY ROAD",
        category: "road",
        image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=85",
        fallback: "https://placehold.co/900x720/071F43/FFFFFF?text=DYSTY+ROAD",
        alt: "Heavy commercial road freight convoy moving along transit corridor",
        tagline: "Road freight and haulage.",
        description: "Dedicated commercial haulage and cross-border overland freight capacity engineered for industrial, wholesale, and palletized cargo movements."
    },
    {
        id: "division-express",
        number: "03",
        name: "DYSTY EXPRESS",
        category: "express",
        image: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1200&q=85",
        fallback: "https://placehold.co/900x720/071F43/FFFFFF?text=DYSTY+EXPRESS",
        alt: "Precision parcel sorting and express cargo handling facility",
        tagline: "Parcels and express delivery.",
        description: "Expedited parcel dispatch for priority commercial consignments, business documents, and time-sensitive packages with disciplined chain-of-custody."
    },
    {
        id: "division-nationwide",
        number: "04",
        name: "DYSTY NATIONWIDE",
        category: "nationwide",
        image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1400&q=85",
        fallback: "https://placehold.co/1200x720/071F43/FFFFFF?text=DYSTY+NATIONWIDE",
        alt: "Commercial distribution fleet and logistics terminal for nationwide Nigerian delivery",
        tagline: "Door-to-door Nigerian delivery.",
        description: "Comprehensive domestic logistics network linking international freight terminals and regional hubs directly to businesses and recipients across Nigeria."
    }
];

export function ServicesSection() {
    return (
        <section aria-labelledby="servicesHeading" className="services-section" id="services">
            <div className="container">
                <div className="services-header reveal-section">
                    <div>
                        <div className="section-index section-index--on-light">02 / Divisions</div>
                        <h2 className="services-heading" id="servicesHeading">Cargo Without Boundaries</h2>
                    </div>
                    <p className="services-lead">
                        Connected logistics solutions for international shipping, regional distribution, and nationwide delivery.
                    </p>
                </div>

                <div className="services-editorial-grid">
                    {services.map((service) => (
                        <article
                            className={`service-card service-card--${service.category} tilt-card reveal-section`}
                            id={service.id}
                            key={service.id}
                        >
                            <div className="service-media">
                                <span className="service-index-tag">{service.number} / {service.name}</span>
                                <img
                                    alt={service.alt}
                                    loading="lazy"
                                    onError={(event) => {
                                        event.currentTarget.src = service.fallback;
                                    }}
                                    src={service.image}
                                />
                            </div>
                            <div className="service-body">
                                <div>
                                    <div className="service-header-row">
                                        <h3 className="service-title">{service.name}</h3>
                                        <button
                                            aria-label={`Inquire about ${service.name}`}
                                            className="service-arrow-link"
                                            data-division={service.name}
                                            data-open-inquiry=""
                                            type="button"
                                        >
                                            ↗
                                        </button>
                                    </div>
                                    <p className="service-tagline">{service.tagline}</p>
                                    <p className="service-desc">{service.description}</p>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
