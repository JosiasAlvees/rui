import { Building, Laptop, FlaskConical, BookOpen, Users, Wifi } from "lucide-react";
import infrastructure from "@/assets/infrastructure.jpg";

const facilities = [
  {
    icon: Laptop,
    title: "Laboratórios de Informática",
    description: "Equipamentos modernos para práticas de programação e desenvolvimento",
  },
  {
    icon: FlaskConical,
    title: "Laboratórios de Ciências",
    description: "Espaços equipados para práticas de Física, Química e Biologia",
  },
  {
    icon: BookOpen,
    title: "Biblioteca Atualizada",
    description: "Acervo completo e espaços de estudo individual e em grupo",
  },
  {
    icon: Building,
    title: "Campo Experimental",
    description: "Área para práticas agrícolas e pecuárias com supervisão técnica",
  },
  {
    icon: Users,
    title: "Auditório",
    description: "Espaço para palestras, apresentações e eventos acadêmicos",
  },
  {
    icon: Wifi,
    title: "Wi-Fi em toda escola",
    description: "Conexão de alta velocidade para pesquisas e projetos",
  },
];

const Infraestrutura = () => {
  return (
    <section id="infraestrutura" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-primary mb-6">Infraestrutura Moderna</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Nossa escola conta com instalações de primeira linha, projetadas para oferecer o melhor
            ambiente de aprendizado teórico e prático.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
          <div>
            <img
              src={infrastructure}
              alt="Infraestrutura da Escola"
              className="rounded-2xl shadow-xl w-full h-[500px] object-cover"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {facilities.map((facility, index) => (
              <div
                key={index}
                className="bg-card rounded-xl p-6 shadow-sm hover:shadow-md transition-smooth border border-border"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <facility.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-card-foreground mb-2">
                  {facility.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {facility.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-primary/5 rounded-2xl p-8 border border-primary/10">
          <h3 className="mb-6 text-foreground text-center">Projetos e Atividades</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">10+</div>
              <p className="text-muted-foreground">Laboratórios Equipados</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">50+</div>
              <p className="text-muted-foreground">Projetos Desenvolvidos Anualmente</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">100%</div>
              <p className="text-muted-foreground">Alunos com Acesso à Tecnologia</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Infraestrutura;
