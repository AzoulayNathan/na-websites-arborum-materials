import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { ArrowUpRight, Filter, X } from 'lucide-react';
import { products } from '@/lib/data';

const filterCategories = {
  type: {
    en: 'Product type', fr: 'Type de produit',
    options: [
      { value: 'acoustic', en: 'Acoustic panel', fr: 'Panneau acoustique' },
      { value: 'cladding', en: 'Wall cladding', fr: 'Revêtement mural' },
      { value: 'decorative', en: 'Decorative tile', fr: 'Carreau décoratif' },
      { value: 'ceiling', en: 'Ceiling baffle', fr: 'Baffle plafond' },
      { value: 'palette', en: 'Custom palette', fr: 'Palette personnalisée' },
    ],
  },
  tone: {
    en: 'Tone', fr: 'Tonalité',
    options: [
      { value: 'warm', en: 'Warm', fr: 'Chaud' },
      { value: 'neutral', en: 'Neutral', fr: 'Neutre' },
      { value: 'deep', en: 'Deep', fr: 'Profond' },
      { value: 'soft', en: 'Soft', fr: 'Doux' },
      { value: 'natural', en: 'Natural', fr: 'Naturel' },
    ],
  },
};

export default function Materials() {
  const { lang } = useLanguage();
  const [activeFilters, setActiveFilters] = useState({ type: null, tone: null });

  const toggleFilter = (category, value) => {
    setActiveFilters(prev => ({
      ...prev,
      [category]: prev[category] === value ? null : value,
    }));
  };

  const clearFilters = () => setActiveFilters({ type: null, tone: null });

  const filtered = products.filter(p => {
    if (activeFilters.type && !p.tags.includes(activeFilters.type)) return false;
    if (activeFilters.tone && p.tone !== activeFilters.tone) return false;
    return true;
  });

  const hasFilters = Object.values(activeFilters).some(Boolean);

  return (
    <div className="pt-20 lg:pt-24 pb-24 bg-paper min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="py-12 lg:py-20 max-w-2xl"
        >
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-clay mb-4">
            {lang === 'en' ? 'Materials' : 'Matériaux'}
          </p>
          <h1 className="font-heading text-3xl lg:text-5xl font-light text-bark leading-tight">
            {lang === 'en' ? 'Materials designed for atmosphere and specification' : 'Des matériaux pensés pour l\'atmosphère et la prescription'}
          </h1>
        </motion.div>

        {/* Filters */}
        <div className="mb-12 space-y-4">
          {Object.entries(filterCategories).map(([catKey, cat]) => (
            <div key={catKey} className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] tracking-wider uppercase text-bark/40 w-24 shrink-0">
                {cat[lang]}
              </span>
              <div className="flex flex-wrap gap-2">
                {cat.options.map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => toggleFilter(catKey, opt.value)}
                    className={`px-3 py-1.5 text-xs border transition-colors duration-200 ${
                      activeFilters[catKey] === opt.value
                        ? 'bg-bark text-paper border-bark'
                        : 'border-bark/15 text-bark/60 hover:border-bark/30'
                    }`}
                  >
                    {opt[lang]}
                  </button>
                ))}
              </div>
            </div>
          ))}
          {hasFilters && (
            <button onClick={clearFilters} className="inline-flex items-center gap-1 text-xs text-clay hover:text-bark transition-colors">
              <X size={12} /> {lang === 'en' ? 'Clear filters' : 'Effacer les filtres'}
            </button>
          )}
        </div>

        {/* Product grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              layout
            >
              <Link
                to={`/materials/${product.id}`}
                className="group block bg-limestone/30 border border-bark/5 hover:border-clay/15 transition-all duration-500 overflow-hidden"
              >
                <div className="aspect-[4/3] relative overflow-hidden" style={{ backgroundColor: product.color }}>
                  <div className="absolute inset-0 opacity-20" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='60' height='60' filter='url(%23n)' opacity='.5'/%3E%3C/svg%3E")`,
                  }} />
                  {product.tags.includes('acoustic') && (
                    <span className="absolute top-3 left-3 font-mono text-[10px] tracking-wider uppercase bg-paper/90 px-2 py-1 text-bark/70">
                      {lang === 'en' ? 'Acoustic' : 'Acoustique'}
                    </span>
                  )}
                  <div className="absolute inset-0 bg-bark/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-lg font-medium text-bark mb-1 group-hover:text-clay transition-colors">{product.name}</h3>
                  <p className="text-xs text-bark/50 font-mono mb-2">{product.category[lang]}</p>
                  <p className="text-sm text-bark/55 leading-relaxed mb-4 line-clamp-2">{product.desc[lang]}</p>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 text-sm text-clay font-medium">
                      {lang === 'en' ? 'View material' : 'Voir le matériau'}
                      <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>
                    <span className="font-mono text-[10px] text-bark/30 uppercase">{product.availability === 'standard' ? (lang === 'en' ? 'Standard' : 'Standard') : (lang === 'en' ? 'Made to order' : 'Sur commande')}</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}