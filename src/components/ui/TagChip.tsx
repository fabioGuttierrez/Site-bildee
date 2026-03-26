type TagChipProps = {
  children: React.ReactNode;
  highlight?: boolean;
  color?: string;
};

export function TagChip({ children, highlight, color }: TagChipProps) {
  if (color) {
    return (
      <span
        className="inline-block rounded-full px-3 py-1 text-xs font-medium border"
        style={{
          color,
          borderColor: `${color}33`,
          backgroundColor: `${color}0d`,
        }}
      >
        {children}
      </span>
    );
  }

  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-medium border transition-colors ${
        highlight
          ? 'border-accent/30 text-accent bg-accent/5 hover:bg-accent/10'
          : 'border-border text-muted bg-surface hover:text-foreground'
      }`}
    >
      {children}
    </span>
  );
}
