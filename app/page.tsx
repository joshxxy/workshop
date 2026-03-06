import Image from "next/image";
import Hero_section from "./components/hero_section";
import Navbar from "./components/navbar";
import About from "./components/about";
import Skills from "./components/skills";
import Project from "./components/project";
import Contact from "./components/contact";
import Footer from "./components/footer";
export default function Home() {
  return (
    <><Navbar/>
    <Hero_section/>
    <About/>
    <Skills/>
    <Project/>
    <Contact/>
    <Footer/>
    </>
    



  );
}
