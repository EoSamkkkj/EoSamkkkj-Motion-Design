import { siteConfig } from "@/config/site";

/**
 * Monta um link wa.me válido a partir de um telefone (somente dígitos)
 * e uma mensagem em texto livre, já codificada corretamente.
 */
export function createWhatsAppLink(phone: string, message: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

/**
 * Atalho usando o número oficial configurado em config/site.ts.
 */
export function createWhatsAppLinkDefault(message: string): string {
  return createWhatsAppLink(siteConfig.whatsapp.phone, message);
}

export const whatsappMessages = {
  geral:
    "Olá, Sam! Vi seu portfólio e gostaria de conversar sobre um projeto.",
  arte: (tema: string) => `Olá, Sam! Vi seu portfólio e quero uma arte como essa: ${tema}.`,
  video: (tipo: string, tema: string) =>
    `Olá, Sam! Vi seu portfólio e quero um vídeo como esse: ${tema} (${tipo}).`,
};

export interface Pedido {
  tipo: string;
  detalhes: string[];
  marca: string;
}

/** A frase completada na seção Orçamento, pronta para enviar. */
export function buildPedidoMessage({ tipo, detalhes, marca }: Pedido): string {
  const para = marca.trim() ? ` para ${marca.trim()}` : "";
  const extra = detalhes.length ? ` (${detalhes.join(", ")})` : "";
  return `Olá, Sam! Vi seu portfólio e quero ${tipo}${extra}${para}. Podemos conversar?`;
}
