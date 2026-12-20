import { Reveal } from '@/components/site/Reveal';

const SERVICES = [
  {
    title: 'Desenvolvimento de software',
    description: 'Sistemas e aplicações feitos para a operação de cada empresa.',
    items: ['Sistemas web', 'Aplicações personalizadas', 'Plataformas SaaS', 'Sistemas administrativos'],
  },
  {
    title: 'Automação e integrações',
    description: 'Processos que andam sozinhos e ferramentas que passam a conversar.',
    items: [
      'Automação de processos',
      'Integração entre sistemas e APIs',
      'Fluxos automatizados',
      'Processamento de dados',
    ],
  },
  {
    title: 'Dados e bancos de dados',
    description: 'Informação organizada para consulta, relatório e decisão.',
    items: ['Modelagem de dados', 'Estruturação e otimização de bancos', 'Dashboards', 'Relatórios e ETL'],
  },
  {
    title: 'Inteligência artificial',
    description: 'IA aplicada onde há repetição, consulta e atendimento.',
    items: [
      'Agentes inteligentes',
      'Chatbots',
      'Atendimento automatizado',
      'IA integrada a sistemas empresariais',
    ],
  },
] as const;

export function Services() {
  return (
    <section id="servicos" className="scroll-mt-24 bg-[#0a1220] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-sky-300">Serviços</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Quatro áreas para a operação da empresa.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            Software sob medida, integração, dados e inteligência artificial, conforme o problema.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {SERVICES.map((service, index) => (
            <Reveal key={service.title} delay={index * 0.05} className={index === 0 ? 'md:col-span-2' : undefined}>
              <article className="h-full rounded-xl border border-white/10 bg-[#0d1728] p-5 sm:p-6">
                <h3 className="text-xl font-semibold text-white">{service.title}</h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">{service.description}</p>
                <ul className={`mt-4 grid gap-2 ${index === 0 ? 'sm:grid-cols-4' : 'sm:grid-cols-2'}`}>
                  {service.items.map((item) => (
                    <li key={item} className="text-sm text-slate-300">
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
