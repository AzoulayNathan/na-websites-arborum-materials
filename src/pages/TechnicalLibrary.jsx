import React, { useState } from 'react';
import { useLanguage } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { Download, FileText, Filter, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { technicalDocs } from '@/lib/data';
import { toast } from 'sonner';

const docTypes = [
  { value: 'all', en: 'All types', fr: 'Tous les types' },
  { value: 'datasheet', en: 'Data Sheet', fr: 'Fiche technique' },
  { value: 'guide', en: 'Installation Guide', fr: 'Guide de pose' },
  { value: 'care', en: 'Care Guide', fr: 'Guide d\'entretien' },
  { value: 'acoustic', en: 'Acoustic Notes', fr: 'Notes acoustiques' },
  { value: 'specification', en: 'Specification', fr: 'Prescription' },
];

export default function TechnicalLibrary() {
  const { lang } = useLanguage();
  const [typeFilter, setTypeFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = technicalDocs.filter(doc => {
    if (typeFilter !== 'all' && doc.type !== typeFilter) return false;
    if (search && !doc.title[lang].toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="pt-20 lg:pt-24 pb-24 bg-paper min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="py-12 lg:py-20 max-w-2xl">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-clay mb-4">
            {lang === 'en' ? 'Technical library' : 'Bibliothèque technique'}
          </p>
          <h1 className="font-heading text-3xl lg:text-5xl font-light text-bark leading-tight mb-6">
            {lang === 'en' ? 'Technical library for architects and specification teams' : 'Bibliothèque technique pour architectes et équipes de prescription'}
          </h1>
          <p className="text-bark/55 leading-relaxed">
            {lang === 'en'
              ? 'Technical documents are updated as products evolve. For live projects, contact the specification team before final approval.'
              : 'Les documents techniques évoluent avec les produits. Pour un projet en cours, contactez l\'équipe prescription avant validation finale.'}
          </p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-10">
          <div className="relative flex-1 max-w-sm">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-bark/30" />
            <Input
              placeholder={lang === 'en' ? 'Search documents...' : 'Rechercher des documents...'}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-limestone/30 border-bark/10"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {docTypes.map(dt => (
              <button
                key={dt.value}
                onClick={() => setTypeFilter(dt.value)}
                className={`px-3 py-1.5 text-xs font-mono tracking-wider uppercase border transition-colors ${
                  typeFilter === dt.value ? 'bg-bark text-paper border-bark' : 'border-bark/15 text-bark/60 hover:border-bark/30'
                }`}
              >
                {dt[lang]}
              </button>
            ))}
          </div>
        </div>

        {/* Documents grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((doc, i) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="group p-6 bg-limestone/30 border border-bark/5 hover:border-clay/15 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <FileText size={20} className="text-clay shrink-0" />
                <span className="font-mono text-[9px] tracking-wider uppercase text-bark/30 bg-paper px-2 py-0.5">PDF</span>
              </div>
              <h3 className="font-heading text-lg font-medium text-bark mb-2 group-hover:text-clay transition-colors">
                {doc.title[lang]}
              </h3>
              <p className="text-xs text-bark/40 font-mono mb-4">{doc.product} · {doc.lang}</p>
              <div className="flex gap-2">
                <button
                  onClick={() => toast.info(lang === 'en' ? 'Download will be available soon.' : 'Le téléchargement sera bientôt disponible.')}
                  className="inline-flex items-center gap-1 text-sm text-clay font-medium hover:text-bark transition-colors"
                >
                  <Download size={14} />
                  {lang === 'en' ? 'Download' : 'Télécharger'}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Specification support form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 p-8 lg:p-12 bg-bark text-paper"
        >
          <h2 className="font-heading text-2xl lg:text-3xl font-light mb-3">
            {lang === 'en' ? 'Need specification support?' : 'Besoin d\'accompagnement en prescription ?'}
          </h2>
          <p className="text-paper/50 mb-8">
            {lang === 'en'
              ? 'Our team can assist with technical questions, document requests and project-specific recommendations.'
              : 'Notre équipe peut vous aider pour les questions techniques, les demandes de documents et les recommandations projet.'}
          </p>
          <div className="grid sm:grid-cols-2 gap-4 max-w-2xl">
            <Input placeholder={lang === 'en' ? 'Name' : 'Nom'} className="bg-paper/10 border-paper/20 text-paper placeholder:text-paper/40" />
            <Input placeholder={lang === 'en' ? 'Firm / Studio' : 'Agence / Studio'} className="bg-paper/10 border-paper/20 text-paper placeholder:text-paper/40" />
            <Input placeholder="Email" className="bg-paper/10 border-paper/20 text-paper placeholder:text-paper/40" />
            <Input placeholder={lang === 'en' ? 'Product interest' : 'Produit d\'intérêt'} className="bg-paper/10 border-paper/20 text-paper placeholder:text-paper/40" />
          </div>
          <button
            onClick={() => toast.success(lang === 'en' ? 'Request sent. We\'ll be in touch.' : 'Demande envoyée. Nous reviendrons vers vous.')}
            className="mt-6 px-6 py-3 bg-clay text-bark text-sm font-medium hover:bg-oak transition-colors"
          >
            {lang === 'en' ? 'Send request' : 'Envoyer la demande'}
          </button>
        </motion.div>
      </div>
    </div>
  );
}