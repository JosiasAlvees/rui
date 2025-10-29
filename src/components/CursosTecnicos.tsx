import { Button } from "@/components/ui/button";
import { Monitor, Leaf } from "lucide-react";
import labTI from "@/assets/lab-ti.jpg";
import campoAgro from "@/assets/campo-agro.jpg";

const CursosTecnicos = () => {
  const scrollToContact = () => {
    const element = document.getElementById("contato");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="cursos-tecnicos" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-primary mb-6">Cursos Técnicos</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Formação técnica de qualidade que une teoria e prática, preparando você para o mercado
            de trabalho nas áreas mais promissoras: Tecnologia da Informação e Agronegócio.
          </p>
        </div>

        {/* Curso de TI */}
        <div className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center">
                  <Monitor className="h-8 w-8 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-foreground">Técnico em Informática</h3>
                  <p className="text-muted-foreground">Tecnologia da Informação</p>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-6">
                O Curso Técnico em Informática prepara profissionais para atuar no desenvolvimento de
                sistemas, manutenção de redes, programação web e mobile, além de gestão de banco de dados.
              </p>

              <h4 className="font-semibold text-foreground mb-4">O que você vai aprender:</h4>
              <ul className="space-y-2 mb-6">
                {[
                  "Programação (Python, JavaScript, Java)",
                  "Desenvolvimento Web (HTML, CSS, React)",
                  "Banco de Dados (MySQL, MongoDB)",
                  "Redes de Computadores",
                  "Segurança da Informação",
                  "Manutenção de Hardware",
                  "Projetos Práticos Reais",
                ].map((item, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="text-primary font-bold">•</span>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>

              <Button onClick={scrollToContact}>
                Inscreva-se no curso de TI
              </Button>
            </div>

            <div className="relative">
              <img
                src={labTI}
                alt="Laboratório de Informática"
                className="rounded-2xl shadow-xl w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-2xl" />
            </div>
          </div>
        </div>

        {/* Curso de Agro */}
        <div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 relative">
              <img
                src={campoAgro}
                alt="Práticas no Campo de Agronegócio"
                className="rounded-2xl shadow-xl w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-2xl" />
            </div>

            <div className="order-1 lg:order-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center">
                  <Leaf className="h-8 w-8 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-foreground">Técnico em Agropecuária</h3>
                  <p className="text-muted-foreground">Agronegócio e Sustentabilidade</p>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-6">
                O Curso Técnico em Agropecuária forma profissionais capacitados para atuar em todas as
                etapas da produção agrícola e pecuária, com foco em sustentabilidade e inovação.
              </p>

              <h4 className="font-semibold text-foreground mb-4">O que você vai aprender:</h4>
              <ul className="space-y-2 mb-6">
                {[
                  "Produção Vegetal e Manejo de Culturas",
                  "Produção Animal e Pecuária",
                  "Agroecologia e Agricultura Sustentável",
                  "Gestão Rural e Empreendedorismo",
                  "Máquinas e Implementos Agrícolas",
                  "Agricultura de Precisão",
                  "Controle de Pragas e Doenças",
                  "Práticas de Campo Supervisionadas",
                ].map((item, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="text-primary font-bold">•</span>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>

              <Button onClick={scrollToContact}>
                Inscreva-se no curso de Agropecuária
              </Button>
            </div>
          </div>
        </div>

        {/* CTA Final */}
        <div className="mt-20 bg-gradient-hero rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-primary-foreground mb-4">
            Pronto para construir seu futuro?
          </h3>
          <p className="text-primary-foreground/90 text-lg mb-8 max-w-2xl mx-auto">
            Nossos cursos técnicos são reconhecidos pelo MEC e oferecem certificação válida em todo
            o território nacional, além de parcerias com empresas da região para estágios.
          </p>
          <Button
            size="lg"
            variant="secondary"
            onClick={scrollToContact}
          >
            Fale conosco
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CursosTecnicos;
