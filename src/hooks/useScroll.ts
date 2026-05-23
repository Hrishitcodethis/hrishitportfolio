import { useState, useEffect } from 'react';

export function useScroll(threshold = 20) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      // Background navbar toggle threshold
      setScrolled(window.scrollY > threshold);

      // Scroll Spy highlight tracking logic
      const sections = document.querySelectorAll('section[id]');
      let currentSection = '';
      
      sections.forEach(sec => {
        const secTop = (sec as HTMLElement).offsetTop - 150;
        const secHeight = sec.clientHeight;
        if (window.scrollY >= secTop && window.scrollY < secTop + secHeight) {
          currentSection = sec.getAttribute('id') || '';
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    // Trigger initially
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  return { scrolled, activeSection };
}
