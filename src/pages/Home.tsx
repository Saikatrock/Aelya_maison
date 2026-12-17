import { useRef } from "react";
import { Link } from "react-router-dom";
import { afficherPrix, produits } from "../data/products";
import { gsap, MOUVEMENT, useGSAP } from "../lib/gsap";
import Testimonials from "../components/home/Testimonials";
import CompareReveal from "../components/home/CompareReveal";

export default function Home() {
  const root = useRef<HTMLDivElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const curtain = intro.current;
    if (!curtain) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(curtain, { display: "none" });
      return;
    }
    const media = gsap.matchMedia();
    media.add(MOUVEMENT, () => {
      const letters = curtain.querySelectorAll("[data-intro-letter]");
      const images = gsap.utils.toArray<HTMLImageElement>("[data-intro-image]", curtain);
      const counter = { value: 0 };
      const count = curtain.querySelector("[data-intro-count]");
      gsap.set(images, { autoAlpha: 0, scale: .96 });
      const timeline = gsap.timeline({
        defaults: { ease: "expo.out" },
        onComplete: () => gsap.set(curtain, { display: "none" }),
      });
      timeline
        .fromTo(letters, { yPercent: 115 }, { yPercent: 0, duration: .7, stagger: .09 }, .08)
        .add(() => {
          images.forEach((image, index) => {
            const start = .16 + index * .065;
            timeline.to(image, { autoAlpha: 1, scale: 1, duration: .045, ease: "none" }, start);
            if (index > 0) timeline.to(images[index - 1], { autoAlpha: 0, duration: .045, ease: "none" }, start);
          });
        }, 0)
        .to(counter, { value: 100, duration: 1.25, ease: "power2.out", onUpdate: () => { if (count) count.textContent = String(Math.floor(counter.value)).padStart(3, "0"); } }, .15)
        .to(curtain, { yPercent: -100, duration: .95, ease: "power2.inOut" }, 1.65)
        .from(".cutline-masthead, .cutline-home-grid, .cutline-home-end", { y: 28, autoAlpha: 0, duration: .7, stagger: .1, clearProps: "all" }, 1.85);
      curtain.dataset.timeline = "ready";
      return () => { timeline.kill(); };
    });
    return () => media.revert();
  }, { scope: root });

  const passerIntro = () => {
    if (!intro.current) return;
    gsap.set(intro.current, { display: "none" });
  };

  return (
    <div className="aelya cutline-home" ref={root}>
      <div className="aelya-intro" ref={intro} aria-label="Maison Aelya" role="presentation">
        <button className="aelya-intro-skip" type="button" onClick={passerIntro}>Passer l’introduction <span aria-hidden="true">↗</span></button>
        <div className="aelya-intro-lockup" aria-hidden="true">
          <div className="aelya-intro-word">{"AELYA".split("").map((letter, i) => <span data-intro-letter key={`${letter}-${i}`}>{letter}</span>)}</div>
          <div className="aelya-intro-images">{produits.map((produit, i) => <img data-intro-image key={produit.id} src={produit.image} alt="" loading={i === 0 ? "eager" : "lazy"} fetchPriority={i === 0 ? "high" : "low"} style={{ zIndex: i + 1 }} />)}</div>
          <span className="aelya-intro-count" data-intro-count>000</span>
        </div>
        <span className="aelya-intro-cue">Maison Aelya · Casablanca</span>
      </div>
      <section className="cutline-masthead" aria-labelledby="titre-accueil">
        <div className="cutline-word-frame"><h1 id="titre-accueil">AELYA<span>®</span></h1></div>
        <div className="cutline-rule" />
        <div className="cutline-meta">
          <strong>Maison Aelya · Casablanca</strong>
          <Link to="/collection">Découvrir la collection <span aria-hidden="true">↓</span></Link>
          <p>Des pièces choisies avec soin, pensées pour accompagner chaque instant.</p>
          <span>Maroc · 2026</span>
        </div>
      </section>
      <section className="cutline-home-grid" aria-label="Sélection de la collection">
        {produits.slice(0, 8).map((produit, index) => (
          <Link className={`cutline-look look-${index + 1}`} to="/collection" key={produit.id}>
            <span className="cutline-look-image"><img src={produit.image} alt={produit.nom} loading="lazy" /></span>
            <span className="cutline-look-caption"><strong>{produit.nom}</strong><span>{produit.categorie} · {afficherPrix(produit.prix)}</span></span>
          </Link>
        ))}
      </section>
      <section className="cutline-home-end">
        <p>Le vestiaire<br /><span>à votre image.</span></p>
        <Link to="/collection">Voir toutes les pièces <span aria-hidden="true">↗</span></Link>
      </section>
      <section className="home-new-year" aria-labelledby="home-new-year-title">
        <p className="home-preview-kicker">ÉDITION SPÉCIALE · NOUVEL AN 2027</p>
        <div className="home-new-year-content"><h2 id="home-new-year-title">Une nouvelle année,<br /><span>une allure à vous.</span></h2><p>Pour accueillir 2027, découvrez les pièces Maison Aelya qui vous accompagneront dans vos nouveaux départs.</p><Link to="/collection">Découvrir la sélection <span aria-hidden="true">↗</span></Link></div>
        <img className="home-new-year-image" src={produits[0].image} alt={produits[0].nom} loading="lazy" />
      </section>
      <section className="home-about-preview">
        <div className="home-about-copy"><p className="home-preview-kicker">NOTRE MAISON</p><h2>Une mode choisie<br />avec attention.</h2><p>Depuis Casablanca, Maison Aelya sélectionne des pièces féminines faciles à porter et les livre partout au Maroc.</p><Link to="/a-propos">Découvrir notre histoire <span aria-hidden="true">↗</span></Link></div>
        <img className="home-about-image" src="/images/atelier-maison-aelya.png" alt="Atelier Maison Aelya à Casablanca" loading="lazy" />
      </section>
      <section className="home-before-after" aria-labelledby="home-before-after-title">
        <div className="home-before-after-heading"><p className="home-preview-kicker">UN MÊME ESPRIT, DEUX ALLURES</p><h2 id="home-before-after-title">Changez de silhouette<br /><span>en un geste.</span></h2><p>Faites glisser le curseur pour découvrir deux inspirations Maison Aelya.</p></div>
        <CompareReveal
          before={{ src: "/images/comparaison-avant.png", alt: "Ensemble de nuit clair à motifs délicats" }}
          after={{ src: "/images/comparaison-apres.png", alt: "Ensemble blanc cache-cœur et pantalon fluide" }}
          labels={["Avant", "Après"]}
          defaultPosition={50}
          className="home-compare-reveal"
          aria-label="Comparer deux silhouettes Maison Aelya"
        />
      </section>
      <section className="home-categories" aria-labelledby="home-categories-title">
        <div className="home-gallery-heading"><div><p className="home-preview-kicker">LE VESTIAIRE · COLLECTIONS</p><h2 id="home-categories-title">Des silhouettes à découvrir</h2></div><Link to="/collection">Toute la collection <span aria-hidden="true">↗</span></Link></div>
        <div className="collection-showcase" aria-label="Collections Maison Aelya">
          {["Robes", "Ensembles", "Hauts"].map((categorie, index) => {
            const selection = produits.filter((item) => item.categorie === categorie).slice(0, 3);
            const produit = selection[0];
            if (!produit) return null;
            return <Link to={`/collection?categorie=${encodeURIComponent(categorie)}`} key={categorie} className={`collection-showcase-card collection-showcase-card-${index + 1}`}>
              <span className="collection-showcase-count">0{index + 1} / 03</span>
              <img src={produit.image} alt={produit.nom} loading="lazy" />
              <span className="collection-showcase-title"><span>{categorie}</span><span aria-hidden="true">↗</span></span>
              <span className="collection-showcase-items">{selection.map((item) => item.nom).join(" · ")}</span>
            </Link>;
          })}
        </div>
      </section>
      <section className="home-promises" aria-labelledby="home-promises-title">
        <p className="home-preview-kicker">L’EXPÉRIENCE AELYA</p><h2 id="home-promises-title">Une attention à chaque étape.</h2>
        <div className="home-promises-grid">
          <article><span>01</span><h3>Livraison partout au Maroc</h3><p>Recevez votre sélection où que vous soyez.</p></article>
          <article><span>02</span><h3>Des nouveautés régulières</h3><p>De nouvelles pièces à découvrir au fil des arrivages.</p></article>
          <article><span>03</span><h3>Un contact direct</h3><p>Nous vous accompagnons pour choisir votre article et préparer votre commande.</p></article>
        </div>
      </section>
      <section className="home-order-guide" aria-labelledby="home-order-title">
        <div><p className="home-preview-kicker">VOTRE COMMANDE EN 3 ÉTAPES</p><h2 id="home-order-title">Simple, de la sélection à la livraison.</h2></div>
        <ol>
          <li><span>01</span><div><h3>Choisissez votre pièce</h3><p>Parcourez la collection et notez le nom de l’article.</p></div></li>
          <li><span>02</span><div><h3>Envoyez votre demande</h3><p>Indiquez votre taille et vos coordonnées dans le formulaire.</p></div></li>
          <li><span>03</span><div><h3>Confirmez avec nous</h3><p>Nous vous répondons pour valider disponibilité et prix.</p></div></li>
        </ol>
        <Link to="/commander">Préparer ma commande <span aria-hidden="true">↗</span></Link>
      </section>
      <Testimonials />
    </div>
  );
}
