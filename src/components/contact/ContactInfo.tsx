import { site } from "../../config/site";
import { lienWhatsApp, whatsappConfigure } from "../../lib/whatsapp";
import { useReveal } from "../../hooks/useReveal";

export default function ContactInfo() {
  const ref = useReveal<HTMLDivElement>();
  const liens = [
    { nom: "Instagram", valeur: site.pseudoInstagram, href: site.instagram },
    ...(whatsappConfigure ? [{ nom: "WhatsApp", valeur: `+${site.whatsapp}`, href: lienWhatsApp("Bonjour Maison Aelya !") }] : []),
    ...(site.email ? [{ nom: "E-mail", valeur: site.email, href: `mailto:${site.email}` }] : []),
  ];

  return (
    <div ref={ref} className="space-y-8">
      {liens.map((l) => (
        <div key={l.nom} data-reveal>
          <h2 className="text-3xl">{l.nom}</h2>
          <a href={l.href} target="_blank" rel="noreferrer" className="border-b border-prune text-prune">{l.valeur}</a>
        </div>
      ))}
      <div data-reveal>
        <h2 className="text-3xl">Ville</h2>
        <p>{site.ville}, Maroc</p>
      </div>
    </div>
  );
}
