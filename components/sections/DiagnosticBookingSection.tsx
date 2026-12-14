import { HomeCollectionForm } from "@/components/sections/HomeCollectionForm";
import { PromotionalCarousel } from "@/components/sections/PromotionalCarousel";
import { QuickActions } from "@/components/sections/QuickActions";

export function DiagnosticBookingSection() {
  return (
    <section aria-label="Promotions and home sample collection" className="py-8 sm:py-10 lg:py-12">
      <div className="page-shell">
        <div className="grid items-stretch gap-5 lg:grid-cols-[1.8fr_1fr] lg:gap-6">
          <PromotionalCarousel />
          <HomeCollectionForm />
        </div>
        <div className="mt-5 sm:mt-6">
          <QuickActions />
        </div>
      </div>
    </section>
  );
}
