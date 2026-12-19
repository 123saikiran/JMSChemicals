import Link from "next/link";
import {
  ArrowRight,
  Droplets,
  FlaskConical,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { InquiryForm } from "@/components/inquiry-form";
import { PageImage } from "@/components/page-image";
import { createPageMetadata } from "@/config/seo";
import { getWhatsAppLink } from "@/config/site";

export const metadata = createPageMetadata(
  "JMS Chemicals – Bulk Cleaning Supplies in Hyderabad",
  "Request bulk rates from JMS Chemicals for phenyl, floor cleaners, disinfectants and housekeeping supplies in Hyderabad, Medchal and Secunderabad.",
  "/chemicals",
);

const categories = [
  {
    name: "Acidic",
    description: "Heavy-duty descaling and washroom mineral deposit removal.",
    color: "orange",
    icon: Droplets,
  },
  {
    name: "Alkaline",
    description: "Degreasing and tough organic stain removal.",
    color: "green",
    icon: Sparkles,
  },
  {
    name: "Neutral",
    description: "Daily, gentle floor and multi-surface cleaning.",
    color: "blue",
    icon: Droplets,
  },
  {
    name: "Solvent-Based",
    description: "Specialized spot, adhesive and oil-based stain treatment.",
    color: "red",
    icon: FlaskConical,
  },
  {
    name: "Sanitizers & Disinfectants",
    description: "Hygiene and germ-protection solutions for institutions.",
    color: "navy",
    icon: ShieldCheck,
  },
];

export default function ChemicalsPage() {
  return (
    <main>
      <section className="service-hero">
        <div className="container service-hero__grid">
          <div className="service-hero__copy">
            <p className="eyebrow">Cleaning supplies in Hyderabad and Medchal</p>
            <h1>JMS Chemicals</h1>
            <p className="service-hero__subtitle">
              Bulk cleaning supplies for hospitals, offices and factories across Telangana.
            </p>
            <blockquote className="chemical-quote">
              “In housekeeping, we don&apos;t just clean — we understand what
              we are using.”
            </blockquote>
            <Link className="button button--primary" href="#bulk-inquiry">
              Enquire about bulk rates <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="service-hero__visual">
            <PageImage
              src="/assets/institutional-cleaning-products.svg"
              alt="Professional cleaning product bottles for workplace hygiene"
            />
            <div className="service-hero__trust">
              <ShieldCheck size={23} aria-hidden="true" />
              <span>
                <strong>Cleanliness with purpose</strong>
                Match the product to the cleaning task
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading section-heading--center">
            <p className="eyebrow">Purpose-matched solutions</p>
            <h2>Five categories for professional cleaning.</h2>
            <p>
              Choose products to suit the surface, soil and hygiene standards
              of your workplace.
            </p>
          </div>
          <div className="chemical-grid">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <article className="chemical-card" key={category.name}>
                  <div className={`chemical-card__icon chemical-card__icon--${category.color}`}>
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <span className={`chemical-badge chemical-badge--${category.color}`}>
                    {category.name}
                  </span>
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container benefits-row">
          <div>
            <p className="eyebrow">More than a clean surface</p>
            <h2>Built around everyday hygiene.</h2>
          </div>
          <div className="benefit-pills">
            <span>Cleanliness</span>
            <span>Safety &amp; hygiene</span>
            <span>Guest satisfaction</span>
            <span>Long-term surface protection</span>
          </div>
        </div>
      </section>

      <section className="section ordering-section">
        <div className="container ordering-banner">
          <div className="ordering-banner__copy">
            <span className="ordering-banner__icon">
              <FlaskConical size={25} aria-hidden="true" />
            </span>
            <p className="eyebrow eyebrow--light">For B2B buyers</p>
            <h2>Need a recurring delivery?</h2>
            <p>
              Share your monthly quantities and delivery area. Ask about pack sizes,
              availability and delivery charges.
            </p>
            <a
              className="button button--whatsapp"
              href={getWhatsAppLink(
                "Hello JMS, I would like to enquire about bulk cleaning chemical rates and availability.",
              )}
              target="_blank"
              rel="noreferrer"
            >
              Ask on WhatsApp{" "}
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
          <div className="ordering-banner__image">
            <PageImage
              src="/assets/cleaning-chemical-range.svg"
              alt="A range of cleaning chemical containers for professional use"
              aspectRatio="portrait"
            />
          </div>
        </div>
      </section>

      <section className="section quote-section" id="bulk-inquiry">
        <div className="container quote-layout">
          <div className="quote-copy">
            <p className="eyebrow">Bulk chemical inquiry</p>
            <h2>Request a bulk quote</h2>
            <p>
              Add phenyl, floor cleaners, disinfectants or cleaning tools to one list.
              Send the list on WhatsApp or complete the form for a callback.
            </p>
          </div>
          <div className="quote-card">
            <InquiryForm defaultService="Cleaning Chemicals" />
          </div>
        </div>
      </section>
    </main>
  );
}
