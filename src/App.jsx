import React, { useEffect } from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import SkillsSection from './components/SkillsSection'
import ProjectsSection from './components/ProjectsSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import ErrorBoundary from './components/ErrorBoundary';
import { FiArrowUp } from 'react-icons/fi'

const App = () => {
  return (
 <div className="bg-black text-white font-['Lexend_Giga']">
      <ErrorBoundary>
        <Navbar />
        <HeroSection id="hero-sec"/>
        <AboutSection id="about"/>
        <SkillsSection id="skills"/>
        <ProjectsSection id="projects"/>
        <ContactSection id="contact"/>
        <Footer/>

        {/* Scroll to top */}
      <div className="scroll-top fixed bottom-5 right-5 bg-purple-600 hover:bg-purple-700 shadow-lg p-3 w-12 h-12 rounded-full shadow-lg cursor-pointer hover:border-2 border-white-600 duration-300 ease-in  ">
     <a href="#hero-sec">
     <FiArrowUp className="text-white text-2xl" />
     </a>
     </div>
      </ErrorBoundary>
    </div>
  );
}


export default App
