import Link from "next/link";
import StatsCounterSection from "../components/StatsCounterSection";
import Image from "next/image";
import ElfsightReviews from "../components/ElfsightReviews";
import FAQSection from "../components/FAQSection";
import {
  Cpu,
  Users,
  DollarSign,
  Clock,
} from "lucide-react";
import IconWrapper from "../components/IconWrapper";
import { getAllServices } from "@/lib/getService";

/* ─── WHY MINI ─── */
const whyMini = [
  { icon: Cpu, title: "Advanced Technology", desc: "Digital X-rays, laser dentistry, and painless procedures." },
  { icon: Users, title: "Expert Doctors", desc: "5+ years of clinical excellence and specialized care." },
  { icon: DollarSign, title: "Affordable Pricing", desc: "Premium quality treatments at competitive prices." },
  { icon: Clock, title: "Convenient Hours", desc: "Open 6 days/week with flexible scheduling." },
];

export default function HomePage() {
  const servicesMini = getAllServices().slice(0, 6);

  return (
    <>
      {/* ─── HERO ─── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-secondary via-secondary-light to-secondary">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-primary" />
          <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-accent" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 ">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/20 px-4 py-1.5 text-xs font-semibold text-primary-light mb-6">
                ⭐ Rated 5.0/5 based on 23 Google reviews
              </span>
              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-tight">
                Your <span className="text-primary-light">Smile</span>,<br />
                Our <span className="text-primary-light">Priority</span>
              </h1>
              <p className="mt-5 text-lg text-gray-300 leading-relaxed max-w-xl">
                Experience advanced, painless dental care at Bharosa Dental Care.
                From routine checkups to cosmetic dentistry and implants — we bring
                you world-class treatment in a comfortable, modern environment.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-primary/30 transition-all hover:bg-primary-dark hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
                >
                  Book Appointment
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-base font-semibold text-white transition-all hover:bg-white/10"
                >
                  Our Services
                </Link>
              </div>
            </div>
            {/* Hero image placeholder */}
            <div className="hidden lg:flex justify-center animate-fade-in">
              <div className="relative w-full max-w-md aspect-square rounded-3xl border border-white/10 flex items-center overflow-hidden justify-center">
                {/* <div className="text-center">
                  <span className="text-6xl">🦷</span>
                  <p className="mt-3 text-sm text-gray-400">Hero Image Placeholder</p>
                  <p className="text-xs text-gray-500">Replace with clinic photo</p> */}
                {/* </div> */}
                <Image
                  src="/work.png"
                  alt="Smiling patient at Bharosa Dental Care"
                  fill
                  className="object-cover "
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── STATS BAR ─── */}
      <StatsCounterSection />

      {/* ─── ABOUT MINI ─── */}
      <section className="section-padding bg-white" aria-labelledby="about-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image placeholder */}
            <div className="relative rounded-2xl bg-surface-alt aspect-[4/3] flex items-center justify-center border border-border overflow-hidden">
              {/* <div className="text-center">
                <span className="text-5xl">🏥</span>
                <p className="mt-2 text-sm text-text-muted">Clinic Interior Placeholder</p>
              </div> */}
              <Image
                src="/about.png"
                alt="About us Design"
                fill
                className="object-cover object-bottom"
              />
            </div>
            <div>
              <span className="text-sm font-semibold uppercase tracking-widest text-primary">About Us</span>
              <h2 id="about-heading" className="mt-2 text-3xl font-bold text-secondary sm:text-4xl">
                Trusted Dental Care for Over 5 Years
              </h2>
              <p className="mt-4 text-text-muted leading-relaxed">
                Bharosa Dental Care has been serving the people of Kathmandu with
                exceptional dental care. Our team of experienced professionals
                combines the latest technology with a gentle touch to ensure every patient
                feels comfortable and confident. Bharosa Dental Care is a trusted and 
                well-equipped dental clinic in Mid Baneshwor.
              </p>
              <p className="mt-3 text-text-muted leading-relaxed">
                We believe everyone deserves a healthy, beautiful smile. That is why we
                offer a comprehensive range of dental services at affordable prices.
              </p>
              <Link
                href="/about"
                className="mt-6 inline-flex items-center gap-2 text-primary font-semibold hover:text-primary-dark transition-colors group"
              >
                Learn More About Us
                <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SERVICES MINI ─── */}
      <section className="section-padding bg-surface" aria-labelledby="services-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">Our Services</span>
            <h2 id="services-heading" className="mt-2 text-3xl font-bold text-secondary sm:text-4xl">
              Comprehensive Dental Solutions
            </h2>
            <p className="mt-3 text-text-muted">
              From preventive care to advanced cosmetic procedures, we offer a full
              spectrum of dental treatments tailored to your needs.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
            {servicesMini.map((s) => {
              return (
              <Link
                key={s.title}
                href={`/services/${s.slug}`}
                className="group block rounded-2xl border border-border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-lg"
              >
                <div className="relative mb-4 h-40 overflow-hidden rounded-xl border border-border/70">
                  <Image
                    src={s.heroImage}
                    alt={`${s.title} image`}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-3 text-lg font-bold text-secondary">{s.title}</h3>
                <p className="mt-2 text-sm text-text-muted leading-relaxed overflow-hidden [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2]">
                  {s.description}
                </p>
                <span className="mt-2 inline-flex items-center text-xs font-semibold text-primary transition-colors group-hover:text-primary-dark">
                  Read More...
                </span>
              </Link>
              );
            })}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:bg-primary-dark hover:-translate-y-0.5"
            >
              View All Services
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── WHY CHOOSE US MINI ─── */}
      <section className="section-padding bg-white" aria-labelledby="why-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">Why Choose Us</span>
            <h2 id="why-heading" className="mt-2 text-3xl font-bold text-secondary sm:text-4xl">
              What Sets Us Apart
            </h2>
            <p className="mt-3 text-text-muted">
              Delivering world-class dental care with a personal touch.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
            {whyMini.map((w) => (
              <div
                key={w.title}
                className="text-center bg-surface rounded-2xl p-6 border border-border hover:border-primary/20 hover:shadow-md transition-all duration-300"
              >
                <div className="flex justify-center">
                  <IconWrapper Icon={w.icon} variant="why" />
                </div>
                <h3 className="mt-3 text-base font-bold text-secondary">{w.title}</h3>
                <p className="mt-2 text-sm text-text-muted leading-relaxed">{w.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/why-choose-us"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary-dark transition-colors group"
            >
              Discover More Reasons
              <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS MINI ─── */}
      <section className="section-padding bg-surface" aria-labelledby="testimonials-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">Testimonials</span>
            {/* <h2 id="testimonials-heading" className="mt-2 text-3xl font-bold text-secondary sm:text-4xl">
              What Our Patients Say
            </h2> */}
          </div>
          <ElfsightReviews />
        </div>
      </section>

      <FAQSection />

      {/* ─── GALLERY MINI ─── */}
      <section className="section-padding bg-white" aria-labelledby="gallery-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">Gallery</span>
            <h2 id="gallery-heading" className="mt-2 text-3xl font-bold text-secondary sm:text-4xl">
              Our Modern Clinic
            </h2>
            <p className="mt-3 text-text-muted">
              Take a peek inside our state-of-the-art facility.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="relative aspect-square overflow-hidden rounded-2xl border border-border hover:shadow-md transition-shadow"
              >
                <Image
                  src={`/clinic_pic_${i + 1}.png`}
                  alt={`Gallery image ${i + 1}`}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover rounded-2xl"
                />
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary-dark transition-colors group"
            >
              View Full Gallery
              <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── CTA / CONTACT MINI ─── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary to-primary-dark" aria-labelledby="cta-heading">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 h-64 w-64 rounded-full bg-white" />
          <div className="absolute bottom-10 left-10 h-48 w-48 rounded-full bg-accent" />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
          <h2 id="cta-heading" className="text-3xl font-bold text-white sm:text-4xl">
            Ready for a Healthier, Brighter Smile?
          </h2>
          <p className="mt-4 text-lg text-white/80 max-w-2xl mx-auto">
            Don&apos;t wait for dental problems to get worse. Schedule your
            appointment today and experience the Bharosa difference.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-base font-semibold text-primary shadow-lg transition-all hover:bg-gray-50 hover:-translate-y-0.5"
            >
              Book Appointment
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <a
              href="tel:+9779849500786"
              className="inline-flex items-center gap-2 rounded-full border-2 border-white/30 px-7 py-3.5 text-base font-semibold text-white transition-all hover:bg-white/10"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call Us Now
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
