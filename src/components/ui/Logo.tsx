import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="font-head text-2xl font-bold tracking-tight text-foreground">
      bil<span className="text-accent">d</span>ee
    </Link>
  );
}
