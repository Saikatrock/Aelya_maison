import { useRef } from "react";
import { gsap, MOUVEMENT, useGSAP } from "../../lib/gsap";
import Button from "../ui/Button";

export default function HomeHero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOUVEMENT, () => {
        gsap
          .timeline({ defaults: { ease: "power4.out" } })
          .from("[data-mot]", { yPercent: 110, duration: 1.2 })
          .from("[data-script]", { clipPath: "inset(-20% 100% -20% 0)", duration: 1.1, ease: "power2.inOut" }, "-=0.5")
          .from("[data-texte]", { autoAlpha: 0, y: 24, duration: 0.8, stagger: 0.1 }, "-=0.6");

        gsap.utils.toArray<HTMLElement>("[data-parallaxe]").forEach((el) => {
          gsap.to(el, {
            y: Number(el.dataset.parallaxe),
            ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
          });
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="overflow-hidden">
      <div className="conteneur grid items-center gap-12 py-12 lg:min-h-[calc(100vh-5rem)] lg:grid-cols-2">
        <div>
          <h1 className="leading-none" aria-label="Maison Aelya">
            <span className="block overflow-hidden pr-2">
              <span data-mot className="block text-[clamp(4.5rem,13vw,9.5rem)]">AELYA</span>
            </span>
            <span data-script className="-mt-[0.45em] block pl-[1.4em] font-script text-[clamp(3.5rem,10vw,7rem)] font-normal text-prune">
              Maison
            </span>
          </h1>
          <p data-texte className="mt-4 max-w-md text-lg">
            Le prêt-à-porter féminin choisi à Casablanca, livré partout au Maroc.
          </p>
          <div data-texte className="mt-8 flex flex-wrap gap-4">
            <Button to="/galerie">Voir la galerie</Button>
            <Button to="/commander" variante="contour">Commander</Button>
          </div>
        </div>

        <div className="grid min-h-64 place-items-center border-y border-encre/20" aria-hidden="true"><span className="font-script text-8xl text-prune">Maison Aelya</span></div>
      </div>
    </section>
  );
}
