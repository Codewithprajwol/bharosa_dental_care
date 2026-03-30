"use client";

import { motion } from "framer-motion";
import type { ServiceData } from "@/lib/getService";
import ScrollReveal from "@/components/ScrollReveal";

type ServiceProcessProps = {
  service: ServiceData;
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function ServiceProcess({ service }: ServiceProcessProps) {
  return (
    <section id="service-process" className="section-padding bg-clinic-soft-alt" aria-labelledby="service-process-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal effect="slide-up" className="mb-10 max-w-3xl">
          <h2 id="service-process-heading" className="text-3xl font-bold text-secondary sm:text-4xl">
            How Treatment Works
          </h2>
          <p className="mt-3 text-text-muted">
            A clear and guided process designed for comfort, accuracy, and predictable outcomes.
          </p>
        </ScrollReveal>

        <motion.div
          className="grid gap-5 md:grid-cols-2 xl:grid-cols-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {service.process.map((step, index) => (
            <motion.article
              key={step.title}
              variants={cardVariants}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl border border-primary/15 bg-white/90 p-6 shadow-[0_8px_24px_rgba(11,34,78,0.10)]"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                {index + 1}
              </span>
              <h3 className="mt-4 text-lg font-bold text-secondary">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">{step.desc}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
