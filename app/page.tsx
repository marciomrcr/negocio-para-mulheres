import { About } from "@/components/about";
import AnimationInit from "@/components/AnimationInit";
import { Cardapio } from "@/components/Cardapio";
import { Destaques } from "@/components/Destaques";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { HeroDoces2 } from "@/components/HeroDoces2";
import { PorqueNosEscolher } from "@/components/PorqueNosEscolher";
import { ProdutosSecao } from "@/components/ProdutosSecao";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";
import { Testimonials } from "@/components/testimonials";
import dynamic from "next/dynamic";

// Lazy loading para componentes pesados que não são críticos para o primeiro carregamento
const Gallery = dynamic(() => import("@/components/Gallery"), {
  loading: () => <div className="h-96 bg-gray-100 pulse-loading rounded-lg" />,
});

const ProdutosCards = dynamic(() => import("@/components/ProdutosCards"), {
  loading: () => <div className="h-64 bg-gray-100 pulse-loading rounded-lg" />,
});

const Services = dynamic(
  () =>
    import("@/components/services").then((mod) => ({ default: mod.Services })),
  {
    loading: () => (
      <div className="h-96 bg-gray-100 pulse-loading rounded-lg" />
    ),
  }
);

export default function Home() {
  return (
    <div>
      <AnimationInit />
      <Header />
      {/* <Navbar /> */}
      <Hero />
      <HeroDoces2 />
      <ProdutosSecao />
      <PorqueNosEscolher />
      <Destaques />
      <ProdutosCards />
      <Cardapio />
      <About />
      <Services />
      <Gallery />
      <Testimonials />
      {/* <MouseTrail /> */}
      <Footer />
      <ScrollToTopButton />
    </div>
  );
}
