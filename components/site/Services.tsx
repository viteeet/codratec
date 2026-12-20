import { Bot, Database, Unplug, Code2 } from 'lucide-react';
import { Reveal } from '@/components/site/Reveal';

const SERVICES = [
  {
    icon: Code2,
    title: 'Desenvolvimento de software',
    description:
      'Criamos sistemas e aplicações personalizados para atender às necessidades específicas de cada negócio.',
    items: [
      'Sistemas web',
      'Plataformas empresariais',
      'Sistemas de gestão',
      'Dashboards',
      'Aplicações personalizadas',
      'APIs e back-end',
    ],
  },
  {
    icon: Database,
    title: 'Dados e bancos de dados',
    description:
      'Estruturamos e otimizamos dados para melhorar a organização, o desempenho e a tomada de decisões.',
    items: [
      'Modelagem de dados',
      'Desenvolvimento e administração de bancos de dados',
      'Otimização de consultas',
      'Integração e migração de dados',
      'ETL e organização de informações',
      'Relatórios e dashboards',
    ],
  },
  {
    icon: Unplug,
    title: 'Automação e integrações',
    description:
      'Conectamos sistemas e automatizamos atividades para reduzir tarefas manuais e tornar processos mais eficientes.',
    items: [
      'Automação de processos empresariais',
      'Integrações via API',
      'Integração entre plataformas',
      'Fluxos automatizados',
      'Notificações e processamento de informações',
      'Automação de rotinas administrativas',
    ],
  },
  {
    icon: Bot,
    title: 'Inteligência artificial',
    description:
      'Aplicamos inteligência artificial para criar experiências inteligentes, automatizar atendimentos e apoiar operações empresariais.',
    items: [
      'Agentes de IA',
      'Chatbots empresariais',
      'Assistentes virtuais',
      'Integração com modelos de linguagem',
      'Atendimento automatizado',
      'IA integrada aos sistemas da empresa',
      'Automação inteligente de processos',
    ],
  },
] as const;

export function Services() {
  return (
    <section id="servicos" className="scroll-mt-24 bg-[#0a1220] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-sky-300">02 — Serviços</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Tecnologia para transformar a operação do seu negócio.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            Desenvolvemos soluções digitais sob medida para conectar processos, otimizar operações e
            criar novas possibilidades para sua empresa.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={index * 0.05}>
                <article className="group h-full rounded-xl border border-white/10 bg-[#0d1728] p-5 transition-colors hover:border-sky-400/40 sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-md border border-sky-400/20 bg-sky-400/10 text-sky-300">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs text-slate-500">0{index + 1}</span>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-white">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{service.description}</p>
                  <ul className="mt-4 grid gap-1.5 sm:grid-cols-2">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-slate-300">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-sky-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
