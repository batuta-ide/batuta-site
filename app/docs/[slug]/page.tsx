import type { Metadata } from 'next'; import { DOCS, resumo } from '@/lib/docs'; import { Doc } from '@/componentes/doc';
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false; export const generateStaticParams = () => DOCS.map(d => ({ slug: d.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> { const { slug } = await params, d = DOCS.find(x => x.slug === slug)!; return { title: d.titulo, description: resumo(d.md), alternates: { canonical: `/docs/${slug}/` } }; }
export default async function Pagina({ params }: P) { return <Doc slug={(await params).slug} />; }
