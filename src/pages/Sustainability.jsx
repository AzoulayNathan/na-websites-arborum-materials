import React, { useState } from 'react';
import { useLanguage } from '@/lib/i18n';
import { motion, AnimatePresence } from 'framer-motion';
import { Sprout, Clock, RefreshCcw, FileText, Truck, ChevronDown } from 'lucide-react';

const sections = [
  {
    icon: Sprout,
    title: { en: 'Bio-based composition', fr: 'Composition biosourcée' },
    text: { en: 'We prioritize materials that incorporate renewable or bio-based inputs where they make technical and design sense.', fr: 'Nous privilégions les compositions intégrant des intrants renouvelables ou biosourcés lorsque cela a du sens techniquement et esthétiquement.' },
  },
  {
    icon: Clock,
    title: { en: 'Longevity', fr: 'Longévité' },
    text: { en: 'The most responsible interior surface is often the one that remains useful, beautiful and repairable for longer.', fr: 'La surface intérieure la plus responsable est souvent celle qui reste utile, belle et réparable plus longtemps.' },
  },
  {
    icon: RefreshCcw,
    title: { en: 'Modularity', fr: 'Modularité' },
    text: { en: 'Modular systems allow targeted replacement, adaptation and easier project phasing.', fr: 'Les systèmes modulaires permettent le remplacement ciblé, l\'adaptation et une mise en œuvre progressive.' },
  },
  {
    icon: FileText,
    title: { en: 'Specification clarity', fr: 'Clarté de prescription' },
    text: { en: 'Architects need clear data, not vague claims.', fr: 'Les architectes ont besoin de données claires, pas de promesses vagues.' },
  },
  {
    icon: Truck,
    title: { en: 'Transport and packaging', fr: 'Transport et emballage' },
    text: { en: 'Compact sample kits, optimized shipping formats and recyclable or reusable packaging support lower logistics impact.', fr: 'Kits d\'échantillons compacts, formats d\'expédition optimisés et emballages recyclables ou réutilisables pour réduire l\'impact logistique.' },
  },
];

const responsibilityFactors = [
  { id: 'composition', title: { en: 'Composition', fr: 'Composition' }, text: { en: 'Bio-based and renewable inputs selected for performance and longevity.', fr: 'Intrants biosourcés et renouvelables sélectionnés pour leur performance et leur longévité.' } },
  { id: 'durability', title: { en: 'Durability', fr: 'Durabilité' }, text: { en: 'Surfaces designed to remain useful and beautiful through extended use cycles.', fr: 'Surfaces conçues pour rester utiles et belles sur des cycles d\'utilisation prolongés.' } },
  { id: 'modularity', title: { en: 'Modularity', fr: 'Modularité' }, text: { en: 'Systems that allow targeted replacement rather than full renovation.', fr: 'Des systèmes permettant un remplacement ciblé plutôt qu\'une rénovation complète.' } },
  { id: 'installation', title: { en: 'Installation', fr: 'Installation' }, text: { en: 'Mounting methods designed for clean installation and future removal.', fr: 'Méthodes de pose pensées pour une installation propre et un retrait futur.' } },
  { id: 'end-of-use', title: { en: 'End of use', fr: 'Fin de vie' }, text: { en: 'Consideration for what happens when a surface is eventually replaced.', fr: 'Réflexion sur ce qu\'il advient lorsqu\'une surface est finalement remplacée.' } },
];

export default function Sustainability() {
  const { lang } = useLanguage();
  const [expanded, setExpanded] = useState(null);

  return (
    <div className="pt-20 lg:pt-24 pb-24 bg-paper min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="py-12 lg:py-20 max-w-3xl">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-moss mb-4">
            {lang === 'en' ? 'Sustainability' : 'Responsabilité'}
          </p>
          <h1 className="font-heading text-3xl lg:text-5xl font-light text-bark leading-tight mb-6">
            {lang === 'en' ? 'Responsible materials require more than responsible language' : 'Un matériau responsable demande plus qu\'un vocabulaire responsable'}
          </h1>
        </motion.div>

        {/* Sections */}
        <div className="space-y-6 mb-24">
          {sections.map((section, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.08 }}
              className="grid lg:grid-cols-[auto_1fr] gap-6 p-8 bg-moss/5 border border-moss/10"
            >
              <section.icon size={24} className="text-moss" strokeWidth={1.5} />
              <div>
                <h2 className="font-heading text-xl lg:text-2xl font-medium text-bark mb-3">{section.title[lang]}</h2>
                <p className="text-bark/60 leading-relaxed">{section.text[lang]}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Responsible claims */}
        <div className="p-8 lg:p-12 bg-limestone/50 border border-bark/10 mb-20">
          <h3 className="font-mono text-xs tracking-widest uppercase text-bark/40 mb-4">
            {lang === 'en' ? 'Our position on claims' : 'Notre position sur les affirmations'}
          </h3>
          <p className="text-bark/70 leading-relaxed text-lg font-light">
            {lang === 'en'
              ? 'We avoid absolute sustainability claims. Material impact depends on composition, production, transport, installation, use and replacement cycles.'
              : 'Nous évitons les affirmations absolues. L\'impact d\'un matériau dépend de sa composition, sa production, son transport, sa pose, son usage et son cycle de remplacement.'}
          </p>
        </div>

        {/* Material Responsibility Map */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-heading text-2xl lg:text-3xl font-light text-bark mb-8">
            {lang === 'en' ? 'Material responsibility map' : 'Carte de responsabilité matière'}
          </h2>
          <div className="space-y-3">
            {responsibilityFactors.map((factor) => (
              <div key={factor.id} className="border border-bark/10 bg-paper">
                <button
                  onClick={() => setExpanded(expanded === factor.id ? null : factor.id)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-limestone/30 transition-colors"
                >
                  <span className="font-heading text-lg font-medium text-bark">{factor.title[lang]}</span>
                  <ChevronDown size={18} className={`text-bark/40 transition-transform duration-300 ${expanded === factor.id ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {expanded === factor.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-bark/60 leading-relaxed">{factor.text[lang]}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}