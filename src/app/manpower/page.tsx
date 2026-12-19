import { ServicePage } from "@/components/service-page";
import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata(
  "Contract Manpower Supply in Hyderabad & Medchal",
  "Request staffing for offices, hospitals, factories and apartments in Hyderabad, Medchal and Secunderabad. Share the roles, headcount and shifts you need.",
  "/manpower",
);

export default function ManpowerPage() {
  return (
    <ServicePage
      eyebrow="Jamuna Manpower Services"
      title="Contract staffing in Hyderabad and Medchal"
      subtitle="Workplace support for hospitals, offices, factories and apartments."
      description="Tell us where the team will work, how many people you need per shift and when coverage should start. We’ll discuss staffing options for your site in Telangana."
      defaultService="Manpower Supply"
      highlights={[
        "Office support staff for day-to-day operations",
        "Housekeeping staff for hospitals and institutions",
        "Security guards for commercial and residential sites",
        "Supervisors for on-site teams",
        "Shift coverage for industrial facilities",
        "Combined staffing and cleaning supply enquiries",
      ]}
      gallery={[
        { label: "JMS workplace support team", src: "/assets/jms-team-showcase.svg" },
        { label: "Security at an industrial facility", src: "/assets/industrial-security.svg" },
        { label: "Office housekeeping supplies", src: "/assets/office-housekeeping.svg" },
      ]}
    />
  );
}
