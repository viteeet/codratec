import type { Metadata } from 'next';
import { ScrollToHash } from '@/components/ScrollToHash';
import { MarketingShell } from '@/components/MarketingShell';
import { About } from '@/components/site/About';
import { Contact } from '@/components/site/Contact';
import { Faq } from '@/components/site/Faq';
import { Footer } from '@/components/site/Footer';
import { Header } from '@/components/site/Header';
import { Hero } from '@/components/site/Hero';
import { JsonLd } from '@/components/site/JsonLd';
import { MobileJumpNav } from '@/components/site/MobileJumpNav';
import { Problems } from '@/components/site/Problems';
import { Process } from '@/components/site/Process';
import { Services } from '@/components/site/Services';
import { Technologies } from '@/components/site/Technologies';
import { WhatsAppFab } from '@/components/site/WhatsAppFab';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <MarketingShell>
      <JsonLd />
      <a
        href="#inicio"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-sky-400 focus:px-3 focus:py-2 focus:text-slate-950"
      >
        Ir para o conteúdo
      </a>
      <Header />
      <main className="overflow-x-clip">
        <ScrollToHash />
        <Hero />
        <MobileJumpNav />
        <Services />
        <Problems />
        <Process />
        <Technologies />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </MarketingShell>
  );
}
