import { Link } from "@tanstack/react-router";
import { Search, ShoppingBag, User, Menu } from "lucide-react";
import { useState } from "react";
import { Logo } from "./Logo";

const nav = [
  { to: "/colecciones", label: "Colecciones" },
  { to: "/hombre", label: "Hombre" },
  { to: "/mujer", label: "Mujer" },
  { to: "/resenas", label: "Reseñas" },
] as const;

export function AnnouncementBar() {
  return (
    <div className="bg-ember text-primary-foreground text-center text-sm md:text-base font-heading tracking-widest py-2 px-4">
      🚚 ENVÍO GRATIS INTERNACIONAL · FORJADOS EN EL INFIERNO
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-background/70 border-b border-border/40">
      <AnnouncementBar />
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
        <Link to="/" className="text-foreground hover:text-ember transition-colors">
          <Logo size={48} />
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="font-display text-2xl text-foreground hover:text-ember transition-colors"
              activeProps={{ className: "font-display text-2xl text-ember" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-5 text-foreground">
          <button aria-label="Buscar" className="hover:text-ember transition-colors"><Search size={22} /></button>
          <button aria-label="Carrito" className="hover:text-ember transition-colors relative">
            <ShoppingBag size={22} />
            <span className="absolute -top-2 -right-2 bg-ember text-primary-foreground text-[10px] font-heading rounded-full w-4 h-4 flex items-center justify-center">2</span>
          </button>
          <button aria-label="Cuenta" className="hover:text-ember transition-colors"><User size={22} /></button>
          <button aria-label="Menu" className="md:hidden hover:text-ember" onClick={() => setOpen(!open)}><Menu size={22} /></button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-border/40 bg-background/95">
          <nav className="flex flex-col p-4 gap-3">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} className="font-display text-2xl" onClick={() => setOpen(false)}>
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
