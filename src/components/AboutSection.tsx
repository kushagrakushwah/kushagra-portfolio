import { GraduationCap, Calendar, MapPin, ShieldCheck, BrainCircuit, Cpu, Compass, Server, Eye } from 'lucide-react';
import SectionHeader from './SectionHeader';

interface EducationItem {
  year: string;
  title: string;
  institution: string;
  location: string;
  coursework?: string[];
}

const educationData: EducationItem[] = [
  {
    year: '2024 – 2028',
    title: 'B.Tech in Computer Science and Engineering',
    institution: 'Visvesvaraya National Institute of Technology (VNIT)',
    location: 'Nagpur, Maharashtra',
    coursework: [
      'Data Structures & Algorithms',
      'Operating Systems',
      'DBMS',
      'OOPs (C++)',
      'Artificial Intelligence',
      'Discrete Mathematics',
      'Probability & Statistics',
    ],
  },
  {
    year: '2024',
    title: 'Class XII (CBSE – Math, CS, Physics, Chemistry)',
    institution: 'Kendriya Vidyalaya, Embassy of India',
    location: 'Kathmandu, Nepal',
  },
];

const competencies = [
  { label: 'Breach & Attack Simulation', icon: ShieldCheck, color: 'text-accent bg-accent/10' },
  { label: 'AI Safety & RL Agents', icon: BrainCircuit, color: 'text-primary bg-primary/10' },
  { label: 'Static Program Analysis', icon: Cpu, color: 'text-success bg-success/10' },
  { label: 'Combinatorial Optimization', icon: Compass, color: 'text-accent bg-accent/10' },
  { label: 'Kubernetes & Telemetry', icon: Server, color: 'text-primary bg-primary/10' },
  { label: 'Computer Vision', icon: Eye, color: 'text-success bg-success/10' },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-xs mx-auto tricolour-line rounded-full opacity-75 mb-12" />

        <SectionHeader
          badge="Background & Education"
          title="Academic"
          highlight="Foundation"
          subtitle="Combining rigorous Computer Science fundamentals at VNIT Nagpur with applied security engineering and peer-reviewed optimization research."
        />

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Education Timeline */}
          <div>
            <h3 className="font-heading text-xl font-bold text-foreground mb-8 flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
                <GraduationCap className="w-5 h-5" />
              </span>
              Education Timeline
            </h3>

            <div className="relative">
              <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-accent via-primary to-border" />

              {educationData.map((item, index) => (
                <div key={index} className="relative pl-12 pb-8 last:pb-0 group">
                  <div className="absolute left-2.5 top-6 w-3 h-3 rounded-full bg-background border-2 border-accent group-hover:scale-125 transition-transform duration-300" />

                  <div className="glass-card rounded-2xl p-6 hover:border-accent/40 transition-all duration-300">
                    <div className="inline-flex items-center gap-2 text-accent font-heading text-xs font-semibold px-3 py-1 rounded-full bg-accent/10 mb-3">
                      <Calendar className="w-3.5 h-3.5" />
                      {item.year}
                    </div>
                    <h4 className="font-heading font-bold text-foreground text-lg mb-1">
                      {item.title}
                    </h4>
                    <p className="text-muted-foreground font-body text-sm md:text-base">
                      {item.institution}
                    </p>
                    <div className="flex items-center gap-1.5 text-muted-foreground/80 text-xs mt-2">
                      <MapPin className="w-3.5 h-3.5 text-primary" />
                      {item.location}
                    </div>
                    {item.coursework && (
                      <div className="mt-4 pt-4 border-t border-border/60">
                        <p className="font-heading text-xs font-semibold text-foreground/80 mb-2.5">
                          Relevant Coursework
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {item.coursework.map((course) => (
                            <span
                              key={course}
                              className="px-2.5 py-1 text-xs bg-secondary/70 border border-border/60 rounded-full text-muted-foreground"
                            >
                              {course}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Competencies & Snapshot */}
          <div>
            <h3 className="font-heading text-xl font-bold text-foreground mb-8">
              Core Competencies
            </h3>

            <div className="grid sm:grid-cols-2 gap-4">
              {competencies.map((item) => (
                <div
                  key={item.label}
                  className="glass-card rounded-2xl p-4 flex items-center gap-3.5 hover:border-primary/40 transition-all duration-300"
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${item.color}`}>
                    <item.icon className="w-5 h-5" />
                  </div>
                  <span className="font-heading text-sm font-medium text-foreground">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Executive Snapshot Card */}
            <div className="mt-6 glass-card gradient-border rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-border/60">
                <span className="font-heading font-semibold text-foreground">
                  Research &amp; Engineering Snapshot
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-success">
                  <span className="w-2 h-2 rounded-full bg-success" />
                  Active 2026
                </span>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                  <span className="text-muted-foreground">Institution</span>
                  <span className="text-foreground font-medium">VNIT Nagpur (CSE ’28)</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                  <span className="text-muted-foreground">Primary Focus</span>
                  <span className="text-accent font-medium">Security, AI Agents &amp; OR</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                  <span className="text-muted-foreground">Research Affiliations</span>
                  <span className="text-foreground font-medium">IITB Trust Lab · Prof. Uday Khedker</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                  <span className="text-muted-foreground">Latest Publication</span>
                  <span className="text-primary font-medium">SoCTA 2026 (Springer LNNS Oral)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
