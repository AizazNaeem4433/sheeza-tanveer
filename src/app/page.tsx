import AboutMe from "./components/Aboutme";
import HowICanHelp from "./components/CTA";
import HeroSection from "./components/HeroSection";
import TechStackScroll from "./components/TechStackScroll";

export default function Home() {
  return (
    <main className=" bg-black">
      <HeroSection />
        <TechStackScroll />
        <AboutMe />
        <HowICanHelp/>
    </main>
  );
}