import { Reveal } from '@/components/site/Reveal';

export function About() {
  return (
    <section id="sobre" className="site-section bg-[#0a1220]">
      <div className="site-wrap grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-sky-300">Sobre</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Software para a operação da empresa.
          </h2>
        </Reveal>
        <Reveal>
          <p className="site-copy text-base leading-relaxed sm:text-lg">
            A Codratec desenvolve sistemas para empresas. O trabalho começa pelo processo: o que
            hoje é manual, espalhado ou difícil de acompanhar. A partir disso, construímos,
            integramos e ajustamos o software.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
