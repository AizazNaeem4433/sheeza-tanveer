import AboutMe from "./components/Aboutme";
import HowICanHelp from "./components/CTA";
import HeroSection from "./components/HeroSection";
import TechStackScroll from "./components/TechStackScroll";
import ProjectsPage from "./projects/page";

export default function Home() {
  return (
    <main className=" bg-black">
      <HeroSection />
        <TechStackScroll />
        <AboutMe />
        <HowICanHelp/>
        <ProjectsPage/>
    </main>
  );
}