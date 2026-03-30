import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import BeforeAfterSmile from "@/components/BeforeAfterSmile";
import Map from "@/components/Map";
import PageReveal from "@/components/PageReveal";

export const metadata: Metadata = {
  title: "Contact & Book Appointment",
  description:
    "Book your dental appointment at Bharosa Dental Care. Contact us by phone, email, or visit our clinic in Mid Baneshwor. Open 6 days a week.",
  openGraph: {
    title: "Contact Us | Bharosa Dental Care",
    description: "Book your appointment today — Kathmandu's trusted dental clinic.",
  },
};

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-linear-to-br from-secondary to-secondary-light py-16 md:py-24">
        <PageReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary-light">Contact Us</span>
          <h1 className="mt-3 text-4xl font-extrabold text-white sm:text-5xl">
            Book Your Appointment
          </h1>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
            Ready for a healthier smile? Fill out the form below or reach out
            to us directly. We&apos;ll get back to you within 24 hours.
          </p>
        </PageReveal>
      </section>

      {/* Contact content */}
      <section className="section-padding bg-surface" aria-labelledby="contact-heading">
        <PageReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" delay={0.1}>
          <h2 id="contact-heading" className="sr-only">Contact Information and Form</h2>
          <div className="flex flex-col gap-8 xl:flex-row">
            <div className="xl:w-1/2">
              <BeforeAfterSmile />
            </div>
            <div className="xl:w-1/2 bg-white rounded-2xl p-6 md:p-8 border border-border shadow-sm">
              <h3 className="text-xl font-bold text-secondary mb-1">Request an Appointment</h3>
              <p className="text-sm text-text-muted mb-6">
                Fill out the form and our team will get back to you within 24 hours.
              </p>
              <ContactForm />
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {/* Phone */}
            <div className="bg-white rounded-2xl p-6 border border-border shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </span>
                <h3 className="text-base font-bold text-secondary">Phone</h3>
              </div>
              <a href="tel:+9779849500786" className="text-sm text-primary font-medium hover:text-primary-dark transition-colors">
                984-9500786
              </a>
            </div>

            {/* Email */}
            <div className="bg-white rounded-2xl p-6 border border-border shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </span>
                <h3 className="text-base font-bold text-secondary">Email</h3>
              </div>
              <a href="mailto:info@bharosadental.com" className="text-sm text-primary font-medium hover:text-primary-dark transition-colors">
                info@bharosadental.com
              </a>
            </div>

            {/* Address */}
            <div className="bg-white rounded-2xl p-6 border border-border shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </span>
                <h3 className="text-base font-bold text-secondary">Address</h3>
              </div>
              <p className="text-sm text-text-muted">Devkota Sadak, Kathmandu</p>
            </div>

            {/* Working Hours */}
            <div className="bg-white rounded-2xl p-6 border border-border shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </span>
                <h3 className="text-base font-bold text-secondary">Working Hours</h3>
              </div>
              <div className="space-y-1.5 text-sm text-text-muted">
                <div className="flex justify-between">
                  <span>Sun – Fri</span>
                  <span className="font-medium text-secondary">9:00 AM – 8:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="font-medium text-secondary">10:00 AM – 3:00 PM</span>
                </div>
              </div>
            </div>
          </div>
        </PageReveal>
      </section>

      {/* Location map */}
      <section className="bg-surface-alt border-t border-border" aria-label="Location map">
        <PageReveal delay={0.16}>
          <Map />
        </PageReveal>
      </section>
    </>
  );
}
