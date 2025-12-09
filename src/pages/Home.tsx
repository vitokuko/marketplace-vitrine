import Navbare from "../components/Navbare/Navbar";
import CarouselSection from "../components/sections/CarouselSection";
import ModulesSection from "../components/sections/ModulesSection";
import FeaturesSection from "../components/sections/FeaturesSection";
import PricingSection from "../components/sections/PricingSection";
import HeroSection from "../components/sections/HeroSection";


export default function Home() {
  return (
    <div>
      <Navbare />
      <div id="accueil">
        <CarouselSection />
      </div>
      <div id="modules">
        <ModulesSection />
      </div>
      <div id="features">
        <FeaturesSection />
      </div>
      <div id="pricing">
        <PricingSection />
      </div>
      <div>
        <HeroSection />
      </div>
    </div>
  );
}
