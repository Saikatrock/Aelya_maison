import { useRef } from "react";
import { gsap, MOUVEMENT, useGSAP } from "../../lib/gsap";
import { produits } from "../../data/products";
import ProductCard from "../ui/ProductCard";

/** Sur grand écran, le défilement vertical fait glisser la collection à l'horizontale. */
export default function Lookbook() {
  const section = useRef<HTMLElement>(null);
  const piste = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(`${MOUVEMENT} and (min-width: 1024px) and (min-height: 650px)`, () => {
        const el = piste.current!;
        const distance = () => Math.max(0, el.scrollWidth - el.parentElement!.clientWidth);
        gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top 80px",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      });
    },
    { scope: section },
  );

  return (
    <section ref={section} className="overflow-hidden py-16">
      <div className="conteneur">
        <h2 className="text-4xl sm:text-5xl">La sélection du moment</h2>
        <div className="mt-10">
          <div ref={piste} className="grid gap-8 sm:grid-cols-2 lg:motion-safe:flex">
            {produits.map((p) => (
              <div key={p.id} className="lg:motion-safe:w-[30rem] lg:motion-safe:shrink-0">
                <ProductCard produit={p} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
