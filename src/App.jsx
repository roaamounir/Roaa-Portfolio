import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./App.css"; // لو عندك global styles

import Navbar from "./components/Navbar/Navbar";
import Hero from "./sections/Hero/Hero";
import Skills from "./sections/Skills/Skills";
import Projects from "./sections/Projects/Projects";
import Experience from "./sections/Experience/Experience";
import Footer from "./sections/Footer/Footer";

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // مدة الأنيميشن
      once: false, // لو true بيشتغل مرة واحدة بس
      offset: 120, // المسافة قبل ما يبدأ الأنيميشن
      easing: "ease-in-out", // نوع الحركة
    });
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <Skills />
      <Projects />
      <Experience />
      <Footer />
    </>
  );
}

export default App;
