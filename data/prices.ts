// Opções da frase "Quero…" da seção Orçamento.
export const kindOptions = [
  { value: "motion", label: "um motion exclusivo" },
  { value: "nozyx", label: "um vídeo da Nozyx" },
  { value: "artes", label: "artes para redes sociais" },
  { value: "ajuda", label: "ajuda para escolher" },
] as const;

export const durationOptions = [
  "até 15 segundos",
  "até 30 segundos",
  "até 1 minuto",
  "mais de 1 minuto",
  "duração a combinar",
];

export const narrationOptions = ["com narração", "sem narração", "narração a combinar"];

export const artQuantityOptions = ["1 arte", "4 artes", "8 artes", "quantidade a combinar"];
