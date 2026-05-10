
import React from 'react';
import { Helmet } from 'react-helmet';
import { Toaster } from 'sonner';
import { LanguageProvider } from '@/contexts/LanguageContext.jsx';
import Header from '@/components/Header.jsx';
import HeroSection from '@/components/HeroSection.jsx';
import AboutSection from '@/components/AboutSection.jsx';
import ServicesSection from '@/components/ServicesSection.jsx';
import PortfolioSection from '@/components/PortfolioSection.jsx';
import ContactSection from '@/components/ContactSection.jsx';
import Footer from '@/components/Footer.jsx';

function AppContent() {
  return (
    <>
      <Helmet>
        <title>WAHYU EKA BUDI TANIA | Professional Web Developer</title>
        <meta
          name="description"
          content="Portfolio of Wahyu Eka Budi Tania, a professional web developer specializing in responsive design, full-stack development, and premium digital experiences."
        />
      </Helmet>
      
      <div className="min-h-screen bg-background font-sans selection:bg-accent/30 selection:text-foreground">
        <Header />
        <main>
          <HeroSection />
          <AboutSection />
          <ServicesSection />
          <PortfolioSection />
          <ContactSection />
        </main>
        <Footer />
        <Toaster position="bottom-right" richColors />
      </div>
    </>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;
