import ArtesGallery from "@/components/ArtesGallery";
import SectionHeading from "@/components/SectionHeading";
import SectionReveal from "@/components/SectionReveal";
import { artes } from "@/data/artes";

export default function ArtesSection() {
  return (
    <SectionReveal id="artes">
      <div className="mx-auto max-w-content px-6 py-20 sm:px-8 sm:py-28 lg:px-12">
        <SectionHeading
          eyebrow="Artes"
          headline={
            <>
              Posts com a cara
              <br />
              da sua marca.
            </>
          }
          text="Artes e carrosséis para redes sociais. Toque para ver em tamanho grande."
        />
        <div className="mt-12">
          <ArtesGallery items={artes} />
        </div>
      </div>
    </SectionReveal>
  );
}
