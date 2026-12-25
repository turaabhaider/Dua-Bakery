import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Specialties from "./components/Specialties";
import Story from "./components/Story";
import Gallery from "./components/Gallery";
import FarmersMarkets from "./components/FarmersMarkets";
import ContactSection from "./components/ContactSection";
import SocialSection from "./components/SocialSection";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFF8F0] text-[#59443B]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Specialties />
        <Story />
        <Gallery />
        <FarmersMarkets />
        <ContactSection />
        <SocialSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;