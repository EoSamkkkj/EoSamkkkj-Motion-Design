import HeroSection from "@/sections/HeroSection";
import MotionReel from "@/sections/MotionReel";
import IaWall from "@/sections/IaWall";
import ArtesSection from "@/sections/ArtesSection";
import SobreSection from "@/sections/SobreSection";
import OrcamentoSection from "@/sections/OrcamentoSection";
import { getContent } from "@/lib/content";
import { withVideoMeta } from "@/lib/video-meta";

export default async function OnePagePage() {
  // Conteúdo editável pelo painel (/admin): seções, vídeos e FAQ.
  const content = await getContent();
  const videos = await withVideoMeta(content.videos);

  return (
    <>
      <HeroSection />
      <MotionReel videos={videos.filter((v) => v.level !== "ia")} levels={content.levels} />
      <IaWall videos={videos.filter((v) => v.level === "ia")} />
      <ArtesSection />
      <SobreSection />
      <OrcamentoSection faq={content.faq} />
    </>
  );
}
