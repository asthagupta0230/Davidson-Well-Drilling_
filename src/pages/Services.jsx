import { useEffect } from "react";
import Navbar from "../components/common/Navbar.jsx";
import Footer from "../components/common/Footer.jsx";
import ServicesHero from "../components/services/ServicesHero.jsx";
import ServiceStory from "../components/services/ServiceStory.jsx";
import ServiceCTA from "../components/services/ServiceCTA.jsx";
import DepthRail from "../components/services/DepthRail.jsx";
import { detailedServices} from "../data/services.js";
import { serviceChapters } from "../data/serviceStories.js";

export default function Services() {
  useEffect(() => {
    document.title =
      "Services | Davidson Well Drilling, Inc. — Water Wells, Pumps & Geothermal";
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-[#15334e]">
      <Navbar variant="overlay" />
      <main>
        <ServicesHero />
        <DepthRail chapters={serviceChapters} />
        {detailedServices.map((service) => (
          <ServiceStory key={service.id} service={service} />
        ))}
        <ServiceCTA />
      </main>
      <Footer />
    </div>
  );
}
