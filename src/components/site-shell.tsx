import { SiteHeader } from "@/components/layout/site-header";
import { MobileDrawer } from "@/components/layout/mobile-drawer";
import { SiteFooter } from "@/components/layout/site-footer";
import { InquiryModal } from "@/components/modals/inquiry-modal";
import { WaybillModal } from "@/components/modals/waybill-modal";
import { DystyScripts } from "@/components/scripts/dysty-scripts";
import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { CoverageSection } from "@/components/sections/coverage-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ServicesSection } from "@/components/sections/services-section";

/** Composes the page from focused layout, section, and modal components. */
export function SiteShell() {
    return (
        <>
            <DystyScripts />
            <SiteHeader />
            <MobileDrawer />
            <main>
                <HeroSection />
                <ServicesSection />
                <AboutSection />
                <CoverageSection />
                <ContactSection />
            </main>
            <SiteFooter />
            <InquiryModal />
            <WaybillModal />
        </>
    );
}
