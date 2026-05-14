import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Logo } from "@/components/Logo";
import { ArrowRight, Flame, Shield, Truck } from "lucide-react";
import heroImage from "@/assets/hero-reference.png";
import teeImage from "@/assets/product-tee-front.jpg";
import hoodieImage from "@/assets/product-hoodie.jpg";
import tankImage from "@/assets/product-tank.jpg";
import athleteImage from "@/assets/athlete-training.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Inferno Iron — Forjados en el Infierno" },
      { name: "description", content: "Ropa de entrenamiento dark aesthetic. Para mentes de hierro. Nuevo drop Dark Knight disponible." },
      { property: "og:title", content: "Inferno Iron — Forjados en el Infierno" },
      { property: "og:description", content: "Ropa de entrenamiento dark aesthetic. Para mentes de hierro." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const products = [
  { id: 1, name: "Dark Knight Tee", price: "$649", img: teeImage, tag: "NUEVO" },
  { id: 2, name: "Forge Hoodie", price: "$1,299", img: hoodieImage, tag: "DROP" },
  { id: 3, name: "Iron Tank", price: "$549", img: tankImage, tag: null },
];

function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero" />
        <div className="relative max-w-7xl mx-auto px-4 md:px-8 pt-8 md:pt-12 pb-16">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 z-10 order-2 lg:order-1">
              <p className="font-heading text-ember tracking-[0.4em] text-sm mb-4">NUEVO DROP</p>
              <h1 className="font-display text-7xl md:text-8xl leading-[0.9] text-foreground text-shadow-glow">
                Dark<br/>Knight
              </h1>
              <p className="text-muted-foreground mt-6 max-w-md">
                Una colección forjada para los que entrenan en silencio y golpean en serio. Tela técnica, gráficos tonales, alma negra.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button className="bg-ember text-primary-foreground font-heading tracking-widest px-8 py-4 hover:opacity-90 transition-all animate-pulse-glow inline-flex items-center gap-2">
                  COMPRAR AHORA <ArrowRight size={18} />
                </button>
                <Link to="/colecciones" className="border border-border px-8 py-4 font-heading tracking-widest hover:border-ember hover:text-ember transition-colors">
                  VER COLECCIÓN
                </Link>
              </div>
              <div className="mt-10 flex items-center gap-6 text-xs text-muted-foreground font-heading tracking-widest">
                <span className="flex items-center gap-2"><Truck size={14} className="text-ember" /> ENVÍO GRATIS</span>
                <span className="flex items-center gap-2"><Shield size={14} className="text-ember" /> 30 DÍAS</span>
              </div>
            </div>
            <div className="lg:col-span-8 order-1 lg:order-2 relative">
              <div className="absolute -inset-10 bg-ember/10 blur-3xl rounded-full" />
              <img
                src={heroImage}
                alt="Dark Knight collection — black gym tee front and back"
                className="relative w-full h-auto"
                width={1920}
                height={1080}
              />
            </div>
          </div>
        </div>
        {/* embers */}
        <div className="absolute bottom-10 left-10 w-2 h-2 bg-ember rounded-full animate-ember opacity-60" />
        <div className="absolute bottom-32 right-20 w-1.5 h-1.5 bg-ember rounded-full animate-ember opacity-50" style={{ animationDelay: '1s' }} />
        <div className="absolute top-40 left-1/3 w-1 h-1 bg-ember rounded-full animate-ember opacity-40" style={{ animationDelay: '2s' }} />
      </section>

      {/* MARQUEE */}
      <div className="border-y border-border/40 py-6 overflow-hidden bg-card/30">
        <div className="flex gap-12 font-display text-3xl md:text-5xl text-iron whitespace-nowrap animate-[scroll_30s_linear_infinite]">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="flex items-center gap-12">
              Forjados en el Infierno <span className="text-ember">✦</span>
              Disciplina <span className="text-ember">✦</span>
              Mente de Hierro <span className="text-ember">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* PRODUCTS */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-24">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="font-heading text-ember tracking-[0.4em] text-sm mb-2">EL ARSENAL</p>
            <h2 className="font-display text-5xl md:text-6xl">Lo más reciente</h2>
          </div>
          <Link to="/colecciones" className="hidden md:inline-flex items-center gap-2 font-heading tracking-widest text-sm hover:text-ember">
            VER TODO <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {products.map((p) => (
            <article key={p.id} className="group relative overflow-hidden bg-card border border-border/40 hover:border-ember/60 transition-all duration-500">
              <div className="relative aspect-[3/4] overflow-hidden">
                <img src={p.img} alt={p.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                {p.tag && (
                  <span className="absolute top-4 left-4 bg-ember text-primary-foreground font-heading tracking-widest text-xs px-3 py-1">{p.tag}</span>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-60" />
              </div>
              <div className="p-6 flex items-end justify-between">
                <div>
                  <h3 className="font-display text-2xl">{p.name}</h3>
                  <p className="text-muted-foreground text-sm mt-1">{p.price} MXN</p>
                </div>
                <button className="w-11 h-11 border border-border flex items-center justify-center hover:bg-ember hover:border-ember transition-colors">
                  <ArrowRight size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* MANIFESTO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={athleteImage} alt="" className="w-full h-full object-cover opacity-40" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-32">
          <div className="max-w-2xl">
            <Logo size={64} className="text-ember mb-6" />
            <p className="font-heading text-ember tracking-[0.4em] text-sm mb-4">MANIFIESTO</p>
            <h2 className="font-display text-5xl md:text-7xl leading-[0.95]">
              No vendemos ropa.<br/>
              <span className="text-ember">Vendemos identidad.</span>
            </h2>
            <p className="text-muted-foreground mt-8 text-lg max-w-xl">
              Para los que se levantan antes que el sol, los que entrenan cuando nadie mira, los que entienden que el dolor es el precio de la transformación. Esto no es fitness. Es una forma de vivir.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
              {["Disciplina", "Constancia", "Fuerza"].map((v) => (
                <div key={v} className="border-l-2 border-ember pl-3">
                  <p className="font-heading text-ember text-2xl">{v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-24">
        <div className="grid md:grid-cols-2 gap-6">
          {[
            { to: "/hombre" as const, label: "Hombre", img: athleteImage },
            { to: "/mujer" as const, label: "Mujer", img: tankImage },
          ].map((c) => (
            <Link key={c.to} to={c.to} className="group relative aspect-[4/5] md:aspect-[16/10] overflow-hidden block">
              <img src={c.img} alt={c.label} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8">
                <h3 className="font-display text-6xl md:text-7xl">{c.label}</h3>
                <p className="font-heading tracking-widest text-ember text-sm mt-2 inline-flex items-center gap-2">
                  COMPRAR <ArrowRight size={14} />
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="max-w-4xl mx-auto px-4 md:px-8 py-24 text-center">
        <Flame className="text-ember mx-auto mb-4" size={40} />
        <h2 className="font-display text-5xl md:text-6xl">Únete a la legión</h2>
        <p className="text-muted-foreground mt-4">Drops exclusivos, acceso anticipado y descuentos para los que viven con mentalidad de hierro.</p>
        <form className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
          <input type="email" required placeholder="tu@correo.com" className="flex-1 bg-secondary border border-border px-4 py-3 focus:outline-none focus:border-ember" />
          <button className="bg-ember text-primary-foreground font-heading tracking-widest px-6 py-3 hover:opacity-90">SUSCRIBIR</button>
        </form>
      </section>

      <Footer />

      <style>{`
        @keyframes scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
