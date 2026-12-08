import { Trophy, Award, BookOpen, Users, Shield, Wrench, type LucideIcon } from 'lucide-react';
import SectionHeader from './SectionHeader';

interface CardItem {
  icon: LucideIcon;
  iconStyle: string;
  title: string;
  subtitle: string;
  meta: string;
  description: string;
  tags: string[];
}

const honors: CardItem[] = [
  {
    icon: Trophy,
    iconStyle: 'bg-accent/10 text-accent',
    title: 'Grand Finalist',
    subtitle: 'Meta PyTorch OpenEnv × Scaler',
    meta: 'Bangalore · 52,000+ Developers',
    description:
      'Selected from 52,000+ developers to present EnvAudit at the Bangalore finale, competing for direct interviews with Meta & Hugging Face AI teams.',
    tags: ['Meta', 'Hugging Face', 'AI Safety'],
  },
  {
    icon: Award,
    iconStyle: 'bg-primary/10 text-primary',
    title: 'Summer of Code Fellow',
    subtitle: 'IIT Bombay Trust Lab',
    meta: 'Ref. ACR-TR-26-122 · Stipended',
    description:
      'Awarded a stipended research internship at IIT Bombay Trust Lab for building the SecureForge BAS platform, selected via application and technical interview.',
    tags: ['IIT Bombay', 'SecureForge', 'BAS'],
  },
  {
    icon: BookOpen,
    iconStyle: 'bg-success/10 text-success',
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
    iconStyle: 'bg-primary/10 text-primary',
    title: 'TnP Coordinator',
    subtitle: 'CSE Branch, VNIT Nagpur',
    meta: '2026 – Present',
    description:
      'Coordinating campus placement and internship drives, corporate interactions, and student technical readiness for the CSE cohort.',
    tags: ['Placements', 'Corporate Relations'],
  },
  {
    icon: Shield,
    iconStyle: 'bg-accent/10 text-accent',
    title: 'Vice President & Core Member',
    subtitle: 'SHELL Cyber Security Club, VNIT',
    meta: '2025 – Present',
    description:
      'Mentoring a 16-week blockchain research project (BlockVerify – Solidity/Truffle/Web3.js) targeting IEEE publication; spearheaded a Maharashtra-level CTF and Wireshark workshop.',
    tags: ['BlockVerify', 'CTF', 'Wireshark'],
  },
  {
    icon: Wrench,
    iconStyle: 'bg-success/10 text-success',
    title: 'Maintenance Councillor',
    subtitle: 'First-Year Hostel, VNIT Nagpur',
    meta: '2024 – 2025',
    description:
      'Managed hostel maintenance operations, infrastructure coordination, and resident issue resolution for first-year students.',
    tags: ['Operations', 'Leadership'],
  },
];

const CardGrid = ({ items }: { items: CardItem[] }) => (
  <div className="grid md:grid-cols-3 gap-6">
    {items.map((item) => (
      <div
        key={item.title}
        className="group glass-card rounded-2xl p-6 hover:border-accent/40 hover:-translate-y-1 transition-all duration-300 flex flex-col"
      >
        <div className="flex items-start justify-between gap-2 mb-5">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${item.iconStyle}`}>
            <item.icon className="w-6 h-6" />
          </div>
          <span className="text-xs font-medium text-muted-foreground bg-secondary/70 border border-border/60 px-2.5 py-1 rounded-full">
            {item.meta}
          </span>
        </div>

        <h3 className="font-heading text-lg font-bold text-foreground mb-1 group-hover:text-accent transition-colors">
          {item.title}
        </h3>
        <h4 className="font-heading text-xs font-semibold text-primary mb-4">
          {item.subtitle}
        </h4>

        <p className="font-body text-sm text-muted-foreground mb-6 leading-relaxed flex-1">
          {item.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 text-xs font-medium bg-secondary/70 border border-border/60 rounded-full text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    ))}
  </div>
);

const AchievementsSection = () => {
  return (
    <section id="achievements" className="py-24 relative">
      <div className="container mx-auto px-6">
        <SectionHeader
          badge="Recognition & Leadership"
          title="Honors &"
          highlight="Positions"
          subtitle="National hackathon recognition, competitive fellowships, academic honors, and campus leadership at VNIT Nagpur."
        />

        <div className="max-w-6xl mx-auto space-y-12">
          <div>
            <div className="flex items-center gap-2.5 mb-6">
              <span className="w-2.5 h-2.5 rounded-full bg-accent" />
              <h3 className="font-heading text-lg font-bold text-foreground">
                Honors &amp; Achievements
              </h3>
            </div>
            <CardGrid items={honors} />
          </div>

          <div>
            <div className="flex items-center gap-2.5 mb-6">
              <span className="w-2.5 h-2.5 rounded-full bg-primary" />
              <h3 className="font-heading text-lg font-bold text-foreground">
                Positions of Responsibility
              </h3>
            </div>
            <CardGrid items={positions} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
