import { useState } from 'react';
import { Folder, Github, Lock, Sparkles } from 'lucide-react';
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
  },
  {
    title: 'SecureForge – Breach & Attack Simulation Platform',
    category: 'Security & AI',
    highlight: 'Kubernetes HPA · MITRE ATT&CK',
    description:
      'Built a self-hosted enterprise BAS platform using FastAPI and Next.js 14 (TypeScript), orchestrating modular attack simulations with real-time WebSocket event streaming and automated MITRE ATT&CK coverage mapping per finding. Deployed on Kubernetes with HPA autoscaling, Docker worker isolation, ELK Stack telemetry ingestion, and Nmap subnet discovery.',
    tech: ['Python', 'FastAPI', 'Next.js 14', 'TypeScript', 'Docker', 'Kubernetes', 'ELK Stack', 'WebSockets', 'Nmap'],
    github: 'https://github.com/kushagrakushwah/bas_v3',
  },
  {
    title: 'Route Optimisation & Demand Prediction System',
    category: 'Optimization',
    highlight: '-35% distance · +15% forecast accuracy',
    description:
      'Engineered a Multi-Depot Vehicle Routing Problem (MDVRP) solver using Python and Google OR-Tools (CP-SAT) across 50+ geographical nodes, integrating OpenStreetMap RESTful APIs to enforce time windows and cut theoretical fleet distance by 35%. Conducted ML demand forecasting with Pandas & Scikit-Learn (+15% accuracy; foundation for the SoCTA 2026 dairy study).',
    tech: ['Python', 'Google OR-Tools (CP-SAT)', 'Scikit-Learn', 'RL', 'RESTful APIs', 'OpenStreetMap', 'Pandas'],
    github: 'https://github.com/kushagrakushwah/Route-Optimisation-OR-Tools',
  },
  {
    title: 'GuardianAI – Real-Time Driver Monitoring System',
    category: 'Computer Vision',
    highlight: '60s Microsleep Guard · Low-Latency CV',
    description:
      'Built a real-time computer vision safety pipeline using OpenCV and MediaPipe facial landmarks to detect driver drowsiness (Eye Aspect Ratio) and head-pose distraction with minimal latency. Designed a Dynamic Safety Score algorithm in Python penalizing unsafe behaviors and microsleeps at a 60-second non-blink threshold with automated CSV telemetry and snapshot logging.',
    tech: ['Python', 'OpenCV', 'MediaPipe', 'NumPy', 'Pygame', 'CSV'],
    github: 'https://github.com/kushagrakushwah/GuardianAI',
  },
];

const ProjectsSection = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const visibleProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="py-20 relative bg-card/20">
      <div className="container mx-auto px-4">
        <SectionHeader number="04" title="Repository" />

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-1.5 font-mono text-xs md:text-sm rounded border transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-primary text-primary-foreground border-primary shadow-neon-sm'
                  : 'bg-transparent text-muted-foreground border-primary/30 hover:border-primary hover:text-primary'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {visibleProjects.map((project, index) => (
            <div
              key={project.title}
              className="group relative bg-card border border-primary/20 rounded-lg overflow-hidden hover:border-primary/50 transition-all duration-300 flex flex-col"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="bg-muted/30 px-4 py-3 border-b border-primary/20 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Folder className="w-4 h-4 text-secondary" />
                  <span className="font-mono text-xs text-muted-foreground">
                    project_{String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-mono rounded bg-secondary/10 text-secondary border border-secondary/20">
                    <Sparkles className="w-3 h-3" />
                    {project.highlight}
                  </span>
                  <Lock className="w-3 h-3 text-primary/30" />
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-display text-lg text-primary mb-3 group-hover:text-secondary transition-colors leading-tight">
                  {project.title}
                </h3>

                <p className="font-body text-muted-foreground text-sm mb-6 leading-relaxed flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs font-mono text-accent bg-accent/10 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-primary/10">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm font-mono text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    Source_Code
                  </a>
                  <span className="font-mono text-[11px] text-primary/50">
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent" />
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
            <Github className="w-5 h-5 mr-2" />
            View_All_Projects
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
