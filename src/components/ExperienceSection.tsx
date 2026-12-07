import { Briefcase, Calendar, CheckCircle2, ExternalLink } from 'lucide-react';
import SectionHeader from './SectionHeader';

const ExperienceSection = () => {
  const workHistory = [
    {
      role: "Security Engineering Intern",
      company: "IITB Trust Lab, Indian Institute of Technology Bombay",
      location: "Mumbai, Maharashtra",
      duration: "May 2026 – July 2026",
      refCode: "Summer of Code · Ref. ACR-TR-26-122",
      achievements: [
        "Architected and deployed SecureForge, a containerized Breach & Attack Simulation (BAS) platform built with FastAPI, Next.js 14, Docker, and Kubernetes for automated validation of enterprise security detection controls.",
        "Orchestrated modular attack simulation workflows supporting parallel execution and isolated real-time WebSocket event streams per run across configurable target environments.",
        "Implemented automated MITRE ATT&CK technique/ID mapping per finding alongside quantitative SOC coverage scoring to expose detection blind spots.",
        "Integrated ELK Stack telemetry pipelines with Nmap-based automated subnet discovery across configurable port ranges, service discovery flags, and scan timing profiles."
      ],
      deployed: null
    },
    {
      role: "Undergraduate Researcher – Points-To Analysis & Data Flow Frameworks",
      company: "IIT Bombay – Prof. Uday Khedker (Dept. of CSE)",
      location: "Remote / VNIT Nagpur",
      duration: "March 2026 – Present",
      refCode: null,
      achievements: [
        "Collaborating with Prof. Uday Khedker (IIT Bombay) and Prof. Swati Jaiswal (VNIT Nagpur) on unpublished static program analysis research, implementing novel Points-To Analysis (PTA) variants on a private codebase targeting conference publication.",
        "Validated four foundational pointer analyses (Andersen's, Steensgaard's, FS-PTA, and LFCPA) on the PTA-Viz interactive program analysis visualizer.",
        "Studying bit-vector data flow frameworks and lattice-based fixed-point formulations to extend PTA-Viz with new intraprocedural and interprocedural analysis passes."
      ],
      deployed: null
    },
    {
      role: "Web Developer Intern",
      company: "Aarush GOC",
      location: "Nagpur, Maharashtra",
      duration: "May 2025 – June 2025",
      refCode: null,
      achievements: [
        "Engineered an AI-driven customer support chatbot integrating a Python Deep Learning backend with a Laravel MVC frontend, automating 500+ daily queries and cutting resolution time by 40%.",
        "Architected a PHP/MySQL employee verification and operations portal, streamlining onboarding workflows and eliminating 20+ hours of manual data entry weekly.",
        "Collaborated using Git version control and optimized backend SQL queries to maintain 99.9% operational uptime."
      ],
      deployed: null
    }
  ];

  return (
    <section id="experience" className="py-20 relative bg-card/20">
      <div className="container mx-auto px-4">
        <SectionHeader number="02" title="The_Log" />
        
        {/* Terminal Window */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-card border border-primary/30 rounded-lg overflow-hidden shadow-neon-sm">
            {/* Terminal Header */}
            <div className="bg-muted/50 px-4 py-2 flex items-center gap-2 border-b border-primary/20">
              <div className="w-3 h-3 rounded-full bg-destructive/70" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <div className="w-3 h-3 rounded-full bg-accent/70" />
              <span className="ml-4 font-mono text-sm text-muted-foreground">
                experience.log
              </span>
            </div>
            
            {/* Terminal Content */}
            <div className="p-6 font-mono text-sm overflow-x-auto">
              {/* Command line */}
              <div className="mb-6">
                <span className="text-accent">$</span>{' '}
                <span className="text-muted-foreground">cat work_history.json</span>
              </div>
              
              {/* JSON-style output */}
              <div className="bg-background/50 rounded-lg p-6 border border-primary/10">
                <div className="text-muted-foreground">{'['}</div>
                
                <div className="pl-4 space-y-8">
                  {workHistory.map((job, idx) => (
                    <div key={idx}>
                      <div className="text-muted-foreground mb-2">{'{'}</div>
                      <div className="pl-4 space-y-4">
                        
                        {/* Role */}
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                          <span className="text-secondary">"role":</span>
                          <span className="text-primary flex items-center gap-2">
                            <Briefcase className="w-4 h-4 text-secondary" />
                            "{job.role}"
                          </span>
                        </div>
                        
                        {/* Company */}
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                          <span className="text-secondary">"company":</span>
                          <span className="text-primary">"{job.company}"</span>
                          <span className="text-muted-foreground text-xs">// {job.location}</span>
                        </div>
                        
                        {/* Timeline */}
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                          <span className="text-secondary">"duration":</span>
                          <span className="text-accent flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            "{job.duration}"
                          </span>
                          {job.refCode && (
                            <span className="text-xs px-2 py-0.5 rounded bg-primary/10 border border-primary/30 text-primary">
                              {job.refCode}
                            </span>
                          )}
                        </div>
                        
                        {/* Achievements */}
                        <div>
                          <span className="text-secondary">"achievements":</span>
                          <span className="text-muted-foreground"> [</span>
                        </div>
                        
                        <div className="pl-4 space-y-3">
                          {job.achievements.map((achievement, index) => (
                            <div key={index} className="flex items-start gap-3 group">
                              <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 group-hover:text-secondary transition-colors shrink-0" />
                              <span className="text-primary/90 group-hover:text-primary transition-colors">
                                "{achievement}"{index < job.achievements.length - 1 && <span className="text-muted-foreground">,</span>}
                              </span>
                            </div>
                          ))}
                        </div>
                        <span className="text-muted-foreground pl-0">]</span>

                        {/* Links Conditional Render */}
                        {job.deployed && (
                          <div className="flex flex-col sm:flex-row sm:items-center gap-2 pt-2">
                            <span className="text-secondary">"deployed":</span>
                            <a 
                              href={`https://${job.deployed}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-accent hover:text-secondary transition-colors flex items-center gap-1 group"
                            >
                              "{job.deployed}"
                              <ExternalLink className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            </a>
                          </div>
                        )}

                      </div>
                      <div className="text-muted-foreground mt-2">{'}'}{idx < workHistory.length - 1 ? ',' : ''}</div>
                    </div>
                  ))}
                </div>
                
                <div className="text-muted-foreground mt-4">{']'}</div>
              </div>
              
              {/* Blinking cursor */}
              <div className="mt-6">
                <span className="text-accent">$</span>{' '}
                <span className="animate-pulse text-primary">_</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;