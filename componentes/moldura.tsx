'use client';
import { useEffect, useState } from 'react'; import { usePathname } from 'next/navigation'; import { Menu, X } from 'lucide-react';
import { MENU, LEGAIS, GIT, VERSAO } from '@/lib/dados';
export const Logo = () => <a className="logo" href="/" aria-label="Batuta, página inicial"><img src="/marca/batuta.svg" alt="" width={34} height={34} />batuta</a>;
export const Botao = ({ href, t, vazado, icone, ...p }: { href: string; t: string; vazado?: boolean; icone?: React.ReactNode } & React.AnchorHTMLAttributes<HTMLAnchorElement>) => <a href={href} className={`b ${vazado ? 'v' : ''}`} aria-label={t} {...p}>{icone}<i data-t={t} aria-hidden="true" /></a>;
export function Topo() {
	const rota = usePathname(), [ab, setAb] = useState(false), [sec, setSec] = useState('');
	useEffect(() => { setAb(false); }, [rota]);
	useEffect(() => {
		if (rota !== '/') { setSec(''); return; }
		const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { setSec(e.target.id); } }), { rootMargin: '-45% 0px -50% 0px' });
		document.querySelectorAll('main section[id]').forEach(e => o.observe(e)); return () => o.disconnect();
	}, [rota]);
	useEffect(() => { document.body.style.overflow = ab ? 'hidden' : ''; const f = (e: KeyboardEvent) => { if (e.key === 'Escape') { setAb(false); } }; addEventListener('keydown', f); return () => removeEventListener('keydown', f); }, [ab]);
	const on = (u: string) => u.includes('#') ? rota === '/' && u.endsWith(`#${sec}`) : u === '/' ? rota === '/' && (!sec || sec === 'inicio') : rota.startsWith(u);
	return <header className={`top ${ab ? 'ab' : ''}`}><div className="c"><Logo />
		<nav id="menu" aria-label="Principal">{MENU.map(([t, u]) => <a key={u} href={u} className={on(u) ? 'on' : ''} aria-current={on(u) ? 'page' : undefined} onClick={() => setAb(false)}>{t}</a>)}</nav>
		<Botao href="/baixar/" t="Baixar" /><button className="mb" aria-label={ab ? 'Fechar menu' : 'Abrir menu'} aria-expanded={ab} aria-controls="menu" onClick={() => setAb(!ab)}>{ab ? <X /> : <Menu />}</button>
	</div></header>;
}
export const Pe = () => <footer><div className="c"><div className="pe">
	<div><Logo /><p>Editor de código com uma equipe de agentes de IA. Gratuito e de código aberto.</p><p>Versão {VERSAO.versao}</p></div>
	<div><h3>Batuta</h3><a href="/baixar/">Baixar</a><a href="/agentes/">Agentes</a><a href="/web/">Abrir no navegador</a><a href="/novidades/">Novidades</a><a href="/contato/">Contato</a></div>
	<div><h3>Para quem programa</h3><a href="/docs/">Documentação</a><a href="/docs/configuracoes/">Configurações</a><a href={GIT} target="_blank" rel="noreferrer">Código no GitHub</a><a href="/llms.txt">llms.txt</a></div>
	<div><h3>Documentos</h3>{LEGAIS.map(([s, t]) => <a key={s} href={`/legal/${s}/`}>{t}</a>)}</div>
</div><div className="fimp">Feita por <a href="https://www.estevamsouza.com.br" target="_blank" rel="noreferrer">Estevam Souza</a>. Base: Code - OSS e VSCodium, licença MIT. Não é um produto da Microsoft.</div></div></footer>;
