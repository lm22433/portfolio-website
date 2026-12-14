import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import { getGitInfo } from "@/utils/gitInfo";

export default function Home() {
  const { branch, hash } = getGitInfo();
  return (
    <div className="min-h-screen pb-7">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer branch={branch} hash={hash} />
    </div>
  );
}
