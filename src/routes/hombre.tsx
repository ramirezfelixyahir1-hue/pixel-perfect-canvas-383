import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArrowRight } from "lucide-react";
import teeImage from "@/assets/product-tee-front.jpg";
import hoodieImage from "@/assets/product-hoodie.jpg";
import tankImage from "@/assets/product-tank.jpg";
import athleteImage from "@/assets/athlete-training.jpg";

export const Route = createFileRoute("/hombre")({
  head: () => ({
    meta: [
      { title: "Hombre — Inferno Iron" },
      { name: "description", content: "Ropa de entrenamiento para hombre. Tees, hoodies y tanks forjados en el infierno." },
      { property: "og:title", content: "Hombre — Inferno Iron" },
      { property: "og:description", content: "Ropa de entrenamiento para hombre. Estética dark." },
    ],
    links: [{ rel: "canonical", href: "/hombre" }],
  }),
  component: Page,
});

const items = [
  { name: "Dark Knight Tee", price: "$649", img: teeImage },
  { name: "Forge Hoodie", price: "$1,299", img: hoodieImage },
  { name: "Iron Tank", price: "$549", img: tankImage },
  { name: "Battle Tee", price: "$649", img: teeImage },
  { name: "Inferno Hoodie", price: "$1,399", img: hoodieImage },
  { name: "Underground Tank", price: "$549", img: tankImage },
];

function Page() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <section className="relative h-[40vh] overflow-hidden">
        <img src={athleteImage} alt="" className="absolute inset-0 w-full h-full object-cover opacity-50" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 md:px-8 h-full flex flex-col justify-end pb-10">
          <p className="font-heading text-ember tracking-[0.4em] text-sm mb-2">CATEGORÍA</p>
          <h1 className="font-display text-7xl md:text-9xl">Hombre</h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-8 py-16 w-full">
        <div className="flex items-center justify-between mb-8">
          <p className="text-muted-foreground text-sm">{items.length} productos</p>
          <select className="bg-secondary border border-border px-4 py-2 text-sm font-heading tracking-widest focus:outline-none focus:border-ember">
            <option>RECOMENDADOS</option>
            <option>PRECIO ↑</option>
            <option>PRECIO ↓</option>
            <option>NUEVOS</option>
          </select>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {items.map((p, i) => (
            <article key={i} className="group bg-card border border-border/40 hover:border-ember/60 transition-colors">
              <div className="aspect-[3/4] overflow-hidden">
                <img src={p.img} alt={p.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-5 flex justify-between items-end">
                <div>
                  <h3 className="font-display text-xl">{p.name}</h3>
                  <p className="text-muted-foreground text-sm">{p.price} MXN</p>
                </div>
                <button aria-label="Ver" className="w-10 h-10 border border-border flex items-center justify-center hover:bg-ember hover:border-ember transition-colors">
                  <ArrowRight size={14} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}
