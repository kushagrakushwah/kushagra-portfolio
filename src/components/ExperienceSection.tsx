import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import SectionHeader from './SectionHeader';

const workHistory = [
  {
    role: 'Security Engineering Intern',
    company: 'IITB Trust Lab, Indian Institute of Technology Bombay',
    location: 'Mumbai, Maharashtra',
    duration: 'May 2026 – July 2026',
    refCode: 'Summer of Code · Ref. ACR-TR-26-122',
    iconBg: 'bg-accent/10 text-accent',
    achievements: [
      'Architected and deployed SecureForge, a containerized Breach & Attack Simulation (BAS) platform built with FastAPI, Next.js 14, Docker, and Kubernetes for automated validation of enterprise security detection controls.',
      'Orchestrated modular attack simulation workflows supporting parallel execution and isolated real-time WebSocket event streams per run across configurable target environments.',
      'Implemented automated MITRE ATT&CK technique/ID mapping per finding alongside quantitative SOC coverage scoring to expose detection blind spots.',
      'Integrated ELK Stack telemetry pipelines with Nmap-based automated subnet discovery across configurable port ranges, service discovery flags, and scan timing profiles.',
    ],
  },
  {
    role: 'Undergraduate Researcher – Points-To Analysis & Data Flow Frameworks',
    company: 'IIT Bombay – Prof. Uday Khedker (Dept. of CSE)',
    location: 'Remote / VNIT Nagpur',
    duration: 'March 2026 – Present',
    refCode: 'Static Program Analysis',
    iconBg: 'bg-primary/10 text-primary',
    achievements: [
      'Collaborating with Prof. Uday Khedker (IIT Bombay) and Prof. Swati Jaiswal (VNIT Nagpur) on unpublished static program analysis research, implementing novel Points-To Analysis (PTA) variants on a private codebase targeting conference publication.',
      "Validated four foundational pointer analyses (Andersen's, Steensgaard's, FS-PTA, and LFCPA) on the PTA-Viz interactive program analysis visualizer.",
      'Studying bit-vector data flow frameworks and lattice-based fixed-point formulations to extend PTA-Viz with new intraprocedural and interprocedural analysis passes.',
    ],
  },
  {
    role: 'Web Developer Intern',
    company: 'Aarush GOC',
    location: 'Nagpur, Maharashtra',
    duration: 'May 2025 – June 2025',
    refCode: null,
    iconBg: 'bg-success/10 text-success',
    achievements: [
      'Engineered an AI-driven customer support chatbot integrating a Python Deep Learning backend with a Laravel MVC frontend, automating 500+ daily queries and cutting resolution time by 40%.',
      'Architected a PHP/MySQL employee verification and operations portal, streamlining onboarding workflows and eliminating 20+ hours of manual data entry weekly.',
      'Collaborated using Git version control and optimized backend SQL queries to maintain 99.9% operational uptime.',
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 relative bg-secondary/20">
      <div className="container mx-auto px-6">
        <SectionHeader
          badge="Career & Research"
          title="Professional"
          highlight="Experience"
          subtitle="Hands-on engineering across security platforms, compiler/static analysis research, and production full-stack systems."
        />

        <div className="max-w-5xl mx-auto space-y-6">
          {workHistory.map((job) => (
            <div
              key={job.role + job.company}
              className="glass-card rounded-2xl p-6 md:p-8 hover:border-primary/40 transition-all duration-300"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-6 pb-5 border-b border-border/60">
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${job.iconBg}`}
                  >
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-foreground">
                      {job.role}
                    </h3>
                    <p className="text-primary font-medium text-sm md:text-base mt-0.5">
                      {job.company}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 lg:justify-end">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary text-xs font-medium text-foreground">
                    <Calendar className="w-3.5 h-3.5 text-accent" />
                    {job.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/60 text-xs text-muted-foreground">
                    <MapPin className="w-3.5 h-3.5 text-primary" />
                    {job.location}
                  </span>
                  {job.refCode && (
                    <span className="px-3 py-1 rounded-full bg-accent/10 border border-accent/25 text-accent text-xs font-medium">
                      {job.refCode}
                    </span>
                  )}
                </div>
              </div>

              <ul className="space-y-3">
                {job.achievements.map((achievement, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-success mt-1 shrink-0" />
                    <span className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                      {achievement}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
