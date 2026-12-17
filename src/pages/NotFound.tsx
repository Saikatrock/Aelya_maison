import Button from "../components/ui/Button";

export default function NotFound() {
  return (
    <section className="conteneur py-32">
      <h1 className="mb-8 text-5xl">Cette page n'existe pas</h1>
      <Button to="/">Retour à l'accueil</Button>
    </section>
  );
}
