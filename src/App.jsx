import "./styles/styles.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Ticker from "./components/Ticker";
import About from "./components/About";
import Services from "./components/Services";
import Resume from "./components/Resume";
import Portfolio from "./components/Portfolio";
import CTABand from "./components/CTABand";
import FAQ from "./components/FAQ";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import { Footer, BackToTop } from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <BackToTop />
      <main>
        <Hero />
        <Ticker />
        <About />
        <Services />
        <Resume />
        <Portfolio />
        <CTABand />
        <FAQ />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}