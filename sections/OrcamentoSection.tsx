import PedidoForm from "@/components/PedidoForm";
import Rise from "@/components/Rise";
import type { FaqItem } from "@/lib/content-types";

export default function OrcamentoSection({ faq }: { faq: FaqItem[] }) {
  return (
    <>
      <section id="orcamento" className="bg-ink px-5 py-20 text-white sm:px-8 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-12">
          <Rise className="flex flex-col gap-4">
            <h2 className="title">Me conta sua ideia</h2>
            <p className="max-w-sm text-lg leading-snug">
              Complete a frase. Ela vai pronta para o meu WhatsApp e a gente combina o resto por lá.
            </p>
          </Rise>
          <Rise delay={0.08}>
            <PedidoForm />
          </Rise>
        </div>
      </section>

      {faq.length > 0 && (
        <section id="duvidas" className="bg-brand-mist px-5 py-20 text-ink sm:px-8 lg:py-32">
          <Rise>
            <h2 className="title">Perguntas de quem chega</h2>
          </Rise>
          <dl className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2 lg:mt-14">
            {faq.map((item, i) => (
              <Rise key={item.question} delay={(i % 2) * 0.07}>
                <dt className="text-xl font-bold leading-snug tracking-tight sm:text-2xl">{item.question}</dt>
                <dd className="mt-3 max-w-xl text-lg leading-relaxed">{item.answer}</dd>
              </Rise>
            ))}
          </dl>
        </section>
      )}
    </>
  );
}
