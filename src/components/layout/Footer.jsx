import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/lib/i18n';
import { ArrowRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function Footer() {
  const { t, lang } = useLanguage();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      toast.success(lang === 'en' ? 'Thank you for subscribing.' : 'Merci pour votre inscription.');
      setEmail('');
    }
  };

  return (
    <footer className="bg-bark text-paper/80">
      {/* Newsletter */}
      <div className="border-b border-paper/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-12 lg:py-16">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <p className="font-heading text-xl lg:text-2xl text-paper/90 max-w-md">
              {t('footer.newsletter')}
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2 w-full lg:w-auto">
              <Input
                type="email"
                placeholder={t('common.email')}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-paper/10 border-paper/20 text-paper placeholder:text-paper/40 w-full lg:w-72"
              />
              <Button type="submit" className="bg-clay hover:bg-oak text-bark shrink-0">
                <ArrowRight size={18} />
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
          <div>
            <h4 className="font-mono text-xs tracking-widest uppercase text-paper/50 mb-4">{t('footer.materials')}</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/materials" className="hover:text-clay transition-colors">{lang === 'en' ? 'Acoustic Panels' : 'Panneaux acoustiques'}</Link></li>
              <li><Link to="/materials" className="hover:text-clay transition-colors">{lang === 'en' ? 'Modular Wall Systems' : 'Systèmes muraux modulaires'}</Link></li>
              <li><Link to="/materials" className="hover:text-clay transition-colors">{lang === 'en' ? 'Decorative Surfaces' : 'Surfaces décoratives'}</Link></li>
              <li><Link to="/materials" className="hover:text-clay transition-colors">{lang === 'en' ? 'Custom Palettes' : 'Palettes personnalisées'}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-mono text-xs tracking-widest uppercase text-paper/50 mb-4">{t('footer.applications')}</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/applications" className="hover:text-clay transition-colors">{lang === 'en' ? 'Hotels' : 'Hôtels'}</Link></li>
              <li><Link to="/applications" className="hover:text-clay transition-colors">{lang === 'en' ? 'Workplaces' : 'Bureaux'}</Link></li>
              <li><Link to="/applications" className="hover:text-clay transition-colors">{lang === 'en' ? 'Retail' : 'Retail'}</Link></li>
              <li><Link to="/applications" className="hover:text-clay transition-colors">{lang === 'en' ? 'Hospitality' : 'Hôtellerie'}</Link></li>
              <li><Link to="/applications" className="hover:text-clay transition-colors">{lang === 'en' ? 'Residential' : 'Résidentiel'}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-mono text-xs tracking-widest uppercase text-paper/50 mb-4">{t('footer.resources')}</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/technical-library" className="hover:text-clay transition-colors">{t('nav.technical')}</Link></li>
              <li><Link to="/journal" className="hover:text-clay transition-colors">{lang === 'en' ? 'Material Notes' : 'Notes matière'}</Link></li>
              <li><Link to="/technical-library" className="hover:text-clay transition-colors">FAQ</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-mono text-xs tracking-widest uppercase text-paper/50 mb-4">{t('footer.company')}</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/about" className="hover:text-clay transition-colors">{t('nav.about')}</Link></li>
              <li><Link to="/sustainability" className="hover:text-clay transition-colors">{t('nav.sustainability')}</Link></li>
              <li><Link to="/contact" className="hover:text-clay transition-colors">{t('nav.contact')}</Link></li>
              <li><Link to="/sample-request" className="hover:text-clay transition-colors">{t('nav.samples')}</Link></li>
            </ul>
          </div>
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <h4 className="font-mono text-xs tracking-widest uppercase text-paper/50 mb-4">Contact</h4>
            <div className="space-y-2 text-sm">
              <p>hello@arborum-materials.com</p>
              <p>specifications@arborum-materials.com</p>
              <p>+45 32 74 18 90</p>
              <p className="text-paper/50">Copenhagen · Paris</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-paper/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-paper/40">
            <p>© {new Date().getFullYear()} Arborum Materials. {t('footer.rights')}</p>
            <div className="flex items-center gap-4">
              <Link to="/privacy" className="hover:text-paper/70 transition-colors">{t('footer.privacy')}</Link>
              <Link to="/terms" className="hover:text-paper/70 transition-colors">{t('footer.terms')}</Link>
              <Link to="/legal" className="hover:text-paper/70 transition-colors">{t('footer.legal')}</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}