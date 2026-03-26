'use client';

import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { LinkButton } from '@/components/ui/Button';
import { MessageCircle, Mail, ArrowUpRight } from 'lucide-react';
import { COMPANY } from '@/lib/constants';

export function Contact() {
  return (
    <section id="contato" className="relative z-10 py-24">
      <div className="max-w-[1160px] mx-auto px-6">
        <SectionHeader
          tag="Contato"
          title="Vamos conversar?"
          subtitle="A primeira conversa é sem compromisso. Conte seu desafio e vemos como ajudar."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left - Contact cards */}
          <ScrollReveal>
            <div className="space-y-4">
              {/* WhatsApp card */}
              <a
                href={COMPANY.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-5 p-6 rounded-2xl border border-border bg-surface hover:border-accent/30 hover:bg-surface-2 transition-all duration-300"
              >
                <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-[#25D366]/10 text-[#25D366]">
                  <MessageCircle className="w-7 h-7" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-foreground mb-0.5">WhatsApp</div>
                  <div className="text-muted">{COMPANY.whatsapp.display}</div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-muted group-hover:text-accent transition-colors" />
              </a>

              {/* Email card */}
              <a
                href={`mailto:${COMPANY.email}`}
                className="group flex items-center gap-5 p-6 rounded-2xl border border-border bg-surface hover:border-accent/30 hover:bg-surface-2 transition-all duration-300"
              >
                <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-accent-2/10 text-accent-2">
                  <Mail className="w-7 h-7" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-foreground mb-0.5">E-mail</div>
                  <div className="text-muted">{COMPANY.email}</div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-muted group-hover:text-accent transition-colors" />
              </a>
            </div>
          </ScrollReveal>

          {/* Right - CTA card */}
          <ScrollReveal delay={0.15}>
            <div className="flex flex-col items-center justify-center h-full rounded-2xl border border-accent/20 bg-accent/5 p-8 md:p-12 text-center">
              <div className="font-head text-2xl md:text-3xl font-bold text-foreground mb-4">
                Tem um projeto em mente?
              </div>
              <p className="text-muted mb-8 max-w-sm">
                Explique o desafio por mensagem e em até 24h entraremos em contato para uma conversa — sem compromisso, sem proposta surpresa.
              </p>
              <LinkButton
                href={COMPANY.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="w-4 h-4" />
                Iniciar conversa
              </LinkButton>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
