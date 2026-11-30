import { useEffect } from "react";
import Navbar from "../components/common/Navbar.jsx";
import Footer from "../components/common/Footer.jsx";
import EstimateHero from "../components/estimate/EstimateHero.jsx";
import ContactInformation from "../components/estimate/ContactInformation.jsx";
import EstimateForm from "../components/estimate/EstimateForm.jsx";

export default function RequestEstimate() {
  useEffect(() => {
    document.title =
      "Request an Estimate | Davidson Well Drilling, Inc. — (706) 754-6033";
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-[#102A40]">
      <Navbar variant="overlay" />
      <main>
        <EstimateHero />

        <section className="relative bg-white py-12 sm:py-16 lg:py-20">
          <div className="home-fine-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
          <div className="relative mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <ContactInformation />
              </div>

              <div className="lg:col-span-8">
                <EstimateForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
