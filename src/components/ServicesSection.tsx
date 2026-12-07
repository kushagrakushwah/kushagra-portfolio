import { ShieldAlert, Bot, Route } from 'lucide-react';
import SectionHeader from './SectionHeader';

const services = [
  {
    icon: ShieldAlert,
    title: 'Breach & Attack Simulation',
    description:
      'Self-hosted BAS platforms with modular attack orchestration, parallel WebSocket event streams, MITRE ATT&CK coverage scoring, and ELK + Nmap telemetry.',
    techs: ['FastAPI', 'Kubernetes (HPA)', 'ELK Stack', 'Nmap', 'MITRE ATT&CK'],
  },
  {
    icon: Bot,
    title: 'AI Agents & RL Red-Teaming',
    description:
      'Partially observable red-teaming environments, SFT + GRPO reward shaping for Qwen2.5-7B tool-calling agents, and low-latency OpenCV/MediaPipe safety pipelines.',
    techs: ['Qwen2.5-7B', 'GRPO / RL', 'HuggingFace', 'Pydantic', 'OpenCV'],
  },
  {
    icon: Route,
    title: 'Optimization & Program Analysis',
    description:
      'Real-road OSRM + CP-SAT / Guided Local Search fleet optimization alongside static points-to analysis (Andersen’s, Steensgaard’s, FS-PTA, LFCPA) & data-flow frameworks.',
    techs: ['Google OR-Tools', 'OSRM', 'Scikit-Learn', 'PTA-Viz', 'Data Flow'],
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 relative bg-card/20">
      <div className="container mx-auto px-4">
        <SectionHeader number="06" title="Capabilities" />

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group relative bg-card border border-primary/20 rounded-lg p-6 hover:border-secondary hover:-translate-y-2 transition-all duration-300"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-secondary/20 to-transparent rotate-45 translate-x-12 -translate-y-12 group-hover:translate-x-8 group-hover:-translate-y-8 transition-transform duration-300" />
              </div>

              <div className="relative z-10">
                {/* Icon */}
                <div className="w-14 h-14 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center mb-6 group-hover:shadow-neon-sm group-hover:border-primary transition-all duration-300">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>

                {/* Title */}
                <h3 className="font-display text-xl text-primary mb-3 group-hover:text-secondary transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="font-body text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2">
                  {service.techs.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs font-mono bg-background border border-primary/20 rounded text-primary/70 group-hover:border-secondary/50 group-hover:text-secondary transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
