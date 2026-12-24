import Image from "next/image";
import { siteConfig } from "@/config/site";
import { createWhatsAppLinkDefault, whatsappMessages } from "@/lib/whatsapp";
import Words from "./Words";

export default function Footer() {
  const { instagram, tiktok, youtube } = siteConfig.social;
  const links = [
    ...siteConfig.nav,
    { href: instagram, label: "Instagram" },
    { href: tiktok, label: "TikTok" },
    { href: youtube, label: "YouTube" },
  ].filter((l) => l.href);

  return (
    <footer className="overflow-hidden bg-verde-dark px-5 pb-8 pt-20 text-white sm:px-8 lg:pt-28">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Image src="/logo/logo-white.png" alt="" width={638} height={638} className="hat w-28 lg:w-40" />
          <Words
            text="Bora mexer a sua marca?"
            className="mt-6 max-w-[8em] text-[clamp(3rem,9.5vw,9.5rem)] font-extrabold leading-[0.92] tracking-[-0.05em]"
          />
        </div>
        <a
          href={createWhatsAppLinkDefault(whatsappMessages.geral)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn min-h-16 self-start bg-white px-9 text-xl text-ink hover:bg-verde-light lg:mb-4 lg:self-auto"
        >
          Chamar no WhatsApp
        </a>
      </div>
      <nav aria-label="Navegação do rodapé" className="mt-16 flex flex-wrap gap-x-8 gap-y-3 lg:mt-24">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            {...(l.href.startsWith("#") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
            className="navlink py-1 text-base font-medium"
          >
            {l.label}
          </a>
        ))}
        <span className="py-1 text-base font-medium lg:ml-auto">{siteConfig.whatsapp.display}</span>
      </nav>
    </footer>
  );
}
