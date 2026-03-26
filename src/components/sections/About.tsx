'use client';

import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { LinkButton } from '@/components/ui/Button';
import { Search, Layout, Code2, Headphones } from 'lucide-react';
import { COMPANY } from '@/lib/constants';

const processSteps = [
  {
    icon: Search,
    title: 'Diagnóstico',
    description: 'Entendemos sua dor, seu fluxo e o que realmente precisa virar software.',
  },
  {
    icon: Layout,
    title: 'Protótipo & Validação',
    description: 'Desenhamos a interface e validamos com você antes de uma linha de código.',
  },
  {
    icon: Code2,
    title: 'Desenvolvimento Ágil',
    description: 'Sprints semanais com entregas parciais — você acompanha tudo em tempo real.',
  },
  {
    icon: Headphones,
    title: 'Entrega & Suporte',
    description: 'Deploy, treinamento, documentação e suporte contínuo pós-lançamento.',
  },
];

export function About() {
  return (
    <section id="sobre" className="relative z-10 py-24 bg-surface">
      <div className="max-w-[1160px] mx-auto px-6">
        <SectionHeader
          tag="Sobre"
          title="Quem é a Bildee"
          subtitle="Software sob medida, do diagnóstico ao suporte."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left - About text */}
          <ScrollReveal>
            <div className="space-y-5">
              <p className="text-muted leading-relaxed">
                A <strong className="text-foreground">Bildee</strong> é o braço
                digital da Gutierrez Soluções em Tecnologia LTDA. Somos
                especializados em desenvolver sistemas web que resolvem problemas
                reais — desde calculadoras trabalhistas até plataformas SaaS
                multi-tenant.
              </p>
              <p className="text-muted leading-relaxed">
                Cada projeto nasce de uma necessidade legítima. Não vendemos
                template. Não vendemos código genérico. Construímos ferramentas
                que se encaixam no fluxo da sua operação — com a sua regra de
                negócio, a sua identidade e os seus dados.
              </p>
              <p className="text-muted leading-relaxed">
                Nosso foco atual está em soluções para{' '}
                <strong className="text-foreground">
                  Departamento Pessoal, RH, área Jurídico-Trabalhista e
                  automação de processos internos
                </strong>
                . Mas nossa stack e experiência permitem atender praticamente qualquer
                segmento.
              </p>
              <LinkButton
                href={COMPANY.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4"
              >
                Falar com a equipe
              </LinkButton>
            </div>
          </ScrollReveal>

          {/* Right - Process card */}
          <ScrollReveal delay={0.15}>
            <div className="rounded-2xl border border-border bg-background p-6 md:p-8">
              <h3 className="font-head text-lg font-bold text-foreground mb-6">
                Como trabalhamos
              </h3>
              <div className="space-y-6">
                {processSteps.map((step, i) => (
                  <div key={step.title} className="flex gap-4">
                    <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-accent/10 text-accent shrink-0">
                      <step.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-foreground mb-0.5">
                        <span className="text-accent mr-1.5">{String(i + 1).padStart(2, '0')}</span>
                        {step.title}
                      </div>
                      <p className="text-sm text-muted leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
