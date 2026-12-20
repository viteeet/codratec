const STACK = [
  'React',
  'Next.js',
  'TypeScript',
  'JavaScript',
  'Node.js',
  'Python',
  'SQL',
  'APIs',
  'Inteligência artificial',
] as const;

export function Technologies() {
  return (
    <section id="tecnologias" className="scroll-mt-20 bg-[#0b1220] py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
        <div>
          <h2 className="text-3xl font-medium tracking-tight text-white sm:text-4xl">
            A stack existe para sustentar o sistema.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            Escolhemos a ferramenta pelo problema. Não pelo catálogo.
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-3">
          {STACK.map((item) => (
            <li key={item} className="font-mono text-sm text-slate-200">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
