const PROBLEMS = [
  {
    problem: 'Processos controlados manualmente.',
    solution: 'O passo que hoje depende de alguém repetir passa a ter regra, registro e próximo responsável.',
  },
  {
    problem: 'Informações espalhadas em diferentes sistemas.',
    solution: 'Os dados circulam por integração, sem copiar e colar entre ferramentas.',
  },
  {
    problem: 'Retrabalho operacional.',
    solution: 'A mesma informação é lançada uma vez e reaproveitada no restante do fluxo.',
  },
  {
    problem: 'Falta de integração entre ferramentas.',
    solution: 'APIs e rotinas ligam o que hoje só conversa por planilha ou mensagem.',
  },
  {
    problem: 'Sistemas que não acompanham o crescimento da empresa.',
    solution: 'O software é ajustado à operação atual e deixa espaço para o próximo processo.',
  },
  {
    problem: 'Atendimento repetitivo.',
    solution: 'O primeiro contato pode ser automático. A equipe entra quando a decisão não é padrão.',
  },
  {
    problem: 'Dificuldade para visualizar indicadores.',
    solution: 'Painéis e relatórios mostram o que já está gravado, sem montar a visão na mão.',
  },
] as const;

export function Problems() {
  return (
    <section id="problemas" className="scroll-mt-20 bg-[#0b1220] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="max-w-3xl text-3xl font-medium tracking-tight text-white sm:text-5xl">
          Situações que a tecnologia certa consegue destravar.
        </h2>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-2xl font-medium leading-snug text-white sm:text-3xl">{PROBLEMS[0].problem}</p>
            <p className="mt-4 max-w-md text-base leading-relaxed text-slate-300">{PROBLEMS[0].solution}</p>
          </div>
          <dl className="divide-y divide-white/10 border-y border-white/10">
            {PROBLEMS.slice(1).map((item) => (
              <div key={item.problem} className="py-6">
                <dt className="text-lg text-white">{item.problem}</dt>
                <dd className="mt-2 text-base leading-relaxed text-slate-300">{item.solution}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
