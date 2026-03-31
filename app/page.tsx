import FadeObserver from "@/app/components/FadeObserver";
import Nav from "@/app/components/Nav";
import Hero from "@/app/components/Hero";
import Projects from "@/app/components/Projects";
import TechStack from "@/app/components/TechStack";
import Education from "@/app/components/Education";
import Courses from "@/app/components/Courses";
import Footer from "@/app/components/Footer";

export default function Page() {
  return (
    <>
      <FadeObserver />
      <Nav />
      <Hero />
      <Projects />
      <TechStack />
      <Education />
      <Courses />
      <Footer />
    </>
  );
}
