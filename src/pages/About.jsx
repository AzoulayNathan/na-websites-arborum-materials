import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';

const philosophy = [
  { en: 'Atmosphere before decoration', fr: 'L\'atmosphère avant la décoration' },
  { en: 'Materials that work hard quietly', fr: 'Des matériaux discrets mais exigeants' },
  { en: 'Specification without confusion', fr: 'Une prescription sans confusion' },
  { en: 'Sustainability without slogans', fr: 'Une responsabilité sans slogans' },
];

const values = [
  { en: 'Clarity', fr: 'Clarté' },
  { en: 'Warmth', fr: 'Chaleur' },
  { en: 'Longevity', fr: 'Longévité' },
  { en: 'Restraint', fr: 'Retenue' },
  { en: 'Responsibility', fr: 'Responsabilité' },
];

const roles = [
  { en: 'Material Development Lead', fr: 'Responsable développement matériaux' },
  { en: 'Architectural Specification Manager', fr: 'Responsable prescription architecturale' },
  { en: 'Acoustic Surface Designer', fr: 'Designer surfaces acoustiques' },
  { en: 'Project Sample Coordinator', fr: 'Coordinateur échantillons projets' },
  { en: 'Sustainability Documentation Lead', fr: 'Responsable documentation responsabilité' },
];

export default function About() {
  const { lang } = useLanguage();

  return (
    <div className="pt-20 lg:pt-24 pb-24 bg-paper min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="py-12 lg:py-20 max-w-3xl">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-clay mb-4">
            {lang === 'en' ? 'About' : 'À propos'}
          </p>
          <h1 className="font-heading text-3xl lg:text-5xl font-light text-bark leading-tight">
            {lang === 'en' ? 'Materials for the quieter side of architecture' : 'Des matériaux pour la part silencieuse de l\'architecture'}
          </h1>
        </motion.div>

        {/* Mission */}
        <div className="py-12 border-t border-bark/10">
          <div className="grid lg:grid-cols-[200px_1fr] gap-8">
            <p className="font-mono text-xs tracking-widest uppercase text-bark/40">Mission</p>
            <p className="text-xl lg:text-2xl font-heading font-light text-bark leading-relaxed max-w-2xl">
              {lang === 'en'
                ? 'Arborum Materials exists to bring tactile warmth, acoustic comfort and responsible material thinking into the spaces people use every day.'
                : 'Arborum Materials existe pour apporter chaleur tactile, confort acoustique et réflexion matérielle responsable aux espaces que l\'on utilise chaque jour.'}
            </p>
          </div>
        </div>

        {/* Philosophy */}
        <div className="py-12 border-t border-bark/10">
          <div className="grid lg:grid-cols-[200px_1fr] gap-8">
            <p className="font-mono text-xs tracking-widest uppercase text-bark/40">
              {lang === 'en' ? 'Philosophy' : 'Philosophie'}
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {philosophy.map((p, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 bg-limestone/40 border border-bark/5"
                >
                  <p className="font-heading text-lg text-bark">{p[lang]}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Locations */}
        <div className="py-12 border-t border-bark/10">
          <div className="grid lg:grid-cols-[200px_1fr] gap-8">
            <p className="font-mono text-xs tracking-widest uppercase text-bark/40">
              {lang === 'en' ? 'Studios' : 'Studios'}
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              {[{ city: 'Copenhagen', desc: { en: 'Headquarters & material development', fr: 'Siège & développement matériaux' } }, { city: 'Paris', desc: { en: 'Design studio & specification', fr: 'Studio design & prescription' } }].map(loc => (
                <div key={loc.city} className="flex items-start gap-3">
                  <MapPin size={18} className="text-clay mt-1 shrink-0" />
                  <div>
                    <p className="font-heading text-lg text-bark">{loc.city}</p>
                    <p className="text-sm text-bark/50">{loc.desc[lang]}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Team */}
        <div className="py-12 border-t border-bark/10">
          <div className="grid lg:grid-cols-[200px_1fr] gap-8">
            <p className="font-mono text-xs tracking-widest uppercase text-bark/40">
              {lang === 'en' ? 'Team' : 'Équipe'}
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {roles.map((role, i) => (
                <div key={i} className="p-5 bg-limestone/30 border border-bark/5">
                  <div className="w-10 h-10 bg-clay/10 rounded-sm mb-3 flex items-center justify-center font-mono text-xs text-clay">
                    {role.en.split(' ').map(w => w[0]).join('')}
                  </div>
                  <p className="text-sm text-bark font-medium">{role[lang]}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="py-12 border-t border-bark/10">
          <div className="grid lg:grid-cols-[200px_1fr] gap-8">
            <p className="font-mono text-xs tracking-widest uppercase text-bark/40">
              {lang === 'en' ? 'Values' : 'Valeurs'}
            </p>
            <div className="flex flex-wrap gap-3">
              {values.map((v, i) => (
                <span key={i} className="px-5 py-2.5 border border-bark/10 text-bark font-heading text-lg">
                  {v[lang]}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="pt-16 mt-12 border-t border-bark/10 text-center">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-bark text-paper text-sm font-medium tracking-wide hover:bg-umber transition-colors"
          >
            {lang === 'en' ? 'Talk to our specification team' : 'Parler à l\'équipe prescription'}
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}