"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";

declare global {
  interface Window {
    GrwWidgetLoader?: () => void;
  }
}

const WHATSAPP_NUMBER = "9779849500786";
const WHATSAPP_MESSAGE = "Hello, I would like to book a dental appointment.";

const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

export default function FloatingContactWidgets() {
  useEffect(() => {
    const initializeWidget = () => {
      if (typeof window.GrwWidgetLoader === "function") {
        window.GrwWidgetLoader();
      }
    };

    const initializeWithRetry = (attempt = 0) => {
      if (typeof window.GrwWidgetLoader === "function") {
        window.GrwWidgetLoader();
        return;
      }

      if (attempt < 20) {
        window.setTimeout(() => initializeWithRetry(attempt + 1), 150);
      }
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://grwapi.net/widget.min.js"]'
    );

    if (existingScript) {
      initializeWithRetry();
      return;
    }

    const script = document.createElement("script");
    script.src = "https://grwapi.net/widget.min.js";
    script.async = true;
    script.onload = initializeWidget;
    document.body.appendChild(script);
  }, []);

  return (
    <div className="floating-contact-widgets pointer-events-none fixed bottom-4 left-4 z-40 flex flex-col items-start gap-2 transition-opacity duration-200 sm:bottom-6 sm:left-6">
      <motion.div
        className="pointer-events-auto"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="pointer-events-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/30 transition-transform duration-200 hover:scale-105"
        >
          <svg
            className="h-7 w-7"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.43 0 .04 5.37.04 12a11.9 11.9 0 0 0 1.61 6.01L0 24l6.2-1.63A11.95 11.95 0 0 0 12.06 24h.01c6.63 0 12.02-5.37 12.02-12a11.88 11.88 0 0 0-3.57-8.52Zm-8.46 18.5h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.68.97.98-3.59-.23-.37a9.9 9.9 0 0 1-1.52-5.3c0-5.44 4.43-9.87 9.88-9.87 2.64 0 5.12 1.03 6.98 2.89a9.8 9.8 0 0 1 2.9 6.98c0 5.44-4.43 9.88-9.9 9.88Zm5.42-7.4c-.3-.15-1.77-.87-2.05-.96-.27-.1-.47-.15-.66.15-.2.3-.77.95-.95 1.14-.17.2-.35.22-.65.08-.3-.15-1.28-.47-2.43-1.5a9.12 9.12 0 0 1-1.69-2.1c-.17-.3-.02-.47.13-.62.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.67-1.62-.92-2.22-.24-.58-.48-.5-.66-.5h-.56c-.2 0-.5.07-.75.37-.25.3-.97.95-.97 2.31 0 1.37.99 2.7 1.13 2.89.15.2 1.95 2.98 4.73 4.18.66.29 1.18.47 1.58.6.66.2 1.26.17 1.73.1.53-.08 1.63-.67 1.86-1.31.23-.65.23-1.2.16-1.31-.06-.12-.26-.2-.55-.35Z" />
          </svg>
        </a>
      </motion.div>

      <div
        className="pointer-events-auto inline-block"
        style={{ transform: "scale(0.74)", transformOrigin: "left bottom" }}
        aria-label="Google reviews widget"
      >
        <div
          className="review-widget_net"
          data-uuid="53ffae0d-30d7-434d-a280-bed88993090d"
          data-template="10"
          data-lang="en"
          data-theme="light"
        >
          Unable to load widget
        </div>
      </div>
    </div>
  );
}