import Experience from "../components/Experience";
import Hero from "../components/Hero";
import LuxurySection from "../components/LuxurySection";
import OurStorySection from "../components/OurStorySection";
import PlanningSection from "../components/PlanningSection";
import RechargeSection from "../components/RechargeSection";
import TravelGallerySection from "../components/TravelGallerySection";
import WhyPhantomSection from "../components/WhyPhantomSection";

function HomePage() {
    return (
        <>
            <Hero />
            <Experience />
            <LuxurySection />
            <PlanningSection />
            <WhyPhantomSection />
            <OurStorySection />
            <RechargeSection ctaHref="#contact" />
            <TravelGallerySection />
        </>
    );
}

export default HomePage;
