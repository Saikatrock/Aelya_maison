import Button from "../ui/Button";
import { useReveal } from "../../hooks/useReveal";

export default function HomeCta() {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} className="bg-rose py-20 text-center">
      <div data-reveal className="conteneur">
        <h2 className="text-4xl sm:text-5xl">Une pièce vous plaît ?</h2>
        <p className="mx-auto mt-4 max-w-md">Envoyez-nous votre commande sur WhatsApp en quelques secondes.</p>
        <div className="mt-8"><Button to="/commander">Préparer ma commande</Button></div>
      </div>
    </section>
  );
}
