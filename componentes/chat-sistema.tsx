'use client';
import { useEffect } from 'react';
// O botão, a janela e o botão de voltar ao topo vêm do Portal de Sistemas (portal-sistemas/chat).
type Central = { mostrar: () => void; esconder: () => void };
const central = () => (window as unknown as { chatSistema?: Central }).chatSistema;
export default function ChatSistema() {
	useEffect(() => {
		const SCRIPT = 'https://sistemas.estevamsouza.com.br/chat/batuta.js', pronto = () => central()?.mostrar();
		if (central()) { pronto(); } else {
			addEventListener('chat:pronto', pronto, { once: true });
			if (!document.querySelector(`script[src="${SCRIPT}"]`)) { document.body.append(Object.assign(document.createElement('script'), { src: SCRIPT, async: true })); }
		}
		return () => { removeEventListener('chat:pronto', pronto); central()?.esconder(); };
	}, []);
	return null;
}
