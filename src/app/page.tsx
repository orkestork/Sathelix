import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import KeyFacts from "@/components/KeyFacts";
import Orbit from "@/components/Orbit";
import Ritual from "@/components/Ritual";
import Promises from "@/components/Promises";
import Shop from "@/components/Shop";
import Statement from "@/components/Statement";
import NameStory from "@/components/NameStory";
import Manifesto from "@/components/Manifesto";
import Help from "@/components/Help";
import Footer from "@/components/Footer";

// Orden: producto y compra primero → datos para decidir → tienda → historia de marca → ayuda
export default function Home() {
  return (
    <>
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>
      <Nav />
      <main id="contenido">
        <Hero />
        <KeyFacts />
        <Orbit />
        <Ritual />
        <Promises />
        <Shop />
        <Statement />
        <NameStory />
        <Manifesto />
        <Help />
      </main>
      <Footer />
    </>
  );
}
