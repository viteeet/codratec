import { SITE_URL } from '@/lib/site';

const graph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'CODRATEC',
      inLanguage: 'pt-BR',
      description:
        'Software house para desenvolvimento de sistemas, integração de dados, automação empresarial e inteligência artificial.',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': `${SITE_URL}/#organization`,
      name: 'CODRATEC',
      url: SITE_URL,
      telephone: '+5521983573881',
      email: 'victor@codratec.com.br',
      areaServed: 'BR',
      availableLanguage: 'Portuguese',
      description:
        'Software house especializada em desenvolvimento de software, bancos de dados, automação, integração de sistemas e inteligência artificial.',
      knowsAbout: [
        'Desenvolvimento de software',
        'Sistemas personalizados',
        'Automação empresarial',
        'Integração de sistemas',
        'Banco de dados',
        'Inteligência artificial para empresas',
        'Agentes de IA',
        'Chatbots empresariais',
      ],
      sameAs: [
        'https://github.com/viteeet',
        'https://br.linkedin.com/in/victor-hugo-8785451b9',
        'https://www.instagram.com/codratec/',
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      mainEntity: [
        {
          '@type': 'Question',
          name: 'O que a Codratec faz?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A Codratec é uma software house que desenvolve sistemas, organiza dados, automatiza processos e aplica inteligência artificial para resolver problemas reais de empresas.',
          },
        },
        {
          '@type': 'Question',
          name: 'Quais serviços a Codratec oferece?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Desenvolvimento de software, dados e bancos de dados, automação e integrações, e inteligência artificial com agentes, chatbots e assistentes empresariais.',
          },
        },
        {
          '@type': 'Question',
          name: 'Como contratar a Codratec?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'O contato é pelo WhatsApp +55 21 98357-3881, pelo e-mail victor@codratec.com.br ou pelo formulário do site.',
          },
        },
      ],
    },
  ],
};

export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
