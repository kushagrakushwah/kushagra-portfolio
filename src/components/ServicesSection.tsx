import { ShieldAlert, Bot, Route } from 'lucide-react';
import SectionHeader from './SectionHeader';

const services = [
  {
    step: '01',
    icon: ShieldAlert,
    iconStyle: 'text-accent',
    title: 'Breach & Attack Simulation',
    description:
      'Self-hosted BAS platforms with modular attack orchestration, parallel WebSocket event streams, MITRE ATT&CK coverage scoring, and ELK + Nmap telemetry.',
    techs: ['FastAPI', 'Kubernetes (HPA)', 'ELK Stack', 'Nmap', 'MITRE ATT&CK'],
  },
  {
    step: '02',
    icon: Bot,
    iconStyle: 'text-primary',
    title: 'AI Agents & RL Red-Teaming',
    description:
      'Partially observable red-teaming environments, SFT + GRPO reward shaping for Qwen2.5-7B tool-calling agents, and low-latency OpenCV/MediaPipe safety pipelines.',
    techs: ['Qwen2.5-7B', 'GRPO / RL', 'HuggingFace', 'Pydantic', 'OpenCV'],
  },
  {
    step: '03',
    icon: Route,
    iconStyle: 'text-success',
    title: 'Optimization & Program Analysis',
    description:
      'Real-road OSRM + CP-SAT / Guided Local Search fleet optimization alongside static points-to analysis (Andersen’s, Steensgaard’s, FS-PTA, LFCPA) & data-flow frameworks.',
    techs: ['Google OR-Tools', 'OSRM', 'Scikit-Learn', 'PTA-Viz', 'Data Flow'],
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 relative bg-secondary/20">
      <div className="container mx-auto px-6">
        <SectionHeader
          badge="Core Capabilities"
          title="Simple. Secure."
          highlight="Scalable."
          subtitle="Architectural focus areas bridging offensive security validation, reinforcement-learned agents, and mathematical systems optimization."
        />

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((service) => (
            <div
              key={service.title}
              className="group glass-card rounded-2xl p-7 hover:border-accent/40 hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-16 h-16 rounded-2xl bg-secondary border border-border/70 flex items-center justify-center relative">
                  <service.icon className={`w-7 h-7 ${service.iconStyle}`} />
                  <span className="absolute -top-2.5 -right-2.5 w-7 h-7 rounded-full bg-accent text-accent-foreground font-heading text-xs font-bold flex items-center justify-center shadow-sm">
                    {service.step}
                  </span>
                </div>
              </div>

              <h3 className="font-heading text-xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors">
                {service.title}
              </h3>

              <p className="font-body text-sm md:text-base text-muted-foreground mb-6 leading-relaxed flex-1">
                {service.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {service.techs.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-xs font-medium bg-secondary/70 border border-border/60 rounded-full text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
