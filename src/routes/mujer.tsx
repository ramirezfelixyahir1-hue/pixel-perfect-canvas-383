import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArrowRight } from "lucide-react";
import teeImage from "@/assets/product-tee-front.jpg";
import hoodieImage from "@/assets/product-hoodie.jpg";
import tankImage from "@/assets/product-tank.jpg";

export const Route = createFileRoute("/mujer")({
  head: () => ({
    meta: [
      { title: "Mujer — Inferno Iron" },
      { name: "description", content: "Ropa de entrenamiento para mujer. Para guerreras de mentalidad inquebrantable." },
      { property: "og:title", content: "Mujer — Inferno Iron" },
      { property: "og:description", content: "Ropa de entrenamiento para mujer. Estética dark." },
    ],
    links: [{ rel: "canonical", href: "/mujer" }],
  }),
  component: Page,
});

const items = [
  { name: "Valkyrie Crop", price: "$549", img: tankImage },
  { name: "Shadow Hoodie", price: "$1,299", img: hoodieImage },
  { name: "Forge Tee", price: "$649", img: teeImage },
  { name: "Iron Sports Bra", price: "$699", img: tankImage },
  { name: "Underground Tee", price: "$649", img: teeImage },
  { name: "Night Hoodie", price: "$1,399", img: hoodieImage },
];

function Page() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <section className="max-w-7xl mx-auto px-4 md:px-8 pt-16 w-full">
        <p className="font-heading text-ember tracking-[0.4em] text-sm mb-2">CATEGORÍA</p>
        <h1 className="font-display text-7xl md:text-9xl">Mujer</h1>
        <p className="text-muted-foreground max-w-xl mt-6">Cortes precisos, telas técnicas, alma negra. Diseñado para guerreras que entrenan sin pedir permiso.</p>
      </section>
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-16 w-full">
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
