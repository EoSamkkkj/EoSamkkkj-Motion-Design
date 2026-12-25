"use client";

import { motion } from "motion/react";
import type { Motivo as Tipo } from "@/data/projetos";

/**
 * O desenho que sai de dentro do vídeo e vive atrás da tela: o sol da
 * Melatonina, o olho da Melhor Visão, a órbita da TIM. Nunca fica parado.
 */
export default function Motivo({ tipo, cor }: { tipo: Tipo; cor: string }) {
  const spin = (d: number, dir = 1) => ({
    animate: { rotate: 360 * dir },
    transition: { duration: d, repeat: Infinity, ease: "linear" as const },
    style: { transformOrigin: "200px 200px", transformBox: "view-box" as const },
  });
  const bob = (i: number, y = 14) => ({
    animate: { y: [0, -y, 0] },
    transition: { duration: 2.6 + i * 0.35, repeat: Infinity, ease: "easeInOut" as const, delay: i * 0.2 },
  });
  const draw = (i = 0) => ({
    initial: { pathLength: 0 },
    animate: { pathLength: 1 },
    transition: { duration: 1.1, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] as const },
  });
  const line = { fill: "none", stroke: cor, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

  const desenho = {
    sol: (
      <motion.g {...spin(40)}>
        {Array.from({ length: 16 }, (_, i) => (
          <rect key={i} x="190" y="6" width="20" height="52" rx="10" fill={cor} transform={`rotate(${i * 22.5} 200 200)`} />
        ))}
      </motion.g>
    ),
    janela: (
      <>
        <motion.rect x="12" y="70" width="376" height="260" rx="26" {...line} {...draw()} />
        <motion.path d="M12 128 H388" {...line} {...draw(1)} />
        {[46, 82, 118].map((x, i) => (
          <motion.circle key={x} cx={x} cy="99" r="9" fill={cor} {...bob(i, 6)} />
        ))}
        <motion.path
          d="M330 292 l0 78 l20 -18 l14 30 l16 -8 l-14 -29 l27 -2 Z"
          fill={cor}
          animate={{ x: [0, -46, 0], y: [0, -30, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        />
      </>
    ),
    checks: (
      <>
        {[40, 130, 220, 310].map((y, i) => (
          <g key={y}>
            <motion.path d={`M8 ${y + 22} l18 20 l36 -42`} {...line} strokeWidth={14} {...draw(i * 2)} />
            <motion.path d={`M340 ${y + 22} l18 20 l36 -42`} {...line} strokeWidth={14} {...draw(i * 2 + 1)} />
          </g>
        ))}
      </>
    ),
    arcos: (
      <>
        <motion.g {...spin(26)}>
          <path d="M200 14 A186 186 0 0 1 386 200" {...line} />
          <circle cx="386" cy="200" r="13" fill={cor} />
        </motion.g>
        <motion.g {...spin(34, -1)}>
          <path d="M200 346 A146 146 0 0 1 54 200" {...line} />
          <circle cx="54" cy="200" r="13" fill={cor} />
        </motion.g>
      </>
    ),
    presente: (
      <>
        {[
          [30, 60, -14],
          [324, 34, 12],
          [18, 290, 10],
          [336, 276, -10],
        ].map(([x, y, r], i) => (
          <motion.g key={i} {...bob(i, 22)}>
            <g transform={`rotate(${r} ${x + 28} ${y + 28})`}>
              <rect x={x} y={y + 18} width="58" height="42" rx="7" fill={cor} />
              <rect x={x - 5} y={y + 4} width="68" height="18" rx="6" fill={cor} />
              <path d={`M${x + 29} ${y + 4} c-24 -26 -34 4 0 0 c34 4 24 -26 0 0`} {...line} strokeWidth={7} />
            </g>
          </motion.g>
        ))}
      </>
    ),
    raio: (
      <>
        <motion.path
          d="M92 6 L14 196 L74 196 L40 372 L140 150 L82 150 L128 6 Z"
          fill={cor}
          animate={{ opacity: [1, 1, 0.25, 1, 0.5, 1] }}
          transition={{ duration: 3.2, repeat: Infinity, times: [0, 0.62, 0.66, 0.7, 0.74, 0.8] }}
        />
        <motion.path d="M356 40 L306 164 L344 164 L322 280 L388 134 L350 134 L380 40 Z" fill={cor} {...bob(1, 18)} />
      </>
    ),
    grafico: (
      <>
        <motion.path
          d="M4 120 L62 64 L104 150 L150 96 L214 236 L262 190 L330 330 L396 372"
          {...line}
          strokeWidth={13}
          animate={{ pathLength: [0, 1, 1, 0] }}
          transition={{ duration: 5, repeat: Infinity, times: [0, 0.35, 0.85, 1], ease: "easeInOut" }}
        />
      </>
    ),
    pino: (
      <>
        {[
          [46, 90, 1],
          [350, 60, 0.8],
          [342, 300, 1.05],
          [40, 310, 0.75],
        ].map(([x, y, k], i) => (
          <motion.g key={i} {...bob(i, 24)}>
            <g transform={`translate(${x} ${y}) scale(${k})`}>
              <path d="M0 44 C-46 -6 -34 -50 0 -50 C34 -50 46 -6 0 44 Z" fill={cor} />
              <circle cx="0" cy="-14" r="14" fill="#005ABA" />
            </g>
          </motion.g>
        ))}
      </>
    ),
    gigas: (
      <motion.g {...spin(60)}>
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d="M200 200 L176 -70 L224 -70 Z" fill={cor} opacity="0.16" transform={`rotate(${i * 30} 200 200)`} />
        ))}
      </motion.g>
    ),
    infinito: (
      <motion.path
        d="M200 200 C130 90 10 100 10 200 C10 300 130 310 200 200 C270 90 390 100 390 200 C390 300 270 310 200 200 Z"
        {...line}
        strokeWidth={20}
        strokeDasharray="0.72 0.28"
        pathLength={1}
        animate={{ strokeDashoffset: [0, -1] }}
        transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
      />
    ),
    orbita: (
      <>
        <circle cx="200" cy="200" r="186" {...line} strokeWidth={8} />
        <motion.g {...spin(16)}>
          {[0, 60, 120, 180, 240, 300].map((a, i) => (
            <circle key={a} cx="200" cy="14" r={i % 2 ? 12 : 20} fill={i % 2 ? "#FFFFFF" : cor} transform={`rotate(${a} 200 200)`} />
          ))}
        </motion.g>
      </>
    ),
    podio: (
      <>
        {[
          [0, 210, "#C98048"],
          [142, 120, "#F2C14E"],
          [284, 260, "#C7D0D9"],
        ].map(([x, y, c], i) => (
          <motion.rect
            key={i}
            x={x as number}
            width="116"
            rx="14"
            fill={c as string}
            initial={{ y: 400, height: 0 }}
            animate={{ y: y as number, height: 400 - (y as number) }}
            transition={{ type: "spring", stiffness: 130, damping: 11, delay: 0.2 + i * 0.12 }}
          />
        ))}
      </>
    ),
    olho: (
      <motion.g
        animate={{ scaleY: [1, 1, 0.08, 1, 1] }}
        transition={{ duration: 4.2, repeat: Infinity, times: [0, 0.6, 0.64, 0.68, 1] }}
        style={{ transformOrigin: "200px 200px", transformBox: "view-box" }}
      >
        <path d="M0 200 C70 50 330 50 400 200 C330 350 70 350 0 200 Z" {...line} strokeWidth={14} />
        {Array.from({ length: 7 }, (_, i) => (
          <path key={i} d="M200 72 L200 34" {...line} strokeWidth={12} transform={`rotate(${(i - 3) * 17} 200 260)`} />
        ))}
      </motion.g>
    ),
    linha: (
      <motion.path
        d="M-60 330 C60 330 40 210 130 190 S330 250 330 150 S180 70 260 30 S420 60 470 -10"
        {...line}
        strokeWidth={18}
        initial={{ pathLength: 0, pathOffset: 0 }}
        animate={{ pathLength: [0, 1, 1, 0], pathOffset: [0, 0, 0, 1] }}
        transition={{ duration: 5.5, repeat: Infinity, times: [0, 0.4, 0.6, 1], ease: "easeInOut" }}
      />
    ),
    estrela: (
      <>
        {[
          [36, 70, 1],
          [366, 40, 0.6],
          [372, 300, 1.15],
          [22, 316, 0.55],
        ].map(([x, y, k], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${k})`}>
            <motion.path
              d="M0 -62 Q7 -7 62 0 Q7 7 0 62 Q-7 7 -62 0 Q-7 -7 0 -62 Z"
              fill={cor}
              animate={{ scale: [1, 0.35, 1], rotate: [0, 45, 90] }}
              transition={{ duration: 3.2 + i * 0.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
            />
          </g>
        ))}
      </>
    ),
    mira: (
      <motion.g
        animate={{ rotate: [0, 90, 90, 180, 180] }}
        transition={{ duration: 6, repeat: Infinity, times: [0, 0.18, 0.5, 0.68, 1], ease: "easeInOut" }}
        style={{ transformOrigin: "200px 200px", transformBox: "view-box" }}
      >
        <circle cx="200" cy="200" r="172" {...line} strokeWidth={18} />
        {[0, 90, 180, 270].map((a) => (
          <path key={a} d="M200 14 V84" {...line} strokeWidth={18} transform={`rotate(${a} 200 200)`} />
        ))}
      </motion.g>
    ),
  }[tipo];

  return (
    <motion.svg
      viewBox="0 0 400 400"
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-1/2 w-[112%] sm:h-[108%] sm:w-auto overflow-visible"
      style={{ x: "-50%", y: "-50%" }}
      initial={{ scale: 0.5, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.7, opacity: 0 }}
      transition={{ type: "spring", stiffness: 150, damping: 14 }}
    >
      {desenho}
    </motion.svg>
  );
}
