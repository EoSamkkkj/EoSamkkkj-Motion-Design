import { createWhatsAppLinkDefault, whatsappMessages } from "@/lib/whatsapp";

/** Botão embaixo do player: leva ao WhatsApp já dizendo qual vídeo a pessoa viu. */
export default function VideoCta({ tipo, tema }: { tipo: string; tema: string }) {
  return (
    <a
      href={createWhatsAppLinkDefault(whatsappMessages.video(tipo, tema))}
      target="_blank"
      rel="noopener noreferrer"
      className="btn bg-brand text-white hover:bg-white hover:text-ink"
    >
      Quero um vídeo assim
    </a>
  );
}
