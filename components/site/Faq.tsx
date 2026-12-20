import { Reveal } from '@/components/site/Reveal';

const FAQS = [
  {
    q: 'O que a Codratec faz?',
    a: 'Desenvolve sistemas sob medida para empresas: software, dados, integração e automação. Inteligência artificial entra quando resolve um problema concreto.',
  },
  {
    q: 'Por onde começa um projeto?',
    a: 'Pela conversa sobre o processo que precisa melhorar. Em seguida alinhamos o que precisa ser construído.',
  },
  {
    q: 'Como falar com a Codratec?',
    a: 'Pelo WhatsApp +55 21 98357-3881, pelo e-mail victor@codratec.com.br ou pelo formulário desta página.',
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
