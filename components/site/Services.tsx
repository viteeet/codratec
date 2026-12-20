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
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-sky-300">Serviços</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Quatro áreas para a operação da empresa.
          </h2>
          <p className="site-copy mt-3 max-w-2xl text-base leading-relaxed">
            Software sob medida, integração, dados e inteligência artificial, conforme o problema.
          </p>
        </Reveal>

        <div className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {SERVICES.map((service) => (
            <Reveal key={service.title}>
              <article>
                <h3 className="text-lg font-semibold text-white">{service.title}</h3>
                <p className="site-copy mt-1.5 text-sm leading-relaxed">{service.description}</p>
                <p className="site-muted mt-2 text-sm leading-relaxed">{service.items.join(' · ')}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
