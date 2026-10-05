import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  AlertTriangle,
  Check,
  Clock,
  Droplets,
  Footprints,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import heroBg from "@/assets/hero-podologia.jpg";
import consultaImg from "@/assets/micose-consulta.jpg";

const WHATSAPP =
  "https://wa.me/5511941101238?text=Ol%C3%A1%2C%20vim%20do%20site%20e%20quero%20tratar%20micose";

const dores = [
  {
    icon: Droplets,
    title: "Coceira que não deixa dormir",
    text: "Aquela coceira entre os dedos que piora à noite, depois do banho ou de ficar o dia todo de tênis.",
  },
  {
    icon: Footprints,
    title: "Pé que arde e racha",
    text: "Peles descascando, assada, rachada no calcanhar e doendo a cada passo, principalmente na sola.",
  },
  {
    icon: Sparkles,
    title: "Unha feia, grossa e amarelada",
    text: "A unha vai engrossando, muda de cor, levanta, esfarela e quebra. Nem esmalte esconde mais.",
  },
  {
    icon: AlertTriangle,
    title: "Cheiro que constrange",
    text: "O mau cheiro volta mesmo depois de lavar, e você evita tirar o sapato na casa dos outros.",
  },
  {
    icon: Clock,
    title: "Tratamento que nunca acaba",
    text: "Você passa creme, melhora por duas semanas e a micose volta. Sempre volta.",
  },
  {
    icon: ShieldCheck,
    title: "Vergonha de mostrar o pé",
    text: "Deixar de ir à praia, usar sandália ou fazer as unhas porque tem medo de alguém reparar.",
  },
];

const etapas = [
  {
    n: "01",
    title: "Avaliação e identificação do fungo",
    text: "Examinamos pele e unhas para entender onde o fungo está instalado — entre os dedos, na sola, na unha ou em todos os lugares ao mesmo tempo. Também avaliamos circulação e sensibilidade, com protocolo específico para diabéticos.",
  },
  {
    n: "02",
    title: "Limpeza e desbastamento",
    text: "Removemos a pele morta e desbastamos a unha espessada. Sem isso, nenhum creme ou esmalte medicinal consegue penetrar — é por isso que tanta gente usa produto caro e não vê resultado.",
  },
  {
    n: "03",
    title: "Protocolo de tratamento",
    text: "Aplicamos os ativos indicados para o seu tipo de micose e orientamos exatamente como usar, em qual ordem e por quanto tempo. Nada de \"passar quando coçar\".",
  },
  {
    n: "04",
    title: "Tratamento do calçado e das meias",
    text: "O fungo sobrevive no tênis, no chinelo e na toalha. Você sai com orientação de desinfecção dos calçados, troca de meias e cuidados para não se reinfectar em casa ou na academia.",
  },
  {
    n: "05",
    title: "Retorno e acompanhamento",
    text: "Reavaliamos a evolução a cada retorno, ajustamos o protocolo e acompanhamos até a unha nova crescer saudável. O tratamento só termina quando a micose não volta.",
  },
];

const erros = [
  "Passar esmalte por cima da unha com micose — isso esconde e abafa o fungo.",
  "Lixar a unha em casa com material não esterilizado, espalhando o fungo.",
  "Interromper o tratamento assim que a coceira passa.",
  "Usar o mesmo creme para a pele e para a unha, que pedem abordagens diferentes.",
  "Dividir toalha, tesoura e chinelo com a família.",
  "Ficar com o pé úmido e o calçado fechado por muitas horas.",
];

const alertas = [
  "Diabético com qualquer ferida, fissura ou área avermelhada no pé",
  "Dor, inchaço, calor ou pus — sinal de infecção associada",
  "Unha encravada junto com a micose",
  "Micose que se espalha rápido ou não responde a nenhum produto",
];

