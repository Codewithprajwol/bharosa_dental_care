import Script from "next/script";

export default function ElfsightReviews() {
  return (
    <div className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-6 overflow-hidden flex justify-center">
      <style>{`
        /* Hide Elfsight edit widget toolbar and free badge */
        .eapps-widget-toolbar,
        [class^="eapps-widget-toolbar"],
        [class*=" eapps-widget-toolbar"],
        .eapps-link {
          display: none !important;
        }
        
        /* Attempting to hide any direct anchor tag Elfsight injects at the bottom for branding */
        .elfsight-app-1ffd368a-9097-4fb1-be93-6664aa8560f5 + a {
          display: none !important;
        }
      `}</style>
      <Script src="https://elfsightcdn.com/platform.js" strategy="lazyOnload" />
      <div className="elfsight-app-1ffd368a-9097-4fb1-be93-6664aa8560f5" data-elfsight-app-lazy></div>
    </div>
  );
}
