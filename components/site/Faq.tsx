import { Reveal } from '@/components/site/Reveal';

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
    a: 'Fale pelo WhatsApp +55 21 98357-3881 ou envie o formulário do site. A conversa começa com o desafio da sua empresa, sem compromisso de um pacote pronto.',
  },
] as const;

export function Faq() {
  return (
    <section id="duvidas" className="scroll-mt-24 bg-[#0a1220] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-sky-300">Dúvidas</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Perguntas frequentes
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-4">
          {FAQS.map((item) => (
            <article key={item.q} className="rounded-xl border border-white/10 bg-[#0d1728] p-5 sm:p-6">
              <h3 className="text-lg font-semibold text-white">{item.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.a}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
