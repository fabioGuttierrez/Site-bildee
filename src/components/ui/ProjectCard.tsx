'use client';

import { ExternalLink } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { TagChip } from '@/components/ui/TagChip';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import type { Project } from '@/types';

type ProjectCardProps = {
  project: Project;
  onOpenModal: (id: string) => void;
  delay?: number;
};

export function ProjectCard({ project, onOpenModal, delay = 0 }: ProjectCardProps) {
  const isFeatured = project.featured;

  return (
    <ScrollReveal delay={delay} className={isFeatured ? 'col-span-full' : ''}>
      <div
        className={`group relative rounded-2xl border border-border bg-surface overflow-hidden transition-all duration-300 hover:border-accent/20 hover:-translate-y-1 hover:shadow-lg ${
          isFeatured ? 'grid grid-cols-1 md:grid-cols-2' : ''
        }`}
      >
        {/* Thumbnail */}
        <div
          className={`relative ${isFeatured ? 'min-h-[280px]' : 'h-48'} overflow-hidden`}
          style={{
            background: `linear-gradient(135deg, ${project.accentColor}22, ${project.accentColor}08)`,
          }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <span
              className="font-head text-4xl md:text-5xl font-bold opacity-20"
              style={{ color: project.accentColor }}
            >
              {project.title}
            </span>
          </div>
          <div className="absolute top-4 left-4">
            <Badge variant="live">ao vivo</Badge>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <span
            className="inline-block text-[10px] font-bold tracking-widest uppercase mb-2"
            style={{ color: project.accentColor }}
          >
            {project.category}
          </span>
          <h3 className="font-head text-xl font-bold text-foreground mb-2">
            {project.title}
          </h3>
          <p className="text-sm text-muted mb-4 line-clamp-2">
            {project.tagline}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.tags.slice(0, 4).map((tag) => (
              <TagChip key={tag} color={project.accentColor}>
                {tag}
              </TagChip>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenModal(project.id)}
              className="text-sm font-medium text-accent hover:underline cursor-pointer"
            >
              Ver detalhes
            </button>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground transition-colors"
            >
              Visitar <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}
