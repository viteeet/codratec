import { Reveal } from '@/components/site/Reveal';

const GROUPS = [
  { title: 'Aplicação', items: 'React, Next.js, TypeScript e JavaScript' },
  { title: 'Servidor e dados', items: 'Node.js, Python e SQL' },
  { title: 'Integração', items: 'APIs e inteligência artificial' },
] as const;

export function Technologies() {
  return (
    <section id="tecnologias" className="scroll-mt-24 bg-[#070b14] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-sky-300">Tecnologias</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            A ferramenta entra depois do problema.
          </h2>
        </Reveal>

        <dl className="mt-8 grid gap-6 sm:grid-cols-3">
          {GROUPS.map((group) => (
            <div key={group.title}>
              <dt className="text-sm font-medium text-white">{group.title}</dt>
              <dd className="mt-2 font-mono text-sm leading-relaxed text-slate-300">{group.items}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
