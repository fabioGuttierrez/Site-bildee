'use client';

import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/Badge';
import { LinkButton } from '@/components/ui/Button';
import { COMPANY } from '@/lib/constants';

const stats = [
  { value: '15+', label: 'Sistemas entregues' },
  { value: '5+', label: 'Anos de experiência' },
  { value: '100%', label: 'Projetos sob medida' },
];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
};

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Gradient blobs */}
      <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-accent/15 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[400px] h-[400px] rounded-full bg-accent-2/15 blur-[120px] pointer-events-none" />

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-[1160px] mx-auto px-6 py-32 text-center"
      >
        <motion.div variants={fadeUp}>
          <Badge className="mb-6">Desenvolvimento Web Sob Medida — Maringá / PR</Badge>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className="font-head text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6 max-w-4xl mx-auto"
        >
          Sua empresa ainda depende de{' '}
          <span className="text-gradient">planilhas e processos manuais</span>?
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="text-muted text-lg md:text-xl max-w-2xl mx-auto mb-10"
        >
          Desenvolvemos sistemas web sob medida que substituem planilhas, automatizam
          operações e escalam junto com seu negócio.
        </motion.p>

        <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <LinkButton
            href={COMPANY.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Iniciar um projeto
          </LinkButton>
          <LinkButton href="#projetos" variant="ghost">
            Ver portfólio
          </LinkButton>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="flex flex-wrap items-center justify-center gap-8 md:gap-16"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-head text-3xl md:text-4xl font-bold text-accent mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
