import React from 'react';
import { useLanguage } from '@/lib/i18n';
import { motion } from 'framer-motion';

const pages = {
  privacy: {
    title: { en: 'Privacy Policy', fr: 'Politique de confidentialité' },
    content: {
      en: [
        { h: 'Data Collection', p: 'Arborum Materials collects personal data only when voluntarily submitted through our contact forms, sample request forms and newsletter subscriptions. Data collected may include name, email address, phone number, company name, project details and shipping address.' },
        { h: 'Use of Data', p: 'We use collected data to respond to inquiries, prepare sample selections, provide specification support and send relevant material updates. We do not sell, rent or share personal data with third parties for marketing purposes.' },
        { h: 'Data Storage', p: 'Personal data is stored securely and retained only for as long as necessary to fulfill the purposes for which it was collected, or as required by applicable law.' },
        { h: 'Your Rights', p: 'You may request access to, correction of, or deletion of your personal data at any time by contacting us at hello@arborum-materials.com.' },
        { h: 'Cookies', p: 'This website uses essential cookies to ensure proper functionality. Analytics cookies may be used to understand site usage. You can manage your cookie preferences at any time.' },
      ],
      fr: [
        { h: 'Collecte des données', p: 'Arborum Materials collecte des données personnelles uniquement lorsqu\'elles sont volontairement soumises via nos formulaires de contact, demandes d\'échantillons et inscriptions à la newsletter. Les données collectées peuvent inclure le nom, l\'adresse email, le numéro de téléphone, le nom de l\'entreprise, les détails du projet et l\'adresse de livraison.' },
        { h: 'Utilisation des données', p: 'Nous utilisons les données collectées pour répondre aux demandes, préparer les sélections d\'échantillons, fournir un accompagnement en prescription et envoyer des mises à jour pertinentes. Nous ne vendons, ne louons ni ne partageons les données personnelles avec des tiers à des fins marketing.' },
        { h: 'Stockage des données', p: 'Les données personnelles sont stockées de manière sécurisée et conservées uniquement le temps nécessaire à l\'accomplissement des finalités pour lesquelles elles ont été collectées, ou selon les exigences légales applicables.' },
        { h: 'Vos droits', p: 'Vous pouvez demander l\'accès, la correction ou la suppression de vos données personnelles à tout moment en nous contactant à hello@arborum-materials.com.' },
        { h: 'Cookies', p: 'Ce site utilise des cookies essentiels pour garantir son bon fonctionnement. Des cookies analytiques peuvent être utilisés pour comprendre l\'utilisation du site. Vous pouvez gérer vos préférences de cookies à tout moment.' },
      ],
    },
  },
  terms: {
    title: { en: 'Terms of Use', fr: 'Conditions d\'utilisation' },
    content: {
      en: [
        { h: 'Acceptance', p: 'By accessing and using this website, you accept and agree to be bound by these terms. If you do not agree, please do not use this site.' },
        { h: 'Intellectual Property', p: 'All content on this website, including text, images, graphics, logos and design elements, is the property of Arborum Materials and is protected by intellectual property laws.' },
        { h: 'Product Information', p: 'Product specifications, finishes and availability are subject to change. Technical documents are updated as products evolve. For live projects, contact the specification team before final approval.' },
        { h: 'Limitation of Liability', p: 'Arborum Materials provides this website and its content on an "as is" basis. We make reasonable efforts to ensure accuracy but cannot guarantee that all information is complete or current.' },
        { h: 'Governing Law', p: 'These terms are governed by the laws of Denmark. Any disputes shall be resolved in the courts of Copenhagen.' },
      ],
      fr: [
        { h: 'Acceptation', p: 'En accédant et en utilisant ce site, vous acceptez d\'être lié par ces conditions. Si vous n\'êtes pas d\'accord, veuillez ne pas utiliser ce site.' },
        { h: 'Propriété intellectuelle', p: 'Tout le contenu de ce site, y compris les textes, images, graphiques, logos et éléments de design, est la propriété d\'Arborum Materials et est protégé par les lois sur la propriété intellectuelle.' },
        { h: 'Informations produit', p: 'Les spécifications produit, les finitions et la disponibilité sont susceptibles de changer. Les documents techniques évoluent avec les produits. Pour un projet en cours, contactez l\'équipe prescription avant validation finale.' },
        { h: 'Limitation de responsabilité', p: 'Arborum Materials fournit ce site et son contenu en l\'état. Nous faisons des efforts raisonnables pour garantir l\'exactitude des informations mais ne pouvons garantir qu\'elles soient complètes ou à jour.' },
        { h: 'Droit applicable', p: 'Ces conditions sont régies par le droit danois. Tout litige sera résolu devant les tribunaux de Copenhague.' },
      ],
    },
  },
  legal: {
    title: { en: 'Legal Notice', fr: 'Mentions légales' },
    content: {
      en: [
        { h: 'Publisher', p: 'Arborum Materials ApS, Copenhagen, Denmark. Registration number: placeholder. VAT: placeholder.' },
        { h: 'Contact', p: 'hello@arborum-materials.com / +45 32 74 18 90' },
        { h: 'Hosting', p: 'This website is hosted by professional hosting services with data centers in the European Union.' },
        { h: 'Responsibility', p: 'Arborum Materials makes reasonable efforts to ensure the accuracy of information published on this site. However, we cannot be held responsible for errors, omissions, or for any damages resulting from the use of this site.' },
      ],
      fr: [
        { h: 'Éditeur', p: 'Arborum Materials ApS, Copenhague, Danemark. Numéro d\'enregistrement : placeholder. TVA : placeholder.' },
        { h: 'Contact', p: 'hello@arborum-materials.com / +45 32 74 18 90' },
        { h: 'Hébergement', p: 'Ce site est hébergé par des services d\'hébergement professionnels avec des centres de données dans l\'Union européenne.' },
        { h: 'Responsabilité', p: 'Arborum Materials fait des efforts raisonnables pour garantir l\'exactitude des informations publiées sur ce site. Toutefois, nous ne pouvons être tenus responsables des erreurs, omissions ou dommages résultant de l\'utilisation de ce site.' },
      ],
    },
  },
};

export default function Legal() {
  const { lang } = useLanguage();
  const path = window.location.pathname.replace('/', '');
  const page = pages[path] || pages.privacy;

  return (
    <div className="pt-20 lg:pt-24 pb-24 bg-paper min-h-screen">
      <div className="max-w-3xl mx-auto px-6 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="py-12 lg:py-20">
          <h1 className="font-heading text-3xl lg:text-4xl font-light text-bark">
            {page.title[lang]}
          </h1>
        </motion.div>
        <div className="space-y-8">
          {page.content[lang].map((section, i) => (
            <div key={i}>
              <h2 className="font-heading text-xl font-medium text-bark mb-2">{section.h}</h2>
              <p className="text-bark/60 leading-relaxed">{section.p}</p>
            </div>
          ))}
        </div>
        <p className="mt-12 text-xs text-bark/30">
          {lang === 'en' ? 'Last updated: January 2025' : 'Dernière mise à jour : janvier 2025'}
        </p>
      </div>
    </div>
  );
}