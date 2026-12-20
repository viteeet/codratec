const FAQS = [
  {
    q: 'O que a Codratec faz?',
    a: 'A Codratec é uma software house que desenvolve sistemas, organiza dados, automatiza processos e aplica inteligência artificial para resolver problemas reais de empresas.',
  },
  {
    q: 'Quais serviços a Codratec oferece?',
    a: 'Desenvolvimento de software, dados e bancos de dados, automação e integrações, e inteligência artificial com agentes, chatbots e assistentes empresariais.',
  },
  {
    q: 'Como contratar a Codratec?',
    a: 'Fale pelo WhatsApp +55 21 98357-3881, pelo e-mail victor@codratec.com.br ou envie o formulário do site. A conversa começa com o desafio da sua empresa.',
  },
] as const;

export function Faq() {
  return (
    <section id="duvidas" className="scroll-mt-20 bg-[#070b14] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-3xl font-medium tracking-tight text-white sm:text-4xl">
          Perguntas frequentes
        </h2>
        <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
          {FAQS.map((item) => (
            <article key={item.q} className="py-6">
              <h3 className="text-lg font-medium text-white">{item.q}</h3>
              <p className="mt-2 max-w-3xl text-base leading-relaxed text-slate-300">{item.a}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
