
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-slate-900 min-h-screen font-sans">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-900/30 via-slate-900 to-slate-900 z-0"></div>
      <div className="relative z-10">
        <Header />
        <main className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div id="home" className="pt-24">
            <Hero />
          </div>
          <div id="skills" className="pt-24">
            <Skills />
          </div>
           <div id="projects" className="pt-24">
            <Projects />
          </div>
          <div id="experience" className="pt-24">
            <Experience />
          </div>
          <div id="education" className="pt-24">
            <Education />
          </div>
           <div id="certifications" className="pt-24">
            <Certifications />
          </div>
          <div id="contact" className="pt-24">
            <Contact />
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;
