"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    id: 1,
    question: "Is the treatment going to be painful?",
    answer:
      "No, we pride ourselves on painless treatments. Our state-of-the-art technology and expert anesthesia techniques ensure your comfort throughout the procedure. Most patients report that they're amazed at how comfortable their experience was.",
  },
  {
    id: 2,
    question: "How do I know which treatment is right for me?",
    answer:
      "Our experienced dentists will conduct a thorough evaluation and discuss your specific needs and goals. We'll recommend the most suitable treatment options and explain the pros and cons of each approach so you can make an informed decision.",
  },
  {
    id: 3,
    question: "What are your hygiene and safety protocols?",
    answer:
      "We follow strict international hygiene and safety standards. All instruments are sterilized using advanced autoclave systems, we use disposable gloves and protective barriers, and our clinic maintains world-class sanitation practices to ensure your safety.",
  },
  {
    id: 4,
    question: "Do you offer specialized treatments for seniors or children?",
    answer:
      "Yes, we provide specialized care for all age groups. Our pediatric services include gentle cleaning and preventive care, while our geriatric dentistry focuses on managing age-related dental issues and maintaining existing teeth and dentures.",
  },
  {
    id: 5,
    question: "How long will my dental procedure take?",
    answer:
      "The duration varies depending on the complexity of the treatment. A routine cleaning takes 30-45 minutes, while more complex procedures like root canals may take 1-2 hours. We'll provide you with an estimate during your consultation.",
  },
  {
    id: 6,
    question: "How often should I visit the dentist?",
    answer:
      "We recommend visiting the dentist every 6 months for routine checkups and cleanings. However, if you have existing dental issues or are prone to problems, more frequent visits may be beneficial. We'll create a personalized schedule for you.",
  },
];

export default function FAQSection() {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const toggleFAQ = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section className="section-padding bg-white" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Everything You Need to Know
          </span>
          <h2 id="faq-heading" className="mt-4 text-3xl font-bold sm:text-4xl">
            <span className="text-primary">Frequently</span>{" "}
            <span className="text-secondary">Asked Questions</span>
          </h2>
          <p className="mt-4 text-text-muted max-w-2xl mx-auto">
            Find answers to common questions about our services, treatments, and clinic experience.
          </p>
        </div>

        {/* Two Column Layout with Image */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* FAQ Items */}
          <div className="space-y-4">
            {faqItems.map((faq) => (
              <div
                key={faq.id}
                className="border border-border rounded-lg overflow-hidden transition-all duration-300 hover:border-primary/30 hover:shadow-md"
              >
                {/* Question Button */}
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  aria-expanded={expandedId === faq.id}
                  aria-controls={`faq-content-${faq.id}`}
                  className="w-full px-6 py-5 flex items-center justify-between bg-white hover:bg-surface/50 transition-colors duration-200"
                >
                  <span className="text-left font-semibold text-secondary">
                    {faq.question}
                  </span>
                  {expandedId === faq.id ? (
                    <Minus className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
                  ) : (
                    <Plus className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
                  )}
                </button>

                {/* Answer Content */}
                <AnimatePresence initial={false}>
                  {expandedId === faq.id && (
                    <motion.div
                      key={`faq-content-${faq.id}`}
                      id={`faq-content-${faq.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 py-5 border-t border-border/50 bg-surface/30">
                        <p className="text-text-muted leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Image Section */}
          <div className="space-y-6 lg:sticky lg:top-20">
            {/* Main Image */}
            <div className="rounded-xl overflow-hidden border border-border shadow-lg h-96">
              <Image
                src="/testominoal.png"
                alt="Happy patient with bright smile"
                width={500}
                height={500}
                className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Info Card */}
            <div className="bg-surface rounded-xl p-6 border border-border">
              <h3 className="text-lg font-semibold text-secondary mb-3">
                Your Smile Matters to Us
              </h3>
              <p className="text-text-muted text-sm leading-relaxed mb-4">
                We're committed to providing you with the highest quality dental care in a comfortable and welcoming environment.
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2 text-text-muted">
                  <span className="w-2 h-2 rounded-full bg-primary"></span>
                  Advanced technology & techniques
                </li>
                <li className="flex items-center gap-2 text-text-muted">
                  <span className="w-2 h-2 rounded-full bg-primary"></span>
                  Experienced dental professionals
                </li>
                <li className="flex items-center gap-2 text-text-muted">
                  <span className="w-2 h-2 rounded-full bg-primary"></span>
                  Patient comfort first approach
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 rounded-xl overflow-hidden border border-border shadow-lg">
          <div className="grid lg:grid-cols-2 gap-0">
            {/* Image */}
            <div className="relative h-120 overflow-hidden">
              <Image
                src="/about-us.png"
                alt="Modern dental clinic"
                width={500}
                height={400}
                className="w-full h-full object-cover object-[center_40%] hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Content */}
            <div className="bg-surface p-8 lg:p-12 flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-secondary mb-3">
                Have More Questions?
              </h3>
              <p className="text-text-muted mb-6">
                Our friendly team is ready to answer any questions and help you schedule your appointment.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-white shadow-md shadow-primary/20 transition-all hover:bg-primary-dark hover:-translate-y-0.5 w-fit"
              >
                Contact Us Today
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
