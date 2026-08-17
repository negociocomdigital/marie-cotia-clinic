import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Maria Silva",
    rating: 5,
    text: "Excelente atendimento! Sofria há anos com unha encravada e finalmente encontrei uma solução definitiva. A profissional é muito cuidadosa e atenciosa.",
    date: "há 2 meses"
  },
  {
    name: "João Santos",
    rating: 5,
    text: "Melhor podóloga da região! Tratamento impecável para meus calos. Ambiente limpo e muito profissional. Recomendo!",
    date: "há 1 mês"
  },
  {
    name: "Ana Paula",
    rating: 5,
    text: "Atendimento maravilhoso! Minha mãe diabética faz acompanhamento regular e sempre sai muito satisfeita. Cuidado e atenção incomparáveis.",
    date: "há 3 semanas"
  },
  {
    name: "Carlos Eduardo",
    rating: 5,
    text: "Profissional extremamente competente. Resolveu meu problema de micose rapidamente. Ambiente agradável e muito higiênico.",
    date: "há 1 semana"
  },
  {
    name: "Fernanda Costa",
    rating: 5,
    text: "Simplesmente perfeito! Tratamento indolor e resultado excelente. A primeira avaliação gratuita me conquistou. Agora sou cliente fiel!",
    date: "há 2 semanas"
  },
  {
    name: "Roberto Lima",
    rating: 5,
    text: "Ótimo custo-benefício e qualidade excepcional. A palmilha personalizada melhorou muito minha postura. Super recomendo!",
    date: "há 1 mês"
  }
];

export const Testimonials = () => {
  return (
    <section id="depoimentos" className="py-24 bg-background">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-14">
          <span className="eyebrow mb-4">Depoimentos</span>
          <h2 className="text-3xl md:text-[2.75rem] md:leading-[1.1] font-semibold mb-4">
            O que nossos <span className="text-primary">clientes dizem</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Avaliações reais de clientes satisfeitos com nossos serviços
          </p>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-5 h-5 text-primary fill-current" viewBox="0 0 20 20">
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                </svg>
              ))}
            </div>
            <span className="text-sm font-medium ml-2 text-muted-foreground">4,9 no Google</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover-lift border border-border/70 bg-card hover:border-primary/40 hover:shadow-elegant">
              <CardContent className="pt-6">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-primary fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <p className="text-[0.95rem] leading-relaxed text-foreground/80 mb-6">&ldquo;{testimonial.text}&rdquo;</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-sm">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">Cliente Google</p>
                  </div>
                  <span className="text-xs text-muted-foreground">{testimonial.date}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <a 
            href="https://www.google.com/search?q=centro+de+podologia+marie+cotia#lrd=0x94cf07acb3dbd46f:0x81a767a00e87f5f0,1,,,," 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
          >
            Ver todas as avaliações no Google
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};
