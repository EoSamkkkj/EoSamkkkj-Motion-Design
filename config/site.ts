export const siteConfig = {
  name: "EoSamKkkj",
  title: "EoSamKkkj — Motion Design e vídeos com IA",
  description:
    "Motion design profissional, vídeos com IA e artes para a sua marca. Veja os trabalhos e chame no WhatsApp.",
  url: "https://eosamkkkj.vercel.app",
  whatsapp: {
    // Número sem formatação, usado nos links wa.me
    phone: "559885881239",
    // Número exibido para humanos
    display: "+55 98 8588-1239",
  },
  nav: [
    { label: "Início", href: "#inicio" },
    { label: "Projetos", href: "#projetos" },
    { label: "Artes", href: "#artes" },
    { label: "Sobre mim", href: "#sobre" },
    { label: "Orçamento", href: "#orcamento" },
  ],
  // Deixe vazio até Sam enviar os links reais — nunca inventamos URLs de rede social.
  social: {
    instagram: "https://www.instagram.com/eosamkkkj/",
    tiktok: "https://www.tiktok.com/@eosamkkkj",
    youtube: "https://www.youtube.com/@Eosamkkkj",
  },
};

export type SiteConfig = typeof siteConfig;
