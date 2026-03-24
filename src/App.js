import React, { useEffect } from 'react';
import './styles/App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import ProjectsSlider from './components/ProjectsSlider';
import Advantages from './components/Advantages';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

function App() {
  // Эффект для анимации появления элементов при скролле
  useEffect(() => {
    const fadeElements = document.querySelectorAll('.fade-up');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    
    fadeElements.forEach((el) => observer.observe(el));
    
    return () => {
      fadeElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  // Эффект для мобильного меню
  useEffect(() => {
    const menuToggle = document.getElementById('menuToggle');
    if (menuToggle) {
      const handleClick = () => {
        const navLinks = document.querySelector('.nav-links');
        if (navLinks) {
          navLinks.classList.toggle('show');
        }
      };
      menuToggle.addEventListener('click', handleClick);
      return () => menuToggle.removeEventListener('click', handleClick);
    }
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <ProjectsSlider />
        <Advantages />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}

export default App;