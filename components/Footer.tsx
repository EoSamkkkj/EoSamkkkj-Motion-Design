import { siteConfig } from "@/config/site";
import { createWhatsAppLinkDefault, whatsappMessages } from "@/lib/whatsapp";

export default function Footer() {
  const { instagram, tiktok, youtube } = siteConfig.social;
  const links = [
    ...siteConfig.nav,
    { href: instagram, label: "Instagram" },
    { href: tiktok, label: "TikTok" },
    { href: youtube, label: "YouTube" },
  ].filter((l) => l.href);

  return (
    <footer className="overflow-hidden bg-brand px-5 pb-8 pt-16 text-white sm:px-8 lg:pt-24">
      <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-start">
        <a
          href={createWhatsAppLinkDefault(whatsappMessages.geral)}
          target="_blank"
          rel="noopener noreferrer"
          className="text-2xl font-bold tracking-tight transition-colors hover:text-ink sm:text-4xl"
        >
          WhatsApp {siteConfig.whatsapp.display}
        </a>
        <nav aria-label="Navegação do rodapé" className="grid grid-cols-2 gap-x-12 gap-y-3 sm:grid-cols-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              {...(l.href.startsWith("#") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
              className="py-1 text-base font-medium transition-colors hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
      <p className="mt-16 whitespace-nowrap text-[16vw] font-extrabold leading-[0.95] lg:text-[17.2vw] tracking-[-0.06em] lg:mt-24">
        Sam + Nozyx
      </p>
    </footer>
  );
}
