import { Reveal } from '@/components/site/Reveal';

const STEPS = [
  {
    title: 'Entendimento',
    text: 'Conhecemos o negócio, identificamos os desafios e entendemos os objetivos do projeto.',
  },
  {
    title: 'Planejamento',
    text: 'Definimos escopo, arquitetura, tecnologias e estratégia de desenvolvimento.',
  },
  {
    title: 'Desenvolvimento',
    text: 'Construímos a solução, realizamos integrações, testes e validações.',
  },
  {
    title: 'Implantação e evolução',
    text: 'Colocamos a solução em operação e podemos acompanhar sua evolução e manutenção.',
  },
] as const;

export function Process() {
  return (
    <section id="processo" className="scroll-mt-24 bg-[#0a1220] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-sky-300">04 — Processo</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Da necessidade à solução.
          </h2>
        </Reveal>

        <ol className="relative mt-10 grid gap-4 md:grid-cols-4">
          <span
            aria-hidden
            className="absolute left-6 top-6 hidden h-px w-[calc(100%-3rem)] bg-gradient-to-r from-sky-400/0 via-sky-400/40 to-sky-400/0 md:block"
          />
          {STEPS.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.06}>
              <li className="relative h-full rounded-xl border border-white/10 bg-[#0d1728] p-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-md border border-sky-400/30 bg-[#070b14] font-mono text-sm text-sky-300">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{step.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
