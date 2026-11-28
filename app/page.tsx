import Masthead from "@/components/Masthead";
import Results from "@/components/Results";
import Notes from "@/components/Notes";
import Experience from "@/components/Experience";
import Earlier from "@/components/Earlier";
import Contact from "@/components/Contact";
import Side from "@/components/Side";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="wrap" id="top">
      <Masthead />
      <div className="columns">
        <main>
          <Results />
          <Notes />
          <Experience />
          <Earlier />
          <Contact />
        </main>
        <Side />
      </div>
      <Footer />
    </div>
  );
}
