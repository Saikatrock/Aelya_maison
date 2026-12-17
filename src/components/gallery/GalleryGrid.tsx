import { useRef } from "react";
import { gsap, MOUVEMENT, ScrollTrigger, useGSAP } from "../../lib/gsap";
import type { Produit } from "../../data/products";
import ProductCard from "../ui/ProductCard";

interface Props {
  liste: Produit[];
  onAgrandir: (p: Produit) => void;
}

export default function GalleryGrid({ liste, onAgrandir }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOUVEMENT, () => {
        gsap.from("[data-item]", { y: 30, autoAlpha: 0, duration: 0.6, stagger: 0.1 });
      });
      ScrollTrigger.refresh();
    },
    { scope: ref, dependencies: [liste], revertOnUpdate: true },
  );

  return (
    <div ref={ref} className="mt-10 grid gap-10 sm:grid-cols-2">
      {liste.map((p) => (
        <div key={p.id} data-item>
          <ProductCard produit={p} onAgrandir={onAgrandir} />
        </div>
      ))}
    </div>
  );
}
