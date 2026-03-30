import type { Metadata } from "next";
import Link from "next/link";
import PageReveal from "@/components/PageReveal";

export const metadata: Metadata = {
  title: "Our Teams",
  description:
    "Meet the experienced doctors and care staff at Bharosa Dental Care.",
  openGraph: {
    title: "Our Teams | Bharosa Dental Care",
    description: "Meet the people behind your confident smile.",
  },
};

const doctors = [
  {
    name: "Dr. Anita Sharma",
    title: "Chief Dental Surgeon",
    experience: "18 years of experience",
    specialization: "Implantology & Cosmetic Dentistry",
  },
  {
    name: "Dr. Ramesh Thapa",
    title: "Senior Dentist",
    experience: "12 years of experience",
    specialization: "Orthodontics & Root Canal",
  },
  {
    name: "Dr. Sita Gurung",
    title: "Pediatric Dentist",
    experience: "10 years of experience",
    specialization: "Children's Dentistry & Preventive Care",
  },
  {
    name: "Dr. Nabin Karki",
    title: "Consultant Prosthodontist",
    experience: "9 years of experience",
    specialization: "Crowns, Bridges & Smile Rehabilitation",
  },
];

export default function AboutTeamsPage() {
  return (
    <>
      <section className="bg-linear-to-br from-secondary to-secondary-light py-16 md:py-24">
        <PageReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary-light">About Us</span>
          <h1 className="mt-3 text-4xl font-extrabold text-white sm:text-5xl">Our Teams</h1>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
            Meet the dedicated professionals committed to your oral health and comfort.
          </p>
        </PageReveal>
      </section>

      <section className="section-padding bg-surface" aria-labelledby="teams-heading">
        <PageReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" delay={0.1}>
          <div className="text-center mb-12">
            <h2 id="teams-heading" className="text-3xl font-bold text-secondary sm:text-4xl">
              Meet Our Doctors
            </h2>
            <p className="mt-3 text-text-muted max-w-2xl mx-auto">
              Every treatment is guided by experience, precision, and a patient-first approach.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 stagger-children">
            {doctors.map((doctor) => (
              <article
                key={doctor.name}
                className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-shadow hover:shadow-lg"
              >
                <div className="aspect-4/3 bg-surface-alt flex items-center justify-center">
                  <div className="text-center">
                    <span className="text-5xl" aria-hidden="true">👩‍⚕️</span>
                    <p className="mt-2 text-xs text-text-muted">Team Member</p>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-secondary">{doctor.name}</h3>
                  <p className="text-sm font-medium text-primary">{doctor.title}</p>
                  <p className="mt-2 text-sm text-text-muted">{doctor.specialization}</p>
                  <p className="mt-1 text-xs text-text-muted">{doctor.experience}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-primary-dark hover:-translate-y-0.5"
            >
              Book Consultation
            </Link>
          </div>
        </PageReveal>
      </section>
    </>
  );
}
