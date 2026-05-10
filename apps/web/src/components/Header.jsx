
import React, { useState, useEffect } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext.jsx';

function Header() {
  const { language, toggleLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.nav.about, href: '#about' },
    { name: t.nav.services, href: '#services' },
    { name: t.nav.portfolio, href: '#portfolio' },
    { name: t.nav.contact, href: '#contact' }
  ];

  const scrollToSection = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'glass-panel py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex items-center justify-between">
          <a
            href="#hero"
            onClick={(e) => scrollToSection(e, '#hero')}
            className={`text-xl md:text-2xl font-bold tracking-tight transition-colors duration-300 ${isScrolled ? 'text-primary' : 'text-white'}`}
          >
            WAHYU<span className="text-accent">.</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className={`font-medium text-sm tracking-wide transition-colors duration-200 hover:text-accent ${isScrolled ? 'text-foreground/80' : 'text-white/90'}`}
              >
                {link.name}
              </a>
            ))}
            
            <div className="flex items-center gap-4 border-l border-border/30 pl-4">
              <button 
                onClick={toggleLanguage}
                className={`flex items-center gap-2 text-sm font-medium transition-colors hover:text-accent ${isScrolled ? 'text-foreground' : 'text-white'}`}
                aria-label="Toggle language"
              >
                <Globe size={16} />
                <span>{language.toUpperCase()}</span>
              </button>

              <Button
                onClick={(e) => scrollToSection(e, '#contact')}
                className="bg-accent text-accent-foreground hover:bg-accent/90 hover:shadow-lg hover:shadow-accent/20 transition-all duration-300"
              >
                {t.nav.getInTouch}
              </Button>
            </div>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden transition-colors duration-200 ${isScrolled ? 'text-foreground' : 'text-white'}`}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div 
          className={`md:hidden absolute top-full left-0 right-0 glass-panel border-t overflow-hidden transition-all duration-300 ease-in-out ${
            isMobileMenuOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0 border-transparent'
          }`}
        >
          <div className="flex flex-col p-4 gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-foreground hover:text-accent font-medium py-2 transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
            <div className="flex items-center justify-between pt-4 border-t border-border">
              <button 
                onClick={toggleLanguage}
                className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-accent"
              >
                <Globe size={16} />
                <span>{language === 'en' ? 'Switch to Indonesian' : 'Switch to English'}</span>
              </button>
              <a href="/admin" className="text-xs text-muted-foreground hover:text-primary">
                {t.nav.admin}
              </a>
            </div>
            <Button
              onClick={(e) => scrollToSection(e, '#contact')}
              className="w-full bg-accent text-accent-foreground mt-2"
            >
              {t.nav.getInTouch}
            </Button>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;
