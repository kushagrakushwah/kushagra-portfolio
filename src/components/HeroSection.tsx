import { ArrowDown, Download, FolderOpen } from 'lucide-react';
import { Button } from './ui/button';
import TypingEffect from './TypingEffect';
import profilePhoto from '@/assets/kushagra-photo.jpg';

const IMPACT_STATS = [
  { value: '52,000+', label: 'Meta OpenEnv Finalist', accent: 'text-[#00d4ff]' },
  { value: 'Top 15%', label: "Springer SoCTA '26 Oral", accent: 'text-accent' },
  { value: 'IIT Bombay', label: 'Trust Lab & CSE Research', accent: 'text-success' },
  { value: '-60.4%', label: 'OR-Tools Fleet Cost Cut', accent: 'text-primary' },
];

const HeroSection = () => {
  const roles = [
    'Security & AI Systems Engineer',
    'Undergraduate Researcher @ IITB',
    'LLM Red-Teaming & RL Developer',
    'Springer SoCTA 2026 Oral Author',
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDownloadResume = () => {
    const resumeUrl = '/resume.pdf';
    const link = document.createElement('a');
    link.href = resumeUrl;
    link.download = 'Kushagra_Singh_Kushwah_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-12 bg-background"
    >
      {/* Ambient atmospheric glows matching bharat-online.com */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full bg-primary/10 blur-[140px]" />
        <div className="absolute top-1/4 -right-24 w-[460px] h-[460px] rounded-full bg-accent/10 blur-[150px]" />
        <div className="absolute -bottom-32 left-1/3 w-[420px] h-[420px] rounded-full bg-[#00d4ff]/5 blur-[150px]" />

        {/* Subtle orbital arc */}
        <svg
          className="absolute inset-0 w-full h-full opacity-25"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <path
            d="M -80 560 Q 520 340 1520 260"
            stroke="url(#heroOrbGrad)"
            strokeWidth="1.5"
          />
          <circle
            cx="720"
            cy="430"
            r="120"
            stroke="rgba(249,112,21,0.22)"
            strokeDasharray="6 6"
            strokeWidth="1.2"
          />
          <defs>
            <linearGradient id="heroOrbGrad" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#ffb347" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#ff6b9d" stopOpacity="0.2" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            {/* Profile Image - Kept intact as requested */}
            <div className="relative flex-shrink-0 order-first lg:order-last mt-8 lg:mt-0">
              <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-primary/25 via-accent/20 to-primary/25 blur-2xl opacity-60" />
              <div className="absolute -inset-6 border border-primary/20 rotate-45 rounded-2xl" />
              <div className="absolute -inset-8 border border-accent/15 rotate-12 rounded-2xl" />

              <div className="relative w-48 h-48 md:w-56 md:h-56 lg:w-64 lg:h-64 rounded-full overflow-hidden shadow-glow">
                <div className="absolute inset-0 rounded-full border-2 border-primary/60 z-10 pointer-events-none" />
                <div className="absolute inset-1 rounded-full border border-accent/40 z-10 pointer-events-none" />
                <img
                  src={profilePhoto}
                  alt="Kushagra Singh Kushwah"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="absolute -right-4 top-1/4 px-3 py-1 bg-card/90 border border-border rounded-full text-xs font-heading font-medium text-primary backdrop-blur-md z-20 shadow-card">
                &lt;sec/ai/&gt;
              </div>
              <div className="absolute -left-4 bottom-1/4 px-3 py-1 bg-card/90 border border-border rounded-full text-xs font-heading font-medium text-accent backdrop-blur-md z-20 shadow-card">
                B.Tech CSE
              </div>
            </div>

            {/* Text Content */}
            <div className="text-center lg:text-left flex-1 relative z-20">
              <div className="mb-6 inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-secondary/70 border border-border/70 backdrop-blur-xl">
                <span className="text-accent font-heading text-xs font-semibold">VNIT · IITB</span>
                <span className="text-xs sm:text-sm font-medium text-muted-foreground">
                  Security, AI Agents &amp; Systems Research
                </span>
                <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
              </div>

              <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl mb-5 leading-[1.08] tracking-tight text-foreground">
                Building Secure
                <br />
                <span className="hero-gradient-text underline decoration-2 underline-offset-8 decoration-accent/60">
                  Systems &amp; AI
                </span>
                <br />
                Agents at Scale.
              </h1>

              <div className="text-lg md:text-xl mb-6 h-8 flex items-center justify-center lg:justify-start">
                <TypingEffect texts={roles} />
              </div>

              <p className="font-body text-muted-foreground text-base md:text-lg max-w-2xl mx-auto lg:mx-0 mb-8 leading-relaxed">
                B.Tech CSE at <span className="text-foreground font-medium">VNIT Nagpur</span> &amp; Security Engineering Intern at{' '}
                <span className="text-foreground font-medium">IITB Trust Lab</span>. Building{' '}
                <span className="text-primary font-medium">Breach &amp; Attack Simulation</span> platforms,{' '}
                <span className="text-accent font-medium">LLM Red-Teaming RL agents</span> (Meta OpenEnv Grand Finalist),
                static analysis tooling at <span className="text-success font-medium">IIT Bombay</span>, and{' '}
                <span className="text-foreground font-medium">Springer-published</span> OR-Tools optimization research.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button
                  variant="default"
                  size="lg"
                  className="group"
                  onClick={handleDownloadResume}
                >
                  <Download className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
                  Download Resume
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  className="group"
                  onClick={() => scrollToSection('projects')}
                >
                  <FolderOpen className="w-5 h-5" />
                  View Projects
                </Button>
              </div>

              {/* Impact Metrics Strip */}
              <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3.5 max-w-2xl mx-auto lg:mx-0">
                {IMPACT_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="glass-card rounded-2xl px-4 py-3.5 text-left hover:border-accent/40 transition-colors"
                  >
                    <div className={`font-heading text-lg md:text-xl font-bold ${stat.accent}`}>
                      {stat.value}
                    </div>
                    <div className="text-xs text-muted-foreground leading-snug mt-0.5">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => scrollToSection('about')}
            aria-label="Scroll to About section"
            className="text-muted-foreground hover:text-accent transition-colors p-2 rounded-full border border-border/50 hover:border-accent/50"
          >
            <ArrowDown className="w-5 h-5 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
