import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Target, Microscope, Handshake, Heart, Lightbulb, Star, Users } from "lucide-react";
import IconWrapper from "../../components/IconWrapper";
import PageReveal from "../../components/PageReveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Bharosa Dental Care — over 15 years of trusted dental expertise in Kathmandu. Meet our experienced doctors and discover our mission.",
  openGraph: {
    title: "About Us | Bharosa Dental Care",
    description: "Over 15 years of trusted dental expertise in Kathmandu.",
  },
};


const values = [
  {
    icon: Target,
    title: "Patient-First",
    desc: "Every decision is made with your comfort and health in mind.",
  },
  {
    icon: Microscope,
    title: "Innovation",
    desc: "Continuously adopting the latest dental technologies.",
  },
  {
    icon: Handshake,
    title: "Trust",
    desc: "Building lasting relationships through honest, transparent care.",
  },
  {
    icon: Heart,
    title: "Compassion",
    desc: "Gentle, empathetic care for patients of all ages.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Page header */}
      <section className="bg-linear-to-br from-secondary to-secondary-light py-16 md:py-24">
        <PageReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary-light">About Us</span>
          <h1 className="mt-3 text-4xl font-extrabold text-white sm:text-5xl">
            Our Story & Mission
          </h1>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
            Dedicated to creating beautiful, healthy smiles since 2020.
          </p>
        </PageReveal>
      </section>

      {/* Story */}
      <section className="section-padding bg-white">
        <PageReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" delay={0.08}>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-2xl bg-surface-alt aspect-4/3 overflow-hidden flex items-center justify-center border border-border">
              <Image
                               src="/clinic_pic_1.png"
                               alt="Smiling patient at Bharosa Dental Care"
                               fill
                               className="object-cover "
                             />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-secondary">
                From a Small Clinic to Kathmandu&apos;s Trusted Name in Dentistry
              </h2>
              <p className="mt-4 text-text-muted leading-relaxed">
                Bharosa Dental Care was founded in 2020 with a simple vision: to make
                world-class dental care accessible to everyone in Nepal. What started as
                a modest clinic with a single dental chair has grown into a modern,
                fully-equipped facility serving thousands of patients a year.
              </p>
              <p className="mt-3 text-text-muted leading-relaxed">
                Our growth is driven by one unwavering principle — putting our patients
                first. We invest in the latest technology, continuous education, and a
                warm, welcoming environment so that every visit to our clinic feels like
                a step toward a healthier, more confident you.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="bg-surface rounded-xl p-4 text-center border border-border">
                  <p className="text-2xl font-extrabold text-primary">5+</p>
                  <p className="mt-1 text-xs font-medium text-text-muted">Years of Service</p>
                </div>
                <div className="bg-surface rounded-xl p-4 text-center border border-border">
                  <p className="text-2xl font-extrabold text-primary">5,000+</p>
                  <p className="mt-1 text-xs font-medium text-text-muted">Happy Patients</p>
                </div>
              </div>
            </div>
          </div>
        </PageReveal>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-surface">
        <PageReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" delay={0.12}>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 border border-border shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <IconWrapper Icon={Lightbulb} variant="default" />
                <h3 className="text-xl font-bold text-secondary">Our Mission</h3>
              </div>
              <p className="text-text-muted leading-relaxed">
                To provide exceptional, patient-centered dental care using the latest
                technology and evidence-based practices. We strive to make every patient
                feel valued, comfortable, and confident in their smile.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 border border-border shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <IconWrapper Icon={Star} variant="default" />
                <h3 className="text-xl font-bold text-secondary">Our Vision</h3>
              </div>
              <p className="text-text-muted leading-relaxed">
                To be Nepal&apos;s most trusted dental care provider, recognized for clinical
                excellence, compassionate service, and a commitment to community health.
                We envision a future where quality dental care is accessible to all.
              </p>
            </div>
          </div>
        </PageReveal>
      </section>

      {/* Values */}
      <section className="section-padding bg-white" aria-labelledby="values-heading">
        <PageReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" delay={0.16}>
          <div className="text-center mb-12">
            <h2 id="values-heading" className="text-3xl font-bold text-secondary">Our Core Values</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
            {values.map((v) => (
              <div key={v.title} className="text-center bg-surface rounded-2xl p-6 border border-border hover:border-primary/20 hover:shadow-md transition-all duration-300">
                <div className="flex justify-center mb-4">
                  <IconWrapper Icon={v.icon} variant="value" />
                </div>
                <h3 className="mt-3 text-base font-bold text-secondary">{v.title}</h3>
                <p className="mt-2 text-sm text-text-muted">{v.desc}</p>
              </div>
            ))}
          </div>
        </PageReveal>
      </section>

      <section className="section-padding bg-surface" aria-labelledby="team-link-heading">
        <PageReveal className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8" delay={0.2}>
          <div className="rounded-2xl border border-border bg-white p-8 shadow-sm text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Users className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 id="team-link-heading" className="text-2xl font-bold text-secondary">Meet Our Teams</h2>
            <p className="mt-3 text-text-muted">
              Discover the specialists and support team members behind every confident smile.
            </p>
            <Link
              href="/about/teams"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-primary-dark hover:-translate-y-0.5"
            >
              View Our Teams
            </Link>
          </div>
        </PageReveal>
      </section>

      {/* CTA */}
      <section className="bg-primary py-12 md:py-16">
        <PageReveal className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center" delay={0.24}>
          <h2 className="text-2xl font-bold text-white sm:text-3xl">Join Our Family of Happy Smiles</h2>
          <p className="mt-3 text-white/80">Experience the Bharosa difference today.</p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-primary shadow-lg transition-all hover:bg-gray-50 hover:-translate-y-0.5"
          >
            Book Appointment
          </Link>
        </PageReveal>
      </section>
    </>
  );
}
