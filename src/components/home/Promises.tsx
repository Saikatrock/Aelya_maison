import { useReveal } from "../../hooks/useReveal";

const promesses = [
  { titre: "Livraison express", texte: "Votre commande voyage partout au Maroc." },
  { titre: "Nouveautés chaque semaine", texte: "Un nouvel arrivage à découvrir toutes les semaines." },
  { titre: "Qualité au juste prix", texte: "Le meilleur rapport qualité/prix est notre priorité." },
];

export default function Promises() {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} className="bg-prune py-16 text-pierre">
      <div className="conteneur grid gap-10 md:grid-cols-3">
        {promesses.map((p) => (
          <div key={p.titre} data-reveal>
            <h2 className="text-3xl">{p.titre}</h2>
            <p className="mt-2 text-pierre/80">{p.texte}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
