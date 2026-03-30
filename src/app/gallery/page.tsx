import type { Metadata } from "next";
import Link from "next/link";
import GalleryClient from "../../components/GalleryClient";
import PageReveal from "../../components/PageReveal";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description:
    "Take a virtual tour of Bharosa Dental Care — our modern facility, advanced equipment, and welcoming environment in Kathmandu.",
  openGraph: {
    title: "Photo Gallery | Bharosa Dental Care",
    description: "See our state-of-the-art dental facility in Kathmandu.",
  },
};

export default function GalleryPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-linear-to-br from-secondary to-secondary-light py-16 md:py-24">
        <PageReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary-light">Gallery</span>
          <h1 className="mt-3 text-4xl font-extrabold text-white sm:text-5xl">
            Photo Gallery
          </h1>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
            Take a virtual tour of our state-of-the-art dental clinic designed
            for your comfort and care.
          </p>
        </PageReveal>
      </section>

      <PageReveal delay={0.1}>
        <GalleryClient />
      </PageReveal>

      <section className="bg-white py-8">
        <PageReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center" delay={0.12}>
          <Link
            href="/gallery/videos"
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
          >
            Explore Video Gallery
          </Link>
        </PageReveal>
      </section>

      {/* CTA */}
      <section className="bg-primary py-12 md:py-16">
        <PageReveal className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center" delay={0.16}>
          <h2 className="text-2xl font-bold text-white sm:text-3xl">Like What You See?</h2>
          <p className="mt-3 text-white/80">
            Visit us in person and experience our warm, modern clinic environment.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-primary shadow-lg transition-all hover:bg-gray-50 hover:-translate-y-0.5"
          >
            Schedule a Visit
          </Link>
        </PageReveal>
      </section>
    </>
  );
}
