import HomeSection from "@/sections/HomeSection";
import ProjetosSection from "@/sections/ProjetosSection";
import SobreSection from "@/sections/SobreSection";
import ArtesSection from "@/sections/ArtesSection";
import OrcamentoSection from "@/sections/OrcamentoSection";
import { getContent } from "@/lib/content";
import { withVideoMeta } from "@/lib/video-meta";

export default async function OnePagePage() {
  // Conteúdo editável pelo painel (/admin): seções, vídeos e FAQ.
  const content = await getContent();
  const videos = await withVideoMeta(content.videos);
  // intercala os dois tipos na faixa do início
  const marked = videos.filter((v) => v.featured);
  const pro = marked.filter((v) => v.level !== "ia");
  const ia = marked.filter((v) => v.level === "ia");
  const featured = Array.from({ length: Math.max(pro.length, ia.length) }, (_, i) => [pro[i], ia[i]])
    .flat()
    .filter((v) => v !== undefined);

  return (
    <>
      <HomeSection
        levels={content.levels}
        featured={featured.length ? featured : videos.slice(0, 8)}
      />
      <ProjetosSection levels={content.levels} videos={videos} />
      <ArtesSection />
      <SobreSection />
      <OrcamentoSection faq={content.faq} />
    </>
  );
}
