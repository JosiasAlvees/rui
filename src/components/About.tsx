import { CheckCircle2 } from "lucide-react";

const values = [
  "Formação integral do cidadão",
  "Excelência acadêmica e técnica",
  "Preparação para o mercado de trabalho",
  "Desenvolvimento de valores éticos",
  "Compromisso com a comunidade",
  "Inovação pedagógica constante",
];

const About = () => {
  return (
    <section id="sobre" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-primary mb-6">Sobre a Escola</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            A Escola Estadual Rui Barbosa, localizada em Campestre/MG, é uma instituição de ensino
            comprometida com a formação de cidadãos críticos e preparados para os desafios do século XXI.
            Com mais de décadas de história, oferecemos Ensino Médio focado no ENEM e Cursos Técnicos
            nas áreas de Tecnologia da Informação e Agronegócio.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="mb-6 text-foreground">Nossa Missão</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Proporcionar educação de qualidade, integrando ensino médio e técnico, preparando
              jovens para o ENEM e para o mercado de trabalho, com infraestrutura moderna e
              metodologias inovadoras que desenvolvam competências técnicas e socioemocionais.
            </p>
            <h3 className="mb-6 text-foreground">Nossos Valores</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {values.map((value, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-primary/5 rounded-2xl p-8 border border-primary/10">
            <h3 className="mb-6 text-foreground">Por que escolher a Rui Barbosa?</h3>
            <div className="space-y-4">
              <div className="bg-card p-4 rounded-lg border border-border">
                <h4 className="font-semibold text-foreground mb-2">Foco no ENEM</h4>
                <p className="text-sm text-muted-foreground">
                  Metodologia específica com simulados regulares e acompanhamento de desempenho.
                </p>
              </div>
              <div className="bg-card p-4 rounded-lg border border-border">
                <h4 className="font-semibold text-foreground mb-2">Formação Técnica</h4>
                <p className="text-sm text-muted-foreground">
                  Cursos reconhecidos pelo MEC com empregabilidade comprovada.
                </p>
              </div>
              <div className="bg-card p-4 rounded-lg border border-border">
                <h4 className="font-semibold text-foreground mb-2">Estrutura Moderna</h4>
                <p className="text-sm text-muted-foreground">
                  Laboratórios equipados, campo experimental e biblioteca atualizada.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
