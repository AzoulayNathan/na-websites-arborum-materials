import React, { useState } from 'react';
import { useLanguage } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { Clock, ArrowRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { articles } from '@/lib/data';
import { toast } from 'sonner';

export default function Journal() {
  const { lang } = useLanguage();
  const [email, setEmail] = useState('');

  return (
    <div className="pt-20 lg:pt-24 pb-24 bg-paper min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="py-12 lg:py-20 max-w-2xl">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-clay mb-4">Journal</p>
          <h1 className="font-heading text-3xl lg:text-5xl font-light text-bark leading-tight">
            {lang === 'en' ? 'Material notes for quieter interiors' : 'Notes matière pour intérieurs plus calmes'}
          </h1>
        </motion.div>

        {/* Articles */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
          {articles.map((article, i) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.08 }}
              className="group p-6 lg:p-8 bg-limestone/30 border border-bark/5 hover:border-clay/15 transition-all duration-500 cursor-pointer"
            >
              <span className="font-mono text-[10px] tracking-wider uppercase text-clay">
                {article.category[lang]}
              </span>
              <h2 className="font-heading text-xl font-medium text-bark mt-3 mb-3 group-hover:text-clay transition-colors leading-snug">
                {article.title[lang]}
              </h2>
              <p className="text-sm text-bark/50 leading-relaxed mb-4">
                {article.excerpt[lang]}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-xs text-bark/30">
                  <Clock size={12} />
                  {article.readTime} {lang === 'en' ? 'min read' : 'min de lecture'}
                </div>
                <span className="text-sm text-clay font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  {lang === 'en' ? 'Read' : 'Lire'} →
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Newsletter */}
        <div className="p-8 lg:p-12 bg-bark text-paper text-center">
          <h2 className="font-heading text-2xl lg:text-3xl font-light mb-3">
            {lang === 'en' ? 'Stay informed' : 'Restez informé'}
          </h2>
          <p className="text-paper/50 mb-6 max-w-md mx-auto">
            {lang === 'en'
              ? 'Receive occasional material notes and specification updates.'
              : 'Recevez nos notes matière et mises à jour prescription.'}
          </p>
          <form
            onSubmit={(e) => { e.preventDefault(); toast.success(lang === 'en' ? 'Subscribed!' : 'Inscrit !'); setEmail(''); }}
            className="flex gap-2 max-w-sm mx-auto"
          >
            <Input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-paper/10 border-paper/20 text-paper placeholder:text-paper/40"
            />
            <button type="submit" className="px-5 py-2 bg-clay text-bark text-sm font-medium hover:bg-oak transition-colors shrink-0">
              {lang === 'en' ? 'Subscribe' : 'S\'abonner'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}