import { useCallback, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import LuxurySection from "./components/LuxurySection";
import Navbar from "./components/Navbar";
import OurStorySection from "./components/OurStorySection";
import PageLoader from "./components/PageLoader";
import PlanningSection from "./components/PlanningSection";
import RechargeSection from "./components/RechargeSection";
import TravelGallerySection from "./components/TravelGallerySection";
import WhyPhantomSection from "./components/WhyPhantomSection";
import useLenis from "./hook/useLenis";

function App() {
  useLenis();

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-out-cubic",
      once: true,
      offset: 60,
    });
  }, []);

  const handleLoaderFinish = useCallback(() => {
    AOS.refresh();
  }, []);

  return (
    <>
      <PageLoader onFinish={handleLoaderFinish} />
      <Navbar />
      <Hero />
      <Experience />
      <LuxurySection />
      <PlanningSection />
      <WhyPhantomSection />
      <OurStorySection />
      <RechargeSection />
      <TravelGallerySection />
      <Footer />
    </>
  );
}

export default App;
