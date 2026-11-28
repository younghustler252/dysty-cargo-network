import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "DYSTY CARGO NETWORK — Global Reach. Local Delivery.",
    description:
        "DYSTY Cargo Network is a multi-destination cargo and logistics company providing international air cargo services, freight forwarding, cross-border cargo distribution, and nationwide delivery solutions."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html className="scroll-smooth" lang="en">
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
