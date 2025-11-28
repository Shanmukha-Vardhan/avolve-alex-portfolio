import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

import FloatingCTA from './components/FloatingCTA';

function App() {
  return (
    <div className="app">
      <div className="noise-overlay"></div>
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <FloatingCTA />
    </div>
  );
}

export default App;
