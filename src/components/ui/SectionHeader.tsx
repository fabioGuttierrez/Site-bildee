'use client';

import { motion } from 'framer-motion';

type SectionHeaderProps = {
  tag: string;
  title: string;
  subtitle?: string;
};

export function SectionHeader({ tag, title, subtitle }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="text-center mb-16"
    >
      <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-accent mb-4">
        {tag}
      </span>
      <h2 className="font-head text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-muted max-w-2xl mx-auto text-base md:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
