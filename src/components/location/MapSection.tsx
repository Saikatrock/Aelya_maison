import { useReveal } from "../../hooks/useReveal";
import { site } from "../../config/site";

export default function MapSection() {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} className="conteneur py-20">
      <div data-reveal>
        <iframe
          title={`Carte de ${site.ville}`}
          src={`https://www.google.com/maps?q=${encodeURIComponent(site.ville + ", Maroc")}&hl=fr&z=11&output=embed`}
          loading="lazy"
          className="h-[28rem] w-full border-0"
        />
      </div>
    </section>
  );
}
