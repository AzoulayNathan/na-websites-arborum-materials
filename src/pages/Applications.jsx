import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { ArrowUpRight, Building2, Briefcase, ShoppingBag, UtensilsCrossed, Landmark, Home } from 'lucide-react';
import { applications, products } from '@/lib/data';

const icons = { hotel: Building2, workplace: Briefcase, retail: ShoppingBag, restaurant: UtensilsCrossed, cultural: Landmark, residential: Home };

const matrixFeatures = [
  { en: 'Acoustic comfort', fr: 'Confort acoustique' },
  { en: 'Durability', fr: 'Durabilité' },
  { en: 'Tactile warmth', fr: 'Chaleur tactile' },
  { en: 'Customization', fr: 'Personnalisation' },
];

const matrixScores = {
  hotel: [5, 5, 4, 3],
  workplace: [5, 4, 3, 4],
  retail: [2, 5, 4, 5],
  restaurant: [4, 4, 5, 3],
  cultural: [4, 3, 3, 2],
  residential: [3, 3, 5, 4],
};

export default function Applications() {
  const { lang } = useLanguage();

  return (
    <div className="pt-20 lg:pt-24 pb-24 bg-paper min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="py-12 lg:py-20 max-w-2xl">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-clay mb-4">Applications</p>
          <h1 className="font-heading text-3xl lg:text-5xl font-light text-bark leading-tight">
            {lang === 'en' ? 'Designed for spaces that are felt before they are explained' : 'Pensé pour des espaces que l\'on ressent avant de les expliquer'}
          </h1>
        </motion.div>

        {/* Application sections */}
        <div className="space-y-8">
          {applications.map((app, i) => {
            const Icon = icons[app.id] || Building2;
            const appProducts = products.filter(p => app.products.includes(p.id));
            return (
              <motion.div
                key={app.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5 }}
                className="grid lg:grid-cols-3 gap-8 p-8 lg:p-12 bg-limestone/30 border border-bark/5"
              >
                <div className="lg:col-span-2">
                  <div className="flex items-center gap-3 mb-4">
                    <Icon size={22} className="text-clay" strokeWidth={1.5} />
                    <h2 className="font-heading text-2xl lg:text-3xl font-light text-bark">{app.name[lang]}</h2>
                  </div>
                  <p className="text-bark/60 leading-relaxed text-lg font-light">{app.desc[lang]}</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-widest uppercase text-bark/40 mb-3">
                    {lang === 'en' ? 'Recommended materials' : 'Matériaux recommandés'}
                  </p>
                  <div className="space-y-2">
                    {appProducts.map(p => (
                      <Link key={p.id} to={`/materials/${p.id}`} className="group flex items-center justify-between p-3 bg-paper border border-bark/5 hover:border-clay/15 transition-colors">
                        <div className="flex items-center gap-3">
                          <div className="w-6 h-6 rounded-sm" style={{ backgroundColor: p.color }} />
                          <span className="text-sm text-bark group-hover:text-clay transition-colors">{p.name}</span>
                        </div>
                        <ArrowUpRight size={14} className="text-bark/30 group-hover:text-clay transition-colors" />
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Application Matrix */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 pt-16 border-t border-bark/10"
        >
          <h2 className="font-heading text-2xl lg:text-3xl font-light text-bark mb-8">
            {lang === 'en' ? 'Application matrix' : 'Matrice d\'applications'}
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr>
                  <th className="text-left pb-4 font-mono text-[10px] tracking-widest uppercase text-bark/40" />
                  {matrixFeatures.map((f, i) => (
                    <th key={i} className="pb-4 text-center font-mono text-[10px] tracking-widest uppercase text-bark/40">
                      {f[lang]}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {applications.map(app => (
                  <tr key={app.id} className="border-t border-bark/5">
                    <td className="py-4 pr-6 text-sm text-bark font-medium">{app.name[lang]}</td>
                    {matrixScores[app.id]?.map((score, i) => (
                      <td key={i} className="py-4 text-center">
                        <div className="flex justify-center gap-1">
                          {[1, 2, 3, 4, 5].map(n => (
                            <div key={n} className={`w-2 h-2 rounded-full ${n <= score ? 'bg-clay' : 'bg-bark/10'}`} />
                          ))}
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
}