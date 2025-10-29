import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Highlights from "@/components/Highlights";
import About from "@/components/About";
import EnsinoMedio from "@/components/EnsinoMedio";
import CursosTecnicos from "@/components/CursosTecnicos";
import Infraestrutura from "@/components/Infraestrutura";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Highlights />
        <About />
        <EnsinoMedio />
        <CursosTecnicos />
        <Infraestrutura />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
