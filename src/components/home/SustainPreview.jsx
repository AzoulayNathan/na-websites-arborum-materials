import React from 'react';
import { useLanguage } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { Sprout, RefreshCcw, Eye, FileText } from 'lucide-react';

const pillars = [
  { icon: Sprout, en: 'Bio-based inputs', fr: 'Intrants biosourcés' },
  { icon: RefreshCcw, en: 'Modular replacement', fr: 'Remplacement modulaire' },
  { icon: Eye, en: 'Low visual fatigue', fr: 'Faible fatigue visuelle' },
  { icon: FileText, en: 'Clear specification data', fr: 'Données de prescription claires' },
];

export default function SustainPreview() {
  const { t, lang } = useLanguage();

  return (
    <section className="py-24 lg:py-32 bg-moss/10">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
          >
            <h2 className="font-heading text-3xl lg:text-4xl font-light text-bark mb-5 leading-tight">
              {t('sustainPreview.title')}
            </h2>
            <p className="text-bark/55 leading-relaxed text-lg font-light">
              {t('sustainPreview.text')}
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {pillars.map((pillar, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-6 bg-paper border border-moss/15 hover:border-moss/30 transition-colors duration-300"
              >
                <pillar.icon size={20} className="text-moss mb-3" strokeWidth={1.5} />
                <p className="text-sm font-medium text-bark">
                  {lang === 'en' ? pillar.en : pillar.fr}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}