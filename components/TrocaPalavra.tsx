"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

/** Uma palavra que dá lugar a outra, letra por letra, com quique. */
export default function TrocaPalavra({ palavras, className }: { palavras: string[]; className?: string }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % palavras.length), 2600);
    return () => window.clearInterval(t);
  }, [palavras.length, reduce]);

  return (
    <span aria-hidden="true" className="relative block">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={i}
          className="block whitespace-nowrap"
          initial="entra"
          animate="fica"
          exit="sai"
          transition={{ staggerChildren: 0.028 }}
        >
          {palavras[i].split("").map((l, k) => (
            <motion.span
              key={k}
              className={`inline-block ${className ?? ""}`}
              variants={{
                entra: { y: "0.7em", opacity: 0, rotate: 18, scale: 0.6 },
                fica: { y: 0, opacity: 1, rotate: 0, scale: 1 },
                sai: { y: "-0.6em", opacity: 0, rotate: -12, transition: { duration: 0.22 } },
              }}
              transition={{ type: "spring", stiffness: 330, damping: 15 }}
            >
              {l}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
