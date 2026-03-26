import { LinkButton } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center relative z-10">
      <div className="text-center px-6">
        <h1 className="font-head text-6xl md:text-8xl font-bold text-accent mb-4">404</h1>
        <p className="text-muted text-lg mb-8">Página não encontrada.</p>
        <LinkButton href="/">Voltar ao início</LinkButton>
      </div>
    </div>
  );
}
