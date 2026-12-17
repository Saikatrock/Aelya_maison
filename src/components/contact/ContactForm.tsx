import type { FormEvent } from "react";
import { lienWhatsApp, whatsappConfigure } from "../../lib/whatsapp";

export default function ContactForm() {
  function envoyer(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    window.open(lienWhatsApp(`Bonjour, je suis ${d.get("nom")}.\n${d.get("message")}`), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={envoyer} className="space-y-6">
      <label className="block">Votre nom
        <input name="nom" required autoComplete="name" className="champ" />
      </label>
      <label className="block">Votre message
        <textarea name="message" required rows={5} className="champ" />
      </label>
      <button disabled={!whatsappConfigure} className="rounded-full bg-prune px-8 py-3 text-pierre transition-colors enabled:hover:bg-encre disabled:cursor-not-allowed disabled:opacity-50">
        Envoyer sur WhatsApp
      </button>
      {!whatsappConfigure && <p role="status" className="text-sm text-prune">Le numéro WhatsApp n'est pas encore configuré.</p>}
    </form>
  );
}
