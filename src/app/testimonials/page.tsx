import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "Read what our patients say about Bharosa Dental Care. Real reviews from real patients with 4.8/5 average rating.",
  openGraph: {
    title: "Patient Testimonials | Bharosa Dental Care",
    description: "Real reviews from real patients — 4.8/5 rating.",
  },
};

const testimonials = [
  { name: "Aarav Shrestha", rating: 5, treatment: "Root Canal", text: "I was terrified of getting a root canal, but the doctors at Bharosa made it completely painless. The entire procedure was over before I knew it. I can't recommend them enough!" },
  { name: "Priya Karki", rating: 5, treatment: "Teeth Whitening", text: "My teeth whitening results are incredible! I went from dull, stained teeth to a bright, white smile in just one visit. The staff was so friendly and professional." },
  { name: "Rajesh Maharjan", rating: 5, treatment: "Dental Implants", text: "After losing a tooth in an accident, I was worried about my smile. The implant looks and feels completely natural. Truly life-changing work!" },
  { name: "Sunita Tamang", rating: 5, treatment: "Braces", text: "My daughter got her braces at Bharosa. The orthodontist is so patient and gentle with kids. We can already see amazing progress after just a few months." },
  { name: "Bikash Adhikari", rating: 4, treatment: "Dental Cleaning", text: "Great experience every time I visit for my regular cleaning. The clinic is spotlessly clean, the equipment is modern, and the hygienist is thorough and gentle." },
  { name: "Meena Rai", rating: 5, treatment: "Cosmetic Dentistry", text: "Got veneers done for my front teeth and the transformation is amazing. Dr. Sharma took the time to design the perfect smile for my face shape. Absolutely love it!" },
  { name: "Deepak Gurung", rating: 5, treatment: "Emergency Care", text: "Had a dental emergency on a Saturday and they managed to see me the same day. The pain relief was immediate and the follow-up care was excellent." },
  { name: "Anisha Pokhrel", rating: 5, treatment: "Checkup", text: "First time visiting and I'm already a fan. The clinic is beautiful, the staff is warm and welcoming, and the doctor explained everything clearly. Found my dental home!" },
  { name: "Suresh Basnet", rating: 4, treatment: "Dental Filling", text: "Quick, painless, and affordable. The tooth-colored filling matches perfectly with my other teeth. You can't even tell I had work done." },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`h-5 w-5 ${i < rating ? "text-warning fill-current" : "text-gray-200 fill-current"}`}
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialsPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-br from-secondary to-secondary-light py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary-light">Testimonials</span>
          <h1 className="mt-3 text-4xl font-extrabold text-white sm:text-5xl">
            What Our Patients Say
          </h1>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
            Don&apos;t just take our word for it — hear from the thousands of happy patients who trust Bharosa Dental Care.
          </p>
          {/* Rating summary */}
          <div className="mt-8 inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 border border-white/20">
            <span className="text-3xl font-extrabold text-white">4.8</span>
            <div>
              <StarRating rating={5} />
              <p className="text-xs text-gray-400 mt-0.5">Based on 500+ reviews</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials grid */}
      <section className="section-padding bg-surface" aria-labelledby="reviews-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="reviews-heading" className="sr-only">Patient Reviews</h2>
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {testimonials.map((t) => (
              <article
                key={t.name}
                className="break-inside-avoid bg-white rounded-2xl p-6 border border-border shadow-sm hover:shadow-md transition-shadow"
              >
                <StarRating rating={t.rating} />
                <p className="mt-3 text-sm text-text-muted leading-relaxed italic">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-secondary">{t.name}</p>
                    <p className="text-xs text-text-muted">{t.treatment}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">Ready to Join Our Happy Patients?</h2>
          <p className="mt-3 text-white/80">
            Experience the care that has earned us a 4.8/5 rating.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-primary shadow-lg transition-all hover:bg-gray-50 hover:-translate-y-0.5"
          >
            Book Appointment
          </Link>
        </div>
      </section>
    </>
  );
}
