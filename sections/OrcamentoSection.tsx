import { ChevronDown } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import CustomProjectBuilder from "@/components/CustomProjectBuilder";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import RevealText from "@/components/RevealText";
import SectionReveal from "@/components/SectionReveal";
import BackgroundLoop from "@/components/BackgroundLoop";
import MovingBackdrop from "@/components/MovingBackdrop";
import type { FaqItem } from "@/lib/content-types";
import { createWhatsAppLinkDefault, whatsappMessages } from "@/lib/whatsapp";

interface OrcamentoSectionProps {
  faq: FaqItem[];
}

export default function OrcamentoSection({ faq }: OrcamentoSectionProps) {
  return (
    <SectionReveal id="orcamento">
      <div className="relative overflow-hidden px-6 py-20 sm:px-8 sm:py-28 lg:px-12">
        <BackgroundLoop src="/backgrounds/bg-precos.gif" />
        <div className="relative z-10 mx-auto grid max-w-content gap-12 lg:grid-cols-[0.8fr_1fr] lg:gap-16">
          <SectionHeading
            eyebrow="Orçamento"
            headline={
              <>
                Me conta
                <br />
                sua ideia.
              </>
            }
            text="Marque o que você precisa. A mensagem já vai pronta para o meu WhatsApp e a gente combina o resto por lá."
          />
          <CustomProjectBuilder />
        </div>
      </div>

      <div className="mx-auto max-w-content px-6 py-20 sm:px-8 sm:py-28 lg:px-12">
        <SectionHeading eyebrow="Dúvidas" headline="Perguntas frequentes." />
        <div className="mt-12 flex max-w-2xl flex-col divide-y divide-ink/10 border-y border-ink/10">
          {faq.map((item, i) => (
            <RevealText key={item.question} delay={i * 0.04} as="details" className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-medium tracking-tight text-ink sm:text-lg">
                {item.question}
                <ChevronDown
                  size={18}
                  className="shrink-0 text-steel transition-transform duration-300 group-open:rotate-180"
                />
              </summary>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-graphite sm:text-base">
                {item.answer}
              </p>
            </RevealText>
          ))}
        </div>
      </div>

      <div className="relative overflow-hidden bg-ink">
        <MovingBackdrop variant="aurora" />
        <div className="relative mx-auto flex max-w-content flex-col items-center gap-7 px-6 py-20 text-center sm:px-8 sm:py-28 lg:px-12">
          <SectionHeading
            align="center"
            tone="light"
            headline={
              <>
                Sua ideia pode
                <br />
                ser a próxima.
              </>
            }
            text="Vamos transformar seu projeto em movimento."
          />
          <WhatsAppCTA
            href={createWhatsAppLinkDefault(whatsappMessages.geral)}
            cursorLabel="WhatsApp"
          >
            Falar comigo ↗
          </WhatsAppCTA>
        </div>
      </div>
    </SectionReveal>
  );
}
