"use client";

import { useState } from "react";
import type { FormEvent } from "react";

const services = [
  "General Checkup",
  "Root Canal Treatment",
  "Dental Implants",
  "Teeth Whitening",
  "Braces & Aligners",
  "Dental Cleaning",
  "Cosmetic Dentistry",
  "Pediatric Dentistry",
  "Emergency Care",
  "Other",
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Replace with actual form submission logic (API call, etc.)
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="text-center py-12 animate-fade-in">
        <span className="text-5xl">✅</span>
        <h3 className="mt-4 text-2xl font-bold text-secondary">Thank You!</h3>
        <p className="mt-2 text-text-muted">
          Your appointment request has been received. We will contact you shortly
          to confirm your booking.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:bg-primary-dark"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-secondary mb-1.5">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            placeholder="Your full name"
            className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-secondary placeholder:text-text-muted/50 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-secondary mb-1.5">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            placeholder="your@email.com"
            className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-secondary placeholder:text-text-muted/50 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-secondary mb-1.5">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            required
            placeholder="+977-XXXXXXXXXX"
            className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-secondary placeholder:text-text-muted/50 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
          />
        </div>
        <div>
          <label htmlFor="service" className="block text-sm font-medium text-secondary mb-1.5">
            Service Needed
          </label>
          <select
            id="service"
            name="service"
            className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-secondary focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
          >
            <option value="">Select a service</option>
            {services.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-secondary mb-1.5">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Tell us about your dental concern or preferred appointment time..."
          className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-secondary placeholder:text-text-muted/50 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-y"
        />
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:bg-primary-dark hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
      >
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        Request Appointment
      </button>
    </form>
  );
}
