import { FallbackImage } from "@/components/ui/fallback-image";

const services = [
    {
        id: "division-air",
        number: "01",
        name: "DYSTY AIR",
        category: "air",
        image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=85",
        fallback: "https://placehold.co/1200x720/071F43/FFFFFF?text=DYSTY+AIR",
        alt: "International cargo freighter loading operations on terminal tarmac",
        tagline: "International air cargo and UK–Africa cargo services.",
        description: "International air cargo, UK–Africa cargo services, air freight and freight forwarding, and personal effects and parcel shipping."
    },
    {
        id: "division-road",
        number: "02",
        name: "DYSTY ROAD",
        category: "road",
        image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=85",
        fallback: "https://placehold.co/900x720/071F43/FFFFFF?text=DYSTY+ROAD",
        alt: "Heavy commercial road freight convoy moving along transit corridor",
        tagline: "Interstate road freight and cargo transportation.",
        description: "Interstate road freight for business and commercial cargo, supporting the movement of goods between destinations."
    },
    {
        id: "division-express",
        number: "03",
        name: "DYSTY EXPRESS",
        category: "express",
        image: "https://images.unsplash.com/photo-1684695747561-9372850cf165?auto=format&fit=crop&w=1200&q=85",
        fallback: "https://placehold.co/900x720/071F43/FFFFFF?text=DYSTY+EXPRESS",
        alt: "Cardboard parcels moving along a conveyor belt inside a logistics warehouse",
        tagline: "Personal effects, parcels and door-to-door delivery.",
        description: "Personal effects and parcel shipping, with door-to-door delivery solutions for individuals and businesses."
    },
    {
        id: "division-nationwide",
        number: "04",
        name: "DYSTY NATIONWIDE",
        category: "nationwide",
        image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1400&q=85",
        fallback: "https://placehold.co/1200x720/071F43/FFFFFF?text=DYSTY+NATIONWIDE",
        alt: "Commercial distribution fleet and logistics terminal for nationwide Nigerian delivery",
        tagline: "Africa-wide distribution and nationwide Nigeria delivery.",
        description: "Africa-wide cargo distribution and nationwide Nigeria delivery, including remote-area and last-mile delivery to communities across the country."
    }
];

export function ServicesSection() {
    return (
        <section aria-labelledby="servicesHeading" className="services-section" id="services">
            <div className="container">
                <div className="services-header reveal-section">
                    <div>
                        <div className="section-index section-index--on-light">02 / Our Services</div>
                        <h2 className="services-heading" id="servicesHeading">Cargo &amp; Logistics Services</h2>
                    </div>
                    <p className="services-lead">
                        From international air cargo and freight forwarding to interstate road freight,
                        door-to-door delivery, and last-mile distribution across Nigeria.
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
                                <FallbackImage
                                    alt={service.alt}
                                    fallbackSrc={service.fallback}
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
