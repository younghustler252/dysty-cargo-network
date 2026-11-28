type BrandLogoProps = {
    className?: string;
};

/** Reusable DYSTY brand mark shared by the header and footer. */
export function BrandLogo({ className = "brand-logo-svg" }: BrandLogoProps) {
    return (
        <svg
            aria-label="DYSTY Cargo Network logo"
            className={className}
            fill="none"
            role="img"
            viewBox="0 0 364 112"
            xmlns="http://www.w3.org/2000/svg"
        >
            <rect x="34" y="21" width="52" height="6.5" rx="3.25" fill="#F47721" />
            <rect x="14" y="32" width="68" height="6.5" rx="3.25" fill="#F47721" />
            <rect x="28" y="43" width="46" height="6.5" rx="3.25" fill="#F47721" />
            <path d="M74 21H92L80 49.5H64L74 21Z" fill="#F47721" />
            <path className="logo-navy-fill" d="M104 8H156C184 8 201 23 197 46C193 68 171 80 142 80H108L115 62H143C161 62 174 55 177 43C180 31 170 24 152 24H99L104 8Z" fill="#FFFFFF" />
            <path className="logo-navy-fill" d="M68 80C86 47 126 25 182 26C142 32 108 51 90 80H68Z" fill="#FFFFFF" />
            <path d="M94 80C111 53 142 34 185 28C152 38 128 56 116 80H94Z" fill="#F47721" />
            <g transform="translate(166 25)">
                <polygon points="18,0 36,7 18,14 0,7" fill="#F47721" />
                <polygon points="14,1.5 22,4.6 18,6.2 10,3.1" fill="#FFFFFF" />
                <polygon points="0,9 17,15.5 17,33 0,26.5" fill="#F47721" />
                <polygon points="19,15.5 36,9 36,26.5 19,33" fill="#DF6612" />
            </g>
            <text className="logo-navy-fill" x="215" y="54" fill="#FFFFFF" fontFamily="'Plus Jakarta Sans', sans-serif" fontSize="38" fontStyle="italic" fontWeight="800" letterSpacing="1.5">DYSTY</text>
            <polygon points="215,66 232,65 232,67" fill="#F47721" />
            <text className="logo-navy-fill" x="237" y="69" fill="#FFFFFF" fontFamily="'Plus Jakarta Sans', sans-serif" fontSize="10.2" fontWeight="700" letterSpacing="2.4">CARGO NETWORK</text>
            <polygon points="354,66 337,65 337,67" fill="#F47721" />
            <text className="logo-tagline-fill" x="216" y="85" fill="rgba(255,255,255,0.78)" fontFamily="'Inter', sans-serif" fontSize="10.5" fontStyle="italic" fontWeight="500" letterSpacing="0.4">Global Reach. Local Delivery.</text>
        </svg>
    );
}
