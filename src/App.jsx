import { useEffect } from "react";
import { RouterProvider, useRouter } from "./lib/router.jsx";
import { SiteHeader } from "./components/SiteHeader.jsx";
import { SiteFooter } from "./components/SiteFooter.jsx";
import Home from "./pages/Home.jsx";
import ServicesLanding from "./pages/Services.jsx";
import WaterWells from "./pages/WaterWells.jsx";
import Commercial from "./pages/Commercial.jsx";
import Pumps from "./pages/Pumps.jsx";
import HydroFracturing from "./pages/HydroFracturing.jsx";
import Geothermal from "./pages/Geothermal.jsx";
import SiteWork from "./pages/SiteWork.jsx";
import WellAbandonment from "./pages/WellAbandonment.jsx";
import Products from "./pages/Products.jsx";
import About from "./pages/About.jsx";
import Faqs from "./pages/Faqs.jsx";
import Contact from "./pages/Contact.jsx";
import Privacy from "./pages/Privacy.jsx";
import NotFound from "./pages/NotFound.jsx";

const routes = {
  "/": Home,
  "/services": ServicesLanding,
  "/services/water-wells": WaterWells,
  "/services/commercial": Commercial,
  "/services/pumps": Pumps,
  "/services/hydro-fracturing": HydroFracturing,
  "/services/geothermal": Geothermal,
  "/services/site-work": SiteWork,
  "/services/well-abandonment": WellAbandonment,
  "/products": Products,
  "/about": About,
  "/faqs": Faqs,
  "/contact": Contact,
  "/privacy": Privacy,
};

function Shell() {
  const { path } = useRouter();
  const Page = routes[path] ?? NotFound;

  useEffect(() => {
    const main = document.getElementById("main-content");
    if (main) main.focus({ preventScroll: true });
  }, [path]);

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <Page key={path} />
      </main>
      <SiteFooter />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <Shell />
    </RouterProvider>
  );
}
