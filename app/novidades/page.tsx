import type { Metadata } from 'next'; import fs from 'node:fs'; import { NOVIDADES } from '@/lib/docs'; import { VERSAO } from '@/lib/dados';
// O conversor tira o primeiro título do arquivo: ele volta aqui.
const TITULO = /^# (.+)/.exec(fs.readFileSync('conteudo/novidades.md', 'utf8'))?.[1] ?? 'Novidades';
export const metadata: Metadata = { title: 'Novidades', description: 'O que mudou em cada versão da Batuta.', alternates: { canonical: '/novidades/' } };
export default () => <><div className="ph"><div className="c"><span className="sub">{VERSAO.versao}</span><h1 className="g">Novidades</h1></div></div><section style={{ paddingTop: 0 }}><article className="c tx"><h2>{TITULO}</h2><div dangerouslySetInnerHTML={{ __html: NOVIDADES.h }} /></article></section></>;
