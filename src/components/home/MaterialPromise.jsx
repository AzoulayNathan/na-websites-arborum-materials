import React from 'react';
import { useLanguage } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { Volume2, Fingerprint, Leaf } from 'lucide-react';

const cards = [
  { key: 'card1', textKey: 'card1text', icon: Volume2, color: 'bg-clay/10', iconColor: 'text-clay' },
  { key: 'card2', textKey: 'card2text', icon: Fingerprint, color: 'bg-oak/10', iconColor: 'text-oak' },
  { key: 'card3', textKey: 'card3text', icon: Leaf, color: 'bg-moss/10', iconColor: 'text-moss' },
];

export default function MaterialPromise() {
  const { t } = useLanguage();

  return (
    <section className="py-24 lg:py-32 bg-paper">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mb-16"
        >
          <h2 className="font-heading text-3xl lg:text-5xl font-light text-bark mb-5 leading-tight">
            {t('promise.title')}
          </h2>
          <p className="text-lg text-bark/60 font-light leading-relaxed">
            {t('promise.text')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {cards.map((card, i) => (
            <motion.div
              key={card.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group p-8 lg:p-10 bg-limestone/50 border border-bark/5 hover:border-clay/20 transition-all duration-500"
            >
              <div className={`w-12 h-12 ${card.color} rounded-sm flex items-center justify-center mb-6`}>
                <card.icon size={22} className={card.iconColor} />
              </div>
              <h3 className="font-heading text-xl lg:text-2xl font-medium text-bark mb-3">
                {t(`promise.${card.key}`)}
              </h3>
              <p className="text-bark/55 leading-relaxed text-sm">
                {t(`promise.${card.textKey}`)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}