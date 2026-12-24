export const siteConfig = {
  name: "eosam.motion",
  title: "eosam.motion | Sam, motion designer",
  description:
    "Motion design que prende a atenção. Veja como cada vídeo foi criado e conheça a Nozyx, minha agência de vídeos rápidos.",
  url: "https://eosam-motion.vercel.app",
  whatsapp: {
    // Número sem formatação, usado nos links wa.me
    phone: "559885881239",
    // Número exibido para humanos
    display: "+55 98 8588-1239",
  },
  nav: [
    { label: "Projetos", href: "#projetos" },
    { label: "Quem sou", href: "#sobre" },
    { label: "Como trabalho", href: "#processo" },
    { label: "Nozyx", href: "#nozyx" },
    { label: "Artes", href: "#artes" },
    { label: "Orçamento", href: "#orcamento" },
  ],
  // Deixe vazio até Sam enviar os links reais — nunca inventamos URLs de rede social.
  social: {
    instagram: "https://www.instagram.com/eosam.motion/",
    tiktok: "https://www.tiktok.com/@eosam.motion",
    youtube: "https://www.youtube.com/@Eosamkkkj",
  },
};

export type SiteConfig = typeof siteConfig;
