import type { FaqItem, PortfolioLevel, PortfolioVideo, SiteContent } from "./content-types";

// Conteúdo inicial do site. É usado enquanto nada foi publicado pelo
// painel (ou se o armazenamento estiver indisponível). Depois da primeira
// publicação, o que vale é o que está salvo no Vercel Blob.

const vimeo = (id: string) => `https://vimeo.com/${id}`;

/** Os dois tipos de trabalho do site: o motion do Sam e os vídeos com IA da Nozyx. */
export const siteLevels: PortfolioLevel[] = [
  { id: "profissional", label: "Motion profissional" },
  { id: "ia", label: "Vídeos com IA" },
];

/** Vídeos da Nozyx, hospedados em public/v (streaming, sem MP4 para baixar). */
export const iaVideos: PortfolioVideo[] = [
  { id: "ia-internet-5g", level: "ia", category: "Internet 5G", videoUrl: "/v/internet-5g/index.m3u8", duration: "0:22", featured: true },
  { id: "ia-autopecas-narrado", level: "ia", category: "Autopeças", videoUrl: "/v/autopecas-narrado/index.m3u8", duration: "0:27", featured: true },
  { id: "ia-motion-9x16", level: "ia", category: "Casa e empresa", videoUrl: "/v/motion-9x16/index.m3u8", duration: "0:41", featured: true },
  { id: "ia-pacote-internet", level: "ia", category: "Pacote de internet", videoUrl: "/v/pacote-internet/index.m3u8", duration: "0:30", featured: true },
  { id: "ia-optica", level: "ia", category: "Óptica", videoUrl: "/v/optica/index.m3u8", duration: "0:41" },
  { id: "ia-autopecas-tipografia", level: "ia", category: "Tipografia animada", videoUrl: "/v/autopecas-tipografia/index.m3u8", duration: "0:30" },
  { id: "ia-central-cliente", level: "ia", category: "Central do cliente", videoUrl: "/v/central-cliente/index.m3u8", duration: "0:33" },
  { id: "ia-internet-ilimitada", level: "ia", category: "Internet ilimitada", videoUrl: "/v/internet-ilimitada/index.m3u8", duration: "0:24" },
  { id: "ia-chip-esim", level: "ia", category: "Chip eSIM", videoUrl: "/v/chip-esim/index.m3u8", duration: "0:22" },
  { id: "ia-black-friday", level: "ia", category: "Black Friday", videoUrl: "/v/black-friday/index.m3u8", duration: "0:25" },
  { id: "ia-autopecas-v3", level: "ia", category: "Autopeças", videoUrl: "/v/autopecas-v3/index.m3u8", duration: "0:30" },
];

export const siteFaq: FaqItem[] = [
  {
    question: "Qual a diferença entre motion profissional e vídeo com IA?",
    answer:
      "O motion profissional é animado cena por cena, sob medida para a sua marca. O vídeo com IA usa inteligência artificial em parte da produção. Me conte a sua ideia e eu indico o caminho certo.",
  },
  {
    question: "Quanto custa um vídeo?",
    answer:
      "Depende da duração, do estilo e da quantidade. Me chame no WhatsApp com a sua ideia e eu te passo um orçamento.",
  },
  {
    question: "Vocês também fazem artes?",
    answer: "Sim. Posts e carrosséis para redes sociais, com a cara da sua marca.",
  },
  {
    question: "Como começamos?",
    answer:
      "Envie sua ideia, roteiro ou referências pelo WhatsApp para que o projeto possa ser analisado.",
  },
];

export const defaultContent: SiteContent = {
  version: 5,
  levels: siteLevels,
  videos: [
    { id: "v1", level: "profissional", category: "Motion Design", videoUrl: vimeo("1228911101"), featured: true },
    { id: "v2", level: "profissional", category: "Animação", videoUrl: vimeo("1228913340"), featured: true },
    { id: "v3", level: "profissional", category: "Criativo", videoUrl: vimeo("1228914134"), featured: true },
    { id: "v4", level: "profissional", category: "Motion Design", videoUrl: vimeo("1228906212"), featured: true },
    { id: "v5", level: "profissional", category: "Projeto Visual", videoUrl: vimeo("1228909757"), featured: true },
    { id: "v6", level: "profissional", category: "Animação", videoUrl: vimeo("1228910038"), featured: true },
    { id: "v7", level: "profissional", category: "Motion Design", videoUrl: vimeo("1229563896") },
    { id: "v8", level: "profissional", category: "Animação", videoUrl: vimeo("1229564190") },
    { id: "v9", level: "profissional", category: "Motion Design", videoUrl: vimeo("1230378323") },
    { id: "v10", level: "profissional", category: "Motion Design", videoUrl: vimeo("1242502512") },
    ...iaVideos,
  ],
  plans: [
    {
      id: "basico",
      examplesLevel: "profissional",
      name: "Motion Essencial",
      price: "R$250",
      duration: "Até 30 segundos",
      description: "Motion simples, animações e transições básicas.",
      narration: "Narração IA Essencial: + R$60–80",
      deadline: "Até 3 dias",
      revisions: "1 alteração",
      ctaLabel: "Escolher Essencial",
      message:
        "Olá, Sam! Vi seu portfólio e tenho interesse no pacote Motion Essencial de R$250. Gostaria de conversar sobre meu projeto.",
    },
    {
      id: "intermediario",
      examplesLevel: "profissional",
      name: "Motion Intermediário",
      price: "A partir de R$350",
      duration: "Até 30 segundos",
      description:
        "Motion mais elaborado, cenas personalizadas e animações mais trabalhadas.",
      narration:
        "Narração IA Profissional: + R$120–150 — voz humanizada, com maior realismo, ênfase e tratamento de áudio.",
      deadline: "Conforme o projeto",
      revisions: "1 alteração",
      ctaLabel: "Escolher Intermediário",
      message:
        "Olá, Sam! Vi seu portfólio e tenho interesse no pacote Motion Intermediário, a partir de R$350. Gostaria de conversar sobre meu projeto.",
      highlight: true,
      badge: "Mais escolhido",
    },
    {
      id: "exclusivo",
      examplesLevel: "profissional",
      name: "Motion Exclusivo",
      price: "A partir de R$750",
      duration: "Até 1 minuto",
      description:
        "Motion Design completo, maior personalização e acabamento premium.",
      narration:
        "IA Profissional inclusa — voz humanizada, com maior realismo, ênfase e tratamento de áudio.",
      deadline: "Conforme o projeto",
      revisions: "2 alterações",
      ctaLabel: "Escolher Exclusivo",
      message:
        "Olá, Sam! Vi seu portfólio e tenho interesse no pacote Motion Exclusivo, a partir de R$750. Gostaria de conversar sobre meu projeto.",
    },
  ],
  faq: siteFaq,
};
