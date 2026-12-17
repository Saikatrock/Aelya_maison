import { useEffect, useRef, useState } from "react";
import type { VideoProduit } from "../../data/videos";

/** Video-only adaptation of the supplied infinite gallery for Maison Aelya's clips. */
export default function InfiniteVideoGallery({ videos }: { videos: VideoProduit[] }) {
  const [active, setActive] = useState<VideoProduit | null>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = galleryRef.current;
    if (!root) return;
    const media = [...root.querySelectorAll<HTMLVideoElement>("video[data-preview]")];
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement;
        if (entry.isIntersecting) void video.play().catch(() => {});
        else video.pause();
      }
    }, { root, rootMargin: "120px", threshold: 0.15 });
    media.forEach((video) => observer.observe(video));
    return () => observer.disconnect();
  }, [videos]);

  useEffect(() => {
    if (!active) return;
    const closeOnEscape = (event: KeyboardEvent) => event.key === "Escape" && setActive(null);
    window.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [active]);

  return <>
    <div ref={galleryRef} className="infinite-video-gallery" aria-label="Galerie vidéo Maison Aelya">
      {videos.map((video, index) => <article className={`infinite-video-card infinite-video-card-${index % 3}`} key={video.id}>
        <button className="infinite-video-open" type="button" onClick={() => setActive(video)} aria-label={`Lire ${video.titre}`}>
          <video data-preview muted loop playsInline preload="metadata" aria-hidden="true">
            <source src={video.source} type="video/mp4" />
          </video>
          <span className="infinite-video-index">{String(index + 1).padStart(2, "0")}</span>
          <span className="infinite-video-play" aria-hidden="true">▶</span>
        </button>
        <h3>{video.titre}</h3>
      </article>)}
    </div>
    {active && <div className="infinite-video-dialog" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setActive(null); }}>
      <div className="infinite-video-dialog-inner" role="dialog" aria-modal="true" aria-label={active.titre}>
        <button className="infinite-video-close" type="button" onClick={() => setActive(null)} aria-label="Fermer la vidéo">Fermer <span aria-hidden="true">×</span></button>
        <video controls autoPlay playsInline src={active.source}>{"Votre navigateur ne prend pas en charge la lecture vidéo."}</video>
        <h2>{active.titre}</h2>
      </div>
    </div>}
  </>;
}
