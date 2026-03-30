import type { Metadata } from "next";
import Link from "next/link";
import PageReveal from "@/components/PageReveal";

export const metadata: Metadata = {
  title: "Video Gallery",
  description:
    "Watch clinic highlights, patient stories, and treatment walkthroughs from Bharosa Dental Care.",
  openGraph: {
    title: "Video Gallery | Bharosa Dental Care",
    description: "See our clinic in motion.",
  },
};

const videos = [
  {
    title: "Clinic Walkthrough",
    description: "A quick look at our reception, treatment rooms, and sterilization zone.",
    embedUrl: "https://www.youtube.com/embed/aqz-KE-bpKQ",
  },
  {
    title: "Smile Makeover Story",
    description: "See how personalized treatment planning transforms confidence.",
    embedUrl: "https://www.youtube.com/embed/ysz5S6PUM-U",
  },
  {
    title: "How We Keep It Painless",
    description: "Technology, technique, and team process for comfortable care.",
    embedUrl: "https://www.youtube.com/embed/jNQXAC9IVRw",
  },
];

export default function GalleryVideosPage() {
  return (
    <>
      <section className="bg-linear-to-br from-secondary to-secondary-light py-16 md:py-24">
        <PageReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary-light">Gallery</span>
          <h1 className="mt-3 text-4xl font-extrabold text-white sm:text-5xl">Video Gallery</h1>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
            Explore clinic highlights, patient journeys, and behind-the-scenes moments.
          </p>
        </PageReveal>
      </section>

      <section className="section-padding bg-surface" aria-labelledby="videos-heading">
        <PageReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" delay={0.1}>
          <h2 id="videos-heading" className="sr-only">Clinic videos</h2>
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {videos.map((video) => (
              <article
                key={video.title}
                className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-shadow hover:shadow-lg"
              >
                <div className="aspect-video w-full bg-secondary/10">
                  <iframe
                    src={video.embedUrl}
                    title={video.title}
                    className="h-full w-full"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-secondary">{video.title}</h3>
                  <p className="mt-2 text-sm text-text-muted">{video.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-full border border-primary/30 px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
            >
              Back to Photo Gallery
            </Link>
          </div>
        </PageReveal>
      </section>
    </>
  );
}
