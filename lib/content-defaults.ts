import type { FaqItem, PortfolioLevel, PortfolioVideo, SiteContent } from "./content-types";

// Conteúdo inicial do site. É usado enquanto nada foi publicado pelo
// painel (ou se o armazenamento estiver indisponível). Depois da primeira
// publicação, o que vale é o que está salvo no Vercel Blob.

const vimeo = (id: string) => `https://vimeo.com/${id}`;

/** Os dois tipos de trabalho do site: os motions do Sam e os vídeos da Nozyx. */
export const siteLevels: PortfolioLevel[] = [
  { id: "profissional", label: "Sam" },
  { id: "nozyx", label: "Nozyx" },
];

/** Vídeos da Nozyx, hospedados em public/v (streaming, sem MP4 para baixar). */
export const nozyxVideos: PortfolioVideo[] = [
  { id: "nz-internet-5g", level: "nozyx", category: "Internet 5G", videoUrl: "/v/internet-5g/index.m3u8", duration: "0:22", featured: true },
  { id: "nz-autopecas-narrado", level: "nozyx", category: "Autopeças", videoUrl: "/v/autopecas-narrado/index.m3u8", duration: "0:27", featured: true },
  { id: "nz-motion-9x16", level: "nozyx", category: "Controle de pragas", videoUrl: "/v/motion-9x16/index.m3u8", duration: "0:41", featured: true },
  { id: "nz-pacote-internet", level: "nozyx", category: "Pacote de internet", videoUrl: "/v/pacote-internet/index.m3u8", duration: "0:30", featured: true },
  { id: "nz-optica", level: "nozyx", category: "Óptica", videoUrl: "/v/optica/index.m3u8", duration: "0:41" },
  { id: "nz-autopecas-tipografia", level: "nozyx", category: "Tipografia animada", videoUrl: "/v/autopecas-tipografia/index.m3u8", duration: "0:30" },
  { id: "nz-central-cliente", level: "nozyx", category: "Central do cliente", videoUrl: "/v/central-cliente/index.m3u8", duration: "0:33" },
  { id: "nz-internet-ilimitada", level: "nozyx", category: "Internet ilimitada", videoUrl: "/v/internet-ilimitada/index.m3u8", duration: "0:24" },
  { id: "nz-chip-esim", level: "nozyx", category: "Chip eSIM", videoUrl: "/v/chip-esim/index.m3u8", duration: "0:22" },
  { id: "nz-black-friday", level: "nozyx", category: "Black Friday", videoUrl: "/v/black-friday/index.m3u8", duration: "0:25" },
  { id: "nz-autopecas-v3", level: "nozyx", category: "Autopeças", videoUrl: "/v/autopecas-v3/index.m3u8", duration: "0:30" },
];

/** Entraram em 25/12/2026 (versão 6 do conteúdo). */
export const videosV6: PortfolioVideo[] = [
  { id: "s-anm", level: "profissional", category: "Gravadora", videoUrl: "/v/anm/index.m3u8", duration: "0:30" },
  { id: "nz-epto-carlos", level: "nozyx", category: "Aplicativo automotivo", videoUrl: "/v/epto-carlos/index.m3u8", duration: "0:20" },
  { id: "nz-epto-linha", level: "nozyx", category: "Aplicativo automotivo", videoUrl: "/v/epto-linha/index.m3u8", duration: "0:25" },
  { id: "nz-epto-linha-3d", level: "nozyx", category: "Aplicativo automotivo", videoUrl: "/v/epto-linha-3d/index.m3u8", duration: "0:30" },
];

/** Entraram em 27/12/2026 (versão 7 do conteúdo). */
export const faqV7: FaqItem[] = [
  {
    question: "Em quanto tempo fica pronto?",
    answer:
      "Os vídeos mais simples costumam sair em até 3 dias. Os exclusivos dependem do tamanho e do estilo. A data é combinada antes de começar.",
  },
  {
    question: "Posso pedir alterações?",
    answer:
      "Pode. Você aprova o roteiro e o visual antes da animação, e o orçamento já diz quantas rodadas de ajuste estão inclusas. Se precisar de mais, a gente combina à parte.",
  },
  {
    question: "Como funciona o pagamento?",
    answer:
      "Por Pix. Dá para pagar o valor cheio ou dividir em metade para começar e metade na finalização. Fica tudo combinado no orçamento.",
  },
];

export const siteFaq: FaqItem[] = [
  {
    question: "Quanto custa um vídeo?",
    answer:
      "Depende da duração, do estilo e da quantidade. Me chame no WhatsApp com a sua ideia e eu te passo um orçamento.",
  },
  {
    question: "Qual a diferença entre você e a Nozyx?",
    answer:
      "Comigo, o vídeo é exclusivo e feito do zero. Na Nozyx, o processo é mais enxuto: fica pronto antes e custa menos. A direção é minha nos dois.",
  },
  {
    question: "Preciso ter o roteiro pronto?",
    answer: "Não. Me conte o que você vende e para quem. Se já tiver texto, imagens ou referências, melhor ainda.",
  },
  {
    question: "Vocês também fazem artes?",
    answer: "Sim. Posts e carrosséis para redes sociais, com a cara da sua marca.",
  },
  ...faqV7,
];

export const defaultContent: SiteContent = {
  version: 7,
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
    ...nozyxVideos,
    ...videosV6,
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
