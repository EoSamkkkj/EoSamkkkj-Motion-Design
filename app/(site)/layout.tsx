import SiteNav from "@/components/SiteNav";
import Footer from "@/components/Footer";
import Medicao from "@/components/Medicao";
import MotionProvider from "@/components/MotionProvider";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <MotionProvider>
      <a
        href="#conteudo"
        className="fixed left-2 top-2 z-[200] -translate-y-24 rounded bg-white px-4 py-2 text-base text-ink transition-transform focus-visible:translate-y-0"
      >
        Pular para o conteúdo
      </a>
      <SiteNav />
      <main id="conteudo" className="relative">{children}</main>
      <Footer />
      <Medicao />
    </MotionProvider>
  );
}
