// Liga o editor no navegador. Pastas do computador abrem no Chrome e no Edge; nos outros, o projeto fica guardado no próprio navegador.
import { tocaAbertura } from './abertura.js?__V__';
const V = '__V__', B = new URL(`r/${V}/`, location.href).href, fala = document.getElementById('fala');
const prazo = setTimeout(() => { fala.textContent = 'Está demorando. São uns 20 MB na primeira vez. Se não abrir, tente no Chrome, no Edge ou no Safari atual.'; }, 25000);
tocaAbertura(window, () => !!document.querySelector('.monaco-workbench .part.editor'));
globalThis._VSCODE_FILE_ROOT = `${B}out/`;
const PROJETO = { scheme: 'vscode-userdata', authority: '', path: '/User/meu-projeto', query: '', fragment: '' };
try {
	await import(/^en/i.test(new URLSearchParams(location.search).get('idioma') ?? '') ? `${B}out/nls.messages.js` : `${B}out/nls.pt-br.js`);
	const { create, URI } = await import(`${B}out/vs/workbench/workbench.web.main.internal.js`);
	const q = new URLSearchParams(location.search), le = v => { try { return URI.revive(JSON.parse(v)); } catch { return undefined; } };
	const w = q.has('folder') ? { folderUri: le(q.get('folder')) } : q.has('workspace') ? { workspaceUri: le(q.get('workspace')) } : q.has('vazio') ? undefined : { folderUri: URI.revive(PROJETO) };
	const CH = 'batuta.segredos', segredos = () => { try { return JSON.parse(localStorage.getItem(CH) || '{}'); } catch { return {}; } };
	const muda = f => { const s = segredos(); f(s); localStorage.setItem(CH, JSON.stringify(s)); };
	const vistas = document.querySelector('meta[name=vistas]')?.content || '__VISTAS__';
	create(document.body, {
		productConfiguration: { nameShort: 'Batuta', nameLong: 'Batuta', webviewContentExternalBaseUrlTemplate: `${vistas}/${V}/out/vs/workbench/contrib/webview/browser/pre/` },
		workspaceProvider: { workspace: w, trusted: true, payload: undefined, open: async (n, o) => {
			const u = new URL(location.origin + location.pathname);
			if (!n) { u.searchParams.set('vazio', '1'); } else if (n.folderUri) { u.searchParams.set('folder', JSON.stringify(n.folderUri)); } else if (n.workspaceUri) { u.searchParams.set('workspace', JSON.stringify(n.workspaceUri)); }
			if (o?.reuse) { location.href = u.href; return true; } return !!window.open(u.href, '_blank'); } },
		secretStorageProvider: { type: 'persisted', get: async k => segredos()[k], set: async (k, v) => muda(s => { s[k] = v; }), delete: async k => muda(s => { delete s[k]; }), keys: async () => Object.keys(segredos()) },
		windowIndicator: { label: '$(globe) Navegador', tooltip: 'Batuta no navegador: sem terminal e sem Git' },
		configurationDefaults: { 'chat.disableAIFeatures': true, 'workbench.secondarySideBar.defaultVisibility': 'visible', 'workbench.welcomePage.extraAnnouncements': false, 'workbench.startupEditor': 'none', 'window.menuBarVisibility': 'classic' },
	});
	clearTimeout(prazo); document.getElementById('abre').remove();
} catch (e) { clearTimeout(prazo); console.error(e); fala.textContent = 'Não abriu neste navegador. Atualize o navegador ou use a versão para computador.'; }
