import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Download, Package } from 'lucide-react';
import { products } from '@/lib/data';
import { Separator } from '@/components/ui/separator';

export default function ProductDetail() {
  const { lang } = useLanguage();
  const urlParams = new URLSearchParams(window.location.search);
  const productId = window.location.pathname.split('/').pop();
  const product = products.find(p => p.id === productId);

  if (!product) {
    return (
      <div className="pt-32 pb-24 text-center">
        <p className="text-bark/50">{lang === 'en' ? 'Product not found' : 'Produit introuvable'}</p>
        <Link to="/materials" className="text-clay hover:underline mt-4 inline-block">
          {lang === 'en' ? 'Back to materials' : 'Retour aux matériaux'}
        </Link>
      </div>
    );
  }

  const related = products.filter(p => p.id !== product.id && p.tags.some(t => product.tags.includes(t))).slice(0, 3);

  return (
    <div className="pt-20 lg:pt-24 pb-24 bg-paper min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Breadcrumb */}
        <div className="py-6">
          <Link to="/materials" className="inline-flex items-center gap-1 text-sm text-bark/50 hover:text-clay transition-colors">
            <ArrowLeft size={14} />
            {lang === 'en' ? 'All materials' : 'Tous les matériaux'}
          </Link>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 py-8">
          {/* Hero visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="aspect-square relative overflow-hidden" style={{ backgroundColor: product.color }}>
              <div className="absolute inset-0 opacity-25" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='0.5' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23n)' opacity='.4'/%3E%3C/svg%3E")`,
              }} />
              {product.tags.includes('acoustic') && (
                <div className="absolute top-4 left-4 font-mono text-[10px] tracking-wider uppercase bg-paper/90 px-3 py-1.5 text-bark/70">
                  {lang === 'en' ? 'Acoustic surface' : 'Surface acoustique'}
                </div>
              )}
            </div>
            {/* Color swatches */}
            <div className="flex gap-2 mt-4">
              {[product.color, '#EFE8DD', '#C9A46D', '#6E7A68'].map((c, i) => (
                <div key={i} className="w-12 h-12 border border-bark/10" style={{ backgroundColor: c }}>
                  <div className="w-full h-full opacity-15" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='1'/%3E%3C/filter%3E%3Crect width='20' height='20' filter='url(%23n)' opacity='.3'/%3E%3C/svg%3E")`,
                  }} />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="font-mono text-xs tracking-[0.3em] uppercase text-clay mb-3">{product.category[lang]}</p>
            <h1 className="font-heading text-3xl lg:text-4xl font-light text-bark mb-4">{product.name}</h1>
            <p className="font-heading text-xl text-bark/70 font-light italic mb-6">{product.headline[lang]}</p>
            <p className="text-bark/60 leading-relaxed mb-8">{product.desc[lang]}</p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 mb-10">
              <Link to="/sample-request" className="inline-flex items-center gap-2 px-6 py-3 bg-bark text-paper text-sm font-medium hover:bg-umber transition-colors">
                <Package size={16} />
                {lang === 'en' ? 'Request sample' : 'Demander un échantillon'}
              </Link>
              <button className="inline-flex items-center gap-2 px-6 py-3 border border-bark/20 text-bark text-sm hover:border-clay transition-colors">
                <Download size={16} />
                {lang === 'en' ? 'Technical sheet' : 'Fiche technique'}
              </button>
            </div>

            <Separator className="bg-bark/10 mb-8" />

            {/* Specs */}
            <h3 className="font-mono text-xs tracking-widest uppercase text-bark/40 mb-4">
              {lang === 'en' ? 'Technical specifications' : 'Spécifications techniques'}
            </h3>
            <div className="space-y-3">
              {Object.entries(product.specs).map(([key, value]) => (
                <div key={key} className="flex justify-between items-baseline border-b border-bark/5 pb-3">
                  <span className="text-sm text-bark/50 capitalize">{key.replace(/_/g, ' ')}</span>
                  <span className="text-sm text-bark font-mono">{value}</span>
                </div>
              ))}
            </div>

            <Separator className="bg-bark/10 my-8" />

            {/* Applications */}
            <h3 className="font-mono text-xs tracking-widest uppercase text-bark/40 mb-4">
              {lang === 'en' ? 'Recommended applications' : 'Applications recommandées'}
            </h3>
            <div className="flex flex-wrap gap-2">
              {product.applications.map(app => (
                <span key={app} className="px-3 py-1.5 bg-limestone text-bark/60 text-xs font-mono uppercase tracking-wider">
                  {app}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-20 pt-16 border-t border-bark/10">
            <h2 className="font-heading text-2xl font-light text-bark mb-8">
              {lang === 'en' ? 'Related materials' : 'Matériaux associés'}
            </h2>
            <div className="grid sm:grid-cols-3 gap-5">
              {related.map(p => (
                <Link key={p.id} to={`/materials/${p.id}`} className="group block bg-limestone/30 border border-bark/5 hover:border-clay/15 transition-all overflow-hidden">
                  <div className="aspect-[3/2]" style={{ backgroundColor: p.color }}>
                    <div className="w-full h-full opacity-20" style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='0.65'/%3E%3C/filter%3E%3Crect width='60' height='60' filter='url(%23n)' opacity='.5'/%3E%3C/svg%3E")`,
                    }} />
                  </div>
                  <div className="p-4">
                    <h3 className="font-heading text-base font-medium text-bark group-hover:text-clay transition-colors">{p.name}</h3>
                    <p className="text-xs text-bark/50 font-mono">{p.category[lang]}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}