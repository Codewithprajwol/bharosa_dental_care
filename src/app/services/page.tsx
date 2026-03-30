import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import PageReveal from "@/components/PageReveal";
import { getAllServices } from "@/lib/getService";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore our specialized dental treatments and open each service page for detailed process, benefits, FAQs, and booking.",
  openGraph: {
    title: "Our Services | Bharosa Dental Care",
    description: "Browse treatment-specific pages and book with confidence.",
  },
};

export default function ServicesPage() {
  const services = getAllServices();

  return (
    <>
      <section className="bg-linear-to-br from-secondary to-secondary-light py-16 md:py-24">
        <PageReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary-light">Our Services</span>
          <h1 className="mt-3 text-4xl font-extrabold text-white sm:text-5xl">
            Choose the Right Treatment
          </h1>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
            Open any service to view detailed treatment flow, benefits, gallery, FAQs, and quick booking.
          </p>
        </PageReveal>
      </section>

      <section className="section-padding bg-surface" aria-labelledby="services-grid-heading">
        <PageReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" delay={0.1}>
          <h2 id="services-grid-heading" className="sr-only">All services</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 stagger-children">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group block rounded-2xl border border-border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-lg"
              >
                <div className="relative mb-4 h-40 overflow-hidden rounded-xl border border-border/70 bg-slate-100">
                  <Image
                    src={service.heroImage}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  />
                </div>

                <h3 className="mt-3 text-lg font-bold text-secondary">{service.title}</h3>
                <p className="mt-2 text-sm text-text-muted leading-relaxed overflow-hidden [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2]">
                  {service.description}
                </p>

                <div className="mt-3 rounded-lg bg-slate-50 px-3 py-2.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-secondary-light">Benefits</p>
                  <ul className="mt-2 space-y-1.5 text-xs text-text-muted">
                  {service.benefits.slice(0, 3).map((benefit) => (
                    <li key={benefit.text} className="flex items-start gap-2 rounded-md bg-white px-2 py-1 ring-1 ring-slate-200/80">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                      <span className="overflow-hidden [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:1]">
                        {benefit.text}
                      </span>
                    </li>
                  ))}
                  </ul>
                </div>

                <span className="mt-2 inline-flex items-center text-xs font-semibold text-primary transition-colors group-hover:text-primary-dark">
                  Read More...
                </span>
              </Link>
            ))}
          </div>
        </PageReveal>
      </section>
    </>
  );
}
