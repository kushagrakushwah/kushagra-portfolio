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
    color: 'text-primary',
  },
  {
    value: '99.81%',
    label: 'Milk Volume Recovery',
    detail: '83,981 L served via 52 mixed vehicles using OR-Tools GLS (P = 100,000)',
    color: 'text-success',
  },
  {
    value: '-60.4%',
    label: 'Daily Operating Cost',
    detail: 'Rs. 4,77,214.77/day vs. Rs. 12,01,117.13 heavy tankers (-31.4% vs. medium)',
    color: 'text-accent',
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
    <section id="publications" className="py-24 relative">
      <div className="container mx-auto px-6">
        <SectionHeader
          badge="Peer-Reviewed & Ongoing Research"
          title="Research &"
          highlight="Publications"
          subtitle="Published combinatorial logistics research alongside ongoing static program analysis work with IIT Bombay."
        />

        <div className="max-w-5xl mx-auto space-y-6">
          {/* Primary Springer SoCTA 2026 Card */}
          <article className="glass-card gradient-border rounded-2xl overflow-hidden">
            {/* Top Status Strip */}
            <div className="bg-secondary/50 px-6 py-4 border-b border-border/60 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-success/15 text-success border border-success/30">
                  <Award className="w-3.5 h-3.5" />
                  Oral Presentation · Top 15% of 732
                </span>
                <span className="px-3 py-1 rounded-full bg-primary/15 text-primary border border-primary/30">
                  Springer LNNS · Scopus-Indexed
                </span>
                <span className="px-3 py-1 rounded-full bg-accent/15 text-accent border border-accent/30">
                  Accepted (To Appear)
                </span>
              </div>
              <span className="text-xs font-medium text-muted-foreground">
                Paper ID: 216 · Acceptance: 20.49%
              </span>
            </div>

            <div className="p-6 md:p-8">
              {/* Title */}
              <div className="flex items-start gap-4 mb-4">
                <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h3 className="font-heading text-xl md:text-2xl font-bold text-foreground leading-snug">
                  A Heterogeneous Fleet Approach to the Capacitated Multi-Depot Vehicle Routing Problem with Time Windows for Indian Cooperative Dairy
                </h3>
              </div>

              {/* Authors & Venue */}
              <div className="space-y-2 mb-6 pl-0 md:pl-15">
                <p className="font-body text-sm md:text-base text-muted-foreground">
                  Raj Patil*, <span className="text-foreground font-semibold">Kushagra Kushwah*</span>{' '}
                  <span className="text-xs font-medium text-accent">(equal contribution)</span>, Anshul Agarwal, Manish Kurhekar{' '}
                  <span className="text-muted-foreground/80">— Dept. of CSE, VNIT Nagpur</span>
                </p>
                <p className="text-xs md:text-sm font-medium text-primary">
                  11th International Conference on Soft Computing: Theories and Applications (SoCTA 2026), SVNIT Surat (Dec 4–5, 2026) · Lecture Notes in Networks and Systems (LNNS), Springer Nature
                </p>
              </div>

              {/* 3 Metric Highlights */}
              <div className="grid md:grid-cols-3 gap-4 mb-6">
                {paperMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="bg-secondary/40 border border-border/60 rounded-2xl p-4 hover:border-primary/40 transition-colors"
                  >
                    <div className={`font-heading text-2xl font-bold mb-1 ${metric.color}`}>
                      {metric.value}
                    </div>
                    <div className="font-heading text-sm font-semibold text-foreground mb-1">
                      {metric.label}
                    </div>
                    <p className="font-body text-xs text-muted-foreground leading-relaxed">
                      {metric.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Key Technical Contributions */}
              <div className="space-y-3 mb-6 bg-background/50 border border-border/60 rounded-2xl p-5">
                {paperContributions.map((item) => (
                  <div key={item.heading} className="font-body text-sm text-muted-foreground leading-relaxed">
                    <span className="font-heading text-xs font-semibold text-accent mr-2">
                      {item.heading}:
                    </span>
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
                  <Button variant="default" size="sm">
                    <Github className="w-4 h-4" />
                    Source Code
                  </Button>
                </a>

                <Button variant="outline" size="sm" onClick={handleCopyBibtex}>
                  {copied ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'BibTeX Copied' : 'Copy BibTeX'}
                </Button>
              </div>
            </div>
          </article>

          {/* Active Research Track */}
          <div className="glass-card rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-primary/40 transition-colors">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0">
                <FlaskConical className="w-6 h-6" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="text-xs font-medium text-muted-foreground">
                    Active Research Track
                  </span>
                  <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-primary/15 text-primary border border-primary/25">
                    Targeting Conference Publication
                  </span>
                </div>
                <h4 className="font-heading font-bold text-base md:text-lg text-foreground">
                  Novel Points-To Analysis &amp; Bit-Vector Data Flow Frameworks
                </h4>
                <p className="font-body text-sm text-muted-foreground mt-1 leading-relaxed">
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
