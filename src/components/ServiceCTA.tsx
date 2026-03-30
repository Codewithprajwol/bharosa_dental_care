import Link from "next/link";
import type { ServiceData } from "@/lib/getService";
import ScrollReveal from "@/components/ScrollReveal";

type ServiceCTAProps = {
  service: ServiceData;
};

export default function ServiceCTA({ service }: ServiceCTAProps) {
  return (
    <section className="section-padding bg-[linear-gradient(130deg,#0369a1_0%,#0284c7_45%,#7c3aed_100%)]" aria-labelledby="service-cta-heading">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal effect="fade-up" className="text-center">
          <h2 id="service-cta-heading" className="text-3xl font-bold text-white sm:text-4xl">
            {service.cta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/85">{service.cta.description}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center rounded-full bg-white px-7 py-3 text-sm font-semibold text-primary shadow-lg transition-all hover:-translate-y-0.5 hover:bg-gray-50"
            >
              Book Consultation
            </Link>
            <a
              href="tel:+9779849500786"
              className="inline-flex items-center rounded-full border border-white/40 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Call Now
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
