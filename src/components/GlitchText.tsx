import { cn } from '@/lib/utils';

interface GlitchTextProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'span' | 'p';
}

const GlitchText = ({ text, className, as: Component = 'span' }: GlitchTextProps) => {
  return <Component className={cn('relative inline-block', className)}>{text}</Component>;
};

export default GlitchText;
