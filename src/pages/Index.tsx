import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ExperienceSection from '@/components/ExperienceSection';
import PublicationsSection from '@/components/PublicationsSection';
import ServicesSection from '@/components/ServicesSection';
import ProjectsSection from '@/components/ProjectsSection';
import SkillsSection from '@/components/SkillsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import AchievementsSection from '@/components/AchievementsSection';

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Kushagra Singh Kushwah | Security, AI Agents &amp; Systems Research</title>
        <meta
          name="description"
          content="B.Tech CSE at VNIT Nagpur & Security Engineering Intern at IITB Trust Lab. Meta PyTorch OpenEnv Grand Finalist, IIT Bombay Points-To Analysis Researcher, and Springer LNNS (SoCTA 2026) Oral Presentation Author."
        />
        <meta
          name="keywords"
          content="Kushagra Singh Kushwah, Security Engineer, IIT Bombay Trust Lab, Breach & Attack Simulation, SecureForge, EnvAudit, GRPO, RL, SoCTA 2026, Springer LNNS, Google OR-Tools, PTA-Viz, VNIT Nagpur"
        />
        <meta property="og:title" content="Kushagra Singh Kushwah | Security, AI Agents & Systems Research" />
        <meta
          property="og:description"
          content="IITB Trust Lab Intern, Meta OpenEnv Grand Finalist & Springer SoCTA 2026 Oral Author."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://kushagrask-portfolio.vercel.app/" />
        <link rel="canonical" href="https://kushagrask-portfolio.vercel.app/" />
      </Helmet>

      <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
        {/* Scanlines overlay */}
        <div className="fixed inset-0 pointer-events-none z-50 scanlines opacity-30" />

        <Navbar />

        <main>
          <HeroSection />
          <AboutSection />
          <ExperienceSection />
          <PublicationsSection />
          <ProjectsSection />
          <AchievementsSection />
          <ServicesSection />
          <SkillsSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Index;
