import ParticleBackground from './components/ui/ParticleBackground';
import Hero from './components/sections/Hero';
import Journey from './components/sections/Journey';
import Experience from './components/sections/Experience';
import TechStack from './components/sections/TechStack';
import Projects from './components/sections/Projects';
import Achievements from './components/sections/Achievements';
import Services from './components/sections/Services';
import Companies from './components/sections/Companies';
import Contact from './components/sections/Contact';

export default function Home() {
  return (
    <main>
      <ParticleBackground />
      <Hero />
      <Projects />
      <Journey />
      <Services />
      <Experience />
      <TechStack />
      {/* <Achievements /> */}
      <Companies />
      <Contact />
    </main>
  );
}
