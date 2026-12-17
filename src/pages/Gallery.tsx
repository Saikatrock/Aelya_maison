import GalleryHero from "../components/gallery/GalleryHero";
import InfiniteVideoGallery from "../components/gallery/InfiniteVideoGallery";
import { videosProduits } from "../data/videos";

export default function Gallery() {
  return (
    <>
      <GalleryHero />
      <section id="videos" className="video-gallery-section">
        <div className="conteneur">
          <p className="home-preview-kicker">EN MOUVEMENT</p>
          <h2 className="video-gallery-title">La collection en vidéo</h2>
          <p className="video-gallery-intro">Découvrez les pièces Maison Aelya en mouvement. Lancez la lecture de la vidéo qui vous intéresse.</p>
          <InfiniteVideoGallery videos={videosProduits} />
        </div>
      </section>
    </>
  );
}
