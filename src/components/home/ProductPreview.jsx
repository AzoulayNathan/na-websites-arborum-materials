import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { products } from '@/lib/data';

const featured = products.slice(0, 5);

export default function ProductPreview() {
  const { t, lang } = useLanguage();

  return (
    <section className="py-24 lg:py-32 bg-limestone/40">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="font-heading text-3xl lg:text-5xl font-light text-bark mb-16 leading-tight"
        >
          {t('productPreview.title')}
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 lg:gap-5">
          {featured.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link
                to={`/materials/${product.id}`}
                className="group block bg-paper border border-bark/5 hover:border-clay/20 transition-all duration-500 overflow-hidden"
              >
                {/* Material swatch */}
                <div
                  className="aspect-[4/3] relative overflow-hidden"
                  style={{ backgroundColor: product.color }}
                >
                  <div className="absolute inset-0 opacity-20" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='60' height='60' filter='url(%23n)' opacity='.5'/%3E%3C/svg%3E")`,
                  }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-bark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  {product.tags.includes('acoustic') && (
                    <span className="absolute top-3 left-3 font-mono text-[10px] tracking-wider uppercase bg-paper/90 px-2 py-1 text-bark/70">
                      {lang === 'en' ? 'Acoustic' : 'Acoustique'}
                    </span>
                  )}
                </div>

                <div className="p-5">
                  <h3 className="font-heading text-lg font-medium text-bark mb-1 group-hover:text-clay transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-xs text-bark/50 mb-4 font-mono">
                    {product.category[lang]}
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm text-clay font-medium">
                    {t('productPreview.viewMaterial')}
                    <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}