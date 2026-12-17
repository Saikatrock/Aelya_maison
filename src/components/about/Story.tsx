import { useReveal } from "../../hooks/useReveal";

export default function Story() {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} className="conteneur grid items-center gap-12 py-20 md:grid-cols-2">
      <img data-reveal className="about-story-image" src="/images/atelier-maison-aelya.png" alt="Créatrice dans un atelier lumineux de Maison Aelya, entourée de tissus et de vêtements" loading="lazy" />
      <div data-reveal>
        <h2 className="text-4xl">S'habiller bien, simplement</h2>
        <p className="mt-5">
          Maison Aelya sélectionne des pièces féminines faciles à porter, du sweat confortable à la robe de soirée.
        </p>
        <p className="mt-4">
          Tout se passe en ligne : vous choisissez, vous nous écrivez, et nous livrons partout au Maroc.
        </p>
      </div>
    </section>
  );
}
