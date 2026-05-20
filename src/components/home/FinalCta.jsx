import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function FinalCta() {
  const { t } = useLanguage();

  return (
    <section className="py-28 lg:py-40 bg-bark relative overflow-hidden">
      {/* Subtle decorative lines */}
      <div className="absolute inset-0 flex justify-between px-[15%]">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="w-px h-full bg-paper/[0.03]" />
        ))}
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="font-heading text-3xl sm:text-4xl lg:text-6xl font-light text-paper mb-10 leading-tight max-w-3xl mx-auto"
        >
          {t('finalCta.title')}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            to="/sample-request"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-clay text-bark font-medium text-sm tracking-wide hover:bg-oak transition-colors"
          >
            {t('finalCta.cta1')}
            <ArrowRight size={16} />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-paper/20 text-paper text-sm tracking-wide hover:bg-paper/5 transition-colors"
          >
            {t('finalCta.cta2')}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}