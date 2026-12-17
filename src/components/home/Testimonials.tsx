const avis = [
  { texte: "J’ai trouvé une pièce dans laquelle je me sens bien, et l’équipe m’a aidée à choisir ma taille.", nom: "Exemple cliente 01", initiales: "01", note: 5 },
  { texte: "La commande était simple à préparer et les réponses à mes questions étaient claires.", nom: "Exemple cliente 02", initiales: "02", note: 5 },
  { texte: "Une jolie sélection et un échange agréable du début à la fin.", nom: "Exemple cliente 03", initiales: "03", note: 5 },
  { texte: "J’ai apprécié le conseil personnalisé avant de confirmer ma commande.", nom: "Exemple cliente 04", initiales: "04", note: 5 },
  { texte: "La pièce reçue correspondait à ce que je cherchais. Je reviendrai voir les nouveautés.", nom: "Exemple cliente 05", initiales: "05", note: 5 },
  { texte: "Une expérience d’achat fluide et une équipe disponible pour m’accompagner.", nom: "Exemple cliente 06", initiales: "06", note: 5 },
];

export default function Testimonials() {
  return (
    <section className="home-testimonials" aria-labelledby="home-testimonials-title">
      <header className="home-testimonials-heading">
        <p className="home-preview-kicker">VOS MOTS, NOTRE INSPIRATION</p>
        <h2 id="home-testimonials-title">Elles racontent leur expérience.</h2>
        <p className="home-testimonials-note">Avis de démonstration — à remplacer par les retours réels de vos clientes avant publication.</p>
      </header>
      <div className="home-testimonials-columns">
        {[0, 1, 2].map((colonne) => {
          const items = avis.filter((_, index) => index % 3 === colonne);
          return <div className={`home-testimonials-column testimonials-column-${colonne + 1}`} key={colonne}>
            <div className="home-testimonials-track">
              {[...items, ...items].map((item, index) => <article className="home-testimonial-card" key={`${item.initiales}-${index}`}>
                <div className="home-testimonial-stars" aria-label={`${item.note} étoiles`}>★★★★★</div>
                <p>« {item.texte} »</p>
                <div className="home-testimonial-author"><span aria-hidden="true">{item.initiales}</span><strong>{item.nom}</strong></div>
              </article>)}
            </div>
          </div>;
        })}
      </div>
      <div className="home-testimonials-mobile">
        {avis.map((item) => <article className="home-testimonial-card" key={item.initiales}>
          <div className="home-testimonial-stars" aria-label={`${item.note} étoiles`}>★★★★★</div>
          <p>« {item.texte} »</p>
          <div className="home-testimonial-author"><span aria-hidden="true">{item.initiales}</span><strong>{item.nom}</strong></div>
        </article>)}
      </div>
    </section>
  );
}
