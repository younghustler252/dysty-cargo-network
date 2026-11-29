import { BrandLogo } from "@/components/layout/brand-logo";
import { companyContact } from "@/config/company-contact";

const navigation = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Coverage", href: "#coverage" },
    { label: "Contact", href: "#contact" }
];

const divisions = [
    { label: "DYSTY AIR — International Air Cargo", href: "#division-air" },
    { label: "DYSTY ROAD — Road Freight & Haulage", href: "#division-road" },
    { label: "DYSTY EXPRESS — Parcels & Express", href: "#division-express" },
    { label: "DYSTY NATIONWIDE — Nigeria Delivery", href: "#division-nationwide" }
];

export function SiteFooter() {
    return (
        <footer className="site-footer">
            <div className="container">
                <div className="footer-grid">
                    <div>
                        <a aria-label="DYSTY Cargo Network" className="brand-lockup" href="#home">
                            <BrandLogo />
                        </a>
                        <p className="footer-tagline">
                            Connecting international markets to African destinations and delivering cargo throughout Nigeria.
                        </p>
                    </div>

                    <div>
                        <h3 className="footer-heading">Navigation</h3>
                        <ul className="footer-list">
                            {navigation.map((item) => (
                                <li key={item.href}>
                                    <a href={item.href}>{item.label}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="footer-heading">Service Divisions</h3>
                        <ul className="footer-list">
                            {divisions.map((item) => (
                                <li key={item.href}>
                                    <a href={item.href}>{item.label}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="footer-heading">Dispatch &amp; Terminal</h3>
                        <ul className="footer-list">
                            <li>{companyContact.address}</li>
                            <li><a href={companyContact.phoneHref}>{companyContact.phone}</a></li>
                            <li><a href={companyContact.whatsappHref} rel="noreferrer" target="_blank">WhatsApp</a></li>
                            <li><a href={companyContact.emailHref}>{companyContact.email}</a></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <span>© <span id="footerYear" /> DYSTY Cargo Network. All rights reserved.</span>
                    <span>Global Reach. Local Delivery.</span>
                </div>
            </div>
        </footer>
    );
}
