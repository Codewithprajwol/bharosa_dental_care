"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

type PageRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
};

export default function PageReveal({
  children,
  className,
  delay = 0,
  y = 18,
  duration = 0.55,
}: PageRevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
