'use client';

import { HeroDiagram } from '@/components/site/HeroDiagram';
import { SITE_WHATSAPP_DEFAULT_TEXT, SITE_WHATSAPP_PHONE } from '@/lib/site';
import { useWhatsAppUrl } from '@/lib/whatsapp';

export function Hero() {
  const whatsappUrl = useWhatsAppUrl(SITE_WHATSAPP_PHONE, SITE_WHATSAPP_DEFAULT_TEXT);

  return (
    <section id="inicio" className="bg-[#070b14] pb-12 pt-[calc(5.5rem+env(safe-area-inset-top))] sm:pb-20 sm:pt-[calc(7rem+env(safe-area-inset-top))]">
      <div className="mx-auto grid max-w-6xl items-end gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
            Codratec · Software House
          </p>
          <h1 className="mt-4 max-w-xl text-[clamp(2.4rem,8vw,4.5rem)] font-medium leading-[1.02] tracking-tight text-white">
            Software feito para resolver.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Desenvolvemos sistemas, aplicações e automações inteligentes para transformar processos
            complexos em soluções simples e eficientes.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center bg-sky-400 px-5 text-sm font-medium text-slate-950 transition-colors hover:bg-sky-300"
            >
              Conversar sobre meu projeto
            </a>
            <a
              href="#servicos"
              className="inline-flex min-h-12 items-center text-sm text-slate-200 underline-offset-4 hover:text-white hover:underline"
            >
              Conhecer nossas soluções
            </a>
          </div>
        </div>
        <HeroDiagram />
      </div>
    </section>
  );
}
