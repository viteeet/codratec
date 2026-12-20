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
            text: 'Desenvolve sistemas sob medida para empresas: software, dados, integração e automação. Inteligência artificial entra quando resolve um problema concreto.',
          },
        },
        {
          '@type': 'Question',
          name: 'Por onde começa um projeto?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Pela conversa sobre o processo que precisa melhorar. Em seguida alinhamos o que precisa ser construído.',
          },
        },
        {
          '@type': 'Question',
          name: 'Como falar com a Codratec?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Pelo WhatsApp +55 21 98357-3881, pelo e-mail victor@codratec.com.br ou pelo formulário desta página.',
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
