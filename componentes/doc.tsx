import { DOCS } from '@/lib/docs'; import { BuscaDocs } from './interativos';
const lista = DOCS.map(d => ({ slug: d.slug, titulo: d.titulo, texto: d.md }));
export function Doc({ slug }: { slug: string }) {
	const i = DOCS.findIndex(d => d.slug === slug), d = DOCS[i], a = DOCS[i - 1], p = DOCS[i + 1];
	return <div className="c dx"><aside><BuscaDocs docs={lista} atual={slug} /></aside><article className="doc"><h1>{d.titulo}</h1><div dangerouslySetInnerHTML={{ __html: d.h }} /><div className="prox">{a ? <a href={`/docs/${a.slug}/`}>← {a.titulo}</a> : <span />}{p && <a href={`/docs/${p.slug}/`}>{p.titulo} →</a>}</div></article><aside className="d" aria-label="Nesta página">{d.partes.map(x => <a key={x.id} href={`#${x.id}`}>{x.t}</a>)}</aside></div>;
}
