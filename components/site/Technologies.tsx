import { Reveal } from '@/components/site/Reveal';

const GROUPS = [
  { title: 'Aplicação', items: 'React, Next.js, TypeScript e JavaScript' },
  { title: 'Servidor e dados', items: 'Node.js, Python e SQL' },
  { title: 'Integração', items: 'APIs e inteligência artificial' },
] as const;

export function Technologies() {
  return (
    <section id="tecnologias" className="site-section bg-[#070b14]">
      <div className="site-wrap">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-sky-300">Tecnologias</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            A ferramenta entra depois do problema.
          </h2>
        </Reveal>

        <dl className="mt-8 grid gap-6 sm:grid-cols-3">
          {GROUPS.map((group) => (
            <div key={group.title}>
              <dt className="text-sm font-medium text-white">{group.title}</dt>
              <dd className="site-copy mt-2 font-mono text-sm leading-relaxed">{group.items}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
