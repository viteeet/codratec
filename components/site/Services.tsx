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
    <section id="servicos" className="site-section bg-[#0a1220]">
      <div className="site-wrap">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-sky-300">Serviços</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Quatro áreas para a operação da empresa.
          </h2>
          <p className="site-copy mt-3 text-base leading-relaxed">
            Software sob medida, integração, dados e inteligência artificial, conforme o problema.
          </p>
        </Reveal>

        <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
          {SERVICES.map((service) => (
            <Reveal key={service.title}>
              <article className="grid gap-3 py-5 sm:grid-cols-[minmax(0,15rem)_1fr] sm:gap-8">
                <div>
                  <h3 className="text-lg font-semibold text-white">{service.title}</h3>
                  <p className="site-copy mt-2 text-sm leading-relaxed">{service.description}</p>
                </div>
                <ul className="grid content-start gap-1.5 sm:grid-cols-2">
                  {service.items.map((item) => (
                    <li key={item} className="site-copy text-sm">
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
