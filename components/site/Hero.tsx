'use client';

import { ArrowRight } from 'lucide-react';
import { HeroVisual } from '@/components/site/HeroVisual';
import { SITE_WHATSAPP_DEFAULT_TEXT, SITE_WHATSAPP_PHONE } from '@/lib/site';
import { useWhatsAppUrl } from '@/lib/whatsapp';

export function Hero() {
  const whatsappUrl = useWhatsAppUrl(SITE_WHATSAPP_PHONE, SITE_WHATSAPP_DEFAULT_TEXT);

  return (
    <section id="inicio" className="relative overflow-hidden bg-[#070b14] pb-16 pt-[calc(6.5rem+env(safe-area-inset-top))] sm:pb-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 80% 10%, rgba(14,165,233,0.16), transparent 42%), radial-gradient(ellipse at 10% 80%, rgba(29,78,216,0.12), transparent 40%)',
        }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div className="site-hero-copy">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-sky-300">
            Codratec Software House | Tecnologia e inovação
          </p>
          <h1 className="mt-4 max-w-xl text-[clamp(2.1rem,8vw,4.4rem)] font-semibold leading-[1.05] tracking-tight text-white">
            Software feito para resolver.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Desenvolvemos sistemas, conectamos dados e automatizamos processos com tecnologia e
            inteligência artificial para transformar desafios empresariais em soluções digitais.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-sky-400 px-5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-300"
            >
              Fale sobre seu projeto
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#servicos"
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-white/15 px-5 text-sm font-semibold text-white transition-colors hover:border-sky-300/50 hover:text-sky-200"
            >
              Conheça nossas soluções
            </a>
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}
