export type PromotionalSlide = {
  id: string;
  headline: string;
  description: string;
  ctaLabel: string;
  href: string;
  image: string;
  imageAlt: string;
  copyPlacement: "left" | "bottom";
};

export const promotionalSlides: PromotionalSlide[] = [
  {
    id: "care",
    headline: "Your Health Deserves Better Care.",
    description: "Accessible diagnostic testing for you and your family.",
    ctaLabel: "Explore Our Tests",
    href: "#popular-tests",
    image: "/collection-clinic.webp",
    imageAlt: "A healthcare professional collecting a blood sample from a patient",
    copyPlacement: "left",
  },
  {
    id: "routine-tests",
    headline: "Routine Tests. Reliable Diagnostic Care.",
    description: "Explore selected in-house pathology services at Omkareshwar Lab.",
    ctaLabel: "View Diagnostic Services",
    href: "#services-heading",
    image: "/laboratory-technician.webp",
    imageAlt: "A laboratory technician wearing gloves while working inside a laboratory hood",
    copyPlacement: "left",
  },
  {
    id: "closer-to-home",
    headline: "Healthcare Convenience, Closer to Home.",
    description: "Request home sample collection in Arrah, subject to service availability.",
    ctaLabel: "Book Home Collection",
    href: "#home-collection-form",
    image: "/home-collection.webp",
    imageAlt: "A doctor talking with an older patient at home",
    copyPlacement: "bottom",
  },
];
