import { Link } from "react-router-dom";
import { afficherPrix, type Produit } from "../../data/products";

interface Props {
  produit: Produit;
  onAgrandir?: (p: Produit) => void;
}

export default function ProductCard({ produit, onAgrandir }: Props) {
  const apercu = <div className="product-card-art"><img src={produit.image} alt={produit.nom} loading="lazy" /><span>{produit.categorie}</span></div>;

  return (
    <article className="group">
      {onAgrandir ? (
        <button type="button" onClick={() => onAgrandir(produit)} className="block w-full cursor-zoom-in overflow-hidden" aria-label={`Agrandir : ${produit.nom}`}>
          {apercu}
        </button>
      ) : (
        <div className="overflow-hidden">{apercu}</div>
      )}
      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
        <div><h3 className="text-2xl">{produit.nom}</h3><p className="mt-1 text-sm text-moka">{afficherPrix(produit.prix)}</p></div>
        <Link to={`/commander?article=${produit.id}`} className="border-b border-prune text-prune">
          Commander
        </Link>
      </div>
    </article>
  );
}
