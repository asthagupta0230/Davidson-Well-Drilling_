import { useEffect } from "react";
import Hero from "../components/home/Hero/Hero.jsx";
import TrustStrip from "../components/home/TrustStrip/TrustStrip.jsx";
import Introduction from "../components/home/Introduction/Introduction.jsx";
import ServicesShowcase from "../components/home/ServicesShowcase/ServicesShowcase.jsx";
import Process from "../components/home/Process/Process.jsx";
import WorkPreview from "../components/home/WorkPreview/WorkPreview.jsx";
import FAQPreview from "../components/home/FAQPreview/FAQPreview.jsx";
import FinalCTA from "../components/home/FinalCTA/FinalCTA.jsx";
import Footer from "../components/common/Footer.jsx";

export default function Home() {
  useEffect(() => {
    document.title =
      "Davidson Well Drilling, Inc. | Water Well & Geothermal Solutions Since 1973";
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-[#102A40]">
      <main>
        <Hero />
        <TrustStrip />
        <Introduction />
        <ServicesShowcase />
        <Process />
        <WorkPreview />
        <FAQPreview />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
