import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WorkBento from "@/components/WorkBento";
import Experience from "@/components/Experience";
import MlArchive from "@/components/MlArchive";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#09090B] text-[#FAFAFA]">
      <Navbar />
      <main>
        <Hero />
        <WorkBento />
        <Experience />
        <MlArchive />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
