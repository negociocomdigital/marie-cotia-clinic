import { Button } from "@/components/ui/button";
import { MapPin, Phone, Clock, Instagram, Mail } from "lucide-react";

export const Contact = () => {
  return (
    <section id="contato" className="relative py-24 bg-background texture-soft">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-14">
          <span className="eyebrow mb-4">Atendimento</span>
          <h2 className="text-3xl md:text-[2.75rem] md:leading-[1.1] font-semibold mb-4">
            Entre em <span className="text-primary">contato</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Agende sua avaliação gratuita e dê o primeiro passo para pés mais saudáveis
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div className="space-y-6">
            <div className="hover-lift rounded-2xl border border-border/70 bg-card p-6 shadow-card hover:border-primary/30 hover:shadow-elegant">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-accent ring-1 ring-primary/15 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Endereço</h3>
                  <p className="text-sm text-muted-foreground">
                    Cotia - SP<br />
                    Granja Viana e Região
                  </p>
                  <a 
                    href="https://www.google.com/maps/search/?api=1&query=Centro+de+Podologia+Marie+Cotia" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline inline-block mt-2"
                  >
                    Ver no Google Maps →
                  </a>
                </div>
              </div>
            </div>
            
            <div className="hover-lift rounded-2xl border border-border/70 bg-card p-6 shadow-card hover:border-primary/30 hover:shadow-elegant">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-accent ring-1 ring-primary/15 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Telefone / WhatsApp</h3>
                  <a 
                    href="https://wa.me/5511941101238?text=Vim%20do%20site%20e%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es" 
                    className="text-sm text-primary hover:underline block"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    (11) 94110-1238
                  </a>
                  <p className="text-xs text-muted-foreground mt-1">
                    Atendimento por WhatsApp
                  </p>
                </div>
              </div>
            </div>
            
            <div className="hover-lift rounded-2xl border border-border/70 bg-card p-6 shadow-card hover:border-primary/30 hover:shadow-elegant">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-accent ring-1 ring-primary/15 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Horário de Atendimento</h3>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <p>Segunda a Sexta: 9h às 18h</p>
                    <p>Sábado: 9h às 14h</p>
                    <p>Domingo: Fechado</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="hover-lift rounded-2xl border border-border/70 bg-card p-6 shadow-card hover:border-primary/30 hover:shadow-elegant">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-accent ring-1 ring-primary/15 flex items-center justify-center flex-shrink-0">
                  <Instagram className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Redes Sociais</h3>
                  <a 
                    href="https://www.instagram.com/mariepodologia/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline"
                  >
                    @mariepodologia
                  </a>
                  <p className="text-xs text-muted-foreground mt-1">
                    Siga-nos para dicas e novidades
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="rounded-2xl border border-border/70 bg-card p-8 shadow-elegant">
            <h3 className="text-2xl font-semibold mb-6 tracking-[-0.01em]">Agende Agora</h3>
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Avaliação Gratuita
                </h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Sua primeira consulta é por nossa conta! Conheça nossos serviços e receba uma avaliação completa dos seus pés.
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Atendimento Rápido
                </h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Horários flexíveis e atendimento ágil. Agende no horário que melhor se adequa à sua rotina.
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  Ambiente Seguro
                </h4>
                <p className="text-sm text-muted-foreground mb-6">
                  Protocolos rigorosos de higiene e esterilização. Sua segurança é nossa prioridade.
                </p>
              </div>
              
              <Button 
                size="lg" 
                className="w-full bg-gradient-primary hover:opacity-90 shadow-elegant text-lg"
                asChild
              >
                <a href="https://wa.me/5511941101238?text=Vim%20do%20site%20e%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es" target="_blank" rel="noopener noreferrer">
                  <Phone className="mr-2 h-5 w-5" />
                  Agendar pelo WhatsApp
                </a>
              </Button>
              
              <p className="text-center text-xs text-muted-foreground">
                Resposta rápida • Sem compromisso • Avaliação gratuita
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
