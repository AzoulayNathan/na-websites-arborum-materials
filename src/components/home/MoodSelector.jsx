import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/lib/i18n';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { moodOptions, products } from '@/lib/data';

export default function MoodSelector() {
  const { t, lang } = useLanguage();
  const [selected, setSelected] = useState(null);

  const mood = moodOptions.find(m => m.id === selected);
  const product = mood ? products.find(p => p.id === mood.product) : null;

  return (
    <section className="py-24 lg:py-32 bg-umber text-paper">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="font-heading text-3xl lg:text-5xl font-light mb-12 text-center"
        >
          {t('moodSelector.title')}
        </motion.h2>

        {/* Mood options */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {moodOptions.map((option) => (
            <button
              key={option.id}
              onClick={() => setSelected(option.id === selected ? null : option.id)}
              className={`px-6 py-3 border text-sm font-mono tracking-wider uppercase transition-all duration-300 ${
                selected === option.id
                  ? 'bg-clay text-bark border-clay'
                  : 'border-paper/20 text-paper/70 hover:border-paper/40 hover:text-paper'
              }`}
            >
              {option.name[lang]}
            </button>
          ))}
        </div>

        {/* Result */}
        <AnimatePresence mode="wait">
          {mood && product && (
            <motion.div
              key={mood.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl mx-auto"
            >
              <div className="grid md:grid-cols-2 gap-8 items-center">
                {/* Color palette */}
                <div className="flex gap-3 justify-center md:justify-end">
                  {mood.colors.map((color, i) => (
                    <motion.div
                      key={color}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: i * 0.1, duration: 0.4 }}
                      className="w-20 h-28 lg:w-24 lg:h-32 rounded-sm shadow-lg relative overflow-hidden"
                      style={{ backgroundColor: color }}
                    >
                      <div className="absolute inset-0 opacity-20" style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='0.8'/%3E%3C/filter%3E%3Crect width='40' height='40' filter='url(%23n)' opacity='.4'/%3E%3C/svg%3E")`,
                      }} />
                    </motion.div>
                  ))}
                </div>

                {/* Info */}
                <div>
                  <p className="font-mono text-xs tracking-wider uppercase text-clay mb-2">
                    {lang === 'en' ? 'Recommended' : 'Recommandé'}
                  </p>
                  <h3 className="font-heading text-2xl lg:text-3xl font-light mb-2">{product.name}</h3>
                  <p className="text-paper/50 text-sm mb-2">{product.category[lang]}</p>
                  <p className="text-paper/40 text-sm mb-6">{mood.app[lang]}</p>
                  <Link
                    to="/sample-request"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-clay text-bark text-sm font-medium tracking-wide hover:bg-oak transition-colors"
                  >
                    {t('moodSelector.requestSet')}
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}