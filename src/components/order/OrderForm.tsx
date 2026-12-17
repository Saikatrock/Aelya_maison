import type { FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { afficherPrix, produits } from "../../data/products";
import { lienWhatsApp, whatsappConfigure } from "../../lib/whatsapp";

export default function OrderForm() {
  const [params] = useSearchParams();

  function envoyer(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const message = [
      "Bonjour Maison Aelya, je souhaite commander :",
      `Article : ${produits.find((p) => p.id === d.get("article"))?.nom ?? "Autre article vu sur Instagram"}`,
      `Prix : ${afficherPrix(produits.find((p) => p.id === d.get("article"))?.prix)}`,
      `Taille : ${d.get("taille")}`,
      `Couleur : ${d.get("couleur") || "comme sur la photo"}`,
      `Quantité : ${d.get("quantite")}`,
      "",
      `Nom : ${d.get("nom")}`,
      `Ville : ${d.get("ville")}`,
      `Adresse : ${d.get("adresse")}`,
    ].join("\n");
    window.open(lienWhatsApp(message), "_blank", "noopener,noreferrer");
  }

  const choix = params.get("article") ?? "";
  const produitChoisi = produits.find((p) => p.id === choix);

  return (
    <form onSubmit={envoyer} className="grid gap-6 sm:grid-cols-2">
      <label className="sm:col-span-2">Article
        <select name="article" required defaultValue={choix} className="champ">
          <option value="" disabled>Choisissez un article</option>
          {produits.map((p) => <option key={p.id} value={p.id}>{p.nom} — {afficherPrix(p.prix)}</option>)}
          <option value="autre">Autre article vu sur Instagram</option>
        </select>
      </label>
      {produitChoisi && <div className="order-product-preview sm:col-span-2"><img src={produitChoisi.image} alt={produitChoisi.nom} /><strong>{produitChoisi.nom}</strong><span>{afficherPrix(produitChoisi.prix)}</span></div>}
      <label>Taille
        <select name="taille" required defaultValue="" className="champ">
          <option value="" disabled>Choisissez</option>
          {["S", "M", "L", "XL", "Je ne sais pas"].map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
      <label>Quantité
        <input name="quantite" type="number" min={1} max={20} defaultValue={1} required className="champ" />
      </label>
      <label className="sm:col-span-2">Couleur (facultatif)
        <input name="couleur" className="champ" />
      </label>
      <label>Nom complet
        <input name="nom" required autoComplete="name" className="champ" />
      </label>
      <label>Ville
        <input name="ville" required autoComplete="address-level2" className="champ" />
      </label>
      <label className="sm:col-span-2">Adresse de livraison
        <input name="adresse" required autoComplete="street-address" className="champ" />
      </label>
      <div className="sm:col-span-2">
        <button disabled={!whatsappConfigure} className="rounded-full bg-prune px-8 py-3 font-semibold text-pierre shadow-sm transition-colors enabled:hover:bg-encre disabled:cursor-not-allowed disabled:opacity-100">
          Envoyer sur WhatsApp
        </button>
        {!whatsappConfigure && (
          <p role="status" className="mt-3 text-sm text-prune">
            Le numéro WhatsApp n'est pas encore configuré. Écrivez-nous sur Instagram en attendant.
          </p>
        )}
      </div>
    </form>
  );
}
