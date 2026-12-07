import { Trophy, Award, BookOpen, Users, Shield, Wrench, type LucideIcon } from 'lucide-react';
import SectionHeader from './SectionHeader';

interface CardItem {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  meta: string;
  description: string;
  tags: string[];
}

const honors: CardItem[] = [
  {
    icon: Trophy,
    title: 'Grand Finalist',
    subtitle: 'Meta PyTorch OpenEnv × Scaler',
    meta: 'Bangalore · 52,000+ Developers',
    description:
      'Selected from 52,000+ developers to present EnvAudit at the Bangalore finale, competing for direct interviews with Meta & Hugging Face AI teams.',
    tags: ['Meta', 'Hugging Face', 'AI Safety'],
  },
  {
    icon: Award,
    title: 'Summer of Code Fellow',
    subtitle: 'IIT Bombay Trust Lab',
    meta: 'Ref. ACR-TR-26-122 · Stipended',
    description:
      'Awarded a stipended research internship at IIT Bombay Trust Lab for building the SecureForge BAS platform, selected via application and technical interview.',
    tags: ['IIT Bombay', 'SecureForge', 'BAS'],
  },
  {
    icon: BookOpen,
    title: 'Oral Presentation (Top 15%)',
    subtitle: 'SoCTA 2026 · Springer LNNS',
    meta: 'Top 15% of 732 Manuscripts',
    description:
      'Accepted among the top 15% of 732 submissions at the 11th Int’l Conference on Soft Computing (SVNIT Surat) for Springer LNNS proceedings.',
    tags: ['Springer LNNS', 'Scopus', 'OR-Tools'],
  },
];

const positions: CardItem[] = [
  {
    icon: Users,
    title: 'TnP Coordinator',
    subtitle: 'CSE Branch, VNIT Nagpur',
    meta: '2026 – Present',
    description:
      'Coordinating campus placement and internship drives, corporate interactions, and student technical readiness for the CSE cohort.',
    tags: ['Placements', 'Corporate Relations'],
  },
  {
    icon: Shield,
    title: 'Vice President & Core Member',
    subtitle: 'SHELL Cyber Security Club, VNIT',
    meta: '2025 – Present',
    description:
      'Mentoring a 16-week blockchain research project (BlockVerify – Solidity/Truffle/Web3.js) targeting IEEE publication; spearheaded a Maharashtra-level CTF and Wireshark workshop.',
    tags: ['BlockVerify', 'CTF', 'Wireshark'],
  },
  {
    icon: Wrench,
    title: 'Maintenance Councillor',
    subtitle: 'First-Year Hostel, VNIT Nagpur',
    meta: '2024 – 2025',
    description:
      'Managed hostel maintenance operations, infrastructure coordination, and resident issue resolution for first-year students.',
    tags: ['Operations', 'Administration'],
  },
];

const CardGrid = ({ items }: { items: CardItem[] }) => (
  <div className="grid md:grid-cols-3 gap-6">
    {items.map((item, index) => (
      <div
        key={item.title}
        className="group relative bg-card border border-primary/20 rounded-lg p-6 hover:border-secondary hover:-translate-y-2 transition-all duration-300 flex flex-col"
        style={{ animationDelay: `${index * 150}ms` }}
      >
        <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-secondary/20 to-transparent rotate-45 translate-x-12 -translate-y-12 group-hover:translate-x-8 group-hover:-translate-y-8 transition-transform duration-300" />
        </div>

        <div className="relative z-10 flex-1 flex flex-col">
          <div className="flex items-start justify-between gap-2 mb-5">
            <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:shadow-neon-sm group-hover:border-primary transition-all duration-300">
              <item.icon className="w-6 h-6 text-primary" />
            </div>
            <span className="font-mono text-[11px] text-muted-foreground bg-background/70 border border-primary/20 px-2 py-1 rounded">
              {item.meta}
            </span>
          </div>

          <h3 className="font-display text-lg text-primary mb-1 group-hover:text-secondary transition-colors">
            {item.title}
          </h3>
          <h4 className="font-mono text-xs text-accent mb-4">{item.subtitle}</h4>

          <p className="font-body text-sm text-muted-foreground mb-6 leading-relaxed flex-1">
            {item.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 text-xs font-mono bg-background border border-primary/20 rounded text-primary/70 group-hover:border-secondary/50 group-hover:text-secondary transition-colors"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    ))}
  </div>
);

const AchievementsSection = () => {
  return (
    <section id="achievements" className="py-20 relative">
      <div className="container mx-auto px-4">
        <SectionHeader number="05" title="Honors_&_Positions" />

        <div className="space-y-12">
          <div>
            <p className="font-mono text-sm text-secondary mb-6">
              // Honors_&_Achievements
            </p>
            <CardGrid items={honors} />
          </div>

          <div>
            <p className="font-mono text-sm text-secondary mb-6">
              // Positions_of_Responsibility
            </p>
            <CardGrid items={positions} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
