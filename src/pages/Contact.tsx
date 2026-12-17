import ContactHero from "../components/contact/ContactHero";
import ContactInfo from "../components/contact/ContactInfo";
import ContactForm from "../components/contact/ContactForm";

export default function Contact() {
  return (
    <>
      <ContactHero />
      <div className="conteneur grid gap-16 py-20 md:grid-cols-2">
        <ContactInfo />
        <ContactForm />
      </div>
    </>
  );
}
