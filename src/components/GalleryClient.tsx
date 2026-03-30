"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Masonry from "react-masonry-css";
import Lightbox from "yet-another-react-lightbox";
import Counter from "yet-another-react-lightbox/plugins/counter";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/counter.css";

type GalleryCategory =
  | "COMMUNITY"
  | "THE CLINIC"
  | "OUR TEAM"
  | "OUR WORK"
  | "UPDATES";

type GalleryImage = {
  id: number;
  src: string;
  category: GalleryCategory;
  title: string;
};

const categoryTabs: GalleryCategory[] = [
  "COMMUNITY",
  "THE CLINIC",
  "OUR TEAM",
  "OUR WORK",
  "UPDATES",
];

const masonrySizes = [
  { width: 1080, height: 1350 },
  { width: 1600, height: 1066 },
  { width: 1200, height: 1200 },
  { width: 1000, height: 1500 },
  { width: 1400, height: 980 },
];

const masonryBreakpoints = {
  default: 4,
  1024: 2,
  768: 1,
};

const galleryImages: GalleryImage[] = [
  { id: 1, src: "https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?auto=format&fit=crop&w=1200&q=80", category: "COMMUNITY", title: "School Dental Awareness Camp" },
  { id: 2, src: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80", category: "COMMUNITY", title: "Community Oral Health Session" },
  { id: 3, src: "https://images.unsplash.com/photo-1514996550219-62672472d03b?auto=format&fit=crop&w=1200&q=80", category: "COMMUNITY", title: "Local Health Event" },
  { id: 4, src: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=1200&q=80", category: "COMMUNITY", title: "Smile Awareness Program" },
  { id: 5, src: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80", category: "COMMUNITY", title: "Patient Education Workshop" },
  { id: 6, src: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1200&q=80", category: "COMMUNITY", title: "Neighborhood Wellness Drive" },

  { id: 7, src: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=1200&q=80", category: "THE CLINIC", title: "Reception and Welcome Desk" },
  { id: 8, src: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1200&q=80", category: "THE CLINIC", title: "Advanced Treatment Room" },
  { id: 9, src: "https://images.unsplash.com/photo-1583912267550-d4bcddca7eaa?auto=format&fit=crop&w=1200&q=80", category: "THE CLINIC", title: "Digital X-Ray Unit" },
  { id: 10, src: "https://images.unsplash.com/photo-1622240406922-94f2bdb78f06?auto=format&fit=crop&w=1200&q=80", category: "THE CLINIC", title: "Sterilization Area" },
  { id: 11, src: "https://images.unsplash.com/photo-1582719478185-6c9f9c5f7f2a?auto=format&fit=crop&w=1200&q=80", category: "THE CLINIC", title: "Patient Consultation Space" },
  { id: 12, src: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1200&q=80", category: "THE CLINIC", title: "Comfortable Waiting Lounge" },

  { id: 13, src: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1200&q=80", category: "OUR TEAM", title: "Our Dental Specialists" },
  { id: 14, src: "https://images.unsplash.com/photo-1594824475317-28285f8f5d54?auto=format&fit=crop&w=1200&q=80", category: "OUR TEAM", title: "Friendly Care Team" },
  { id: 15, src: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=1200&q=80", category: "OUR TEAM", title: "Clinical Support Team" },
  { id: 16, src: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&w=1200&q=80", category: "OUR TEAM", title: "Front Desk and Coordination" },
  { id: 17, src: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80", category: "OUR TEAM", title: "Routine Care Experts" },
  { id: 18, src: "https://images.unsplash.com/photo-1643297654416-0576f50d7f81?auto=format&fit=crop&w=1200&q=80", category: "OUR TEAM", title: "Experienced Dental Staff" },

  { id: 19, src: "https://images.unsplash.com/photo-1609840112855-9a6f4f9b9f9d?auto=format&fit=crop&w=1200&q=80", category: "OUR WORK", title: "Smile Design Consultation" },
  { id: 20, src: "https://images.unsplash.com/photo-1593022356769-11f762e25ed9?auto=format&fit=crop&w=1200&q=80", category: "OUR WORK", title: "Precision Restorative Work" },
  { id: 21, src: "https://images.unsplash.com/photo-1629445733217-5d56dc7f2bc8?auto=format&fit=crop&w=1200&q=80", category: "OUR WORK", title: "Routine Treatment in Progress" },
  { id: 22, src: "https://images.unsplash.com/photo-1640876773845-6cc0f8cb5f4a?auto=format&fit=crop&w=1200&q=80", category: "OUR WORK", title: "Advanced Clinical Procedure" },
  { id: 23, src: "https://images.unsplash.com/photo-1604709178681-82325c04f8bd?auto=format&fit=crop&w=1200&q=80", category: "OUR WORK", title: "Detail-Focused Dental Care" },
  { id: 24, src: "https://images.unsplash.com/photo-1666214280391-8ff5bd3c0bf0?auto=format&fit=crop&w=1200&q=80", category: "OUR WORK", title: "Modern Cosmetic Dentistry" },

  { id: 25, src: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1200&q=80", category: "UPDATES", title: "Clinic Expansion Update" },
  { id: 26, src: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?auto=format&fit=crop&w=1200&q=80", category: "UPDATES", title: "Latest Technology Added" },
  { id: 27, src: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80", category: "UPDATES", title: "Team Training Session" },
  { id: 28, src: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80", category: "UPDATES", title: "Monthly Clinic Highlights" },
  { id: 29, src: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&q=80", category: "UPDATES", title: "Patient Care Milestone" },
  { id: 30, src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80", category: "UPDATES", title: "Community Partnership News" },
];

export default function GalleryClient() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("COMMUNITY");
  const [lightboxIndex, setLightboxIndex] = useState<number>(-1);

  const filteredImages = useMemo(
    () => galleryImages.filter((item) => item.category === activeCategory),
    [activeCategory],
  );

  const slides = useMemo(
    () => filteredImages.map((item) => ({ src: item.src, title: item.title })),
    [filteredImages],
  );

  const onChangeCategory = (category: GalleryCategory) => {
    setActiveCategory(category);
    setLightboxIndex(-1);
  };

  const getMasonrySize = (imageId: number) => {
    return masonrySizes[imageId % masonrySizes.length];
  };

  return (
    <section className="section-padding bg-surface" aria-labelledby="gallery-grid-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="gallery-grid-heading" className="sr-only">Clinic Gallery</h2>

        <div className="mb-8 flex w-full gap-2 overflow-x-auto pb-2">
          {categoryTabs.map((tab) => {
            const isActive = tab === activeCategory;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => onChangeCategory(tab)}
                className={`whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide transition-all ${
                  isActive
                    ? "bg-primary text-white shadow-md shadow-primary/20"
                    : "bg-white text-secondary border border-border hover:border-primary/40 hover:text-primary"
                }`}
              >
                [{` ${tab} `}]
              </button>
            );
          })}
        </div>

        <Masonry
          breakpointCols={masonryBreakpoints}
          className="-ml-5 flex w-auto"
          columnClassName="pl-5 bg-clip-padding"
        >
          {filteredImages.map((item, index) => (
            <div key={item.id} className="mb-5">
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="group block w-full text-left"
                aria-label={`Open ${item.title} image`}
              >
                <div className="relative overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
                  <Image
                    src={item.src}
                    alt={item.title}
                    width={getMasonrySize(item.id).width}
                    height={getMasonrySize(item.id).height}
                    className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent p-4">
                    <p className="text-sm font-medium text-white">{item.title}</p>
                  </div>
                </div>
              </button>
            </div>
          ))}
        </Masonry>

        <Lightbox
          open={lightboxIndex >= 0}
          close={() => setLightboxIndex(-1)}
          index={lightboxIndex}
          slides={slides}
          plugins={[Counter]}
          on={{
            view: ({ index }) => setLightboxIndex(index),
          }}
          counter={{
            container: {
              style: {
                top: "unset",
                bottom: "18px",
              },
            },
          }}
          controller={{ closeOnBackdropClick: true }}
        />
      </div>
    </section>
  );
}
