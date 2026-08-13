import React from 'react';
import NavBar from './NavBar';
import About from './About';
import Skills from './Skills';
import Work from './Work';
import Studies from './Studies';
import Contact from './Contact';
import './index.css';

export default function App() {
  return (
    <div style={{ backgroundColor: '#0f172a', color: '#f8fafc', margin: 0, padding: 0 }}>
      <NavBar />
      <main style={{ fontFamily: "'Inter', sans-serif" }}>
        {/* Home / About Section */}
        <About />
        
        {/* Technical Skills Section */}
        <Skills />

        {/* Work Experience Section */}
        <Work />

        {/* Education & Studies Section */}
        <Studies />

        {/* Get in Touch Section */}
        <Contact />

      </main>
    </div>
  );
}
