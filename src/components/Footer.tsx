import { Link } from "@tanstack/react-router";
import { Instagram, Youtube, Twitter } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-border/40 mt-32">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 grid md:grid-cols-4 gap-10">
        <div>
          <Logo size={56} className="text-foreground mb-4" />
          <p className="font-display text-3xl leading-tight">Inferno<br/>Iron</p>
          <p className="text-muted-foreground text-sm mt-3 max-w-xs">No vendemos ropa. Vendemos identidad.</p>
        </div>
        <div>
          <h4 className="font-heading text-ember tracking-widest mb-4">TIENDA</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/colecciones" className="hover:text-foreground">Colecciones</Link></li>
            <li><Link to="/hombre" className="hover:text-foreground">Hombre</Link></li>
            <li><Link to="/mujer" className="hover:text-foreground">Mujer</Link></li>
            <li><Link to="/" className="hover:text-foreground">Nuevo Drop</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-heading text-ember tracking-widest mb-4">SOPORTE</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/resenas" className="hover:text-foreground">Reseñas</Link></li>
            <li><a href="#" className="hover:text-foreground">Envíos</a></li>
            <li><a href="#" className="hover:text-foreground">Devoluciones</a></li>
            <li><a href="#" className="hover:text-foreground">Contacto</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-heading text-ember tracking-widest mb-4">SÍGUENOS</h4>
          <div className="flex gap-3">
            <a href="#" aria-label="Instagram" className="w-10 h-10 border border-border flex items-center justify-center hover:bg-ember hover:border-ember transition-colors"><Instagram size={18} /></a>
            <a href="#" aria-label="YouTube" className="w-10 h-10 border border-border flex items-center justify-center hover:bg-ember hover:border-ember transition-colors"><Youtube size={18} /></a>
            <a href="#" aria-label="Twitter" className="w-10 h-10 border border-border flex items-center justify-center hover:bg-ember hover:border-ember transition-colors"><Twitter size={18} /></a>
          </div>
          <p className="text-xs text-muted-foreground mt-6">© {new Date().getFullYear()} Inferno Iron.<br/>Todos los derechos reservados.</p>
        </div>
      </div>
      <div className="border-t border-border/40 py-4 text-center font-heading text-ember tracking-[0.4em] text-sm">
        FORJADOS EN EL INFIERNO
      </div>
    </footer>
  );
}
