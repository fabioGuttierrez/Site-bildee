import { type ButtonHTMLAttributes, type AnchorHTMLAttributes } from 'react';

type Variant = 'primary' | 'ghost' | 'outline';

const variants: Record<Variant, string> = {
  primary:
    'bg-accent text-black font-semibold hover:brightness-110 shadow-[0_0_20px_rgba(0,229,160,0.15)]',
  ghost:
    'bg-transparent text-foreground border border-border hover:bg-surface-2',
  outline:
    'bg-transparent text-accent border border-accent/30 hover:bg-accent/10',
};

const base =
  'inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 cursor-pointer';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
};

type LinkButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  href: string;
};

export function Button({ variant = 'primary', className = '', ...props }: ButtonProps) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props} />
  );
}

export function LinkButton({ variant = 'primary', className = '', ...props }: LinkButtonProps) {
  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...props} />
  );
}
