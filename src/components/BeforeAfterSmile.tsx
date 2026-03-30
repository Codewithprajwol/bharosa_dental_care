"use client";

import { ReactCompareSlider, ReactCompareSliderImage } from "react-compare-slider";

type SlideProps = {
  src: string;
  alt: string;
  label: string;
  className?: string;
};

function SlideImage({ src, alt, label, className }: SlideProps) {
  return (
    <div className="relative h-80 w-full sm:h-105 md:h-125">
      <ReactCompareSliderImage
        src={src}
        alt={alt}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
        className={className}
      />
      <span className="absolute top-4 left-4 rounded-md bg-white/85 px-3 py-1 text-xs font-semibold tracking-wide text-secondary shadow-sm backdrop-blur-sm">
        {label}
      </span>
    </div>
  );
}

export default function BeforeAfterSmile() {
  return (
    <div className="bg-white rounded-2xl p-6 md:p-8 border border-border shadow-sm h-full">
      <div className="text-center">
        <span className="text-sm font-semibold uppercase tracking-widest text-primary">Smile Transformations</span>
        {/* <h2 id="smile-compare-heading" className="mt-3 text-3xl font-bold text-secondary sm:text-4xl">
          Before and After Treatment
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-text-muted sm:text-base">
          Drag the slider to compare a smile before and after professional treatment.
        </p> */}
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-border shadow-sm">
        <ReactCompareSlider
          defaultPosition={50}
          onlyHandleDraggable={false}
          className="touch-pan-y"
          style={{ width: "100%", height: "100%", touchAction: "pan-y" }}
          itemOne={
            <SlideImage
              src="/before-image.png"
              alt="Before treatment smile"
              label="Before"
            />
          }
          itemTwo={
            <SlideImage
              src="/after-image.png"
              alt="After treatment smile"
              label="After"
            />
          }
          handle={
            <div
              role="presentation"
              className="grid h-11 w-11 place-items-center rounded-full border-2 border-white bg-primary/90 text-white shadow-md"
            >
              ↔
            </div>
          }
        />
      </div>
    </div>
  );
}
