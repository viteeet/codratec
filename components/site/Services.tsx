export function Services() {
  return (
    <section id="servicos" className="scroll-mt-20 bg-[#070b14] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-medium tracking-tight text-white sm:text-5xl">
            Quatro frentes. Um sistema que a operação consegue usar.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Cada projeto começa pelo processo da empresa. A tecnologia entra para tirar retrabalho,
            juntar informação e deixar a equipe trabalhar com menos interrupção.
          </p>
        </div>

        <article className="mt-14 grid gap-8 border-t border-white/10 pt-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-sky-300">Software</p>
            <h3 className="mt-3 text-2xl font-medium text-white">Desenvolvimento de software</h3>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Sistemas e aplicações feitos para o jeito que a empresa trabalha, não para um pacote
              genérico.
            </p>
          </div>
          <ul className="grid gap-px bg-white/10 sm:grid-cols-2">
            {['Sistemas web', 'Aplicações personalizadas', 'Plataformas SaaS', 'Sistemas administrativos'].map(
              (item) => (
                <li key={item} className="bg-[#070b14] px-4 py-5 text-base text-slate-200">
                  {item}
                </li>
              )
            )}
          </ul>
        </article>

        <article className="mt-6 grid gap-8 border-t border-white/10 pt-10 lg:grid-cols-[1.15fr_0.85fr]">
          <ol className="grid gap-3 sm:grid-cols-4">
            {['Entrada', 'Regra', 'Registro', 'Aviso'].map((step) => (
              <li key={step} className="border border-white/10 px-4 py-5">
                <p className="text-base text-white">{step}</p>
              </li>
            ))}
          </ol>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-sky-300">Automação</p>
            <h3 className="mt-3 text-2xl font-medium text-white">Automação e integrações</h3>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Ligamos ferramentas e fazemos o processo andar sozinho: recebe, confere, grava e avisa.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Automação de processos, integração entre sistemas e APIs, fluxos automatizados e
              processamento de dados.
            </p>
          </div>
        </article>

        <article className="mt-6 grid gap-8 border-t border-white/10 pt-10 lg:grid-cols-2">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-sky-300">Dados</p>
            <h3 className="mt-3 text-2xl font-medium text-white">Dados e bancos de dados</h3>
            <p className="mt-3 max-w-md text-base leading-relaxed text-slate-300">
              A informação sai de lugares soltos e passa a ter estrutura, consulta e leitura para
              decidir.
            </p>
          </div>
          <div className="border border-white/10">
            <div className="grid grid-cols-3 border-b border-white/10 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-500">
              <span className="px-3 py-2">origem</span>
              <span className="border-x border-white/10 px-3 py-2">base</span>
              <span className="px-3 py-2">uso</span>
            </div>
            <div className="grid grid-cols-3 text-sm text-slate-200">
              <span className="px-3 py-3">planilhas</span>
              <span className="border-x border-white/10 px-3 py-3">modelo</span>
              <span className="px-3 py-3">painel</span>
            </div>
            <div className="grid grid-cols-3 border-t border-white/10 text-sm text-slate-200">
              <span className="px-3 py-3">sistemas</span>
              <span className="border-x border-white/10 px-3 py-3">consulta</span>
              <span className="px-3 py-3">relatório</span>
            </div>
          </div>
        </article>

        <article className="mt-6 grid gap-8 border-t border-white/10 pt-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-sky-300">IA aplicada</p>
            <h3 className="mt-3 text-2xl font-medium text-white">Inteligência artificial</h3>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              A IA entra onde há repetição e consulta. A equipe fica com o que exige julgamento.
            </p>
          </div>
          <div className="space-y-3">
            <p className="max-w-md border border-white/10 px-4 py-3 text-sm text-slate-200">
              Qual o status do pedido?
            </p>
            <p className="ml-auto max-w-md border border-sky-400/30 px-4 py-3 text-sm text-slate-200">
              O assistente consulta o sistema e responde. Se o caso sair do fluxo, a conversa vai
              para a equipe.
            </p>
            <p className="text-sm text-slate-400">
              Agentes, chatbots, atendimento automatizado e IA integrada aos sistemas da empresa.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
