import { Button } from "@/components/ui/button";
import { BookOpen, Users, Target, TrendingUp, Award, Clock } from "lucide-react";

const features = [
  {
    icon: Target,
    title: "Foco total no ENEM",
    description: "Currículo alinhado com a matriz de referência do ENEM e principais vestibulares",
  },
  {
    icon: BookOpen,
    title: "Simulados Regulares",
    description: "Provas no formato ENEM para acompanhamento constante do desempenho",
  },
  {
    icon: Users,
    title: "Plantões de Dúvidas",
    description: "Professores disponíveis para atendimento individualizado em todas as disciplinas",
  },
  {
    icon: Clock,
    title: "Grupos de Estudo",
    description: "Sessões colaborativas com monitoria de alunos e professores",
  },
  {
    icon: Award,
    title: "Acompanhamento Individual",
    description: "Análise de desempenho e orientação personalizada para cada aluno",
  },
  {
    icon: TrendingUp,
    title: "Resultados Comprovados",
    description: "Histórico de aprovações em universidades públicas e privadas",
  },
];

const EnsinoMedio = () => {
  const scrollToContact = () => {
    const element = document.getElementById("contato");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="ensino-medio" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-primary mb-6">Ensino Médio com Foco no ENEM</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Nossa metodologia é especialmente desenvolvida para preparar você para o ENEM e os principais
            vestibulares do país, com acompanhamento individualizado e resultados comprovados.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-6 shadow-sm hover:shadow-md transition-smooth border border-border"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-card-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-primary/5 rounded-2xl p-8 md:p-12 border border-primary/10">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="mb-6 text-foreground">
              Preparação Completa para o seu Sucesso
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Oferecemos todo o suporte necessário para que você alcance seus objetivos: desde simulados
              no formato ENEM até orientação vocacional e apoio psicopedagógico. Nossa equipe está
              comprometida com seu sucesso acadêmico e pessoal.
            </p>
            <Button size="lg" onClick={scrollToContact}>
              Saiba mais sobre o ENEM
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnsinoMedio;
