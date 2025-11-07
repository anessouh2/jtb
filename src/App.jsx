import './App.css'
import Home from './components/home'
import Faq from  './components/faq'
import Inscription from './components/inscription'
import Teaser from './components/teaser'
import Contact from './components/contact'
import { useEffect } from 'react'

function App() {
  useEffect(() => {
    // Scroll-triggered animations using Intersection Observer
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.animationPlayState = 'running';
          entry.target.style.opacity = '1';
        }
      });
    }, observerOptions);

    // Observe all sections
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
      observer.observe(section);
    });

    return () => {
      sections.forEach(section => observer.unobserve(section));
    };
  }, []);
  
  return (
    <section className='web-site'>
      <Home/>
      <Faq/>
      <Inscription/>
      <Teaser/>
      <Contact/>
    </section>
  )
}
 
export default App
