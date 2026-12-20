import { Reveal } from '@/components/site/Reveal';

const PROBLEMS = [
  {
    problem: 'Processos repetitivos que consomem tempo.',
    solution: 'Automação das rotinas que hoje dependem de alguém repetir o mesmo passo.',
  },
  {
    problem: 'Sistemas que não conversam entre si.',
    solution: 'Integrações e APIs para o dado circular sem planilha no meio do caminho.',
  },
  {
    problem: 'Dados desorganizados ou difíceis de acessar.',
    solution: 'Bancos estruturados, consultas mais rápidas e painéis para decidir com clareza.',
  },
  {
    problem: 'Atendimento que depende exclusivamente de pessoas.',
    solution: 'Chatbots e assistentes para o primeiro atendimento, com a equipe no que exige julgamento.',
  },
  {
    problem: 'Falta de sistemas adequados à operação.',
    solution: 'Software sob medida, alinhado ao jeito que a empresa realmente trabalha.',
  },
  {
    problem: 'Atividades manuais que poderiam ser automatizadas.',
    solution: 'Fluxos que disparam sozinhos: aviso, registro, conferência e próximo passo.',
  },
] as const;

export function Problems() {
  return (
    <section id="problemas" className="scroll-mt-24 bg-[#070b14] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-sky-300">03 — Problemas</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Sua empresa pode funcionar melhor com a tecnologia certa.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {PROBLEMS.map((item, index) => (
            <Reveal key={item.problem} delay={index * 0.04}>
              <article className="h-full rounded-xl border border-white/10 bg-[#0d1728] p-5 transition-transform hover:-translate-y-0.5 sm:p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
                  Situação {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-3 text-lg font-semibold text-white">{item.problem}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.solution}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
