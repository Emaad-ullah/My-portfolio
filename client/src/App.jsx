import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import usePortfolioContent from './hooks/usePortfolioContent';
import { startButtonFill } from './buttonFill';
import Hero from './sections/Hero';
import About from './sections/About';
import Services from './sections/Services';
import TechStack from './sections/TechStack';
import Projects from './sections/Projects';
import Principles from './sections/Principles';
import Contact from './sections/Contact';

export default function App() {
  const [category, setCategory] = useState(0);
  const { projects, services } = usePortfolioContent();
  const [activeService, setActiveService] = useState(services[0].slug);
  return (
    <div id="home" onPointerDownCapture={startButtonFill} onClickCapture={startButtonFill}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero onSelectCategory={setCategory} onSelectService={setActiveService} />
        <Projects projects={projects} />
        <Services services={services} active={activeService} setActive={setActiveService} />
        <TechStack selected={category} setSelected={setCategory} />
        <About />
        <Principles />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
