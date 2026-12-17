export type Categorie = "Ensembles" | "Hauts" | "Robes";

export interface Produit {
  id: string;
  nom: string;
  categorie: Categorie;
  image: string;
  prix?: number;
}

/** Prix affiché en dirhams marocains ; un prix absent reste à confirmer. */
export function afficherPrix(prix?: number) {
  return prix == null ? "Prix à confirmer" : new Intl.NumberFormat("fr-MA", { style: "currency", currency: "MAD", maximumFractionDigits: 0 }).format(prix);
}

/** Pour ajouter un article : déposez la photo dans public/images puis ajoutez une ligne. */
export const produits: Produit[] = [
  { id: "robe-satin-prune", nom: "Robe longue satin prune", categorie: "Robes", image: "/images/robe-satin-prune.png" },
  { id: "ensemble-bordeaux-plisse", nom: "Ensemble maille bordeaux et jupe plissée", categorie: "Ensembles", image: "/images/ensemble-bordeaux-jupe-plissee.png" },
  { id: "ensemble-prune-plisse", nom: "Ensemble pull prune et jupe plissée", categorie: "Ensembles", image: "/images/ensemble-prune-jupe-plissee.jpg" },
  { id: "ensemble-noir-plisse", nom: "Ensemble noir et jupe plissée", categorie: "Ensembles", image: "/images/ensemble-noir-jupe-plissee.jpg" },
  { id: "robe-longue-ivoire", nom: "Robe longue fluide ivoire", categorie: "Robes", image: "/images/robe-longue-ivoire.png" },
  { id: "ensemble-maille-ivoire", nom: "Ensemble pantalon en maille ivoire", categorie: "Ensembles", image: "/images/ensemble-maille-ivoire.png" },
  { id: "robe-chevrons", nom: "Robe longue à chevrons", categorie: "Robes", image: "/images/robe-chevrons-noir-ivoire.jpg" },
  { id: "ensemble-maille-beige", nom: "Ensemble maille beige", categorie: "Ensembles", image: "/images/ensemble-maille-beige.jpg" },
  { id: "pull-torsade-chocolat", nom: "Pull torsadé chocolat", categorie: "Hauts", image: "/images/pull-torsade-chocolat.jpg" },
  { id: "robe-pull-creme", nom: "Robe pull crème", categorie: "Robes", image: "/images/robe-pull-creme.jpg" },
  { id: "ensemble-rayures-rose", nom: "Ensemble rayé rose et pantalon", categorie: "Ensembles", image: "/images/ensemble-rayures-rose.jpg" },
  { id: "ensemble-rayures-chocolat", nom: "Ensemble rayé chocolat et jean", categorie: "Ensembles", image: "/images/ensemble-rayures-chocolat.jpg" },
  { id: "veste-beige-zippee", nom: "Veste zippée beige", categorie: "Hauts", image: "/images/veste-beige-zippee.jpg" },
  { id: "ensemble-cardigan-bordeaux", nom: "Ensemble cardigan et jupe bordeaux", categorie: "Ensembles", image: "/images/ensemble-cardigan-bordeaux.png" },
  { id: "manteau-long-bordeaux", nom: "Manteau long bordeaux", categorie: "Hauts", image: "/images/manteau-long-bordeaux.png" },
  { id: "ensemble-cache-coeur-rose", nom: "Ensemble cache-cœur rose", categorie: "Ensembles", image: "/images/ensemble-cache-coeur-rose.png" },
  { id: "cardigan-gris", nom: "Cardigan boutonné gris", categorie: "Hauts", image: "/images/cardigan-gris.jpg" },
  { id: "sweat-oversize-noir", nom: "Sweat oversize noir", categorie: "Hauts", image: "/images/sweat-oversize-noir.png" },
  { id: "robe-courte-ivoire", nom: "Robe courte corset ivoire", categorie: "Robes", image: "/images/robe-courte-ivoire.jpg" },
  { id: "robe-courte-noire", nom: "Robe courte corset noire", categorie: "Robes", image: "/images/robe-courte-noire.jpg" },
  { id: "ensemble-cache-coeur-blanc", nom: "Ensemble cache-cœur blanc et pantalon", categorie: "Ensembles", image: "/images/ensemble-cache-coeur-blanc.png" },
];
