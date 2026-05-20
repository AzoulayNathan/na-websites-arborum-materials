import React, { useState } from 'react';
import { useLanguage } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

const projectTypes = [
  { value: 'hotel', en: 'Hotel', fr: 'Hôtel' },
  { value: 'workplace', en: 'Workplace', fr: 'Bureau' },
  { value: 'retail', en: 'Retail', fr: 'Retail' },
  { value: 'restaurant', en: 'Restaurant', fr: 'Restaurant' },
  { value: 'cultural', en: 'Cultural', fr: 'Culturel' },
  { value: 'residential', en: 'Residential', fr: 'Résidentiel' },
  { value: 'other', en: 'Other', fr: 'Autre' },
];

const atmospheres = [
  { value: 'calm', en: 'Calm', fr: 'Calme' },
  { value: 'warm', en: 'Warm', fr: 'Chaleureuse' },
  { value: 'natural', en: 'Natural', fr: 'Naturelle' },
  { value: 'deep', en: 'Deep', fr: 'Profonde' },
  { value: 'minimal', en: 'Minimal', fr: 'Minimale' },
  { value: 'textured', en: 'Textured', fr: 'Texturée' },
];

const stages = [
  { value: 'concept', en: 'Concept', fr: 'Concept' },
  { value: 'design', en: 'Design development', fr: 'Développement design' },
  { value: 'spec', en: 'Specification', fr: 'Prescription' },
  { value: 'procurement', en: 'Procurement', fr: 'Approvisionnement' },
  { value: 'renovation', en: 'Renovation', fr: 'Rénovation' },
];

const timelines = [
  { value: 'exploratory', en: 'Exploratory', fr: 'Exploratoire' },
  { value: '1m', en: 'Under 1 month', fr: 'Moins d\'1 mois' },
  { value: '1-3m', en: '1–3 months', fr: '1–3 mois' },
  { value: '3-6m', en: '3–6 months', fr: '3–6 mois' },
  { value: '6m+', en: '6+ months', fr: '6+ mois' },
];

export default function SampleRequest() {
  const { lang } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="pt-20 lg:pt-24 pb-24 bg-paper min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md px-6"
        >
          <CheckCircle2 size={48} className="text-moss mx-auto mb-6" strokeWidth={1.5} />
          <h2 className="font-heading text-2xl lg:text-3xl font-light text-bark mb-4">
            {lang === 'en' ? 'Thank you.' : 'Merci.'}
          </h2>
          <p className="text-bark/60 leading-relaxed">
            {lang === 'en'
              ? 'The Arborum team will review your request and prepare the most relevant next step.'
              : 'L\'équipe Arborum analysera votre demande et préparera la suite la plus adaptée.'}
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-20 lg:pt-24 pb-24 bg-paper min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="py-12 lg:py-20 max-w-2xl">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-clay mb-4">
            {lang === 'en' ? 'Sample request' : 'Demande d\'échantillons'}
          </p>
          <h1 className="font-heading text-3xl lg:text-5xl font-light text-bark leading-tight mb-6">
            {lang === 'en' ? 'Request a material sample set' : 'Demander un jeu d\'échantillons'}
          </h1>
          <p className="text-bark/55 leading-relaxed">
            {lang === 'en'
              ? 'Tell us about your project and we\'ll help prepare a sample selection aligned with the atmosphere, application and technical needs.'
              : 'Présentez-nous votre projet et nous vous aiderons à préparer une sélection d\'échantillons adaptée à l\'atmosphère, à l\'usage et aux contraintes techniques.'}
          </p>
        </motion.div>

        <form onSubmit={handleSubmit} className="max-w-3xl space-y-8">
          {/* Contact info */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-bark/60 text-sm">{lang === 'en' ? 'Name' : 'Nom'} *</Label>
              <Input required className="bg-limestone/30 border-bark/10" />
            </div>
            <div className="space-y-2">
              <Label className="text-bark/60 text-sm">{lang === 'en' ? 'Company / Studio' : 'Entreprise / Studio'}</Label>
              <Input className="bg-limestone/30 border-bark/10" />
            </div>
            <div className="space-y-2">
              <Label className="text-bark/60 text-sm">Email *</Label>
              <Input type="email" required className="bg-limestone/30 border-bark/10" />
            </div>
            <div className="space-y-2">
              <Label className="text-bark/60 text-sm">{lang === 'en' ? 'Phone' : 'Téléphone'}</Label>
              <Input className="bg-limestone/30 border-bark/10" />
            </div>
            <div className="space-y-2">
              <Label className="text-bark/60 text-sm">{lang === 'en' ? 'Country' : 'Pays'}</Label>
              <Input className="bg-limestone/30 border-bark/10" />
            </div>
            <div className="space-y-2">
              <Label className="text-bark/60 text-sm">{lang === 'en' ? 'Role' : 'Fonction'}</Label>
              <Input className="bg-limestone/30 border-bark/10" />
            </div>
          </div>

          {/* Project details */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-bark/60 text-sm">{lang === 'en' ? 'Project type' : 'Type de projet'}</Label>
              <Select>
                <SelectTrigger className="bg-limestone/30 border-bark/10"><SelectValue placeholder={lang === 'en' ? 'Select...' : 'Choisir...'} /></SelectTrigger>
                <SelectContent>{projectTypes.map(pt => <SelectItem key={pt.value} value={pt.value}>{pt[lang]}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-bark/60 text-sm">{lang === 'en' ? 'Desired atmosphere' : 'Atmosphère souhaitée'}</Label>
              <Select>
                <SelectTrigger className="bg-limestone/30 border-bark/10"><SelectValue placeholder={lang === 'en' ? 'Select...' : 'Choisir...'} /></SelectTrigger>
                <SelectContent>{atmospheres.map(a => <SelectItem key={a.value} value={a.value}>{a[lang]}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-bark/60 text-sm">{lang === 'en' ? 'Project stage' : 'Phase du projet'}</Label>
              <Select>
                <SelectTrigger className="bg-limestone/30 border-bark/10"><SelectValue placeholder={lang === 'en' ? 'Select...' : 'Choisir...'} /></SelectTrigger>
                <SelectContent>{stages.map(s => <SelectItem key={s.value} value={s.value}>{s[lang]}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-bark/60 text-sm">{lang === 'en' ? 'Timeline' : 'Calendrier'}</Label>
              <Select>
                <SelectTrigger className="bg-limestone/30 border-bark/10"><SelectValue placeholder={lang === 'en' ? 'Select...' : 'Choisir...'} /></SelectTrigger>
                <SelectContent>{timelines.map(tl => <SelectItem key={tl.value} value={tl.value}>{tl[lang]}</SelectItem>)}</SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-bark/60 text-sm">{lang === 'en' ? 'Message' : 'Message'}</Label>
            <Textarea rows={4} className="bg-limestone/30 border-bark/10" placeholder={lang === 'en' ? 'Tell us about your project, materials of interest, or specific requirements...' : 'Décrivez votre projet, matériaux d\'intérêt ou exigences spécifiques...'} />
          </div>

          <p className="text-xs text-bark/40">
            {lang === 'en' ? 'Sample availability may depend on project type and region.' : 'La disponibilité des échantillons peut dépendre du type de projet et de la région.'}
          </p>

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-8 py-4 bg-bark text-paper text-sm font-medium tracking-wide hover:bg-umber transition-colors"
          >
            {lang === 'en' ? 'Request sample set' : 'Demander les échantillons'}
            <ArrowRight size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}