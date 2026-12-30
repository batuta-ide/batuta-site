import type { Metadata } from 'next'; import { LEGAIS } from '@/lib/dados'; import { LEGAL } from '@/lib/legal';
export const metadata: Metadata = { title: 'Documentos', alternates: { canonical: '/legal/' } };
export default () => <><div className="ph"><div className="c"><h1 className="g">Documentos</h1></div></div><section style={{ paddingTop: 0 }}><div className="c" style={{ maxWidth: 860 }}>{LEGAIS.map(([s, t]) => <a className="arq" key={s} href={`/legal/${s}/`}><div><b style={{ fontSize: 19 }}>{t}</b><p>{LEGAL[s].resumo}</p></div></a>)}</div></section></>;
