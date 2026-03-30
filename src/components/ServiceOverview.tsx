import Image from "next/image";
import type { ServiceData } from "@/lib/getService";
import ScrollReveal from "@/components/ScrollReveal";

type ServiceOverviewProps = {
  service: ServiceData;
};

export default function ServiceOverview({ service }: ServiceOverviewProps) {
  return (
    <section className="section-padding bg-clinic-soft" aria-labelledby="service-overview-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal
          effect="fade-in"
          className="overflow-hidden rounded-3xl border border-primary/15 bg-white/75 shadow-[0_12px_45px_rgba(2,35,80,0.12)]"
        >
          <div className="grid items-stretch lg:grid-cols-2">
            <div className="bg-clinic-soft-alt p-6 sm:p-8 lg:p-10">
              <h2 id="service-overview-heading" className="gradient-brand-text text-3xl font-extrabold sm:text-4xl">
                {service.title}
              </h2>
              <p className="mt-4 text-lg font-semibold text-secondary sm:text-2xl">
                Are you keeping up with regular dental checkups?
              </p>
              <p className="mt-6 text-base leading-relaxed text-secondary-light sm:text-lg">
                {service.overview}
              </p>
              <p className="mt-5 text-base leading-relaxed text-text-muted sm:text-lg">
                We focus on prevention-first dentistry and personalized care plans so your smile remains healthy, functional, and confident long term.
              </p>
            </div>

            <div className="relative min-h-[320px] lg:min-h-full">
              <Image
                src={service.heroImage}
                alt={service.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/25 to-transparent" />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
