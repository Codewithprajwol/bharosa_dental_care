import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Why Choose Us",
  description:
    "Discover what makes Bharosa Dental Care the preferred dental clinic in Kathmandu — advanced technology, experienced doctors, painless procedures, and more.",
  openGraph: {
    title: "Why Choose Us | Bharosa Dental Care",
    description: "What makes us Kathmandu's trusted dental care provider.",
  },
};

const features = [
  {
    icon: "🏥",
    title: "State-of-the-Art Technology",
    desc: "We use the latest dental technology including digital X-rays, 3D imaging, laser dentistry, and CAD/CAM systems to deliver precise, efficient treatment with superior results.",
    highlight: "Digital X-rays · 3D Imaging · Laser Dentistry",
  },
  {
    icon: "💉",
    title: "Painless Procedures",
    desc: "Our gentle approach and advanced anesthesia techniques ensure virtually pain-free treatments. We understand dental anxiety and go above and beyond to keep you comfortable.",
    highlight: "Advanced Anesthesia · Gentle Techniques · Anxiety Management",
  },
  {
    icon: "👨‍⚕️",
    title: "Experienced Specialists",
    desc: "Our team of highly qualified dentists brings over 15 years of combined clinical experience. Each specialist is committed to continuous learning and staying current.",
    highlight: "15+ Years Experience · Specialized Training · Continuous Learning",
  },
  {
    icon: "💰",
    title: "Affordable & Transparent Pricing",
    desc: "Quality dental care shouldn't break the bank. We offer competitive pricing with no hidden fees. We also accept major insurance plans and offer flexible payment options.",
    highlight: "No Hidden Fees · Insurance Accepted · EMI Options",
  },
  {
    icon: "🏢",
    title: "Modern, Hygienic Clinic",
    desc: "Our clinic is designed with your comfort in mind — from the welcoming reception area to the fully sterilized treatment rooms equipped with ergonomic dental chairs.",
    highlight: "Full Sterilization · Comfortable Seating · Clean Environment",
  },
  {
    icon: "⏰",
    title: "Convenient Schedule & Location",
    desc: "Located in the heart of Kathmandu with ample parking. Open 6 days a week with flexible scheduling, including early morning and late evening slots for busy professionals.",
    highlight: "6 Days/Week · Flexible Timing · Easy Parking",
  },
  {
    icon: "🚨",
    title: "Emergency Care Available",
    desc: "Dental emergencies can't wait. We offer same-day emergency appointments for urgent issues like severe toothache, broken teeth, or dental trauma.",
    highlight: "Same-Day Appointments · 24/7 Phone Support · Quick Response",
  },
  {
    icon: "👨‍👩‍👦",
    title: "Family-Friendly Environment",
    desc: "We welcome patients of all ages — from toddlers to seniors. Our pediatric section is designed to make children feel safe and happy during their dental visits.",
    highlight: "All Age Groups · Kid-Friendly · Senior Care",
  },
];

export default function WhyChooseUsPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-br from-secondary to-secondary-light py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary-light">Why Choose Us</span>
          <h1 className="mt-3 text-4xl font-extrabold text-white sm:text-5xl">
            The Bharosa Difference
          </h1>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
            We are not just another dental clinic. Here is why thousands of patients
            trust us with their smiles.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding bg-white" aria-labelledby="features-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="features-heading" className="sr-only">Our Key Differentiators</h2>
          <div className="grid md:grid-cols-2 gap-6 stagger-children">
            {features.map((f, i) => (
              <article
                key={f.title}
                className="group flex gap-5 bg-surface rounded-2xl p-6 border border-border hover:border-primary/20 hover:shadow-md transition-all duration-300"
              >
                <span className="text-3xl shrink-0">{f.icon}</span>
                <div>
                  <h3 className="text-lg font-bold text-secondary">{f.title}</h3>
                  <p className="mt-2 text-sm text-text-muted leading-relaxed">{f.desc}</p>
                  <p className="mt-3 text-xs font-semibold text-primary">{f.highlight}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="bg-surface-alt border-y border-border py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-3xl font-extrabold text-primary">5,000+</p>
              <p className="mt-1 text-sm text-text-muted">Happy Patients</p>
            </div>
            <div>
              <p className="text-3xl font-extrabold text-primary">4.8/5</p>
              <p className="mt-1 text-sm text-text-muted">Patient Rating</p>
            </div>
            <div>
              <p className="text-3xl font-extrabold text-primary">20+</p>
              <p className="mt-1 text-sm text-text-muted">Treatments Offered</p>
            </div>
            <div>
              <p className="text-3xl font-extrabold text-primary">15+</p>
              <p className="mt-1 text-sm text-text-muted">Years Experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-primary to-primary-dark py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">Experience the Difference Yourself</h2>
          <p className="mt-3 text-white/80">
            Schedule your first visit and see why our patients keep coming back.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-primary shadow-lg transition-all hover:bg-gray-50 hover:-translate-y-0.5"
          >
            Book Your First Visit
          </Link>
        </div>
      </section>
    </>
  );
}
