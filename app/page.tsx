import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { LabStorySection } from "@/components/sections/LabStorySection";
import { DiagnosticBookingSection } from "@/components/sections/DiagnosticBookingSection";
import { TrustHighlights } from "@/components/sections/TrustHighlights";
import { DiagnosticServices } from "@/components/sections/DiagnosticServices";
import { PopularTests } from "@/components/sections/PopularTests";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { TestingNetwork } from "@/components/sections/TestingNetwork";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { ContactLocation } from "@/components/sections/ContactLocation";
import { FAQSection } from "@/components/sections/FAQSection";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <LabStorySection />
        <DiagnosticBookingSection />
        <TrustHighlights />
        <DiagnosticServices />
        <PopularTests />
        <HowItWorks />
        <TestingNetwork />
        <FinalCTA />
        <ContactLocation />
        <FAQSection />
      </main>
      <Footer />
    </>
  );
}
