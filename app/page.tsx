import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import Portfolio from "./components/Portfolio";
import Disciplines from "./components/Disciplines";
import About from "./components/About";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen bg-[#f8f7f4]">
      <Navigation />
      <main
        id="main-content"
        className="flex-1 md:ml-[220px] pt-[60px] md:pt-0 bg-[#f8f7f4]"
      >
        <Hero />
        <Portfolio />
        <Disciplines />
        <About />
        <Footer />
      </main>
    </div>
  );
}
