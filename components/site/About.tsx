import { Reveal } from '@/components/site/Reveal';

export function About() {
  return (
    <section id="sobre" className="scroll-mt-24 bg-[#0a1220] py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-sky-300">06 — Sobre</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Tecnologia desenvolvida com propósito.
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
            A Codratec é uma software house focada em soluções digitais, integração de sistemas e
            automação empresarial. Acreditamos que a tecnologia deve simplificar processos, resolver
            problemas e gerar novas oportunidades para os negócios. Por isso, desenvolvemos soluções
            pensadas para as necessidades reais de cada empresa.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
