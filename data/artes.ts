export interface Arte {
  /** nome do arquivo em public/artes (sem .webp; "-p" é a miniatura) */
  file: string;
  tema: string;
}

export const artes: Arte[] = [
  { file: "autopecas-01", tema: "Marketplace de autopeças" },
  { file: "art-01", tema: "Odontologia" },
  { file: "art-03", tema: "Loja de calçados" },
  { file: "art-05", tema: "Marketing digital" },
  { file: "autopecas-02", tema: "Marketplace de autopeças" },
  { file: "art-02", tema: "Odontologia" },
  { file: "art-04", tema: "Loja de calçados" },
  { file: "art-06", tema: "Marketing digital" },
  ...[3, 4, 5, 6, 7, 8].map((n) => ({ file: `autopecas-0${n}`, tema: "Marketplace de autopeças" })),
];
