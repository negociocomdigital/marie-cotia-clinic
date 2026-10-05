import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import heroBg from "@/assets/hero-podologia.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden pt-28 md:pt-24 texture-soft">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster={heroBg}
        aria-hidden="true"
      >
        <source src="/media/hero-video.mp4?v=20260817-2" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-r from-background/85 via-background/70 to-background/40" />

      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background" />

      
      <div className="container relative z-10 px-4 mx-auto text-center">
        <h1 className="mb-6 text-[2.6rem] leading-[1.05] md:text-6xl font-semibold text-foreground animate-fade-in [animation-delay:200ms] opacity-0 [animation-fill-mode:forwards]">
          Cuidados especializados<br />
          <span className="italic text-primary">para seus pés</span>
        </h1>
        
        <p className="mb-10 text-lg md:text-xl leading-relaxed text-muted-foreground max-w-xl mx-auto animate-fade-in [animation-delay:400ms] opacity-0 [animation-fill-mode:forwards]">
          Tratamentos profissionais de podologia em Cotia. Cuide da saúde dos seus pés com quem entende.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in [animation-delay:600ms] opacity-0 [animation-fill-mode:forwards]">
          <Button 
            size="lg" 
            className="hover-lift bg-gradient-primary hover:opacity-95 shadow-elegant rounded-full text-base px-8 py-6"
            asChild
          >
            <a href="https://wa.me/5511941101238?text=Vim%20do%20site%20e%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es" target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="mr-2 h-5 w-5" />
              Agende sua Avaliação Gratuita
            </a>
          </Button>
          
          <Button 
            size="lg" 
            variant="outline" 
            className="rounded-full border border-primary/30 bg-background/60 text-foreground backdrop-blur-sm hover:bg-accent hover:text-primary text-base px-8 py-6"
            asChild
          >
            <a href="#servicos">
              Conheça Nossos Serviços
            </a>
          </Button>

          <Button 
            size="lg" 
            variant="outline" 
            className="rounded-full border border-primary/30 bg-background/60 text-foreground backdrop-blur-sm hover:bg-accent hover:text-primary text-base px-8 py-6"
            asChild
          >
            <Link to="/micose">
              Tratamento de Micose
            </Link>
          </Button>
        </div>
        
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto animate-fade-in [animation-delay:800ms] opacity-0 [animation-fill-mode:forwards]">
          <div className="hover-lift flex flex-col items-center rounded-2xl border border-border/70 bg-card/80 p-7 shadow-card backdrop-blur-sm hover:border-primary/30 hover:shadow-elegant">
            <div className="w-14 h-14 rounded-full bg-accent ring-1 ring-primary/15 flex items-center justify-center mb-5">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-semibold text-base mb-2 tracking-[-0.01em]">Profissionais Qualificados</h3>
            <p className="text-sm text-muted-foreground text-center leading-relaxed">Podólogos certificados e experientes</p>
          </div>
          
          <div className="hover-lift flex flex-col items-center rounded-2xl border border-border/70 bg-card/80 p-7 shadow-card backdrop-blur-sm hover:border-primary/30 hover:shadow-elegant">
            <div className="w-14 h-14 rounded-full bg-accent ring-1 ring-primary/15 flex items-center justify-center mb-5">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
            <h3 className="font-semibold text-base mb-2 tracking-[-0.01em]">Tecnologia Moderna</h3>
            <p className="text-sm text-muted-foreground text-center leading-relaxed">Equipamentos de última geração</p>
          </div>
          
          <div className="hover-lift flex flex-col items-center rounded-2xl border border-border/70 bg-card/80 p-7 shadow-card backdrop-blur-sm hover:border-primary/30 hover:shadow-elegant">
            <div className="w-14 h-14 rounded-full bg-accent ring-1 ring-primary/15 flex items-center justify-center mb-5">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h3 className="font-semibold text-base mb-2 tracking-[-0.01em]">Atendimento Personalizado</h3>
            <p className="text-sm text-muted-foreground text-center leading-relaxed">Cuidado individual para cada paciente</p>
          </div>
        </div>
      </div>
    </section>
  );
};
