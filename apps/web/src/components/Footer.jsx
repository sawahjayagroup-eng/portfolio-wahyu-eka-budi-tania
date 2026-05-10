
import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { Linkedin, Mail, MessageCircle } from 'lucide-react';

function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const scrollToSection = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const navLinks = [
    { name: t.nav.about, href: '#about' },
    { name: t.nav.services, href: '#services' },
    { name: t.nav.portfolio, href: '#portfolio' },
    { name: t.nav.contact, href: '#contact' }
  ];

  return (
    <footer className="bg-primary text-primary-foreground border-t border-primary/20 pt-16 pb-8 relative overflow-hidden">
      {/* Decorative gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20 pointer-events-none"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Col */}
          <div className="lg:col-span-2">
            <a href="#hero" onClick={(e) => scrollToSection(e, '#hero')} className="text-2xl font-bold tracking-tight inline-block mb-4 text-white">
              WAHYU EKA BUDI TANIA<span className="text-accent">.</span>
            </a>
            <p className="text-primary-foreground/70 leading-relaxed max-w-md mb-6">
              {t.footer.description}
            </p>
            <div className="flex gap-4">
              <a href="https://wa.me/6282233697979" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="mailto:Wahyu Eka Budi 1@gmail.com" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">{t.footer.quickLinks}</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    onClick={(e) => scrollToSection(e, link.href)}
                    className="text-primary-foreground/70 hover:text-accent transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info (Compact) */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">{t.contact.title}</h4>
            <ul className="space-y-3 text-primary-foreground/70">
              <li>Malang, Jawa Timur</li>
              <li>0822 3369 7979</li>
              <li>Wahyu Eka Budi 1@gmail.com</li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-primary-foreground/60">
            &copy; {currentYear} WAHYU EKA BUDI TANIA. {t.footer.rights}
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-primary-foreground/60 hover:text-accent transition-colors">
              {t.footer.privacy}
            </a>
            <a href="#" className="text-primary-foreground/60 hover:text-accent transition-colors">
              {t.footer.terms}
            </a>
            <a href="/admin" className="text-primary-foreground/40 hover:text-accent transition-colors">
              {t.nav.admin}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
