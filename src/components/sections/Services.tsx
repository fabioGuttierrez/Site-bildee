'use client';

import {
  Settings, Users, Scale, BarChart3, Link2, Rocket,
} from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { services } from '@/lib/services';
import type { LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Settings, Users, Scale, BarChart3, Link2, Rocket,
};

export function Services() {
  return (
    <section id="servicos" className="relative z-10 py-24">
      <div className="max-w-[1160px] mx-auto px-6">
        <SectionHeader
          tag="Serviços"
          title="O que construímos"
          subtitle="Soluções que resolvem problemas reais — sem gambiarra, sem planilha, sem limitação."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon];
            return (
              <ScrollReveal key={service.title} delay={i * 0.08}>
                <div className="group p-6 rounded-2xl bg-surface border border-border hover:border-accent/20 hover:bg-surface-2 transition-all duration-300">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-accent/10 text-accent mb-5">
                    {Icon && <Icon className="w-6 h-6" />}
                  </div>
                  <h3 className="font-head text-lg font-semibold text-foreground mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
