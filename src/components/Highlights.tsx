import { GraduationCap, Code, Sprout, Building2 } from "lucide-react";

const highlights = [
  {
    icon: GraduationCap,
    title: "Preparação ENEM",
    description: "Simulados, plantões de dúvidas e acompanhamento individualizado para seu sucesso.",
  },
  {
    icon: Code,
    title: "Curso Técnico em TI",
    description: "Laboratórios modernos, programação, redes e projetos aplicados ao mercado real.",
  },
  {
    icon: Sprout,
    title: "Curso Técnico em Agro",
    description: "Práticas de campo, agroecologia e parcerias com o setor produtivo regional.",
  },
  {
    icon: Building2,
    title: "Infraestrutura Completa",
    description: "Laboratórios equipados, biblioteca, auditório e espaços de convivência modernos.",
  },
];

const Highlights = () => {
  return (
    <section className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {highlights.map((highlight, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-6 shadow-md hover:shadow-xl transition-smooth border border-border"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <highlight.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-3">
                {highlight.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {highlight.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Highlights;
