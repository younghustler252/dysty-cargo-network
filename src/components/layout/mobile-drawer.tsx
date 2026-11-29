const navigation = [
    { number: "01", label: "Home", href: "#home" },
    { number: "02", label: "Services", href: "#services" },
    { number: "03", label: "About", href: "#about" },
    { number: "04", label: "Coverage", href: "#coverage" },
    { number: "05", label: "Contact", href: "#contact" }
];

export function MobileDrawer() {
    return (
        <div aria-hidden="true" className="mobile-drawer" id="mobileDrawer">
            <div className="mobile-drawer-top">
                <span
                    style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 800,
                        letterSpacing: "0.16em",
                        fontSize: "0.8rem",
                        color: "var(--cargo-orange)"
                    }}
                >
                    DYSTY CARGO NETWORK
                </span>
                <button aria-label="Close menu" className="mobile-close-btn" id="closeMobileDrawer" type="button">
                    <svg
                        aria-hidden="true"
                        fill="none"
                        height="20"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        width="20"
                    >
                        <line x1="18" x2="6" y1="6" y2="18" />
                        <line x1="6" x2="18" y1="6" y2="18" />
                    </svg>
                </button>
            </div>

            <ul className="mobile-nav-list">
                {navigation.map((item) => (
                    <li key={item.href}>
                        <a data-drawer-link href={item.href}>
                            <span>{item.number}</span> {item.label}
                        </a>
                    </li>
                ))}
            </ul>

            <div>
                <button
                    className="btn btn-primary"
                    data-open-inquiry=""
                    style={{ width: "100%" }}
                    type="button"
                >
                    Instant Rate Calculator
                    <svg
                        aria-hidden="true"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        viewBox="0 0 24 24"
                    >
                        <line x1="5" x2="19" y1="12" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                    </svg>
                </button>
            </div>
        </div>
    );
}
