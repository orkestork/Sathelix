import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Statement from "@/components/Statement";
import Promises from "@/components/Promises";
import Orbit from "@/components/Orbit";
import NameStory from "@/components/NameStory";
import Ritual from "@/components/Ritual";
import Manifesto from "@/components/Manifesto";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Statement />
        <Promises />
        <Orbit />
        <NameStory />
        <Ritual />
        <Manifesto />
      </main>
      <Footer />
    </>
  );
}
