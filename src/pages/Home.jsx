import React from 'react';
import Hero from '@/components/home/Hero';
import MaterialPromise from '@/components/home/MaterialPromise';
import ProductPreview from '@/components/home/ProductPreview';
import ApplicationsSection from '@/components/home/ApplicationsSection';
import MoodSelector from '@/components/home/MoodSelector';
import ProjectPreview from '@/components/home/ProjectPreview';
import SustainPreview from '@/components/home/SustainPreview';
import SpecCta from '@/components/home/SpecCta';
import FaqPreview from '@/components/home/FaqPreview';
import FinalCta from '@/components/home/FinalCta';

export default function Home() {
  return (
    <>
      <Hero />
      <MaterialPromise />
      <ProductPreview />
      <ApplicationsSection />
      <MoodSelector />
      <ProjectPreview />
      <SustainPreview />
      <SpecCta />
      <FaqPreview />
      <FinalCta />
    </>
  );
}