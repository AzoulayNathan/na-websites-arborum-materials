import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-bark">
      {/* Layered material panels background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-bark via-umber to-bark" />
        {/* Decorative panels */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 0.08 }}
          transition={{ duration: 2, ease: 'easeOut' }}
          className="absolute top-0 left-0 w-1/3 h-full bg-clay"
        />
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 0.05 }}
          transition={{ duration: 2.2, ease: 'easeOut', delay: 0.2 }}
          className="absolute top-0 right-0 w-1/4 h-full bg-moss"
        />
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 0.06 }}
          transition={{ duration: 2.4, ease: 'easeOut', delay: 0.4 }}
          className="absolute bottom-0 left-1/4 w-1/2 h-2/3 bg-oak"
        />
        {/* Grain texture overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
        }} />
        {/* Vertical thin lines */}
        <div className="absolute inset-0 flex justify-between px-[10%]">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 1.5, delay: 0.3 + i * 0.15, ease: 'easeOut' }}
              className="w-px h-full bg-paper/[0.04] origin-top"
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12 w-full pt-24 pb-16 lg:pt-32 lg:pb-24">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="font-mono text-xs tracking-[0.3em] uppercase text-clay mb-6"
          >
            {t('hero.eyebrow')}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="font-heading text-4xl sm:text-5xl lg:text-7xl font-light text-paper leading-[1.1] mb-6"
          >
            {t('hero.headline')}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="text-paper/60 text-lg lg:text-xl font-light leading-relaxed max-w-2xl mb-10"
          >
            {t('hero.sub')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="flex flex-col sm:flex-row gap-4 mb-10"
          >
            <Link
              to="/sample-request"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-clay text-bark font-medium text-sm tracking-wide hover:bg-oak transition-colors duration-300"
            >
              {t('hero.cta1')}
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/materials"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-paper/20 text-paper text-sm tracking-wide hover:bg-paper/5 transition-colors duration-300"
            >
              {t('hero.cta2')}
            </Link>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.7 }}
            className="font-mono text-[11px] tracking-wider text-paper/30 uppercase"
          >
            {t('hero.trust')}
          </motion.p>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-paper to-transparent" />
    </section>
  );
}