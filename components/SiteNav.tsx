import Image from "next/image";
import { siteConfig } from "@/config/site";
import { createWhatsAppLinkDefault, whatsappMessages } from "@/lib/whatsapp";
import NozyxMark from "./NozyxMark";

/** Barra simples: as duas marcas, os links e um botão. */
export default function SiteNav() {
  return (
    <header className="sticky top-0 z-50 bg-ink text-white">
      <div className="mx-auto flex h-16 items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#inicio" className="flex items-center gap-3 rounded" aria-label="Sam e Nozyx, voltar ao início">
          <Image src="/logo/logo-white.png" alt="" width={36} height={36} priority className="h-9 w-9 object-contain" />
          <NozyxMark className="h-6 w-6 text-white" />
          <span className="hidden text-base font-bold sm:block">{siteConfig.name}</span>
        </a>
        <nav aria-label="Navegação principal" className="hidden items-center gap-8 md:flex">
          {siteConfig.nav.map((n) => (
            <a key={n.href} href={n.href} className="rounded text-base font-medium text-white transition-colors hover:text-brand-soft">
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href={createWhatsAppLinkDefault(whatsappMessages.geral)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn bg-brand text-white hover:bg-white hover:text-ink"
        >
          Chamar no WhatsApp
        </a>
      </div>
    </header>
  );
}
