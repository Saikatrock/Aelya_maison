import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { afficherPrix, produits } from "../data/products";
import type { Categorie } from "../data/products";

const filtres = ["Tout", "Ensembles", "Hauts", "Robes"] as const;

export default function Collection() {
  const [searchParams] = useSearchParams();
  const categorieDemandee = searchParams.get("categorie");
  const [filtre, setFiltre] = useState<(typeof filtres)[number]>(() => filtres.find((item) => item === categorieDemandee) ?? "Tout");
  const selection = useMemo(() => filtre === "Tout" ? produits : produits.filter((p) => p.categorie === filtre), [filtre]);

  return (
    <div className="aelya collection-page">
      <header className="collection-heading">
        <p className="collection-kicker">MAISON AELYA · CASABLANCA</p>
        <h1>La collection<span>®</span></h1>
        <div className="cutline-rule" />
        <div className="collection-intro"><p>Des pièces choisies avec soin pour composer un vestiaire féminin, libre et singulier.</p><span>{selection.length} pièces</span></div>
      </header>
      <nav className="collection-filters" aria-label="Filtrer par catégorie">
        {filtres.map((item) => <button key={item} type="button" aria-pressed={filtre === item} onClick={() => setFiltre(item)}>{item}</button>)}
      </nav>
      <section className="collection-grid" aria-label="Articles de la collection">
        {selection.map((produit, index) => (
          <article className={`collection-card card-${index + 1}`} key={produit.id}>
            <Link to={`/commander?article=${produit.id}`} className="collection-card-image" aria-label={`Commander : ${produit.nom}`}>
              <img src={produit.image} alt={produit.nom} loading="lazy" />
              <span className="collection-card-action">Commander <span aria-hidden="true">↗</span></span>
            </Link>
            <div className="collection-card-info"><div><h2>{produit.nom}</h2><p>{produit.categorie as Categorie} · {afficherPrix(produit.prix)}</p></div><Link to={`/commander?article=${produit.id}`}>Commander</Link></div>
          </article>
        ))}
      </section>
      {selection.length === 0 && <p className="collection-empty">De nouvelles pièces arrivent bientôt.</p>}
    </div>
  );
}
