import { useRef, type ReactNode } from "react";
import { gsap, MOUVEMENT, useGSAP } from "../../lib/gsap";

interface Props {
  titre: string;
  children: ReactNode;
  fond?: string;
}

/** Base commune des héros des pages intérieures. */
export default function PageHero({ titre, children, fond = "bg-rose" }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOUVEMENT, () => {
        gsap.from("[data-hero]", { y: 50, autoAlpha: 0, duration: 1, stagger: 0.15, ease: "power3.out" });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className={`${fond} py-20 sm:py-28`}>
      <div className="conteneur">
        <h1 data-hero className="text-5xl sm:text-7xl">{titre}</h1>
        <p data-hero className="mt-6 max-w-xl text-lg">{children}</p>
      </div>
    </section>
  );
}
