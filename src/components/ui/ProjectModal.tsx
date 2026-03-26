'use client';

import { useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, ExternalLink, Gift, Building2, FileText, Link2, Zap, CheckCircle2,
  BarChart3, Landmark, Search, Upload, Users, Headphones, ClipboardCheck,
  Bell, Shield, DollarSign, ClipboardList, Target, BookOpen, Brain,
  AlertTriangle, Plug,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { LinkButton } from '@/components/ui/Button';

const iconMap: Record<string, LucideIcon> = {
  Building2, FileText, Link2, Zap, CheckCircle2, BarChart3, Landmark,
  Search, Upload, Users, Headphones, ClipboardCheck, Bell, Shield,
  DollarSign, ClipboardList, Target, BookOpen, Brain, AlertTriangle, Plug,
};
import { TagChip } from '@/components/ui/TagChip';
import type { Project } from '@/types';

type ProjectModalProps = {
  project: Project | null;
  onClose: () => void;
};

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, handleKeyDown]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ duration: 0.3, ease: 'easeOut' as const }}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-surface border border-border p-6 md:p-8"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 flex items-center justify-center w-8 h-8 rounded-lg bg-surface-2 text-muted hover:text-foreground transition-colors cursor-pointer"
              aria-label="Fechar"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header */}
            <span
              className="inline-block text-[10px] font-bold tracking-widest uppercase mb-2"
              style={{ color: project.accentColor }}
            >
              {project.category}
            </span>
            <h3 id="modal-title" className="font-head text-2xl md:text-3xl font-bold text-foreground mb-2">
              {project.title}
            </h3>
            <p className="text-muted mb-6">{project.tagline}</p>

            <hr className="border-border mb-6" />

            {/* Description */}
            <h4 className="font-head text-sm font-semibold text-foreground uppercase tracking-wider mb-3">
              Sobre o projeto
            </h4>
            <p className="text-sm text-muted leading-relaxed mb-6">{project.description}</p>

            {/* Target */}
            <div className="rounded-xl bg-surface-2 border border-border p-4 mb-6">
              <p className="text-sm text-muted">
                <strong className="text-foreground">Para quem é:</strong> {project.target}
              </p>
            </div>

            {/* Free calculator callout for FGTS */}
            {project.hasFreeCalculator && project.freeCalculatorUrl && (
              <div
                className="rounded-xl border p-4 mb-6 flex items-start gap-3"
                style={{
                  borderColor: `${project.accentColor}33`,
                  backgroundColor: `${project.accentColor}0a`,
                }}
              >
                <Gift className="w-5 h-5 mt-0.5 shrink-0" style={{ color: project.accentColor }} />
                <div>
                  <p className="text-sm text-muted">
                    <strong className="text-foreground">Calculadora gratuita disponível!</strong>{' '}
                    {project.freeCalculatorText}{' '}
                    <a
                      href={project.freeCalculatorUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold hover:underline"
                      style={{ color: project.accentColor }}
                    >
                      Testar agora &rarr;
                    </a>
                  </p>
                </div>
              </div>
            )}

            {/* Pricing plans for Incide */}
            {project.pricingPlans && (
              <div
                className="rounded-xl border p-4 mb-6"
                style={{
                  borderColor: `${project.accentColor}33`,
                  backgroundColor: `${project.accentColor}0a`,
                }}
              >
                <span
                  className="block text-[10px] font-bold tracking-widest uppercase mb-3"
                  style={{ color: project.accentColor }}
                >
                  Planos disponíveis
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {project.pricingPlans.map((plan) => (
                    <div
                      key={plan.name}
                      className={`text-center p-3 rounded-lg ${
                        plan.highlight
                          ? 'border'
                          : 'bg-surface-2'
                      }`}
                      style={plan.highlight ? {
                        borderColor: `${project.accentColor}4d`,
                        backgroundColor: `${project.accentColor}1a`,
                      } : undefined}
                    >
                      <div
                        className="font-bold text-sm"
                        style={plan.highlight ? { color: project.accentColor } : undefined}
                      >
                        {plan.name}
                      </div>
                      <div className="text-xs text-muted mt-0.5">{plan.price}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Features */}
            <h4 className="font-head text-sm font-semibold text-foreground uppercase tracking-wider mb-3">
              Funcionalidades
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              {project.features.map((feature) => {
                const Icon = iconMap[feature.icon];
                return (
                  <div key={feature.title} className="flex gap-3">
                    <div
                      className="flex items-center justify-center w-9 h-9 rounded-lg shrink-0"
                      style={{ backgroundColor: `${project.accentColor}15` }}
                    >
                      {Icon && <Icon className="w-4 h-4" style={{ color: project.accentColor }} />}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-foreground">{feature.title}</div>
                      <div className="text-xs text-muted">{feature.description}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Tags */}
            <h4 className="font-head text-sm font-semibold text-foreground uppercase tracking-wider mb-3">
              Tecnologias & Características
            </h4>
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tags.map((tag) => (
                <TagChip key={tag} color={project.accentColor}>
                  {tag}
                </TagChip>
              ))}
            </div>

            <hr className="border-border mb-6" />

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              <LinkButton
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                {project.urlLabel} <ExternalLink className="w-4 h-4" />
              </LinkButton>
              <LinkButton href="#contato" variant="ghost" onClick={onClose} className="flex-1">
                Quero algo parecido &rarr;
              </LinkButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
