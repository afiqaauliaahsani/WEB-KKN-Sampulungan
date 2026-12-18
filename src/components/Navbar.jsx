import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Home, Briefcase, Map, Users, BookOpen } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = ['hero', 'proker', 'timeline', 'squad', 'guestbook'];
      let current = 'hero'; // default

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          // if the top of the element is above the middle of the viewport and its bottom is below
          if (rect.top <= 300 && rect.bottom >= 300) {
            current = section;
            break; // found the section currently in view
          }
        }
      }
      
      if (current) {
        setActiveSection(current);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // trigger once on mount
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Beranda', href: '#hero', icon: Home },
    { name: 'Proker', href: '#proker', icon: Briefcase },
    { name: 'Perjalanan', href: '#timeline', icon: Map },
    { name: 'Tim', href: '#squad', icon: Users },
    { name: 'Pesan', href: '#guestbook', icon: BookOpen },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-kkn-bg border-b border-black/5 shadow-sm ${
          scrolled ? 'py-3' : 'py-4'
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          <a href="#" className="text-xl font-bold flex items-center gap-3 text-kkn-text">
            <img src="/logo.png" alt="Logo KKN Sampulungan" className="w-12 h-12 object-contain" />
            <div className="flex flex-col">
              <span className="font-serif text-lg leading-tight">KKN-PMM</span>
              <span className="font-sans text-sm font-semibold leading-none tracking-wider text-kkn-primary">Sampulungan</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-semibold transition-colors relative py-1 group ${
                    isActive 
                      ? 'text-kkn-primary' 
                      : 'text-slate-600 hover:text-kkn-primary'
                  }`}
                >
                  {link.name}
                  
                  {isActive && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-kkn-accent"
                      initial={false}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  
                  {!isActive && (
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 bg-kkn-accent/50 group-hover:w-full"></span>
                  )}
                </a>
              );
            })}
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-kkn-text"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-kkn-bg flex flex-col p-6"
          >
            <div className="flex justify-end mb-8">
              <button onClick={() => setMobileMenuOpen(false)} className="text-kkn-text p-2 bg-white rounded-full shadow-md">
                <X size={24} />
              </button>
            </div>
            <div className="flex flex-col gap-6 items-center justify-center flex-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-4 text-2xl font-bold transition-colors font-serif ${
                    activeSection === link.href.substring(1) 
                      ? 'text-kkn-primary' 
                      : 'text-kkn-text hover:text-kkn-primary'
                  }`}
                >
                  <link.icon size={28} />
                  {link.name}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
