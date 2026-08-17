export const About = () => {
  return (
    <section id="sobre" className="py-24 bg-background">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="eyebrow mb-4">Quem somos</span>
            <h2 className="text-3xl md:text-[2.75rem] md:leading-[1.1] font-semibold mb-6">
              Sobre o <span className="text-primary">Centro de Podologia Marie</span>
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p className="text-lg leading-relaxed text-foreground/80">
                O Centro de Podologia Marie se destaca como referência em cuidados podológicos em Cotia, oferecendo atendimento especializado e personalizado para cada paciente.
              </p>
              <p>
                Com profissionais altamente qualificados e equipamentos de última geração, proporcionamos tratamentos eficazes para diversas condições dos pés, sempre priorizando o bem-estar e a saúde de nossos clientes.
              </p>
              <p>
                Nossa missão é promover a saúde podológica, prevenir problemas posturais e circulatórios, e aumentar a qualidade de vida através de cuidados especializados e orientação profissional.
              </p>
              <div className="pt-6">
                <p className="font-semibold text-foreground mb-2">Por que cuidar dos seus pés?</p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <span className="mt-1 mr-3 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-primary text-[0.7rem] ring-1 ring-primary/15">✓</span>
                    <span>Prevenção de problemas posturais e articulares</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mt-1 mr-3 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-primary text-[0.7rem] ring-1 ring-primary/15">✓</span>
                    <span>Melhora da circulação sanguínea</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mt-1 mr-3 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-primary text-[0.7rem] ring-1 ring-primary/15">✓</span>
                    <span>Aumento do conforto no dia a dia</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mt-1 mr-3 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-primary text-[0.7rem] ring-1 ring-primary/15">✓</span>
                    <span>Prevenção de complicações em diabéticos</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          
          <div>
            <div className="grid grid-cols-2 gap-6">
              <div className="hover-lift rounded-2xl border border-border/70 bg-card p-8 text-center shadow-card hover:shadow-elegant">
                <div className="font-display text-5xl font-semibold tracking-[-0.03em] text-primary mb-2">
                  10+
                </div>
                <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground">Anos de Experiência</p>
              </div>
              
              <div className="hover-lift rounded-2xl border border-border/70 bg-card p-8 text-center shadow-card hover:shadow-elegant">
                <div className="font-display text-5xl font-semibold tracking-[-0.03em] text-primary mb-2">
                  5000+
                </div>
                <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground">Pacientes Atendidos</p>
              </div>
              
              <div className="hover-lift rounded-2xl border border-border/70 bg-card p-8 text-center shadow-card hover:shadow-elegant">
                <div className="font-display text-5xl font-semibold tracking-[-0.03em] text-primary mb-2">
                  4.9
                </div>
                <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground">Avaliação Google</p>
              </div>
              
              <div className="hover-lift rounded-2xl border border-border/70 bg-card p-8 text-center shadow-card hover:shadow-elegant">
                <div className="font-display text-5xl font-semibold tracking-[-0.03em] text-primary mb-2">
                  100%
                </div>
                <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground">Satisfação</p>
              </div>
            </div>
            
            <div className="mt-6 rounded-2xl border border-primary/15 bg-accent p-6">
              <h3 className="font-semibold text-lg mb-3 text-foreground">Avaliação Gratuita</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Agende sua primeira consulta e receba uma avaliação completa dos seus pés sem compromisso.
              </p>
              <div className="flex items-center text-sm text-primary font-medium">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Primeira avaliação totalmente gratuita!
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
