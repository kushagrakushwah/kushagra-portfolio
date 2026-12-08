import { Github, Linkedin, Mail, FileText } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-border/50 bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-border/40">
          {/* Brand */}
          <a href="#home" className="flex items-center gap-3 group">
            <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#ffb347] to-[#f97015] flex items-center justify-center font-heading font-bold text-sm text-[#070b14]">
              K
            </span>
            <div>
              <span className="font-heading font-bold text-foreground block leading-none">
                Kushagra Singh Kushwah
              </span>
              <span className="text-xs text-muted-foreground">
                Security, AI Agents &amp; Optimization Research
              </span>
            </div>
          </a>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center justify-center gap-5 text-sm text-muted-foreground">
            <a href="#about" className="hover:text-foreground transition-colors">
              About
            </a>
            <a href="#experience" className="hover:text-foreground transition-colors">
              Experience
            </a>
            <a href="#publications" className="hover:text-foreground transition-colors">
              Publications
            </a>
            <a href="#projects" className="hover:text-foreground transition-colors">
              Projects
            </a>
            <a href="#contact" className="hover:text-foreground transition-colors">
              Contact
            </a>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/kushagrakushwah"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-9 h-9 rounded-full border border-border/60 bg-secondary/40 flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent/50 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/kushagrakushwah/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-full border border-border/60 bg-secondary/40 flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent/50 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="mailto:kushagrasinghkushwah46@gmail.com"
              aria-label="Email"
              className="w-9 h-9 rounded-full border border-border/60 bg-secondary/40 flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent/50 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="/resume.pdf"
              download="Kushagra_Singh_Kushwah_Resume.pdf"
              aria-label="Resume PDF"
              className="w-9 h-9 rounded-full border border-border/60 bg-secondary/40 flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent/50 transition-colors"
            >
              <FileText className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>&copy; {currentYear} Kushagra Singh Kushwah. Nagpur, Maharashtra.</p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span>Open to Research &amp; Engineering Collaborations</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
