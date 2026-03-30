import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Skills from "./components/Skills";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-brand-deep text-slate-200 selection:bg-brand-purple selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Skills />
      </main>
      <Footer />
    </div>
  );
}

