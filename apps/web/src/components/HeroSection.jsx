
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext.jsx';

function HeroSection() {
  const { t } = useLanguage();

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

  return (
    <section id="hero" className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden">
      {/* Background Image & Overlays */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1689028294160-e78a88abcb19" 
          alt="Abstract professional background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/80 backdrop-blur-sm"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-block px-4 py-1.5 rounded-full border border-accent/30 bg-accent/10 backdrop-blur-md mb-6">
              <span className="text-accent font-medium text-sm tracking-wide uppercase">
                {t.hero.greeting}
              </span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-6 tracking-tight">
              {t.hero.title}
            </h1>
            
            <p className="text-lg md:text-xl text-white/80 leading-relaxed mb-10 max-w-2xl font-light">
              {t.hero.subtitle}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={(e) => scrollToSection(e, '#portfolio')}
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 hover:scale-[1.02] transition-all duration-300 shadow-[0_0_20px_rgba(245,158,11,0.3)] text-base px-8 h-14 rounded-xl"
              >
                {t.hero.primaryCta}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                onClick={(e) => scrollToSection(e, '#contact')}
                variant="outline"
                size="lg"
                className="bg-transparent border-white/30 text-white hover:bg-white/10 hover:border-white transition-all duration-300 text-base px-8 h-14 rounded-xl backdrop-blur-sm"
              >
                {t.hero.secondaryCta}
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 cursor-pointer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        onClick={(e) => scrollToSection(e, '#about')}
      >
        <span className="text-white/60 text-xs font-medium uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown className="text-accent w-6 h-6" />
        </motion.div>
      </motion.div>
    </section>
  );
}

export default HeroSection;
