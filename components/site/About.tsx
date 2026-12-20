import { Reveal } from '@/components/site/Reveal';

export function About() {
  return (
    <section id="sobre" className="scroll-mt-24 bg-[#0a1220] py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-sky-300">Sobre</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Software para a operação da empresa.
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
            A Codratec desenvolve sistemas para empresas. O trabalho começa pelo processo: o que
            hoje é manual, espalhado ou difícil de acompanhar. A partir disso, construímos,
            integramos e ajustamos o software.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