const faqs = [
  {
    q: "Micose tem cura ou é para sempre?",
    a: "Tem cura. O que acontece é que o fungo volta com facilidade se o tratamento for interrompido cedo demais ou se calçado e meias não forem tratados junto com o pé. No nosso protocolo, o acompanhamento é justamente para garantir que a micose não volte.",
  },
  {
    q: "Quanto tempo leva para a micose sair?",
    a: "Na pele, a melhora costuma aparecer nas primeiras semanas. Na unha, é mais demorado porque depende do crescimento da unha nova: os pés levam de 6 a 12 meses para trocar a unha por completo. Por isso acompanhamos cada retorno — o resultado é gradual, mas é real.",
  },
  {
    q: "Preciso tomar remédio de farmácia?",
    a: "Nem sempre. Muitos casos se resolvem com o tratamento podológico local, com desbastamento e ativos aplicados em consultório. Em unhas muito comprometidas, podemos sugerir que seu médico avalie medicação oral. Nunca indicamos remédio por conta própria.",
  },
  {
    q: "Posso pintar a unha durante o tratamento?",
    a: "Melhor evitar esmalte e base enquanto a unha estiver com micose. Eles abafam a unha e impedem que o ativo chegue onde o fungo está. Além disso, a cor esconde a evolução do tratamento.",
  },
  {
    q: "Sou diabético, posso fazer o tratamento?",
    a: "Pode e deve. Diabético tem risco maior de complicação a partir de uma micose mal cuidada, porque a fissura na pele vira porta de entrada para infecção. Seguimos protocolo específico, com avaliação de circulação e sensibilidade em cada atendimento.",
  },
  {
    q: "A criança pode ter micose?",
    a: "Pode. Em crianças, a micose costuma vir da academia, da piscina, do chinelo compartilhado ou do contato com animais. O tratamento é adaptado à idade e sempre com orientação para a família.",
  },
];

const usePageMeta = () => {
  useEffect(() => {
    document.title =
      "Tratamento de Micose em Cotia | Centro de Podologia Marie";

    const setMeta = (attr: "name" | "property", key: string, value: string) => {
      let tag = document.head.querySelector<HTMLMetaElement>(
        `meta[${attr}="${key}"]`
      );
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attr, key);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", value);
    };

    const desc =
      "Tratamento de micose de unha e de pé em Cotia: diagnóstico, desbastamento da unha, ativos indicados e acompanhamento até a micose não voltar. Avaliação gratuita pelo WhatsApp.";
    setMeta("name", "description", desc);
    setMeta("property", "og:title", "Tratamento de Micose em Cotia");
    setMeta("property", "og:description", desc);
    setMeta("property", "og:url", "https://www.mariepodologia.com.br/micose");
    setMeta("name", "twitter:title", "Tratamento de Micose em Cotia");
    setMeta("name", "twitter:description", desc);

    const canonical = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );
    if (canonical) canonical.href = "https://www.mariepodologia.com.br/micose";

    return () => {
      document.title =
        "Centro de Podologia Marie - Cuidados Especializados em Cotia";
      if (canonical) canonical.href = "https://www.mariepodologia.com.br/";
    };
  }, []);
};

