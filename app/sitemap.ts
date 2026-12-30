import { DOCS } from '@/lib/docs'; import { LEGAIS, SITE, VERSAO } from '@/lib/dados';
export const dynamic = 'force-static';
export default () => ['/', '/baixar/', '/agentes/', '/docs/', '/novidades/', '/contato/', '/legal/', ...DOCS.map(d => `/docs/${d.slug}/`), ...LEGAIS.map(([s]) => `/legal/${s}/`)].map(u => ({ url: SITE + u, lastModified: VERSAO.data }));
