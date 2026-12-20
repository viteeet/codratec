export function About() {
  return (
    <section id="sobre" className="scroll-mt-20 bg-[#070b14] py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <h2 className="max-w-xl text-3xl font-medium tracking-tight text-white sm:text-5xl">
          Uma software house para a operação da empresa.
        </h2>
        <div className="space-y-4 text-base leading-relaxed text-slate-300 sm:text-lg">
          <p>
            A Codratec desenvolve soluções digitais para empresas. O trabalho é entender o processo,
            construir o sistema e deixar a operação mais simples.
          </p>
          <p>
            Isso inclui integrar o que já existe, organizar dados e aplicar inteligência artificial
            quando ela resolve um problema concreto.
          </p>
        </div>
      </div>
    </section>
  );
}
