import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/dashboard',
        '/login',
        '/leads',
        '/clientes',
        '/orcamentos',
        '/projetos',
        '/demandas',
        '/equipe',
        '/financeiro',
        '/configuracoes',
        '/vendedores',
      ],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
