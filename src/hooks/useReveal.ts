import { useRef } from "react";
import { gsap, MOUVEMENT, useGSAP } from "../lib/gsap";

/** Fait apparaître au défilement les éléments marqués data-reveal. */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOUVEMENT, () => {
        gsap.utils.toArray<HTMLElement>("[data-reveal]", ref.current).forEach((el) => {
          gsap.from(el, {
            y: 40,
            autoAlpha: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });
      });
    },
    { scope: ref },
  );

  return ref;
}
