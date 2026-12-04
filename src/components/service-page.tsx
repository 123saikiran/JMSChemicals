import Link from "next/link";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import { InquiryForm } from "@/components/inquiry-form";
import { PageImage } from "@/components/page-image";

type ServiceImage = {
  label: string;
  src: string;
};

type ServicePageProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  gallery: ServiceImage[];
  defaultService: string;
};

export function ServicePage({
  eyebrow,
  title,
  subtitle,
  description,
  highlights,
  gallery,
  defaultService,
}: ServicePageProps) {
  return (
    <main>
      <section className="service-hero">
        <div className="container service-hero__grid">
          <div className="service-hero__copy">
            <p className="eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
            <p className="service-hero__subtitle">{subtitle}</p>
            <p className="service-hero__description">{description}</p>
            <Link className="button button--primary" href="#quote">
              Request a service quote <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="service-hero__visual">
            <PageImage
              src={gallery[0].src}
              alt={gallery[0].label}
              aspectRatio="landscape"
            />
            <div className="service-hero__trust">
              <ShieldCheck size={23} aria-hidden="true" />
              <span>
                <strong>Trusted local team</strong>
                Across Telangana · focused on Medchal, Hyderabad &amp; Secunderabad
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">JMS service standard</p>
            <h2>Reliable support, built around your needs.</h2>
          </div>
          <div className="offering-grid">
            {highlights.map((highlight) => (
              <div className="offering-card" key={highlight}>
                <span className="check-icon">
                  <Check size={16} aria-hidden="true" />
                </span>
                <p>{highlight}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <div className="section-heading section-heading--row">
            <div>
              <p className="eyebrow">A closer look</p>
              <h2>Visuals for every service</h2>
            </div>
            <p>
              These custom illustrations can be replaced with JMS team and
              product photography whenever it is ready.
            </p>
          </div>
          <div className="gallery-grid">
            {gallery.map(({ label, src }, index) => (
              <PageImage
                key={label}
                src={src}
                alt={label}
                aspectRatio={index === 0 ? "landscape" : "square"}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section quote-section" id="quote">
        <div className="container quote-layout">
          <div className="quote-copy">
            <p className="eyebrow">Let&apos;s discuss your requirement</p>
            <h2>Get a tailored {defaultService.toLowerCase()} quote.</h2>
            <p>
              Share a few details and our team will follow up to understand
              your requirements, schedule and location.
            </p>
          </div>
          <div className="quote-card">
            <InquiryForm defaultService={defaultService} />
          </div>
        </div>
      </section>
    </main>
  );
}
