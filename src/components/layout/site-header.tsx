import { BrandLogo } from "@/components/layout/brand-logo";

const navigation = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Coverage", href: "#coverage" },
    { label: "Contact", href: "#contact" }
];

export function SiteHeader() {
    return (
        <header className="site-header" id="siteHeader">
            <div className="container header-inner">
                <a aria-label="DYSTY Cargo Network — Home" className="brand-lockup" href="#home">
                    <BrandLogo />
                </a>
                <div className="header-right">
                    <nav aria-label="Main Navigation">
                        <ul className="nav-links">
                            {navigation.map((item, index) => (
                                <li key={item.href}>
                                    <a className={index === 0 ? "nav-link is-active" : "nav-link"} href={item.href}>
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <button className="btn btn-primary btn-nav" data-open-inquiry="" type="button">
                        Instant Quote
                    </button>
                    <button
                        aria-expanded="false"
                        aria-label="Open menu"
                        className="mobile-menu-btn"
                        id="openMobileDrawer"
                        type="button"
                    >
                        <svg
                            aria-hidden="true"
                            fill="none"
                            height="22"
                            stroke="currentColor"
                            strokeLinecap="square"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                            width="22"
                        >
                            <line x1="3" x2="21" y1="7" y2="7" />
                            <line x1="3" x2="21" y1="12" y2="12" />
                            <line x1="3" x2="21" y1="17" y2="17" />
                        </svg>
                    </button>
                </div>
            </div>
        </header>
    );
}
