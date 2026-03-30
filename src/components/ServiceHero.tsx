import Link from "next/link";
import Image from "next/image";
import type { ServiceData } from "@/lib/getService";
import ScrollReveal from "@/components/ScrollReveal";

type ServiceHeroProps = {
  service: ServiceData;
};

export default function ServiceHero({ service }: ServiceHeroProps) {
  return (
    <section className="relative overflow-hidden bg-primary-dark" aria-labelledby="service-hero-heading">
      <div className="absolute inset-0">
        <Image
          src={service.heroImage}
          alt={service.title}
          fill
          priority
          className="object-cover opacity-35"
          sizes="100vw"
        />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(238,247,255,0.92)_0%,rgba(225,232,255,0.84)_52%,rgba(240,234,255,0.90)_100%)]" />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <ScrollReveal effect="fade-up" className="max-w-3xl">
          <span className="inline-flex items-center rounded-full border border-primary/35 bg-primary/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-primary-dark">
            Specialist Service
          </span>
          <h1 id="service-hero-heading" className="mt-4 text-4xl font-extrabold text-secondary sm:text-5xl md:text-6xl">
            {service.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-secondary-light">{service.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:bg-primary-dark hover:-translate-y-0.5"
            >
              Book Consultation
            </Link>
            <a
              href="#service-process"
              className="inline-flex items-center gap-2 rounded-full border border-secondary/25 bg-white/45 px-6 py-3 text-sm font-semibold text-secondary transition-colors hover:bg-white/75"
            >
              How It Works
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
