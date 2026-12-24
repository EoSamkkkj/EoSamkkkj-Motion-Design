"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const camada = (n: string) => ({
  maskImage: `url(/logo/${n}.png)`,
  WebkitMaskImage: `url(/logo/${n}.png)`,
  maskSize: "100% 100%",
  WebkitMaskSize: "100% 100%",
});

/**
 * A logo do Sam viva: o chapéu cai do céu na cabeça, e de tempos em tempos
 * ele levanta o chapéu para cumprimentar. Passar o mouse também faz levantar.
 * A cor vem do texto (`text-…`), ou de `pintura` para um degradê.
 */
export default function Chapeu({ className, pintura = "bg-current" }: { className?: string; pintura?: string }) {
  const reduce = useReducedMotion();
  const cor = cn("absolute inset-0", pintura);

  // 0–14%: levanta e balança; o resto do ciclo, parado na cabeça
  const ciclo = { duration: 4.6, repeat: Infinity, delay: 1.6, times: [0, 0.07, 0.12, 0.17, 0.25, 0.29, 0.32, 1] };

  return (
    <motion.div
      role="img"
      aria-label="Logo do Sam: um rosto de chapéu"
      className={cn("relative aspect-square", className)}
      initial="fora"
      animate="dentro"
      whileHover={reduce ? undefined : "oi"}
    >
      <motion.div
        className="absolute inset-0"
        variants={{ fora: { scale: 0, rotate: -30 }, dentro: { scale: 1, rotate: 0 }, oi: { rotate: -5, scale: 1.04 } }}
        transition={{ type: "spring", stiffness: 210, damping: 12 }}
      >
        <motion.div
          className="absolute inset-0"
          animate={reduce ? undefined : { rotate: [0, 3, 3, 3, 0, 0, 0, 0], y: ["0%", "2%", "2%", "2%", "0%", "2%", "0%", "0%"] }}
          transition={ciclo}
        >
          <div className={cor} style={camada("rosto")} />
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute inset-0"
        style={{ transformOrigin: "88% 40%" }}
        variants={{
          fora: { y: "-190%", rotate: 50 },
          dentro: { y: "0%", rotate: 0, transition: { type: "spring", stiffness: 150, damping: 11, delay: 0.35 } },
          oi: { y: "-9%", rotate: 14, transition: { type: "spring", stiffness: 320, damping: 11 } },
        }}
      >
        <motion.div
          className="absolute inset-0"
          style={{ transformOrigin: "88% 40%" }}
          animate={
            reduce
              ? undefined
              : { rotate: [0, 20, 13, 18, 0, -3, 0, 0], y: ["0%", "-12%", "-10%", "-12%", "0%", "2%", "0%", "0%"] }
          }
          transition={ciclo}
        >
          <div className={cor} style={camada("chapeu")} />
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute inset-0"
        style={{ transformOrigin: "24% 34%" }}
        variants={{ fora: { scale: 0 }, dentro: { scale: 1, transition: { type: "spring", stiffness: 380, damping: 9, delay: 0.95 } } }}
      >
        <motion.div
          className="absolute inset-0"
          style={{ transformOrigin: "24% 34%" }}
          animate={reduce ? undefined : { scale: [1, 0, 0, 0, 0, 1.5, 1, 1] }}
          transition={ciclo}
        >
          <div className={cor} style={camada("tracos")} />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
