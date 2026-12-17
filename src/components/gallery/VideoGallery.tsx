import type { VideoProduit } from "../../data/videos";

export default function VideoGallery({ videos }: { videos: VideoProduit[] }) {
  return (
    <div className="video-gallery-grid">
      {videos.map((video, index) => (
        <article className="video-gallery-card" key={video.id}>
          <video controls playsInline preload="none" aria-label={video.titre}>
            <source src={video.source} type="video/mp4" />
            Votre navigateur ne prend pas en charge la lecture vidéo.
          </video>
          <div><span>{String(index + 1).padStart(2, "0")}</span><h3>{video.titre}</h3></div>
        </article>
      ))}
    </div>
  );
}
