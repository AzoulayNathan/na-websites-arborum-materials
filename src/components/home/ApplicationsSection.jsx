import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { Building2, Briefcase, ShoppingBag, UtensilsCrossed, Landmark, Home } from 'lucide-react';
import { applications } from '@/lib/data';

const icons = { hotel: Building2, workplace: Briefcase, retail: ShoppingBag, restaurant: UtensilsCrossed, cultural: Landmark, residential: Home };

export default function ApplicationsSection() {
  const { t, lang } = useLanguage();

  return (
    <section className="py-24 lg:py-32 bg-paper">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="font-heading text-3xl lg:text-5xl font-light text-bark mb-16"
        >
          {t('appSection.title')}
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {applications.map((app, i) => {
            const Icon = icons[app.id] || Building2;
            return (
              <motion.div
                key={app.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Link
                  to="/applications"
                  className="group block p-8 bg-limestone/30 border border-bark/5 hover:border-clay/15 transition-all duration-500 h-full"
                >
                  <Icon size={24} className="text-clay mb-5" strokeWidth={1.5} />
                  <h3 className="font-heading text-xl font-medium text-bark mb-3 group-hover:text-clay transition-colors">
                    {app.name[lang]}
                  </h3>
                  <p className="text-sm text-bark/55 leading-relaxed">
                    {app.desc[lang]}
                  </p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}