
import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { LayoutTemplate, Rocket, Server, Wrench } from 'lucide-react';

function ServicesSection() {
  const { t } = useLanguage();

  const getIcon = (index) => {
    const icons = [LayoutTemplate, Rocket, Server, Wrench];
    const Icon = icons[index % icons.length];
    return <Icon className="w-8 h-8 text-accent" strokeWidth={1.5} />;
  };

  return (
    <section id="services" className="section-padding bg-primary relative overflow-hidden text-primary-foreground">
      {/* Abstract background shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
        <div className="absolute -top-[20%] -right-[10%] w-[50%] aspect-square rounded-full border border-white/20"></div>
        <div className="absolute top-[20%] -right-[5%] w-[40%] aspect-square rounded-full border border-white/10"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-24"
        >
          <span className="text-accent font-semibold tracking-wider uppercase text-sm mb-3 block">
            {t.services.title}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-white">
            {t.services.subtitle}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {t.services.items.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="glass-navy h-full rounded-2xl p-8 lg:p-10 transition-all duration-500 hover:-translate-y-2 hover:border-accent/50 relative overflow-hidden">
                {/* Hover gradient glow */}
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                
                <div className="w-16 h-16 rounded-xl bg-white/5 flex items-center justify-center mb-6 border border-white/10 group-hover:bg-accent/10 transition-colors duration-300">
                  {getIcon(index)}
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-accent transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="text-white/70 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
