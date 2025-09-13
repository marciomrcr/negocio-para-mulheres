import {
  Award,
  CheckCircle,
  Clock,
  Gift,
  Heart,
  Shield,
  Star,
  Truck,
} from "lucide-react";

export const PorqueNosEscolher = () => {
  const features = [
    {
      icon: <Heart className="w-8 h-8 text-pet-primary" />,
      title: "Cuidado Especializado",
      description:
        "Atendimento veterinário com carinho e tecnologia de ponta há mais de 10 anos",
      highlight: "+10 anos de experiência",
      stats: "100% dedicação",
    },
    {
      icon: <Shield className="w-8 h-8 text-pet-success" />,
      title: "Produtos Premium",
      description:
        "Selecionamos apenas os melhores produtos para a saúde e bem-estar do seu pet",
      highlight: "Qualidade garantida",
      stats: "Marcas premium",
    },
    {
      icon: <Clock className="w-8 h-8 text-pet-secondary" />,
      title: "Atendimento Rápido",
      description:
        "Consultas e emergências com agilidade e eficiência para seu pet",
      highlight: "Emergência 24h",
      stats: "98% no prazo",
    },
  ];

  const guarantees = [
    {
      icon: <CheckCircle className="w-6 h-6 text-pet-success" />,
      text: "100% Satisfação Garantida",
    },
    {
      icon: <Truck className="w-6 h-6 text-pet-secondary" />,
      text: "Entrega Grátis acima de R$ 150",
    },
    {
      icon: <Gift className="w-6 h-6 text-pet-primary" />,
      text: "Kit Boas Vindas Gratuito",
    },
    {
      icon: <Star className="w-6 h-6 text-pet-accent" />,
      text: "Avaliação 4.9⭐ no Google",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-pet-secondary via-pet-secondary to-pet-text-primary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" />
      </div>

      {/* Decorative floating elements com cores do design system */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-20 h-20 bg-pet-primary/20 rounded-full animate-pulse delay-1000" />
        <div className="absolute bottom-32 right-16 w-32 h-32 bg-pet-accent/20 rounded-full animate-pulse delay-2000" />
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-pet-success/20 rounded-full animate-pulse delay-3000" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center justify-center p-2 bg-gradient-to-r from-pet-primary to-pet-accent rounded-full mb-6">
            <Award className="w-6 h-6 text-pet-soft mx-2" />
            <span className="text-pet-soft font-bold px-4 py-2">
              EXCELÊNCIA EM CUIDADO PET
            </span>
            <Award className="w-6 h-6 text-pet-soft mx-2" />
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-pet-soft mb-6">
            Por Que Somos a
            <span className="bg-gradient-to-r from-pet-accent via-pet-primary to-pet-accent bg-clip-text text-transparent block sm:inline sm:ml-4">
              Escolha Certa?
            </span>
          </h2>

          <p className="text-xl text-pet-soft/80 max-w-3xl mx-auto leading-relaxed">
            Mais de{" "}
            <span className="font-bold text-pet-accent">uma década</span>{" "}
            cuidando da saúde e felicidade do seu pet.
            <br />
            Conheça os diferenciais que nos tornaram referência em cuidado
            animal.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <div key={index} className="group relative">
              <div className="bg-pet-soft/10 border border-pet-soft/20 rounded-2xl p-8 h-full transition-all duration-300 transform hover:bg-pet-soft/15 hover:border-pet-primary/30">
                {/* Icon */}
                <div className="mb-6 relative">
                  <div className="w-16 h-16 bg-pet-soft/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-pet-soft/30">
                    {feature.icon}
                  </div>
                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-pet-primary/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-pet-soft group-hover:text-pet-accent transition-colors duration-300">
                    {feature.title}
                  </h3>

                  <p className="text-pet-soft/80 leading-relaxed text-lg">
                    {feature.description}
                  </p>

                  <div className="pt-4 border-t border-pet-soft/20">
                    <div className="flex justify-between items-center">
                      <span className="text-pet-accent font-bold text-sm bg-pet-accent/20 px-3 py-2 rounded-full">
                        {feature.highlight}
                      </span>
                      <span className="text-pet-success font-semibold text-sm">
                        {feature.stats}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Guarantees Section */}
        <div className="bg-pet-primary/20 backdrop-blur-md rounded-3xl p-8 border border-pet-soft/20 shadow-2xl">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-pet-soft mb-4">
              🛡️ Nossas Garantias para Você
            </h3>
            <p className="text-pet-soft/80 text-lg">
              A tranquilidade do seu pet é nossa prioridade número 1
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {guarantees.map((guarantee, index) => (
              <div
                key={index}
                className="flex items-center space-x-3 bg-pet-soft/10 backdrop-blur-sm rounded-xl p-4 border border-pet-soft/20 transition-all duration-300 hover:bg-pet-soft/15 hover:border-pet-primary/30"
              >
                {guarantee.icon}
                <span className="text-pet-soft font-semibold">
                  {guarantee.text}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { number: "3,847", label: "Pets Atendidos", suffix: "+" },
            { number: "98", label: "Taxa de Satisfação", suffix: "%" },
            { number: "24", label: "Atendimento Emergência", suffix: "h" },
            { number: "10", label: "Anos de Experiência", suffix: "+" },
          ].map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="text-4xl lg:text-5xl font-black text-transparent bg-gradient-to-r from-pet-accent to-pet-primary bg-clip-text mb-2 group-hover:scale-110 transition-transform duration-300">
                {stat.number}
                <span className="text-2xl">{stat.suffix}</span>
              </div>
              <div className="text-pet-soft/80 font-semibold text-lg">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
