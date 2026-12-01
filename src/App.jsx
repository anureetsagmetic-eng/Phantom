import { useCallback, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import PageLoader from "./components/PageLoader";
import useLenis from "./hook/useLenis";
import ExperiencesPage from "./pages/ExperiencesPage";
import HomePage from "./pages/HomePage";

function RouteScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.scrollTo(0, 0);
    }

    const timer = setTimeout(() => {
      AOS.refreshHard();
    }, 60);

    return () => clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}

function AppContent() {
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
      <RouteScrollManager />
      <PageLoader onFinish={handleLoaderFinish} />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/experiences" element={<ExperiencesPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
