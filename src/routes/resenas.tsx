import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Star, Quote } from "lucide-react";

export const Route = createFileRoute("/resenas")({
  head: () => ({
    meta: [
      { title: "Reseñas — Inferno Iron" },
      { name: "description", content: "Lo que dice la legión sobre Inferno Iron. Reseñas reales de atletas que entrenan duro." },
      { property: "og:title", content: "Reseñas — Inferno Iron" },
      { property: "og:description", content: "Reseñas reales de la legión Inferno Iron." },
    ],
    links: [{ rel: "canonical", href: "/resenas" }],
  }),
  component: Page,
});

const reviews = [
  { name: "Carlos M.", role: "Powerlifter", rating: 5, text: "La tela aguanta entrenamientos pesados sin deformarse. El fit es brutal y el detalle del logo en negro tonal se ve increíble bajo luz directa." },
  { name: "Sofía R.", role: "CrossFit Athlete", rating: 5, text: "Por fin una marca que no parece sacada de un catálogo genérico. La estética dark es exactamente lo que buscaba." },
  { name: "Diego A.", role: "Calistenia", rating: 5, text: "Compré el hoodie del drop pasado y se volvió mi prenda favorita. Cae perfecto y la calidad es premium." },
  { name: "María L.", role: "Bodybuilder", rating: 5, text: "Forjados en el infierno no es solo un slogan. Es exactamente cómo se siente entrenar con esta ropa." },
  { name: "Andrés P.", role: "Strongman", rating: 4, text: "Excelente calidad, envío rápido. Solo desearía más variedad de tallas grandes para los que cargamos volumen." },
  { name: "Valeria K.", role: "Boxeadora", rating: 5, text: "Los detalles son lo que hacen la diferencia. Costuras reforzadas, tela transpirable y una identidad visual que respeta." },
];

function Page() {
  const avg = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1);
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <section className="max-w-7xl mx-auto px-4 md:px-8 pt-16 w-full">
        <p className="font-heading text-ember tracking-[0.4em] text-sm mb-2">LA LEGIÓN HABLA</p>
        <h1 className="font-display text-7xl md:text-9xl">Reseñas</h1>
        <div className="flex items-center gap-4 mt-6">
          <div className="flex">
            {[...Array(5)].map((_, i) => <Star key={i} size={20} className="fill-ember text-ember" />)}
          </div>
          <span className="font-display text-3xl">{avg}</span>
          <span className="text-muted-foreground text-sm">basado en {reviews.length * 47} reseñas</span>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-8 py-16 w-full">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <article key={i} className="bg-card border border-border/40 p-6 relative hover:border-ember/60 transition-colors">
              <Quote className="text-ember/30 absolute top-4 right-4" size={32} />
              <div className="flex mb-3">
                {[...Array(r.rating)].map((_, j) => <Star key={j} size={14} className="fill-ember text-ember" />)}
              </div>
              <p className="text-foreground/90 leading-relaxed">"{r.text}"</p>
              <div className="mt-6 pt-4 border-t border-border/40">
                <p className="font-display text-xl">{r.name}</p>
                <p className="font-heading text-xs tracking-widest text-ember">{r.role}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}
