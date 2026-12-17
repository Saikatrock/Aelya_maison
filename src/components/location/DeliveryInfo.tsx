import Button from "../ui/Button";
import { useReveal } from "../../hooks/useReveal";

export default function DeliveryInfo() {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} className="conteneur grid gap-10 pb-24 md:grid-cols-2">
      <div data-reveal>
        <h2 className="text-3xl">Une boutique en ligne</h2>
        <p className="mt-3">Les commandes se font à distance. La carte indique notre ville, pas un magasin ouvert au public.</p>
      </div>
      <div data-reveal>
        <h2 className="text-3xl">Livraison au Maroc</h2>
        <p className="mb-6 mt-3">Livraison express partout au Maroc. Les délais et les frais sont confirmés à la commande.</p>
        <Button to="/commander">Commander</Button>
      </div>
    </section>
  );
}
