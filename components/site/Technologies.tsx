import { Reveal } from '@/components/site/Reveal';

const GROUPS = [
  {
    title: 'Desenvolvimento',
    items: ['React', 'Next.js', 'JavaScript', 'TypeScript', 'Node.js', 'Python'],
  },
  {
    title: 'Dados',
    items: ['SQL', 'Bancos relacionais', 'Integração de dados'],
  },
  {
    title: 'Infraestrutura',
    items: ['Serviços de nuvem', 'APIs', 'Implantação'],
  },
  {
    title: 'Inteligência artificial',
    items: ['Modelos de linguagem', 'Agentes de IA', 'Chatbots', 'Integrações inteligentes'],
  },
] as const;

export function Technologies() {
  return (
    <section id="tecnologias" className="scroll-mt-24 bg-[#070b14] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-sky-300">05 — Tecnologias</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Construímos com tecnologias modernas.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {GROUPS.map((group, index) => (
            <Reveal key={group.title} delay={index * 0.05}>
              <article className="rounded-xl border border-white/10 bg-[#0d1728] p-5 sm:p-6">
                <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-sky-300">{group.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-white/10 bg-[#070b14] px-3 py-2 text-sm text-slate-200"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
