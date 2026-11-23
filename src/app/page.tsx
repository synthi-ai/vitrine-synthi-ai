import { LangProvider } from '@/components/site/LangProvider';
import SiteMotion from '@/components/site/SiteMotion';
import Header from '@/components/site/Header';
import SiteFooter from '@/components/site/Footer';
import Hero from '@/components/site/sections/Hero';
import Film from '@/components/site/sections/Film';
import Why from '@/components/site/sections/Why';
import Latest from '@/components/site/sections/Latest';
import Research from '@/components/site/sections/Research';
import Technology from '@/components/site/sections/Technology';
import Studio from '@/components/site/sections/Studio';
import Products from '@/components/site/sections/Products';
import Enterprise from '@/components/site/sections/Enterprise';
import Responsibility from '@/components/site/sections/Responsibility';
import Company from '@/components/site/sections/Company';
import Contact from '@/components/site/sections/Contact';

export default function Home() {
  return (
    <LangProvider>
      <div className="synthi flex min-h-screen flex-col overflow-x-clip bg-white font-sa text-sa-ink antialiased">
        <SiteMotion />
        <Header />
        <main>
          <Hero />
          <Film />
          <Why />
          <Latest />
          <Research />
          <Technology />
          <Studio />
          <Products />
          <Enterprise />
          <Responsibility />
          <Company />
          <Contact />
        </main>
        <SiteFooter />
      </div>
    </LangProvider>
  );
}
