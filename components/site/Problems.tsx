import { Reveal } from '@/components/site/Reveal';

const PROBLEMS = [
  {
    problem: 'A equipe repete o mesmo trabalho todo dia.',
    solution: 'A rotina passa a ter regra, registro e um próximo passo definido.',
  },
  {
    problem: 'A informação está espalhada e ninguém confia no número.',
    solution: 'Os dados ficam num só lugar, com consulta e relatório em cima do que foi gravado.',
  },
  {
    problem: 'As ferramentas não conversam entre si.',
    solution: 'A integração substitui a cópia manual de uma tela para outra.',
  },
  {
    problem: 'O atendimento consome o dia com as mesmas perguntas.',
    solution: 'O primeiro contato pode ser automático. A equipe entra quando a resposta não é padrão.',
  },
  {
    problem: 'O sistema atual já não acompanha a operação.',
    solution: 'O software é ajustado ao jeito que a empresa trabalha hoje.',
  },
] as const;

export function Problems() {
  return (
    <section id="problemas" className="scroll-mt-24 bg-[#070b14] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-sky-300">Problemas</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Onde a operação costuma travar.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {PROBLEMS.map((item, index) => (
            <Reveal
              key={item.problem}
              delay={index * 0.04}
              className={index === PROBLEMS.length - 1 ? 'md:col-span-2' : undefined}
            >
              <article className="h-full rounded-xl border border-white/10 bg-[#0d1728] p-5 sm:p-6">
                <h3 className="text-lg font-semibold text-white">{item.problem}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.solution}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
