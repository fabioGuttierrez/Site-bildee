import { Logo } from '@/components/ui/Logo';
import { COMPANY } from '@/lib/constants';
import { MessageCircle, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface relative z-10">
      <div className="max-w-[1160px] mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-center md:items-start gap-3">
            <Logo />
            <p className="text-sm text-muted text-center md:text-left">
              {COMPANY.legalName}
              <br />
              {COMPANY.city}, {COMPANY.state}
            </p>
          </div>

          <div className="flex items-center gap-6">
            <a
              href={COMPANY.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              {COMPANY.whatsapp.display}
            </a>
            <a
              href={`mailto:${COMPANY.email}`}
              className="flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors"
            >
              <Mail className="w-4 h-4" />
              {COMPANY.email}
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} {COMPANY.name} — {COMPANY.legalName}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
