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
    <section id="duvidas" className="site-section bg-[#0a1220]">
      <div className="site-wrap">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-sky-300">Dúvidas</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Perguntas frequentes
          </h2>
        </Reveal>
        <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
          {FAQS.map((item) => (
            <article key={item.q} className="py-4">
              <h3 className="text-base font-semibold text-white">{item.q}</h3>
              <p className="site-copy mt-2 text-sm leading-relaxed">{item.a}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
