import React from 'react';
import { useLanguage } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { faqs } from '@/lib/data';

export default function FaqPreview() {
  const { t, lang } = useLanguage();

  return (
    <section className="py-24 lg:py-32 bg-limestone/30">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="font-heading text-3xl lg:text-4xl font-light text-bark mb-12"
        >
          {t('faqPreview.title')}
        </motion.h2>

        <div className="max-w-3xl">
          <Accordion type="single" collapsible>
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="border-bark/10">
                <AccordionTrigger className="text-left font-heading text-lg font-medium text-bark hover:text-clay py-5">
                  {faq.q[lang]}
                </AccordionTrigger>
                <AccordionContent className="text-bark/60 leading-relaxed pb-5">
                  {faq.a[lang]}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}