import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
        isScrolled ? "bg-background/95 backdrop-blur-sm shadow-md" : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl">RB</span>
            </div>
            <div>
              <h1 className="text-lg font-bold text-foreground leading-none">E.E. Rui Barbosa</h1>
              <p className="text-xs text-muted-foreground">Campestre/MG</p>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("sobre")}
              className="text-foreground hover:text-primary transition-smooth font-medium"
            >
              Sobre
            </button>
            <button
              onClick={() => scrollToSection("ensino-medio")}
              className="text-foreground hover:text-primary transition-smooth font-medium"
            >
              Ensino Médio
            </button>
            <button
              onClick={() => scrollToSection("cursos-tecnicos")}
              className="text-foreground hover:text-primary transition-smooth font-medium"
            >
              Cursos Técnicos
            </button>
            <button
              onClick={() => scrollToSection("infraestrutura")}
              className="text-foreground hover:text-primary transition-smooth font-medium"
            >
              Infraestrutura
            </button>
            <button
              onClick={() => scrollToSection("contato")}
              className="text-foreground hover:text-primary transition-smooth font-medium"
            >
              Contato
            </button>
            <Button onClick={() => scrollToSection("contato")}>Matrículas</Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6 text-foreground" />
            ) : (
              <Menu className="h-6 w-6 text-foreground" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3 border-t pt-4">
            <button
              onClick={() => scrollToSection("sobre")}
              className="block w-full text-left py-2 text-foreground hover:text-primary transition-smooth font-medium"
            >
              Sobre
            </button>
            <button
              onClick={() => scrollToSection("ensino-medio")}
              className="block w-full text-left py-2 text-foreground hover:text-primary transition-smooth font-medium"
            >
              Ensino Médio
            </button>
            <button
              onClick={() => scrollToSection("cursos-tecnicos")}
              className="block w-full text-left py-2 text-foreground hover:text-primary transition-smooth font-medium"
            >
              Cursos Técnicos
            </button>
            <button
              onClick={() => scrollToSection("infraestrutura")}
              className="block w-full text-left py-2 text-foreground hover:text-primary transition-smooth font-medium"
            >
              Infraestrutura
            </button>
            <button
              onClick={() => scrollToSection("contato")}
              className="block w-full text-left py-2 text-foreground hover:text-primary transition-smooth font-medium"
            >
              Contato
            </button>
            <Button className="w-full" onClick={() => scrollToSection("contato")}>
              Matrículas
            </Button>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
