import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function SpecCta() {
  const { t } = useLanguage();

  return (
    <section className="py-24 lg:py-32 bg-paper">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="max-w-2xl mx-auto text-center"
        >
          <h2 className="font-heading text-3xl lg:text-4xl font-light text-bark mb-4">
            {t('specCta.title')}
          </h2>
          <p className="text-bark/55 text-lg mb-8">
            {t('specCta.text')}
          </p>
          <Link
            to="/technical-library"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-bark text-paper text-sm font-medium tracking-wide hover:bg-umber transition-colors"
          >
            {t('specCta.cta')}
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}