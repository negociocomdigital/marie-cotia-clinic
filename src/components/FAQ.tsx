import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "O que é podologia?",
    answer: "Podologia é a área da saúde especializada no estudo, prevenção, diagnóstico e tratamento das alterações que acometem os pés. O podólogo cuida de problemas como calos, unhas encravadas, micoses, verrugas, entre outros."
  },
  {
    question: "Quanto tempo dura uma sessão?",
    answer: "Uma sessão de podologia geralmente dura entre 30 a 60 minutos, dependendo do tipo de tratamento necessário e da condição dos pés do paciente."
  },
  {
    question: "O tratamento é doloroso?",
    answer: "Não! Nossos procedimentos são realizados com técnicas modernas e equipamentos adequados para garantir o máximo conforto. A maioria dos tratamentos é totalmente indolor."
  },
  {
    question: "Com que frequência devo fazer manutenção?",
    answer: "A frequência varia de acordo com cada caso. Em geral, recomendamos consultas mensais para manutenção preventiva. Pacientes diabéticos ou com condições específicas podem necessitar de acompanhamento mais frequente."
  },
  {
    question: "Diabéticos podem fazer tratamento podológico?",
    answer: "Sim! Inclusive, o acompanhamento podológico é fundamental para diabéticos, ajudando a prevenir complicações sérias como o pé diabético. Temos protocolos específicos para esse público."
  },
  {
    question: "Preciso agendar com antecedência?",
    answer: "Sim, recomendamos agendar com antecedência para garantir o horário de sua preferência. Entre em contato pelo WhatsApp ou telefone para marcar sua consulta."
  },
  {
    question: "A primeira consulta realmente é gratuita?",
    answer: "Sim! Oferecemos a primeira avaliação totalmente gratuita para que você possa conhecer nossos serviços e receber uma análise completa dos seus pés sem compromisso."
  },
  {
    question: "Quais formas de pagamento são aceitas?",
    answer: "Aceitamos dinheiro, cartões de débito e crédito, e PIX. Também oferecemos pacotes promocionais com valores especiais."
  }
];

export const FAQ = () => {
  return (
    <section id="faq" className="py-24 bg-secondary">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-14">
          <span className="eyebrow mb-4">Dúvidas</span>
          <h2 className="text-3xl md:text-[2.75rem] md:leading-[1.1] font-semibold mb-4">
            Perguntas <span className="text-primary">frequentes</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tire suas dúvidas sobre nossos serviços de podologia
          </p>
        </div>
        
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="border border-border/70 rounded-xl bg-card px-6 transition-colors hover:border-primary/40 data-[state=open]:border-primary/40"
              >
                <AccordionTrigger className="text-left font-semibold py-5 hover:no-underline hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};
