import Image from "next/image";
import type { ServiceData } from "@/lib/getService";
import ScrollReveal from "@/components/ScrollReveal";

type ServiceGalleryProps = {
  service: ServiceData;
};

export default function ServiceGallery({ service }: ServiceGalleryProps) {
  const [beforeImage, afterImage, ...rest] = service.gallery;

  return (
    <section className="section-padding bg-surface" aria-labelledby="service-gallery-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal effect="fade-up" className="mb-10 max-w-3xl">
          <h2 id="service-gallery-heading" className="text-3xl font-bold text-secondary sm:text-4xl">
            Before and After Gallery
          </h2>
          <p className="mt-3 text-text-muted">
            Real treatment moments and outcomes to help you understand what to expect.
          </p>
        </ScrollReveal>

        <div className="grid gap-6 md:grid-cols-2">
          {[beforeImage, afterImage].map((src, index) => (
            <ScrollReveal key={src} effect={index === 0 ? "slide-up" : "scale-in"}>
              <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
                <div className="relative h-72 w-full sm:h-80">
                  <Image
                    src={src}
                    alt={index === 0 ? "Before treatment" : "After treatment"}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="border-t border-border bg-surface px-4 py-3 text-sm font-semibold text-secondary">
                  {index === 0 ? "Before" : "After"}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {rest.length > 0 && (
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {rest.map((src) => (
              <ScrollReveal key={src} effect="fade-in">
                <div className="relative aspect-square overflow-hidden rounded-xl border border-border bg-white shadow-sm">
                  <Image src={src} alt="Service gallery image" fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
