interface EyebrowProps {
  n: string;
  children: React.ReactNode;
  className?: string;
}

/** Section marker: a small index and label, Apple-style. */
const Eyebrow = ({ n, children, className = "" }: EyebrowProps) => (
  <div className={`flex items-center gap-3 text-sm text-muted-foreground ${className}`}>
    <span className="tabular">{n}</span>
    <span className="w-6 h-px bg-border" />
    <span>{children}</span>
  </div>
);

export default Eyebrow;
