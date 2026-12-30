import { SITE } from '@/lib/dados'; export const dynamic = 'force-static';
export default () => ({ rules: { userAgent: '*', allow: '/', disallow: ['/web/', '/arquivos/', '/versoes/'] }, sitemap: `${SITE}/sitemap.xml` });
