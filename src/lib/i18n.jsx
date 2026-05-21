import React, { createContext, useContext, useState, useCallback } from 'react';

const LanguageContext = createContext({ lang: 'en', setLang: () => {}, t: () => '' });

const translations = {
  nav: {
    materials: { en: 'Materials', fr: 'Matériaux' },
    applications: { en: 'Applications', fr: 'Applications' },
    projects: { en: 'Projects', fr: 'Projets' },
    sustainability: { en: 'Sustainability', fr: 'Responsabilité' },
    technical: { en: 'Technical Library', fr: 'Bibliothèque technique' },
    journal: { en: 'Journal', fr: 'Journal' },
    about: { en: 'About', fr: 'À propos' },
    contact: { en: 'Contact', fr: 'Contact' },
    samples: { en: 'Request samples', fr: 'Demander des échantillons' },
    specCall: { en: 'Book a specification call', fr: 'Planifier un échange technique' },
  },
  hero: {
    eyebrow: { en: 'Bio-based architectural surfaces', fr: 'Surfaces architecturales biosourcées' },
    headline: { en: 'Interiors that feel quieter, warmer and more considered.', fr: 'Des intérieurs plus calmes, plus chaleureux, plus justes.' },
    sub: { en: 'Arborum Materials creates tactile, acoustic and bio-based surface systems for hotels, workplaces, retail spaces and design-led interiors.', fr: 'Arborum Materials conçoit des surfaces tactiles, acoustiques et biosourcées pour hôtels, bureaux, retail et intérieurs exigeants.' },
    cta1: { en: 'Request samples', fr: 'Demander des échantillons' },
    cta2: { en: 'Explore materials', fr: 'Découvrir les matériaux' },
    trust: { en: 'Designed for specification · Made for premium interiors', fr: 'Pensé pour la prescription · Conçu pour les intérieurs premium' },
  },
  promise: {
    title: { en: 'Material warmth, without visual noise.', fr: 'La chaleur de la matière, sans bruit visuel.' },
    text: { en: 'Every Arborum surface is designed to bring texture, acoustic comfort and quiet character into high-use interiors.', fr: 'Chaque surface Arborum est pensée pour apporter texture, confort acoustique et présence discrète aux intérieurs à usage intensif.' },
    card1: { en: 'Acoustic comfort', fr: 'Confort acoustique' },
    card1text: { en: 'Surfaces designed to support acoustic calm in high-traffic environments.', fr: 'Des surfaces pensées pour le calme acoustique dans les espaces à fort passage.' },
    card2: { en: 'Tactile depth', fr: 'Profondeur tactile' },
    card2text: { en: 'Materials you want to touch — texture that brings warmth and character.', fr: 'Des matériaux que l\'on souhaite toucher — une texture qui apporte chaleur et caractère.' },
    card3: { en: 'Lower-impact composition', fr: 'Composition à impact réduit' },
    card3text: { en: 'Bio-based inputs selected for technical performance and design integrity.', fr: 'Des intrants biosourcés sélectionnés pour leur performance technique et leur cohérence esthétique.' },
  },
  productPreview: {
    title: { en: 'Surface systems for designed environments.', fr: 'Systèmes de surface pour environnements conçus.' },
    viewMaterial: { en: 'View material', fr: 'Voir le matériau' },
  },
  appSection: {
    title: { en: 'Specified where atmosphere matters.', fr: 'Pensé pour les lieux où l\'atmosphère compte.' },
  },
  moodSelector: {
    title: { en: 'What should the space feel like?', fr: 'Quelle sensation souhaitez-vous créer ?' },
    requestSet: { en: 'Request this sample set', fr: 'Demander ce jeu d\'échantillons' },
  },
  projectPreview: {
    title: { en: 'Seen in quiet, high-use spaces.', fr: 'Déjà présent dans des espaces calmes à fort usage.' },
    viewProject: { en: 'View project', fr: 'Voir le projet' },
  },
  sustainPreview: {
    title: { en: 'Lower-impact does not have to look lower-end.', fr: 'Un impact réduit ne doit jamais donner une impression réduite.' },
    text: { en: 'We focus on material composition, longevity, modularity and specification clarity. Sustainability begins with choosing surfaces that last, adapt and can be understood.', fr: 'Nous travaillons la composition, la durée de vie, la modularité et la clarté de prescription. Un matériau responsable doit durer, s\'adapter et rester lisible.' },
  },
  specCta: {
    title: { en: 'For architects who need beauty and data.', fr: 'Pour les architectes qui ont besoin de beauté et de données.' },
    text: { en: 'Access dimensions, finishes, acoustic indicators, installation notes and care guidance.', fr: 'Accédez aux dimensions, finitions, indicateurs acoustiques, notes de pose et conseils d\'entretien.' },
    cta: { en: 'Open technical library', fr: 'Ouvrir la bibliothèque technique' },
  },
  faqPreview: {
    title: { en: 'Frequently asked questions', fr: 'Questions fréquentes' },
  },
  finalCta: {
    title: { en: 'Start with a surface. Shape the whole atmosphere.', fr: 'Commencez par une surface. Transformez toute l\'atmosphère.' },
    cta1: { en: 'Request samples', fr: 'Demander des échantillons' },
    cta2: { en: 'Book a specification call', fr: 'Planifier un échange technique' },
  },
  footer: {
    materials: { en: 'Materials', fr: 'Matériaux' },
    applications: { en: 'Applications', fr: 'Applications' },
    resources: { en: 'Resources', fr: 'Ressources' },
    company: { en: 'Company', fr: 'Entreprise' },
    newsletter: { en: 'Receive occasional material notes and specification updates.', fr: 'Recevez nos notes matière et mises à jour prescription.' },
    subscribe: { en: 'Subscribe', fr: 'S\'abonner' },
    privacy: { en: 'Privacy Policy', fr: 'Politique de confidentialité' },
    terms: { en: 'Terms of Use', fr: 'Conditions d\'utilisation' },
    legal: { en: 'Legal Notice', fr: 'Mentions légales' },
    cookies: { en: 'Cookie Preferences', fr: 'Préférences cookies' },
    rights: { en: 'All rights reserved.', fr: 'Tous droits réservés.' },
  },
  common: {
    learnMore: { en: 'Learn more', fr: 'En savoir plus' },
    readMore: { en: 'Read more', fr: 'Lire la suite' },
    download: { en: 'Download', fr: 'Télécharger' },
    send: { en: 'Send inquiry', fr: 'Envoyer la demande' },
    name: { en: 'Name', fr: 'Nom' },
    email: { en: 'Email', fr: 'Email' },
    phone: { en: 'Phone', fr: 'Téléphone' },
    company: { en: 'Company / Studio', fr: 'Entreprise / Studio' },
    message: { en: 'Message', fr: 'Message' },
    country: { en: 'Country', fr: 'Pays' },
    role: { en: 'Role', fr: 'Fonction' },
    close: { en: 'Close', fr: 'Fermer' },
    min: { en: 'min read', fr: 'min de lecture' },
    backHome: { en: 'Back to home', fr: 'Retour à l\'accueil' },
  },
};

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en');

  const t = useCallback((path) => {
    const keys = path.split('.');
    let obj = translations;
    for (const key of keys) {
      obj = obj?.[key];
      if (!obj) return path;
    }
    if (typeof obj === 'object' && obj[lang]) return obj[lang];
    if (typeof obj === 'string') return obj;
    return path;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}