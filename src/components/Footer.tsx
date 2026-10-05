import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

export const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-14">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="bg-white rounded-full p-0.5 w-fit mb-4 ring-1 ring-white/30">
              <img 
                src={logo} 
                alt="Centro de Podologia Marie" 
                className="h-20 w-20 object-contain"
              />
            </div>
            <p className="text-sm leading-relaxed opacity-70 max-w-xs">
              Cuidados especializados para a saúde dos seus pés em Cotia e região.
            </p>
          </div>
          
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] opacity-60 mb-4">Links Rápidos</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#servicos" className="opacity-80 transition-opacity hover:opacity-100 hover:underline underline-offset-4">
                  Nossos Serviços
                </a>
              </li>
              <li>
                <Link to="/micose" className="opacity-80 transition-opacity hover:opacity-100 hover:underline underline-offset-4">
                  Tratamento de Micose
                </Link>
              </li>
              <li>
                <a href="#sobre" className="opacity-80 transition-opacity hover:opacity-100 hover:underline underline-offset-4">
                  Sobre Nós
                </a>
              </li>
              <li>
                <a href="#faq" className="opacity-80 transition-opacity hover:opacity-100 hover:underline underline-offset-4">
                  Perguntas Frequentes
                </a>
              </li>
              <li>
                <a href="#contato" className="opacity-80 transition-opacity hover:opacity-100 hover:underline underline-offset-4">
                  Contato
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] opacity-60 mb-4">Contato</h3>
            <ul className="space-y-2 text-sm opacity-80">
              <li>Cotia - SP</li>
              <li>Granja Viana e Região</li>
              <li>
                <a 
                  href="https://wa.me/5511941101238?text=Vim%20do%20site%20e%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es" 
                  className="opacity-80 transition-opacity hover:opacity-100 hover:underline underline-offset-4"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  (11) 94110-1238
                </a>
              </li>
              <li>
                <a 
                  href="https://www.instagram.com/mariepodologia/" 
                  className="opacity-80 transition-opacity hover:opacity-100 hover:underline underline-offset-4"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @mariepodologia
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-background/20 pt-8 text-center text-sm opacity-80">
          <p>© {new Date().getFullYear()} Centro de Podologia Marie. Todos os direitos reservados.</p>
          <p className="mt-2">CNPJ: 39.812.188/0001-08</p>
        </div>
      </div>
    </footer>
  );
};
