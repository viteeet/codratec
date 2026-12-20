import { Reveal } from '@/components/site/Reveal';

const PROBLEMS = [
  {
    problem: 'Trabalho repetido todos os dias',
    solution: 'A rotina passa a ter regra, registro e um próximo passo definido.',
  },
  {
    problem: 'Informação espalhada',
    solution: 'Os dados ficam num só lugar, com consulta e relatório sobre o que foi gravado.',
  },
  {
    problem: 'Ferramentas que não conversam',
    solution: 'A integração substitui a cópia manual de uma tela para outra.',
  },
  {
    problem: 'Atendimento preso nas mesmas perguntas',
    solution: 'O primeiro contato pode ser automático. A equipe entra quando a resposta não é padrão.',
  },
  {
    problem: 'Sistema que não acompanha a operação',
    solution: 'O software é ajustado ao jeito que a empresa trabalha hoje.',
  },
] as const;

export function Problems() {
  return (
    <section id="problemas" className="site-section bg-[#070b14]">
      <div className="site-wrap">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-sky-300">Problemas</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Onde a operação costuma travar.
          </h2>
        </Reveal>

        <div className="mt-8 grid gap-x-10 gap-y-6 md:grid-cols-2">
          {PROBLEMS.map((item) => (
            <Reveal key={item.problem}>
              <article>
                <h3 className="text-base font-semibold text-white">{item.problem}</h3>
                <p className="site-copy mt-2 text-sm leading-relaxed">{item.solution}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
