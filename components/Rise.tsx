"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

/** Entrada com um quique leve, uma vez, quando o bloco aparece. */
export default function Rise({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ type: "spring", stiffness: 210, damping: 19, delay }}
    >
      {children}
    </motion.div>
  );
}
