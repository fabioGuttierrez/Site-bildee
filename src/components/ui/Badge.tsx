type BadgeProps = {
  children: React.ReactNode;
  variant?: 'default' | 'live';
  className?: string;
};

export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  if (variant === 'live') {
    return (
      <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold tracking-widest uppercase text-accent ${className}`}>
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
        </span>
        {children}
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-4 py-1.5 text-xs font-medium text-accent ${className}`}>
      {children}
    </span>
  );
}
