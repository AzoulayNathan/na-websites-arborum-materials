import React, { useState } from 'react';
import { useLanguage } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { MapPin, Layers } from 'lucide-react';
import { projects } from '@/lib/data';

const sectors = [
  { value: 'all', en: 'All', fr: 'Tous' },
  { value: 'Hospitality', en: 'Hotel', fr: 'Hôtellerie' },
  { value: 'Workplace', en: 'Workplace', fr: 'Bureaux' },
  { value: 'Retail', en: 'Retail', fr: 'Retail' },
  { value: 'Private residence', en: 'Residential', fr: 'Résidentiel' },
];

export default function Projects() {
  const { lang } = useLanguage();
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? projects : projects.filter(p => p.sector.en === filter);

  return (
    <div className="pt-20 lg:pt-24 pb-24 bg-paper min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="py-12 lg:py-20 max-w-2xl">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-clay mb-4">
            {lang === 'en' ? 'Projects' : 'Projets'}
          </p>
          <h1 className="font-heading text-3xl lg:text-5xl font-light text-bark leading-tight">
            {lang === 'en' ? 'Material studies in real interiors' : 'Études matière pour intérieurs exigeants'}
          </h1>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-12">
          {sectors.map(s => (
            <button
              key={s.value}
              onClick={() => setFilter(s.value)}
              className={`px-4 py-2 text-xs font-mono tracking-wider uppercase border transition-colors ${
                filter === s.value ? 'bg-bark text-paper border-bark' : 'border-bark/15 text-bark/60 hover:border-bark/30'
              }`}
            >
              {s[lang]}
            </button>
          ))}
        </div>

        {/* Project grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              layout
              className="bg-limestone/30 border border-bark/5 overflow-hidden group hover:border-clay/15 transition-all duration-500"
            >
              <div className="aspect-[2/1] relative" style={{ backgroundColor: project.color }}>
                <div className="absolute inset-0 opacity-25" style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='0.5' numOctaves='3'/%3E%3C/filter%3E%3Crect width='80' height='80' filter='url(%23n)' opacity='.3'/%3E%3C/svg%3E")`,
                }} />
                <div className="absolute bottom-4 left-4 flex items-center gap-1 font-mono text-[10px] tracking-wider text-paper/80 bg-bark/50 backdrop-blur-sm px-2.5 py-1.5">
                  <MapPin size={10} /> {project.location}
                </div>
                <div className="absolute top-4 right-4 font-mono text-[10px] tracking-wider uppercase text-paper/70 bg-bark/40 backdrop-blur-sm px-2.5 py-1.5">
                  {project.sector[lang]}
                </div>
              </div>

              <div className="p-6 lg:p-8">
                <h3 className="font-heading text-xl lg:text-2xl font-medium text-bark mb-4 group-hover:text-clay transition-colors">
                  {project.name}
                </h3>

                <div className="grid sm:grid-cols-2 gap-6 mb-6">
                  <div>
                    <p className="font-mono text-[10px] tracking-widest uppercase text-bark/40 mb-2">
                      {lang === 'en' ? 'Challenge' : 'Défi'}
                    </p>
                    <p className="text-sm text-bark/60 leading-relaxed">{project.challenge[lang]}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] tracking-widest uppercase text-bark/40 mb-2">
                      {lang === 'en' ? 'Outcome' : 'Résultat'}
                    </p>
                    <p className="text-sm text-bark/60 leading-relaxed">{project.outcome[lang]}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <Layers size={14} className="text-bark/30" />
                  {project.materials.map(m => (
                    <span key={m} className="text-xs font-mono text-bark/50 bg-paper px-2 py-1 border border-bark/5">{m}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}