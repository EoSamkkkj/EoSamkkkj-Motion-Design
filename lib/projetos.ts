import "server-only";
import { foraDoSite, projetos, type Projeto } from "@/data/projetos";
import type { PortfolioVideo } from "./content-types";
import { parseVideo } from "./video";

const chave = (url: string) => {
  const src = parseVideo(url);
  return src.kind === "file" || src.kind === "hls" ? src.url : src.id;
};

/**
 * Junta os capítulos de data/projetos.ts com o que está publicado no painel:
 * vídeo apagado lá some daqui, e vídeo novo entra numa aba "Mais trabalhos"
 * até ganhar o capítulo dele.
 */
export function montarProjetos(videos: PortfolioVideo[], dono: Projeto["dono"]): Projeto[] {
  const publicados = new Set(videos.map((v) => chave(v.videoUrl)));
  const conhecidos = new Set([...projetos.flatMap((p) => p.videos.map((v) => chave(v.url))), ...foraDoSite]);
  const capitulos = projetos
    .filter((p) => p.dono === dono)
    .map((p) => ({ ...p, videos: p.videos.filter((v) => publicados.has(chave(v.url))) }))
    .filter((p) => p.videos.length);

  const novos = videos.filter((v) => (v.level === "nozyx") === (dono === "nozyx") && !conhecidos.has(chave(v.videoUrl)));
  if (!novos.length) return capitulos;
  const azul = dono === "nozyx";
  return [
    ...capitulos,
    {
      id: "mais",
      cliente: "Mais trabalhos",
      ramo: "Recém-saídos do forno",
      dono,
      cor: { fundo: azul ? "#0B1B3D" : "#06150D", texto: "#FFFFFF", destaque: azul ? "#9CCBFF" : "#3BE477", sobreDestaque: "#06150D" },
      paleta: azul ? ["#1F6AEC", "#9CCBFF", "#FFFFFF"] : ["#007A3E", "#3BE477", "#FFFFFF"],
      motivo: "arcos",
      texto: "Os vídeos mais novos, publicados há pouco.",
      detalhes: [],
      // o palco mostra até três telas por aba
      videos: novos.slice(0, 3).map((v) => ({ nome: v.meta?.title ?? v.category, url: v.videoUrl, capa: v.meta?.thumbnail })),
    },
  ];
}
