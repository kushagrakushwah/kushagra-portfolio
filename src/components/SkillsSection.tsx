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
    name: 'Web & APIs',
    skills: [
      { name: 'FastAPI & Pydantic', tier: 'CORE', fill: 94 },
      { name: 'Next.js 14 & React / Vite', tier: 'PRODUCTION', fill: 88 },
      { name: 'REST APIs & WebSockets', tier: 'CORE', fill: 92 },
      { name: 'Laravel MVC', tier: 'PRODUCTION', fill: 84 },
      { name: 'HTML / CSS', tier: 'CORE', fill: 90 },
    ],
  },
  {
    name: 'Security & AI',
    skills: [
      { name: 'BAS / Red-Teaming & MITRE ATT&CK', tier: 'CORE', fill: 94 },
      { name: 'LLM Agents & GRPO / RL', tier: 'RESEARCH', fill: 90 },
      { name: 'Nmap & Wireshark', tier: 'PRODUCTION', fill: 86 },
      { name: 'OpenCV & Computer Vision', tier: 'PRODUCTION', fill: 84 },
    ],
  },
  {
    name: 'Data, ML & OR',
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
  CORE: 'text-accent border-accent/30 bg-accent/10',
  PRODUCTION: 'text-primary border-primary/30 bg-primary/10',
  RESEARCH: 'text-success border-success/30 bg-success/10',
  ACADEMIC: 'text-foreground border-border bg-secondary',
};

const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6">
        <SectionHeader
          badge="Technical Stack"
          title="Skills &"
          highlight="Tooling"
          subtitle="Core programming languages, security telemetry frameworks, machine learning libraries, and optimization engines."
        />

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2.5 mb-10 justify-center">
          {skillCategories.map((category, index) => (
            <button
              key={category.name}
              type="button"
              onClick={() => setActiveCategory(index)}
              className={`px-5 py-2 font-heading text-xs sm:text-sm font-medium rounded-full border transition-all duration-300 ${
                activeCategory === index
                  ? 'bg-accent text-accent-foreground border-accent shadow-saffron'
                  : 'bg-card/60 text-muted-foreground border-border/70 hover:border-accent/50 hover:text-foreground'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Skills display */}
        <div className="max-w-3xl mx-auto">
          <div className="glass-card rounded-2xl p-6 md:p-8">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-border/60">
              <span className="font-heading font-semibold text-foreground">
                {skillCategories[activeCategory].name}
              </span>
              <span className="text-xs font-medium text-muted-foreground">
                {skillCategories[activeCategory].skills.length} competencies
              </span>
            </div>

            <div className="space-y-6">
              {skillCategories[activeCategory].skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between items-center gap-3 mb-2">
                    <span className="font-heading text-sm md:text-base font-medium text-foreground">
                      {skill.name}
                    </span>
                    <span
                      className={`text-[11px] font-heading font-semibold px-2.5 py-0.5 rounded-full border ${tierStyle[skill.tier]}`}
                    >
                      {skill.tier}
                    </span>
                  </div>

                  <div className="relative h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="absolute inset-y-0 left-0 bg-gradient-to-r from-accent via-[#ffb347] to-primary rounded-full transition-all duration-700 ease-out"
                      style={{ width: `${skill.fill}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
