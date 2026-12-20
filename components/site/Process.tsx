import { Reveal } from '@/components/site/Reveal';

const STEPS = [
  {
    title: 'Diagnóstico',
    text: 'Entendimento da necessidade e dos processos.',
  },
  {
    title: 'Planejamento',
    text: 'Definição da arquitetura e do escopo.',
  },
  {
    title: 'Desenvolvimento',
    text: 'Construção e validação da solução.',
  },
  {
    title: 'Evolução',
    text: 'Suporte, melhorias e novas funcionalidades.',
  },
] as const;

export function Process() {
  return (
    <section id="processo" className="site-section bg-[#0a1220]">
      <div className="site-wrap">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-sky-300">Processo</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Da necessidade à solução.
          </h2>
        </Reveal>

        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <Reveal key={step.title}>
              <li>
                <span className="font-mono text-sm text-sky-300">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="mt-2 text-lg font-semibold text-white">{step.title}</h3>
                <p className="site-copy mt-2 text-sm leading-relaxed">{step.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
