import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { projects } from '@/lib/data';

const featured = projects.slice(0, 3);

export default function ProjectPreview() {
  const { t, lang } = useLanguage();

  return (
    <section className="py-24 lg:py-32 bg-limestone/40">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="font-heading text-3xl lg:text-5xl font-light text-bark mb-16"
        >
          {t('projectPreview.title')}
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-5">
          {featured.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <Link
                to="/projects"
                className="group block bg-paper border border-bark/5 hover:border-clay/15 transition-all duration-500 overflow-hidden"
              >
                <div
                  className="aspect-[3/2] relative overflow-hidden"
                  style={{ backgroundColor: project.color }}
                >
                  <div className="absolute inset-0 opacity-30" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='0.5' numOctaves='3'/%3E%3C/filter%3E%3Crect width='80' height='80' filter='url(%23n)' opacity='.3'/%3E%3C/svg%3E")`,
                  }} />
                  <div className="absolute bottom-3 left-3 flex items-center gap-1 font-mono text-[10px] tracking-wider text-paper/80 bg-bark/50 backdrop-blur-sm px-2 py-1">
                    <MapPin size={10} />
                    {project.location}
                  </div>
                </div>

                <div className="p-6">
                  <span className="font-mono text-[10px] tracking-wider uppercase text-clay">
                    {project.sector[lang]}
                  </span>
                  <h3 className="font-heading text-xl font-medium text-bark mt-2 mb-3 group-hover:text-clay transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-sm text-bark/50 leading-relaxed mb-4">
                    {project.challenge[lang]}
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm text-clay font-medium">
                    {t('projectPreview.viewProject')}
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