import { useState } from 'react';
import SectionHeader from './SectionHeader';

type SkillTier = 'CORE' | 'PRODUCTION' | 'RESEARCH' | 'ACADEMIC';

interface SkillItem {
  name: string;
  tier: SkillTier;
  fill: number;
}

interface SkillCategory {
  name: string;
  skills: SkillItem[];
}

const skillCategories: SkillCategory[] = [
  {
    name: 'Languages',
    skills: [
      { name: 'Python', tier: 'CORE', fill: 95 },
      { name: 'C / C++', tier: 'CORE', fill: 92 },
      { name: 'TypeScript / JavaScript', tier: 'PRODUCTION', fill: 88 },
      { name: 'SQL', tier: 'PRODUCTION', fill: 86 },
      { name: 'PHP', tier: 'PRODUCTION', fill: 82 },
    ],
  },
  {
    name: 'Web_&_APIs',
    skills: [
      { name: 'FastAPI & Pydantic', tier: 'CORE', fill: 94 },
      { name: 'Next.js 14 & React / Vite', tier: 'PRODUCTION', fill: 88 },
      { name: 'REST APIs & WebSockets', tier: 'CORE', fill: 92 },
      { name: 'Laravel MVC', tier: 'PRODUCTION', fill: 84 },
      { name: 'HTML / CSS', tier: 'CORE', fill: 90 },
    ],
  },
  {
    name: 'Security_&_AI',
    skills: [
      { name: 'BAS / Red-Teaming & MITRE ATT&CK', tier: 'CORE', fill: 94 },
      { name: 'LLM Agents & GRPO / RL', tier: 'RESEARCH', fill: 90 },
      { name: 'Nmap & Wireshark', tier: 'PRODUCTION', fill: 86 },
      { name: 'OpenCV & Computer Vision', tier: 'PRODUCTION', fill: 84 },
    ],
  },
  {
    name: 'Data_ML_&_OR',
    skills: [
      { name: 'Google OR-Tools (CP-SAT) & OSRM', tier: 'RESEARCH', fill: 95 },
      { name: 'Pandas & NumPy', tier: 'CORE', fill: 92 },
      { name: 'Scikit-learn & TensorFlow', tier: 'PRODUCTION', fill: 85 },
      { name: 'HuggingFace & MediaPipe', tier: 'RESEARCH', fill: 86 },
    ],
  },
  {
    name: 'DevOps',
    skills: [
      { name: 'Docker & Kubernetes (HPA)', tier: 'PRODUCTION', fill: 88 },
      { name: 'ELK Stack Telemetry', tier: 'PRODUCTION', fill: 84 },
      { name: 'Git & GitHub', tier: 'CORE', fill: 95 },
      { name: 'MySQL', tier: 'PRODUCTION', fill: 88 },
    ],
  },
  {
    name: 'Coursework',
    skills: [
      { name: 'Data Structures & Algorithms', tier: 'ACADEMIC', fill: 95 },
      { name: 'Operating Systems & DBMS', tier: 'ACADEMIC', fill: 90 },
      { name: 'OOPs (C++) & Artificial Intelligence', tier: 'ACADEMIC', fill: 90 },
      { name: 'Discrete Math, Probability & Statistics', tier: 'ACADEMIC', fill: 88 },
    ],
  },
];

const tierStyle: Record<SkillTier, string> = {
  CORE: 'text-primary border-primary/40 bg-primary/10',
  PRODUCTION: 'text-secondary border-secondary/40 bg-secondary/10',
  RESEARCH: 'text-accent border-accent/40 bg-accent/10',
  ACADEMIC: 'text-primary/90 border-primary/30 bg-primary/5',
};

const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-4">
        <SectionHeader number="07" title="Tech_Stack" />

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 mb-12 justify-center">
          {skillCategories.map((category, index) => (
            <button
              key={category.name}
              onClick={() => setActiveCategory(index)}
              className={`px-5 py-2 font-mono text-xs md:text-sm rounded border transition-all duration-300 ${
                activeCategory === index
                  ? 'bg-primary text-primary-foreground border-primary shadow-neon-sm'
                  : 'bg-transparent text-muted-foreground border-primary/30 hover:border-primary hover:text-primary'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Skills display */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-card/50 border border-primary/20 rounded-lg p-6 md:p-8">
            {/* Terminal header */}
            <div className="flex items-center gap-2 mb-6 pb-4 border-b border-primary/20">
              <span className="font-mono text-sm text-muted-foreground">
                <span className="text-accent">$</span> analyze --skills{' '}
                {skillCategories[activeCategory].name.toLowerCase()}
              </span>
            </div>

            {/* Skills grid */}
            <div className="space-y-6">
              {skillCategories[activeCategory].skills.map((skill, index) => (
                <div key={skill.name} className="group">
                  <div className="flex justify-between items-center gap-3 mb-2">
                    <span className="font-mono text-sm md:text-base text-primary">
                      {skill.name}
                    </span>
                    <span
                      className={`font-mono text-[11px] px-2 py-0.5 rounded border ${tierStyle[skill.tier]}`}
                    >
                      {skill.tier}
                    </span>
                  </div>

                  {/* Power gauge */}
                  <div className="relative h-2.5 bg-muted rounded-full overflow-hidden">
                    <div className="absolute inset-0 flex">
                      {[...Array(10)].map((_, i) => (
                        <div
                          key={i}
                          className="flex-1 border-r border-background/30 last:border-r-0"
                        />
                      ))}
                    </div>

                    <div
                      className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-1000 ease-out group-hover:shadow-neon-sm"
                      style={{
                        width: `${skill.fill}%`,
                        animationDelay: `${index * 100}ms`,
                      }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="mt-8 pt-4 border-t border-primary/20">
              <div className="font-mono text-xs text-muted-foreground">
                <span className="text-accent">&gt;</span> Analysis complete.{' '}
                {skillCategories[activeCategory].skills.length} modules active in{' '}
                {skillCategories[activeCategory].name}.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
