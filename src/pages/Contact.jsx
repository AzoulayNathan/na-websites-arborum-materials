import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Phone, Mail, MapPin, ArrowRight, Package, FileText, Calendar } from 'lucide-react';
import { toast } from 'sonner';

const inquiryTypes = [
  { value: 'sample', en: 'Sample request', fr: 'Demande d\'échantillons' },
  { value: 'spec', en: 'Specification support', fr: 'Accompagnement prescription' },
  { value: 'project', en: 'Project inquiry', fr: 'Demande projet' },
  { value: 'technical', en: 'Technical document', fr: 'Document technique' },
  { value: 'press', en: 'Press / Collaboration', fr: 'Presse / Collaboration' },
  { value: 'other', en: 'Other', fr: 'Autre' },
];

export default function Contact() {
  const { lang } = useLanguage();
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    toast.success(lang === 'en' ? 'Inquiry sent. We\'ll be in touch.' : 'Demande envoyée. Nous reviendrons vers vous.');
  };

  return (
    <div className="pt-20 lg:pt-24 pb-24 bg-paper min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="py-12 lg:py-20 max-w-2xl">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-clay mb-4">Contact</p>
          <h1 className="font-heading text-3xl lg:text-5xl font-light text-bark leading-tight">
            {lang === 'en' ? 'Let\'s discuss your material direction' : 'Échangeons sur votre direction matière'}
          </h1>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_380px] gap-16">
          {/* Form */}
          <div>
            {sent ? (
              <div className="p-12 bg-limestone/40 border border-bark/5 text-center">
                <p className="font-heading text-xl text-bark">
                  {lang === 'en' ? 'Thank you. We\'ll respond within 2 working days.' : 'Merci. Nous vous répondrons sous 2 jours ouvrés.'}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-bark/60 text-sm">{lang === 'en' ? 'Name' : 'Nom'} *</Label>
                    <Input required className="bg-limestone/30 border-bark/10" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-bark/60 text-sm">{lang === 'en' ? 'Studio / Company' : 'Studio / Entreprise'}</Label>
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
                    <Label className="text-bark/60 text-sm">{lang === 'en' ? 'Inquiry type' : 'Type de demande'}</Label>
                    <Select>
                      <SelectTrigger className="bg-limestone/30 border-bark/10"><SelectValue placeholder={lang === 'en' ? 'Select...' : 'Choisir...'} /></SelectTrigger>
                      <SelectContent>{inquiryTypes.map(it => <SelectItem key={it.value} value={it.value}>{it[lang]}</SelectItem>)}</SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-bark/60 text-sm">Message</Label>
                  <Textarea rows={5} className="bg-limestone/30 border-bark/10" />
                </div>
                <button type="submit" className="inline-flex items-center gap-2 px-8 py-4 bg-bark text-paper text-sm font-medium tracking-wide hover:bg-umber transition-colors">
                  {lang === 'en' ? 'Send inquiry' : 'Envoyer la demande'}
                  <ArrowRight size={16} />
                </button>
              </form>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="p-6 bg-limestone/40 border border-bark/5">
              <h3 className="font-mono text-[10px] tracking-widest uppercase text-bark/40 mb-4">Contact</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail size={16} className="text-clay mt-0.5 shrink-0" />
                  <div className="text-sm">
                    <p className="text-bark">hello@arborum-materials.com</p>
                    <p className="text-bark/50">specifications@arborum-materials.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone size={16} className="text-clay mt-0.5 shrink-0" />
                  <div className="text-sm">
                    <p className="text-bark">+45 32 74 18 90</p>
                    <p className="text-bark/50">+33 1 86 65 42 18</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin size={16} className="text-clay mt-0.5 shrink-0" />
                  <div className="text-sm text-bark/60">
                    <p>Copenhagen, Denmark</p>
                    <p>Paris, France</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick actions */}
            <div className="space-y-3">
              <Link to="/sample-request" className="flex items-center gap-3 p-4 bg-limestone/30 border border-bark/5 hover:border-clay/15 transition-colors group">
                <Package size={18} className="text-clay shrink-0" />
                <span className="text-sm text-bark group-hover:text-clay transition-colors">
                  {lang === 'en' ? 'Request samples' : 'Demander des échantillons'}
                </span>
              </Link>
              <Link to="/technical-library" className="flex items-center gap-3 p-4 bg-limestone/30 border border-bark/5 hover:border-clay/15 transition-colors group">
                <FileText size={18} className="text-clay shrink-0" />
                <span className="text-sm text-bark group-hover:text-clay transition-colors">
                  {lang === 'en' ? 'Open technical library' : 'Ouvrir la bibliothèque technique'}
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}