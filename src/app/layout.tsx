import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://dynastyheirship.com";

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: {
        default: "DYSTY Cargo Network | Logistics & Freight Services in Nigeria",
        template: "%s | DYSTY Cargo Network"
    },
    description:
        "DYSTY Cargo Network connects international markets to African destinations through international air cargo, UK–Africa cargo services, Africa-wide distribution, freight forwarding, interstate road freight, and nationwide door-to-door delivery across Nigeria.",
    applicationName: "DYSTY Cargo Network",
    icons: {
        icon: "/icon.svg",
        shortcut: "/icon.svg",
        apple: "/icon.svg"
    },
    alternates: {
        canonical: "/"
    },
    openGraph: {
        type: "website",
        url: siteUrl,
        siteName: "DYSTY Cargo Network",
        title: "DYSTY Cargo Network | Logistics & Freight Services in Nigeria",
        description:
            "International air cargo, UK–Africa cargo services, Africa-wide cargo distribution, freight forwarding, interstate road freight, and nationwide delivery across Nigeria.",
        locale: "en_NG"
    },
    twitter: {
        card: "summary",
        title: "DYSTY Cargo Network | Logistics & Freight Services in Nigeria",
        description:
            "International air cargo, road freight, parcel dispatch, freight forwarding, and nationwide delivery solutions across Nigeria."
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1
        }
    }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html className="scroll-smooth" lang="en-NG">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:ital,wght@0,600;0,700;0,800;1,800&display=swap"
                    rel="stylesheet"
                />
            </head>
            <body>{children}</body>
        </html>
    );
}
