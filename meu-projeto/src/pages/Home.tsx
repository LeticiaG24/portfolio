import FeaturedProjects from "../sections/FeaturedProjects";
import Footer from "../sections/Footer";
import Hero from "../sections/Hero";
import SobreMim from "../sections/SobreMim";
import Tecnologias from "../sections/Tecnologias";

export default function Home() {
  return (
    <main>
        <Hero />
        <SobreMim />
        <Tecnologias />
        <FeaturedProjects />
        <Footer />
    </main>
  );
}