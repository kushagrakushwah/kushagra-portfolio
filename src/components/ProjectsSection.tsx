import { useState } from 'react';
import { ShieldAlert, Bot, Route, Eye, Github, ArrowUpRight, Sparkles, type LucideIcon } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { Button } from './ui/button';

type ProjectCategory = 'All' | 'Security & AI' | 'Optimization' | 'Computer Vision';

interface ProjectItem {
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  highlight: string;
  description: string;
  tech: string[];
  github: string;
  icon: LucideIcon;
  iconStyle: string;
}

const categories: ProjectCategory[] = ['All', 'Security & AI', 'Optimization', 'Computer Vision'];

const projects: ProjectItem[] = [
  {
    title: 'EnvAudit – Corporate SaaS Red-Teaming Environment',
    category: 'Security & AI',
    highlight: '128 → ~10 tokens · 50 GRPO steps',
    description:
      'Built a complete RL training and evaluation system for a corporate SaaS auditing agent using Qwen2.5-7B + GRPO inside a partially observable enterprise environment with 3 difficulty levels and adversarial traps. Exposed 7 FastAPI/Pydantic tool-call APIs + React/Vite UI; SFT on 600 trajectories + GRPO reward shaping avoided the Task 3 CI/CD bot trap (0.01 to +0.020).',
    tech: ['Python', 'FastAPI', 'Docker', 'Qwen2.5-7B', 'GRPO', 'Pydantic', 'React/Vite', 'HuggingFace'],
    github: 'https://github.com/kushagrakushwah/saas-openenv-audit',
    icon: Bot,
    iconStyle: 'bg-accent/10 text-accent',
  },
  {
    title: 'SecureForge – Breach & Attack Simulation Platform',
    category: 'Security & AI',
    highlight: 'Kubernetes HPA · MITRE ATT&CK',
    description:
      'Built a self-hosted enterprise BAS platform using FastAPI and Next.js 14 (TypeScript), orchestrating modular attack simulations with real-time WebSocket event streaming and automated MITRE ATT&CK coverage mapping per finding. Deployed on Kubernetes with HPA autoscaling, Docker worker isolation, ELK Stack telemetry ingestion, and Nmap subnet discovery.',
    tech: ['Python', 'FastAPI', 'Next.js 14', 'TypeScript', 'Docker', 'Kubernetes', 'ELK Stack', 'WebSockets', 'Nmap'],
    github: 'https://github.com/kushagrakushwah/bas_v3',
    icon: ShieldAlert,
    iconStyle: 'bg-primary/10 text-primary',
  },
  {
    title: 'Route Optimisation & Demand Prediction System',
    category: 'Optimization',
    highlight: '-35% distance · +15% forecast accuracy',
    description:
      'Engineered a Multi-Depot Vehicle Routing Problem (MDVRP) solver using Python and Google OR-Tools (CP-SAT) across 50+ geographical nodes, integrating OpenStreetMap RESTful APIs to enforce time windows and cut theoretical fleet distance by 35%. Conducted ML demand forecasting with Pandas & Scikit-Learn (+15% accuracy; foundation for the SoCTA 2026 dairy study).',
    tech: ['Python', 'Google OR-Tools (CP-SAT)', 'Scikit-Learn', 'RL', 'RESTful APIs', 'OpenStreetMap', 'Pandas'],
    github: 'https://github.com/kushagrakushwah/Route-Optimisation-OR-Tools',
    icon: Route,
    iconStyle: 'bg-success/10 text-success',
  },
  {
    title: 'GuardianAI – Real-Time Driver Monitoring System',
    category: 'Computer Vision',
    highlight: '60s Microsleep Guard · Low-Latency CV',
    description:
      'Built a real-time computer vision safety pipeline using OpenCV and MediaPipe facial landmarks to detect driver drowsiness (Eye Aspect Ratio) and head-pose distraction with minimal latency. Designed a Dynamic Safety Score algorithm in Python penalizing unsafe behaviors and microsleeps at a 60-second non-blink threshold with automated CSV telemetry and snapshot logging.',
    tech: ['Python', 'OpenCV', 'MediaPipe', 'NumPy', 'Pygame', 'CSV'],
    github: 'https://github.com/kushagrakushwah/GuardianAI',
    icon: Eye,
    iconStyle: 'bg-accent/10 text-accent',
  },
];

const ProjectsSection = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const visibleProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="py-24 relative bg-secondary/20">
      <div className="container mx-auto px-6">
        <SectionHeader
          badge="Core Platforms & Builds"
          title="Featured"
          highlight="Projects"
          subtitle="Production-grade platforms spanning LLM safety evaluation, Kubernetes security automation, combinatorial routing, and real-time computer vision."
        />

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2.5 justify-center mb-12">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 font-heading text-xs sm:text-sm font-medium rounded-full border transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-accent text-accent-foreground border-accent shadow-saffron'
                  : 'bg-card/60 text-muted-foreground border-border/70 hover:border-accent/50 hover:text-foreground'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {visibleProjects.map((project) => (
            <div
              key={project.title}
              className="group glass-card rounded-2xl p-6 md:p-7 hover:border-accent/40 transition-all duration-300 flex flex-col"
            >
              <div className="flex items-start justify-between gap-3 mb-5">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${project.iconStyle}`}>
                  <project.icon className="w-6 h-6" />
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full bg-secondary border border-border/70 text-foreground/90">
                  <Sparkles className="w-3.5 h-3.5 text-accent" />
                  {project.highlight}
                </span>
              </div>

              <h3 className="font-heading text-xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors leading-snug">
                {project.title}
              </h3>

              <p className="font-body text-muted-foreground text-sm md:text-base mb-6 leading-relaxed flex-1">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-xs font-medium text-muted-foreground bg-secondary/70 border border-border/50 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border/60">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-heading font-medium text-primary hover:text-accent transition-colors"
                >
                  <Github className="w-4 h-4" />
                  View Source
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <span className="text-xs font-medium text-muted-foreground">
                  {project.category}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            onClick={() => window.open('https://github.com/kushagrakushwah', '_blank')}
          >
            <Github className="w-5 h-5" />
            Explore All Repositories
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
