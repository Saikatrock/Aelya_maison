import { useReveal } from "../../hooks/useReveal";

const valeurs = [
  ["Le choix", "De nouvelles pièces arrivent chaque semaine."],
  ["Le prix", "Nous visons le meilleur rapport qualité/prix."],
  ["La proximité", "Un échange direct avec la boutique, sur WhatsApp ou Instagram."],
];

export default function Values() {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} className="conteneur pb-24">
      <dl className="divide-y divide-encre/15 border-y border-encre/15">
        {valeurs.map(([titre, texte]) => (
          <div key={titre} data-reveal className="grid gap-2 py-8 md:grid-cols-2">
            <dt className="font-titre text-3xl">{titre}</dt>
            <dd>{texte}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
