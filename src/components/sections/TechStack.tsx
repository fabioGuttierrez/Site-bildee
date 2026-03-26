'use client';

import { SectionHeader } from '@/components/ui/SectionHeader';
import { TagChip } from '@/components/ui/TagChip';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { techStack } from '@/lib/techStack';

export function TechStack() {
  return (
    <section id="stack" className="relative z-10 py-24 bg-surface">
      <div className="max-w-[1160px] mx-auto px-6">
        <SectionHeader
          tag="Stack"
          title="Tecnologias que dominamos"
          subtitle="Escolhemos a ferramenta certa para cada problema, não a mais popular."
        />

        <ScrollReveal>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {techStack.map((tech) => (
              <TagChip key={tech.name} highlight={tech.highlight}>
                {tech.name}
              </TagChip>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
