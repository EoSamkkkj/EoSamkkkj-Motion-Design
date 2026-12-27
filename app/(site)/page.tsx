import HeroSection from "@/sections/HeroSection";
import Showcase from "@/sections/Showcase";
import SobreSection from "@/sections/SobreSection";
import ProcessoSection from "@/sections/ProcessoSection";
import NozyxIntro from "@/sections/NozyxIntro";
import NozyxSobre from "@/sections/NozyxSobre";
import ArtesSection from "@/sections/ArtesSection";
import DepoimentosSection from "@/sections/DepoimentosSection";
import EscolhaSection from "@/sections/EscolhaSection";
import { getContent } from "@/lib/content";
import { montarProjetos } from "@/lib/projetos";
import { withVideoMeta } from "@/lib/video-meta";

export default async function OnePagePage() {
  // Vídeos e perguntas vêm do painel (/admin); a história de cada cliente, de data/projetos.ts.
  const content = await getContent();
  const videos = await withVideoMeta(content.videos);

  return (
    <>
      <HeroSection />
      <Showcase
        id="projetos"
        titulo="Projetos"
        texto="Cada cliente tem uma cor, um ritmo e um motivo. Troque de aba ou arraste para o lado."
        projetos={montarProjetos(videos, "sam")}
      />
      <SobreSection />
      <ProcessoSection />
      <NozyxIntro />
      <NozyxSobre />
      <Showcase
        id="projetos-nozyx"
        lado="nozyx"
        titulo="Projetos da Nozyx"
        texto="Vídeos feitos para empresas de verdade. Veja como cada um nasceu."
        projetos={montarProjetos(videos, "nozyx")}
      />
      <ArtesSection />
      <DepoimentosSection />
      <EscolhaSection faq={content.faq} />
    </>
  );
}
