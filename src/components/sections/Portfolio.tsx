'use client';

import { useState } from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { ProjectModal } from '@/components/ui/ProjectModal';
import { projects } from '@/lib/projects';

export function Portfolio() {
  const [activeProject, setActiveProject] = useState<string | null>(null);

  const featured = projects.find((p) => p.featured);
  const regular = projects.filter((p) => !p.featured);

  const handleOpenModal = (id: string) => setActiveProject(id);
  const handleCloseModal = () => setActiveProject(null);

  const selectedProject = projects.find((p) => p.id === activeProject) || null;

  return (
    <section id="projetos" className="relative z-10 py-24">
      <div className="max-w-[1160px] mx-auto px-6">
        <SectionHeader
          tag="Portfólio"
          title="Projetos que já estão ao vivo"
          subtitle="Cada projeto nasce de um problema real — e entrega resultado mensurável."
        />

        {/* Featured project */}
        {featured && (
          <div className="mb-6">
            <ProjectCard project={featured} onOpenModal={handleOpenModal} />
          </div>
        )}

        {/* Regular projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {regular.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenModal={handleOpenModal}
              delay={i * 0.08}
            />
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={handleCloseModal} />
    </section>
  );
}
