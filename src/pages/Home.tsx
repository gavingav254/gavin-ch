import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SplitIdentityHero } from '@/sections/Hero/SplitIdentityHero';
import { About } from '@/sections/About/About';
import { Capabilities } from '@/sections/Capabilities/Capabilities';
import { Projects } from '@/sections/Projects/Projects';
import { Lab } from '@/sections/Lab/Lab';
import { Writing } from '@/sections/Writing/Writing';
import { Contact } from '@/sections/Contact/Contact';
import { profile } from '@/data/profile';
import { usePreferences } from '@/features/theme/PreferencesContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

export function Home() {
  const { hash } = useLocation();
  const { introOpen } = usePreferences();

  useDocumentMeta({
    title: profile.seo.title,
    description: profile.seo.description,
    path: '/',
  });

  useEffect(() => {
    if (!hash || introOpen) return;
    const id = hash.slice(1);
    const frame = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'auto', block: 'start' });
    });
    return () => cancelAnimationFrame(frame);
  }, [hash, introOpen]);

  return (
    <>
      <SplitIdentityHero />
      <About />
      <Capabilities />
      <Projects />
      <Lab />
      <Writing />
      <Contact />
    </>
  );
}
