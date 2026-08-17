import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    title: "Tratamento de Unha Encravada",
    description: "Técnicas especializadas para alívio imediato da dor e correção permanente.",
    items: [
      "Remoção indolor",
      "Técnicas de correção",
      "Prevenção de recorrência",
      "Acompanhamento pós-tratamento"
    ]
  },
  {
    title: "Calos e Calosidades",
    description: "Remoção profissional e tratamento preventivo para calos plantares e interdigitais.",
    items: [
      "Desbastamento profissional",
      "Hidratação especializada",
      "Orientação preventiva",
      "Produtos específicos"
    ]
  },
  {
    title: "Micose e Fungos",
    description: "Tratamento eficaz para micoses nas unhas e pele dos pés.",
    items: [
      "Diagnóstico preciso",
      "Tratamento tópico",
      "Limpeza profunda",
      "Prevenção de reinfecção"
    ]
  },
  {
    title: "Pé Diabético",
    description: "Cuidados especializados para prevenção e tratamento de complicações.",
    items: [
      "Avaliação vascular",
      "Cuidados preventivos",
      "Orientação especializada",
      "Acompanhamento regular"
    ]
  },
  {
    title: "Tratamento de Verrugas",
    description: "Remoção segura e eficaz de verrugas plantares e periungueais.",
    items: [
      "Técnicas modernas",
      "Tratamento indolor",
      "Prevenção de disseminação",
      "Resultados duradouros"
    ]
  }
];

export const Services = () => {
  return (
    <section id="servicos" className="relative py-24 bg-secondary texture-soft">
      <div className="container px-4 mx-auto">
        <div className="max-w-2xl mb-14">
          <span className="eyebrow mb-4">Especialidades</span>
          <h2 className="text-3xl md:text-[2.75rem] md:leading-[1.1] font-semibold mb-4">
            Nossos <span className="text-primary">serviços</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Oferecemos soluções completas em podologia para toda a família
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="hover-lift group border border-border/70 bg-card/80 backdrop-blur-[2px] hover:border-primary/40 hover:shadow-elegant"
            >
              <CardHeader>
                <div className="w-11 h-11 rounded-xl bg-accent ring-1 ring-primary/15 flex items-center justify-center mb-5 transition-colors duration-300 group-hover:bg-gradient-primary">
                  <svg className="w-5 h-5 text-primary transition-colors duration-300 group-hover:text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <CardTitle className="text-xl font-display font-semibold tracking-[-0.01em]">{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {service.items.map((item, i) => (
                    <li key={i} className="flex items-start">
                      <span className="mt-[0.45rem] mr-3 h-1 w-1 shrink-0 rounded-full bg-primary/60" />
                      <span className="text-sm text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
