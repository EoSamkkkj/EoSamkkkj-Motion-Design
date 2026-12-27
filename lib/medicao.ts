import { pageview } from "@vercel/analytics";

/**
 * O plano grátis da Vercel só conta páginas, não eventos. Por isso cada ação
 * importante entra no painel como uma "página": /acao/whatsapp, /acao/video/...
 */
export function medir(acao: string) {
  const path = `/acao/${acao}`;
  pageview({ route: path, path });
}
