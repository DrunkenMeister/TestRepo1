'use client';

import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  Hero, 
  About, 
  Experience, 
  ThoughtLeadership, 
  EGASPlatform, 
  JentlCaseStudy, 
  Skills, 
  Contact, 
  Footer 
} from '@/components';

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const navOpacity = useTransform(scrollY, [0, 100], [0, 1]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Navigation */}
      <motion.nav
        style={{ opacity: navOpacity }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
      >
        <div className="container-max mx-auto px-6">
          <div 
            className={`flex items-center justify-between h-16 md:h-20 transition-all duration-300 ${
              scrolled 
                ? 'bg-[var(--bg-primary)]/90 backdrop-blur-xl border-b border-[var(--border-color)]' 
                : 'bg-transparent'
            }`}
          >
            {/* Logo */}
            <motion.a
              href="#"
              onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}
              className="font-bold text-xl md:text-2xl text-gradient-neon flex items-center gap-2"
              aria-label="Go to top"
            >
              <span className="text-[var(--gold)]">YL</span>
              <span className="hidden sm:inline">Yamunan Lakshminarasimhan</span>
            </motion.a>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {[
                { label: 'About', href: '#about' },
                { label: 'Experience', href: '#experience' },
                { label: 'Writing', href: '#thought-leadership' },
                { label: 'eGAS', href: '#egas' },
                { label: 'Jentl', href: '#jentl' },
                { label: 'Skills', href: '#skills' },
                { label: 'Contact', href: '#contact' },
              ].map((item) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => { e.preventDefault(); scrollToSection(item.href.replace('#', '')); }}
                  className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--neon-green)] transition-colors relative"
                >
                  {item.label}
                  <motion.div
                    layoutId="underline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full"
                    style={{ background: 'linear-gradient(90deg, var(--neon-green), var(--gold))' }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                </motion.a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden p-2 text-[var(--text-secondary)] hover:text-[var(--neon-green)] transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Main Content */}
      <main className="flex-1 pt-16 md:pt-20">
        <Hero onScrollToAbout={() => scrollToSection('about')} />
        <About />
        <Experience />
        <ThoughtLeadership />
        <EGASPlatform />
        <JentlCaseStudy />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </>
  );
}