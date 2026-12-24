import Image from "next/image";
import Rise from "@/components/Rise";
import { processSteps } from "@/data/tools";

export default function SobreSection() {
  return (
    <section id="sobre" className="bg-white text-ink">
      <div className="grid lg:grid-cols-2">
        <div className="relative flex min-h-[22rem] items-center justify-center overflow-hidden bg-brand lg:min-h-[44rem]">
          <Image
            src="/logo/logo-white.png"
            alt="Logo do Sam: um rosto de chapéu"
            width={638}
            height={638}
            className="hat w-[78%] max-w-[36rem]"
          />
        </div>
        <div className="flex flex-col justify-center gap-6 px-5 py-20 sm:px-8 lg:px-16">
          <Rise>
            <h2 className="title">Quem faz é o Sam</h2>
          </Rise>
          <Rise delay={0.07} className="flex max-w-xl flex-col gap-5 text-lg leading-relaxed">
            <p>
              Sou motion designer com mais de 4 anos de experiência no mercado. Crio vídeos que não apenas sejam
              bonitos, mas que comuniquem bem e mantenham a atenção de quem está assistindo.
            </p>
            <p>
              Também sou o criador da Nozyx, minha agência de vídeos com IA e artes para redes sociais. Você fala
              comigo do começo ao fim, seja qual for o caminho.
            </p>
            <p>Trabalho com Figma, After Effects e Premiere Pro.</p>
          </Rise>
        </div>
      </div>

      <div className="px-5 py-20 sm:px-8 lg:py-32">
        <Rise>
          <h2 className="title">Da ideia à entrega</h2>
        </Rise>
        <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:mt-14 lg:grid-cols-5">
          {processSteps.map((step, i) => (
            <li key={step.number} className={STEP[i % STEP.length]}>
              <Rise delay={i * 0.07} className="flex h-full flex-col justify-between gap-8">
                <h3 className="text-3xl font-extrabold tracking-tight">{step.title}</h3>
                <p className="text-base leading-snug">{step.description}</p>
              </Rise>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// cada etapa começa um degrau abaixo da anterior e a cor vai enchendo
const base = "rounded-2xl p-6 lg:min-h-[17rem]";
const STEP = [
  `${base} bg-brand-mist`,
  `${base} bg-brand-light lg:mt-8`,
  `${base} bg-brand-soft lg:mt-16`,
  `${base} bg-brand text-white lg:mt-24`,
  `${base} bg-ink text-white lg:mt-32`,
];
