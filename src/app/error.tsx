'use client';

import Link from "next/link";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Error caught:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-linear-to-br from-secondary via-secondary-light to-secondary flex items-center justify-center px-4 py-12">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-primary" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-accent" />
      </div>

      <div className="relative z-10 max-w-2xl w-full text-center md:text-left">
        <div className="mb-8">
          <h1 className="text-7xl md:text-8xl font-bold text-transparent bg-clip-text bg-linear-to-r from-primary-light to-accent mb-4">
            Oops!
          </h1>
          <p className="text-2xl md:text-3xl font-bold text-white mb-2">
            Something Went Wrong
          </p>
          <p className="text-gray-300 text-base md:text-lg mb-8 max-w-md">
            We encountered an unexpected issue. Our team has been notified. Please
            try again or navigate back to our home page.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <button
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-primary/30 transition-all hover:bg-primary-dark hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-base font-semibold text-white transition-all hover:bg-white/10 hover:border-white/40"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 12a9 9 0 110-18 9 9 0 010 18z"
              />
            </svg>
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
