import { ServicePage } from "@/components/service-page";
import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata(
  "Housekeeping Services in Telangana | Medchal & Hyderabad",
  "Professional housekeeping for offices, hospitals and institutions across Telangana, with a primary focus on Medchal, Hyderabad and Secunderabad.",
  "/housekeeping",
);

export default function HousekeepingPage() {
  return (
    <ServicePage
      eyebrow="Housekeeping services"
      title="A cleaner, fresher workplace—every day."
      subtitle="Professional Housekeeping for Offices, Hospitals & Institutions"
      description="Dependable housekeeping support to help your people and premises feel cared for. JMS serves businesses and institutions across Telangana, with a primary focus on Medchal, Hyderabad and Secunderabad."
      defaultService="Housekeeping Services"
      highlights={[
        "Waste collection and safe disposal",
        "Trained, background-verified and reliable housekeeping staff",
        "Timely and efficient daily or shift-based service",
        "Odor control and continuous freshness maintenance",
        "Deep floor scrubbing and mechanized cleaning",
        "Office and hospital sanitization",
      ]}
      gallery={[
        {
          label: "Housekeeping team cleaning a bright workplace",
          src: "/assets/housekeeping-team.svg",
        },
        {
          label: "Housekeeping staff operating a floor scrubber",
          src: "/assets/floor-scrubbing.svg",
        },
        {
          label: "Office housekeeping cart beside a clean office",
          src: "/assets/office-housekeeping.svg",
        },
      ]}
    />
  );
}
