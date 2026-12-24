import { createWhatsAppLinkDefault, whatsappMessages } from "@/lib/whatsapp";

/** Botão embaixo do player: leva ao WhatsApp já dizendo qual vídeo a pessoa viu. */
export default function VideoCta({ tipo, tema }: { tipo: string; tema: string }) {
  return (
    <a
      href={createWhatsAppLinkDefault(whatsappMessages.video(tipo, tema))}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="WhatsApp"
      className="inline-flex items-center justify-center rounded-full bg-brand px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
    >
      Quero um vídeo assim
    </a>
  );
}
