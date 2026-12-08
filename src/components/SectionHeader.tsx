import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  badge?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  className?: string;
}

const SectionHeader = ({
  badge,
  title,
  highlight,
  subtitle,
  className,
}: SectionHeaderProps) => {
  return (
    <div className={cn('text-center max-w-3xl mx-auto mb-14', className)}>
      {badge && (
        <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-secondary border border-border/60 text-xs sm:text-sm font-medium text-muted-foreground mb-4">
          {badge}
        </div>
      )}
      <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground leading-tight">
        {title}{' '}
        {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className="font-body text-muted-foreground text-base md:text-lg mt-4 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
