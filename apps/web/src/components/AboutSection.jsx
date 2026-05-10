
import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { Badge } from '@/components/ui/badge';

function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="section-padding relative overflow-hidden bg-background">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-primary/10 border border-border/50 group">
              <div className="absolute inset-0 bg-primary/20 mix-blend-overlay group-hover:bg-transparent transition-colors duration-500 z-10"></div>
              <img
                src="https://images.unsplash.com/photo-1544212408-c711b7c19b92"
                alt="Wahyu Eka Budi Tania - Professional Portrait"
                className="w-full h-auto aspect-[4/5] object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Gold decorative accent */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-accent/20 rounded-full blur-2xl -z-10"></div>
          </motion.div>

          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3">
              {t.about.title}
            </h2>
            <p className="text-xl text-primary font-medium mb-8">
              {t.about.subtitle}
            </p>

            <div className="glass-card p-6 md:p-8 rounded-2xl mb-8">
              <p className="text-muted-foreground leading-relaxed text-lg mb-6">
                {t.about.bio1}
              </p>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {t.about.bio2}
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <span className="w-8 h-[2px] bg-accent inline-block"></span>
                {t.about.skillsTitle}
              </h3>
              <div className="flex flex-wrap gap-3">
                {t.about.badges.map((badge, index) => (
                  <Badge
                    key={index}
                    className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 text-sm font-medium transition-all shadow-sm border-none"
                  >
                    <span className="text-accent mr-2">•</span> {badge}
                  </Badge>
                ))}
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
