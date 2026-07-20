import Hero from "./sections/Hero";
import Stats from "./sections/Stats";
import Features from "./sections/Features";
import PopularSkills from "./sections/PopularSkills";
import HowItWorks from "./sections/HowItWorks";
import CTA from "./sections/CTA";

function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Features />
      <PopularSkills />
      <HowItWorks />
      <CTA />
    </>
  );
}

export default Home;