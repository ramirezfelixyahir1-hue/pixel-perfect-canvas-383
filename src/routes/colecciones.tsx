import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import darkKnightTeeImage from "@/assets/dark-knight-tee.png";
import hoodieImage from "@/assets/product-hoodie.jpg";
import ironTankImage from "@/assets/iron-tank.png";

export const Route = createFileRoute("/colecciones")({
  head: () => ({
    meta: [
      { title: "Colecciones — Inferno Iron" },
      { name: "description", content: "Drops exclusivos forjados para mentes de hierro. Explora todas las colecciones." },
      { property: "og:title", content: "Colecciones — Inferno Iron" },
      { property: "og:description", content: "Drops exclusivos forjados para mentes de hierro." },
    ],
    links: [{ rel: "canonical", href: "/colecciones" }],
  }),
  component: Page,
});

const collections = [
  { name: "Dark Knight", img: darkKnightTeeImage, items: 12, desc: "El drop más reciente. Negro sobre negro." },
  { name: "Forge Series", img: hoodieImage, items: 8, desc: "Hoodies y capas para entrenar en frío." },
  { name: "Iron Core", img: ironTankImage, items: 14, desc: "Esenciales para el día a día en el gym." },
];

function Page() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-16 w-full">
        <p className="font-heading text-ember tracking-[0.4em] text-sm mb-4">EL ARSENAL COMPLETO</p>
        <h1 className="font-display text-6xl md:text-8xl">Colecciones</h1>
        <p className="text-muted-foreground max-w-xl mt-6">Cada drop es una declaración. Edición limitada, producción local, gráficos diseñados para los que viven en el filo.</p>

        <div className="grid md:grid-cols-3 gap-6 mt-16">
          {collections.map((c) => (
            <article key={c.name} className="group bg-card border border-border/40 hover:border-ember/60 transition-colors">
              <div className="aspect-[4/5] overflow-hidden">
                <img src={c.img} alt={c.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-6">
                <p className="font-heading text-xs tracking-widest text-ember">{c.items} PIEZAS</p>
                <h2 className="font-display text-3xl mt-1">{c.name}</h2>
                <p className="text-muted-foreground text-sm mt-2">{c.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}
