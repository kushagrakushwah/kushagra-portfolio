import { useState } from 'react';
import { BookOpen, Award, Github, Copy, Check, FlaskConical } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { Button } from './ui/button';
import { toast } from 'sonner';

const BIBTEX_CITATION = `@inproceedings{patil2026heterogeneous,
  title     = {A Heterogeneous Fleet Approach to the Capacitated Multi-Depot Vehicle Routing Problem with Time Windows for Indian Cooperative Dairy},
  author    = {Patil, Raj and Kushwah, Kushagra and Agarwal, Anshul and Kurhekar, Manish},
  booktitle = {Proceedings of the 11th International Conference on Soft Computing: Theories and Applications (SoCTA 2026)},
  series    = {Lecture Notes in Networks and Systems (LNNS)},
  publisher = {Springer Nature},
  address   = {SVNIT Surat, India},
  year      = {2026},
  note      = {Accepted (To Appear), Paper ID: 216, Oral Presentation (Top 15\\%)}
}`;

const paperMetrics = [
  {
    value: '384 × 384',
    label: 'Real-Road OSRM Matrix',
    detail: '147,456 road pairs across 378 VCCs & 6 depots; eliminates 30–50% Euclidean error',
  },
  {
    value: '99.81%',
    label: 'Milk Volume Recovery',
    detail: '83,981 L served via 52 mixed vehicles using OR-Tools GLS (P = 100,000)',
  },
  {
    value: '-60.4%',
    label: 'Daily Operating Cost',
    detail: 'Rs. 4,77,214.77/day vs. Rs. 12,01,117.13 heavy tankers (-31.4% vs. medium)',
  },
];

const paperContributions = [
  {
    heading: 'Real-Road OSRM + CP Formulation',
    body: 'Built a chunked OSRM Table API pipeline across 378 Village Collection Centres (VCCs) and 6 depots (3 MCCs, 3 BMCs) in Maharashtra, enforcing a 5-min pumping delay and 4-hour cold-chain limit.',
  },
  {
    heading: 'Heterogeneous Fleet & Metaheuristics',
    body: 'Modeled a 180-vehicle mixed fleet (1k L Light SCVs, 7k L Medium ICVs, 25k L Heavy tankers) solved via Google OR-Tools Guided Local Search (GLS) with penalty-based node disjunctions, outperforming Greedy, Tabu Search, and Simulated Annealing baselines.',
  },
  {
    heading: 'Impact & Sensitivity Validation',
    body: 'Achieved 99.81% volume recovery across 377/378 VCCs using 41 Light + 11 Medium vehicles, validated across seasonal (±20%), speed, fuel, and payload sensitivity tests.',
  },
];

const PublicationsSection = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyBibtex = async () => {
    try {
      await navigator.clipboard.writeText(BIBTEX_CITATION);
      setCopied(true);
      toast.success('BibTeX citation copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Unable to access clipboard. Please copy manually.');
    }
  };

  return (
    <section id="publications" className="py-20 relative">
      <div className="container mx-auto px-4">
        <SectionHeader number="03" title="Publications" />

        <div className="max-w-5xl mx-auto space-y-6">
          {/* Primary Springer SoCTA 2026 Card */}
          <article className="relative bg-card border border-primary/30 rounded-lg overflow-hidden shadow-neon-sm hover:border-secondary/60 transition-all duration-300">
            {/* Top Status Strip */}
            <div className="bg-muted/50 px-6 py-3 border-b border-primary/20 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-accent/15 text-accent border border-accent/30">
                  <Award className="w-3.5 h-3.5" />
                  Oral Presentation · Top 15% of 732
                </span>
                <span className="px-2.5 py-1 rounded bg-primary/10 text-primary border border-primary/30">
                  Springer LNNS · Scopus-Indexed
                </span>
                <span className="px-2.5 py-1 rounded bg-secondary/10 text-secondary border border-secondary/30">
                  Accepted (To Appear)
                </span>
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                Paper ID: 216 · Acceptance: 20.49%
              </span>
            </div>

            <div className="p-6 md:p-8">
              {/* Title */}
              <div className="flex items-start gap-3 mb-4">
                <BookOpen className="w-6 h-6 text-primary shrink-0 mt-1" />
                <h3 className="font-display text-xl md:text-2xl text-primary leading-snug">
                  A Heterogeneous Fleet Approach to the Capacitated Multi-Depot Vehicle Routing Problem with Time Windows for Indian Cooperative Dairy
                </h3>
              </div>

              {/* Authors & Venue */}
              <div className="space-y-2 mb-6 pl-0 md:pl-9">
                <p className="font-body text-sm md:text-base text-muted-foreground">
                  Raj Patil*, <span className="text-primary font-semibold">Kushagra Kushwah*</span>{' '}
                  <span className="text-xs font-mono text-accent">(equal contribution)</span>, Anshul Agarwal, Manish Kurhekar{' '}
                  <span className="text-muted-foreground/80">— Dept. of CSE, VNIT Nagpur</span>
                </p>
                <p className="font-mono text-xs md:text-sm text-secondary">
                  11th International Conference on Soft Computing: Theories and Applications (SoCTA 2026), SVNIT Surat (Dec 4–5, 2026) · Lecture Notes in Networks and Systems (LNNS), Springer Nature
                </p>
              </div>

              {/* 3 Metric Highlights */}
              <div className="grid md:grid-cols-3 gap-4 mb-6">
                {paperMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="bg-background/60 border border-primary/20 rounded-lg p-4 hover:border-primary/50 transition-colors"
                  >
                    <div className="font-display text-xl text-accent mb-1">{metric.value}</div>
                    <div className="font-mono text-xs text-primary mb-1.5">{metric.label}</div>
                    <p className="font-body text-xs text-muted-foreground leading-relaxed">
                      {metric.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Key Technical Contributions */}
              <div className="space-y-3 mb-6 bg-background/40 border border-primary/10 rounded-lg p-4 md:p-5">
                {paperContributions.map((item) => (
                  <div key={item.heading} className="font-body text-sm text-muted-foreground leading-relaxed">
                    <span className="font-mono text-xs text-secondary mr-2">[{item.heading}]</span>
                    {item.body}
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="https://github.com/kushagrakushwah/Route-Optimisation-OR-Tools"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="neon" size="sm">
                    <Github className="w-4 h-4" />
                    Source_Code
                  </Button>
                </a>

                <Button variant="secondary" size="sm" onClick={handleCopyBibtex}>
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'BibTeX_Copied' : 'Copy_BibTeX'}
                </Button>
              </div>
            </div>
          </article>

          {/* Active Research Track */}
          <div className="bg-card/60 border border-primary/20 rounded-lg p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-primary/40 transition-colors">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-lg bg-secondary/10 border border-secondary/30 flex items-center justify-center shrink-0">
                <FlaskConical className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="font-mono text-xs text-accent">// Active Research Track</span>
                  <span className="px-2 py-0.5 text-[11px] font-mono rounded bg-secondary/10 text-secondary border border-secondary/20">
                    Targeting Conference Publication
                  </span>
                </div>
                <h4 className="font-display text-base md:text-lg text-primary">
                  Novel Points-To Analysis &amp; Bit-Vector Data Flow Frameworks
                </h4>
                <p className="font-body text-sm text-muted-foreground mt-1">
                  With Prof. Uday Khedker (IIT Bombay) &amp; Prof. Swati Jaiswal (VNIT Nagpur) — implementing unpublished PTA variants and extending PTA-Viz (Andersen&apos;s, Steensgaard&apos;s, FS-PTA, LFCPA) with lattice-based fixed-point passes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PublicationsSection;
