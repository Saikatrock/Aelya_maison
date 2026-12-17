import { Link } from "react-router-dom";
import Logo from "../ui/Logo";
import { navigation, site } from "../../config/site";

export default function Footer() {
  return (
    <footer className="bg-pierre pb-24 pt-16 text-encre">
      <div className="conteneur grid gap-10 md:grid-cols-3">
        <div>
          <Logo className="text-4xl" />
          <p className="mt-4 max-w-xs text-pierre/70">
            Boutique en ligne basée à {site.ville}. Livraison express partout au Maroc.
          </p>
        </div>
        <ul className="grid grid-cols-2 content-start gap-3">
          {navigation.map((l) => (
            <li key={l.to}>
              <Link to={l.to} className="hover:text-rose">{l.label}</Link>
            </li>
          ))}
        </ul>
        <div className="md:text-right">
          <a href={site.instagram} target="_blank" rel="noreferrer" className="hover:text-rose">
            Instagram {site.pseudoInstagram}
          </a>
        </div>
      </div>
      <p className="conteneur mt-12 text-sm text-pierre/50">
        © {new Date().getFullYear()} {site.nom}. Tous droits réservés.
      </p>
    </footer>
  );
}
