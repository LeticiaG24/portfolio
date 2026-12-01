import Certificados from "../sections/Certificados";
import FeaturedProjects from "../sections/FeaturedProjects";
import Hero from "../sections/Hero";
import SobreMim from "../sections/SobreMim";
import Tecnologias from "../sections/Tecnologias";
import NavigationMenu from "../sections/NavigationMenu";

export default function Home() {
  return (
    <main>
        <NavigationMenu />
        <Hero />
        <div id="sobre-mim"><SobreMim /></div>
        <div id="tecnologias"><Tecnologias /></div>
        <div id="projetos"><FeaturedProjects /></div>
        <div id="certificados"><Certificados /></div>
    </main>
  );
}