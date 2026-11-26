import Experience from "./components/Experience";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import useLenis from "./hook/useLenis";
import FeatureCard from "./components/FeatureCard";

function App() {
  useLenis();
  return (
    <>
      <Navbar />
      <Hero />
      <Experience />
      <FeatureCard
        title="Exquisite Locations"
        description="Only the most inspiring settings."
      />
    </>
  );
}

export default App;