const Micose = () => {
  usePageMeta();

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
      {/* HERO */}
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden texture-soft">
        <img
          src={heroBg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/70" />

        <div className="container relative z-10 px-4 mx-auto">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <span aria-hidden="true">←</span> Início
          </a>

          <div className="max-w-3xl">
            <h1 className="text-[2.4rem] leading-[1.05] md:text-6xl font-semibold mb-6">
              <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-gradient-primary px-4 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-primary-foreground shadow-elegant md:mb-5 md:px-5 md:py-2 md:text-sm">
                <ShieldCheck className="h-3.5 w-3.5 md:h-4 md:w-4" aria-hidden="true" />
                Trate Fungos nas Unhas
              </span>
              <br />
              Micose não é só estética.
              <br />
              <span className="text-primary italic">
                É coceira, cheiro e vergonha
              </span>{" "}
              que dá para resolver.
            </h1>
            <p className="text-lg md:text-xl leading-relaxed text-muted-foreground max-w-2xl mb-10">
              Se a micose já invadiu seus pés ou suas unhas e nenhum produto que
              você comprou resolveu, o problema quase nunca é o produto: é que o
              fungo nunca foi retirado de onde ele se esconde. Aqui a gente trata
              isso do começo ao fim.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <Button
                size="lg"
                asChild
                className="hover-lift bg-gradient-primary hover:opacity-95 shadow-elegant rounded-full text-base px-8 py-6"
              >
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="mr-2 h-5 w-5" />
                  Falar sobre minha micose
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="rounded-full border border-primary/30 bg-background/70 text-foreground backdrop-blur-sm hover:bg-accent hover:text-primary text-base px-8 py-6"
              >
                <a href="#como-tratamos">Ver como tratamos</a>
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <Check className="h-4 w-4 text-primary" /> Primeira avaliação
                gratuita
              </span>
              <span className="flex items-center gap-2">
                <Check className="h-4 w-4 text-primary" /> Atendimento indolor
              </span>
              <span className="flex items-center gap-2">
                <Check className="h-4 w-4 text-primary" /> Material esterilizado
              </span>
              <span className="flex items-center gap-2">
                <Check className="h-4 w-4 text-primary" /> Protocolo para
                diabéticos
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* DOR */}
      <section className="py-24 bg-secondary texture-soft">
        <div className="container px-4 mx-auto">
          <div className="max-w-2xl mb-14">
            <span className="eyebrow mb-4">A dor real</span>
            <h2 className="text-3xl md:text-[2.75rem] md:leading-[1.1] font-semibold mb-4">
              Você se <span className="text-primary">reconhece?</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              A micose é tratada como se fosse só uma unha feia. Mas quem tem
              sabe o que ela tira: sono, conforto e vontade de tirar o sapato na
              frente dos outros.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dores.map((d) => {
              const Icon = d.icon;
              return (
                <div
                  key={d.title}
                  className="hover-lift rounded-2xl border border-border/70 bg-card p-7 shadow-card hover:border-primary/40 hover:shadow-elegant"
                >
                  <div className="w-11 h-11 rounded-xl bg-accent ring-1 ring-primary/15 flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2 tracking-[-0.01em]">
                    {d.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {d.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* POR QUE VOLTA */}
      <section className="py-24 bg-background">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="eyebrow mb-4">Por que nunca acaba</span>
              <h2 className="text-3xl md:text-[2.75rem] md:leading-[1.1] font-semibold mb-6">
                Por que a micose <span className="text-primary">sempre volta</span>
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p className="text-lg leading-relaxed text-foreground/80">
                  O fungo não fica só na pele que você está vendo. Ele mora na
                  parte grossa da unha, nas rachaduras da sola, no forro do tênis
                  e na toalha do banheiro.
                </p>
                <p>
                  Quando o tratamento só alcança uma dessas partes, o resto
                  recoloniza o pé. É exatamente por isso que a coceira some por
                  duas semanas e volta do mesmo jeito.
                </p>
                <p>
                  Nosso trabalho é tirar o fungo de todos esses lugares na mesma
                  sessão e depois orientar como manter cada um deles limpo.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-primary/15 bg-accent p-8">
              <h3 className="text-xl font-semibold mb-6 tracking-[-0.01em]">
                Erros que prolongam a micose
              </h3>
              <ul className="space-y-3">
                {erros.map((e) => (
                  <li key={e} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-card text-primary ring-1 ring-primary/20">
                      <X className="h-3 w-3" />
                    </span>
                    <span className="text-sm text-muted-foreground leading-relaxed">
                      {e}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* COMO TRATAMOS */}
      <section id="como-tratamos" className="py-24 bg-secondary texture-soft">
        <div className="container px-4 mx-auto">
          <div className="max-w-2xl mb-14">
            <span className="eyebrow mb-4">Nosso protocolo</span>
            <h2 className="text-3xl md:text-[2.75rem] md:leading-[1.1] font-semibold mb-4">
              Como <span className="text-primary">tratamos</span> a micose aqui
            </h2>
            <p className="text-lg text-muted-foreground">
              Cinco etapas, na ordem certa. Nenhuma delas é opcional — é a
              sequência completa que faz a micose não voltar.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
            <div className="lg:col-span-3 space-y-4">
              {etapas.map((e) => (
                <div
                  key={e.n}
                  className="hover-lift flex gap-5 rounded-2xl border border-border/70 bg-card p-6 shadow-card hover:border-primary/40 hover:shadow-elegant"
                >
                  <div className="font-display text-2xl font-semibold tracking-[-0.03em] text-primary/40 shrink-0 w-10">
                    {e.n}
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 tracking-[-0.01em]">
                      {e.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {e.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-2 lg:sticky lg:top-28 space-y-4">
              <div className="overflow-hidden rounded-2xl border border-border/70 shadow-card">
                <img
                  src={consultaImg}
                  alt="Atendimento podológico no Centro de Podologia Marie"
                  loading="lazy"
                  width={1408}
                  height={1104}
                  className="w-full h-auto object-cover"
                />
              </div>

              <div className="rounded-2xl border border-border/70 bg-card p-6 shadow-card">
                <h3 className="font-semibold mb-4">O que você sente na sessão</h3>
                <ul className="space-y-2">
                  {[
                    "Sem dor — o desbastamento é feito com broca e sem pressão",
                    "Alívio da coceira já nos primeiros retornos",
                    "Unha mais fina e lisa a cada mês",
                    "Explicação do que está sendo feito, passo a passo",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span className="text-sm text-muted-foreground">{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ALERTAS */}
      <section className="py-24 bg-background">
        <div className="container px-4 mx-auto">
          <div className="max-w-3xl mx-auto rounded-2xl border border-primary/20 bg-accent p-8 md:p-10">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-card ring-1 ring-primary/15 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-2xl font-semibold tracking-[-0.01em]">
                Procure atendimento sem esperar
              </h2>
            </div>
            <p className="text-muted-foreground mb-6">
              Micose sozinha não é emergência. Mas alguns sinais mostram que o pé
              precisa de avaliação profissional o quanto antes:
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {alertas.map((a) => (
                <li key={a} className="flex items-start gap-2">
                  <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-primary/60" />
                  <span className="text-sm text-muted-foreground">{a}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-secondary texture-soft">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-14">
            <span className="eyebrow mb-4">Dúvidas sobre micose</span>
            <h2 className="text-3xl md:text-[2.75rem] md:leading-[1.1] font-semibold mb-4">
              Perguntas <span className="text-primary">frequentes</span>
            </h2>
          </div>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((f, i) => (
                <AccordionItem
                  key={f.q}
                  value={`item-${i}`}
                  className="border border-border/70 rounded-xl bg-card px-6 transition-colors hover:border-primary/40 data-[state=open]:border-primary/40"
                >
                  <AccordionTrigger className="text-left font-semibold py-5 hover:no-underline hover:text-primary">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-24 bg-background texture-soft">
        <div className="container px-4 mx-auto">
          <div className="max-w-3xl mx-auto rounded-3xl border border-border/70 bg-card p-8 md:p-12 text-center shadow-elegant">
            <span className="eyebrow mb-4">Avaliação gratuita</span>
            <h2 className="text-3xl md:text-[2.5rem] md:leading-[1.1] font-semibold mb-4">
              Venha ver o que está{" "}
              <span className="text-primary">por baixo da unha</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8">
              Sua primeira consulta é por nossa conta. Você sai sabendo exatamente
              o tipo de micose que tem, o que precisa fazer e quanto tempo leva.
            </p>
            <Button
              size="lg"
              asChild
              className="hover-lift bg-gradient-primary hover:opacity-95 shadow-elegant rounded-full text-base px-8 py-6"
            >
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="mr-2 h-5 w-5" />
                Agendar avaliação gratuita
              </a>
            </Button>
            <p className="mt-5 text-xs text-muted-foreground">
              Resposta rápida • Sem compromisso • Cotia, Granja Viana e região
            </p>
          </div>
        </div>
      </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
};

export default Micose;
