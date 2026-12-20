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
    <section id="processo" className="scroll-mt-20 bg-[#070b14] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-3xl font-medium tracking-tight text-white sm:text-4xl">Como trabalhamos</h2>
        <p className="mt-3 max-w-xl text-base text-slate-300">
          Um caminho curto, do problema até o sistema em uso.
        </p>

        <ol className="relative mt-12 grid gap-8 md:grid-cols-4">
          <span aria-hidden className="absolute left-0 right-0 top-3 hidden h-px bg-white/15 md:block" />
          {STEPS.map((step) => (
            <li key={step.title} className="relative">
              <span className="mb-5 block h-1.5 w-1.5 bg-sky-400" />
              <h3 className="text-xl font-medium text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
