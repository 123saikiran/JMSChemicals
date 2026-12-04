import { ServicePage } from "@/components/service-page";
import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata(
  "Security Services in Telangana | Hyderabad & Secunderabad",
  "Trained and disciplined security personnel for corporate, hospital, industrial and institutional sites across Telangana, with a primary focus on Medchal, Hyderabad and Secunderabad.",
  "/security",
);

export default function SecurityPage() {
  return (
    <ServicePage
      eyebrow="Security services"
      title="People and places, better protected."
      subtitle="Ensuring Safety & Protection"
      description="JMS provides trained, disciplined security personnel and practical risk and safety support for organizations across Telangana, with a primary focus on Medchal, Hyderabad and Secunderabad."
      defaultService="Security Services"
      highlights={[
        "24/7 monitoring support",
        "Trained and disciplined security personnel",
        "Risk awareness and safety support",
        "Corporate, hospital and industrial security",
        "Site-focused deployment planning",
        "Dependable local coordination",
      ]}
      gallery={[
        {
          label: "Security officer welcoming visitors at a workplace entrance",
          src: "/assets/security-team.svg",
        },
        {
          label: "Corporate security officer at a reception checkpoint",
          src: "/assets/corporate-security.svg",
        },
        {
          label: "Industrial security officer monitoring a facility",
          src: "/assets/industrial-security.svg",
        },
      ]}
    />
  );
}
