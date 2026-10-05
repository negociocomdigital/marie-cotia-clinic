import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

const links = [
  { label: "Serviços", href: "#servicos" },
  { label: "Micose", href: "/micose" },
  { label: "Sobre", href: "#sobre" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Dúvidas", href: "#faq" },
  { label: "Contato", href: "#contato" },
];

const WHATSAPP =
  "https://wa.me/5511941101238?text=Vim%20do%20site%20e%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es";

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Em outra página, os atalhos da home precisam voltar para "/" antes do âncora.
  const resolve = (href: string) =>
    href.startsWith("#") && pathname !== "/" ? `/${href}` : href;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all ${
        scrolled
          ? "bg-background/90 backdrop-blur-md border-b border-border/70 shadow-card"
          : "bg-background/60 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-3 shrink-0">
            <img src={logo} alt="Centro de Podologia Marie" className="h-12 w-12 object-contain" />
            <span className="hidden sm:block leading-tight">
              <span className="block text-base font-semibold tracking-[-0.01em] text-foreground">
                Centro de Podologia <span className="text-primary italic">Marie</span>
              </span>
              <span className="block text-xs text-muted-foreground">
                Cuidados especializados para seus pés
              </span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={resolve(l.href)}
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              asChild
              className="hidden sm:inline-flex rounded-full bg-gradient-primary hover:opacity-95 shadow-elegant px-6"
            >
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="mr-2 h-4 w-4" />
                Falar no WhatsApp
              </a>
            </Button>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label="Abrir menu"
              aria-expanded={open}
              className="lg:hidden rounded-full border border-border/70 p-2 text-foreground"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="lg:hidden border-t border-border/70 py-4 flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={resolve(l.href)}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-primary"
              >
                {l.label}
              </a>
            ))}
            <Button asChild className="mt-2 rounded-full bg-gradient-primary hover:opacity-95">
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="mr-2 h-4 w-4" />
                Falar no WhatsApp
              </a>
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
};
