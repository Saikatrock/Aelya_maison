import { useReveal } from "../../hooks/useReveal";

const etapes = [
  ["Choisissez", "Repérez votre pièce dans la galerie ou sur Instagram."],
  ["Envoyez", "Transmettez votre taille et votre adresse sur WhatsApp."],
  ["Confirmez", "La boutique confirme la disponibilité, le prix et la livraison."],
];

export default function OrderSteps() {
  const ref = useReveal<HTMLOListElement>();
  return (
    <ol ref={ref} className="space-y-8">
      {etapes.map(([titre, texte], i) => (
        <li key={titre} data-reveal className="flex gap-5">
          <span className="font-titre text-5xl leading-none text-prune">{i + 1}</span>
          <div>
            <h2 className="text-2xl">{titre}</h2>
            <p>{texte}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
