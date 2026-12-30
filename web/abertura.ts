/*---------------------------------------------------------------------------------------------
 *  Batuta. Licença MIT.
 *--------------------------------------------------------------------------------------------*/

/** A abertura: o traço desenha o símbolo, o nome entra e um círculo abre para o editor. Sem dependências, para tocar antes de o resto carregar. */

const SVG = 'http://www.w3.org/2000/svg';
const TRACO = 'M58 22a11 11 0 0 1 21.5-4.2L104.3 95A76 76 0 1 1 64 162ZM140 126a14 14 0 0 0-14 14v44a14 14 0 0 0 28 0v-44a14 14 0 0 0-14-14Z';
const MIOLO = 'M140 126a14 14 0 0 1 14 14v44a14 14 0 0 1-28 0v-44a14 14 0 0 1 14-14Z';
export const CHAVE_DA_ABERTURA = 'batuta.abertura';
const INTERVALO = 10 * 60 * 1000;

function deveTocar(janela: Window): boolean {
	try {
		if (janela.matchMedia('(prefers-reduced-motion: reduce)').matches || janela.document.visibilityState === 'hidden' || janela.localStorage.getItem(CHAVE_DA_ABERTURA) === 'nao' || janela.sessionStorage.getItem(CHAVE_DA_ABERTURA)) {
			return false; // desligada, ou a janela só recarregou
		}
		const ultima = Number(janela.localStorage.getItem(`${CHAVE_DA_ABERTURA}.quando`));
		janela.sessionStorage.setItem(CHAVE_DA_ABERTURA, '1');
		janela.localStorage.setItem(`${CHAVE_DA_ABERTURA}.quando`, String(Date.now()));
		return !(Date.now() - ultima < INTERVALO); // a segunda janela seguida abre direto
	} catch {
		return false;
	}
}

/** `pronto` diz se o editor já está desenhado por baixo. A abertura espera por ele, mas nunca mais de seis segundos ao todo. */
export function tocaAbertura(janela: Window, pronto: () => boolean, sempre?: boolean): boolean {
	const doc = janela.document;
	if (!doc.body || (!deveTocar(janela) && !sempre)) {
		return false;
	}

	const el = (nome: string, atributos: Record<string, string | number>, pai?: Element): SVGElement => {
		const e = doc.createElementNS(SVG, nome);
		for (const a of Object.keys(atributos)) { e.setAttribute(a, String(atributos[a])); }
		pai?.appendChild(e);
		return e;
	};
	const L = janela.innerWidth, A = janela.innerHeight, grande = Math.max(150, Math.min(L * 0.42, A * 0.34, 250)) / 256;
	const raiz = doc.createElement('div');
	raiz.setAttribute('aria-hidden', 'true');
	raiz.style.cssText = 'position:fixed;inset:0;z-index:2147483000;-webkit-app-region:drag;contain:strict';
	const svg = el('svg', { width: L, height: A, viewBox: `0 0 ${L} ${A}` }, raiz);
	svg.style.cssText = 'display:block;width:100%;height:100%';
	const mascara = el('mask', { id: 'batuta-iris', maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: L, height: A }, el('defs', {}, svg));
	el('rect', { width: L, height: A, fill: '#fff' }, mascara);
	const furo = el('circle', { r: 0, fill: '#000' }, mascara);
	const tudo = el('g', { mask: 'url(#batuta-iris)' }, svg);
	el('rect', { width: L, height: A, fill: '#101435' }, tudo);
	const meio = el('g', { transform: `translate(${L / 2} ${A / 2})` }, tudo);
	const simbolo = el('g', {}, meio);
	const pulso = el('circle', { cx: 140, cy: 162, r: 0, fill: 'none', stroke: '#FFC53D', 'stroke-width': 3, opacity: 0 }, simbolo);
	const miolo = el('path', { d: MIOLO, fill: '#FFC53D' }, simbolo);
	const forma = el('path', { d: TRACO, fill: '#764DF0', 'fill-rule': 'evenodd', 'fill-opacity': 0 }, simbolo);
	const traco = el('path', { d: TRACO, fill: 'none', stroke: '#764DF0', 'stroke-width': 7, 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1.02 1.02', 'stroke-dashoffset': 1.02 }, simbolo) as SVGPathElement;
	const ponta = el('circle', { r: 8, fill: '#FFC53D', opacity: 0 }, simbolo);
	const fonte = 'Manrope,system-ui,-apple-system,"Segoe UI",Ubuntu,sans-serif';
	const texto = (t: string, tamanho: number, peso: number, espaco: number): SVGTextElement => {
		const x = el('text', { fill: '#fff', 'font-family': fonte, 'font-size': tamanho, 'font-weight': peso, 'letter-spacing': `${espaco}em`, 'dominant-baseline': 'central' }, meio) as SVGTextElement;
		x.textContent = t;
		return x;
	};
	const nome = texto('batuta', 58, 800, -0.045), frase = texto('Você rege, os agentes tocam', 15, 500, 0);
	frase.setAttribute('text-anchor', 'middle');
	frase.setAttribute('y', '66');
	frase.setAttribute('opacity', '0');
	const aro = el('circle', { r: 0, fill: 'none', stroke: '#FFC53D' }, svg);
	doc.body.appendChild(raiz);

	const largura = nome.getComputedTextLength(), junto = 72 + 14 + largura, comprimento = traco.getTotalLength();
	nome.setAttribute('x', String(-junto / 2 + 86));
	nome.setAttribute('opacity', '0');

	const lim = (v: number) => Math.max(0, Math.min(1, v)), sai = (v: number) => 1 - (1 - v) ** 3, vai = (v: number) => (v < 0.5 ? 4 * v ** 3 : 1 - (2 - 2 * v) ** 3 / 2), volta = (v: number) => 1 + 2.7 * (v - 1) ** 3 + 1.7 * (v - 1) ** 2;
	const lugar = (p: number) => {
		const e = grande + (72 / 256 - grande) * p, x = (-junto / 2 + 36) * p;
		simbolo.setAttribute('transform', `translate(${x} 0) scale(${e}) translate(-128 -128)`);
		return { x: L / 2 + x + 12 * e, y: A / 2 + 34 * e };
	};
	const IRIS = 1.95, DURA = 0.6;
	const passos: [number, number, (v: number) => void][] = [
		[0, 0.45, v => miolo.setAttribute('transform', `translate(140 162) scale(${v ? Math.max(0, volta(v)) : 0}) translate(-140 -162)`)],
		[0.2, 0.8, v => {
			const p = vai(v), n = traco.getPointAtLength(comprimento * p);
			traco.setAttribute('stroke-dashoffset', String(1.02 * (1 - p)));
			ponta.setAttribute('cx', String(n.x));
			ponta.setAttribute('cy', String(n.y));
			ponta.setAttribute('opacity', v > 0 && v < 1 ? '1' : '0');
		}],
		[0.78, 0.35, v => { forma.setAttribute('fill-opacity', String(v)); traco.setAttribute('stroke-opacity', String(1 - v * v)); }],
		[0.9, 0.55, v => { pulso.setAttribute('r', String(90 + 110 * sai(v))); pulso.setAttribute('opacity', v > 0 && v < 1 ? String(0.5 * (1 - v)) : '0'); }],
		[1.02, 0.42, v => { lugar(vai(v)); }],
		[1.3, 0.4, v => { nome.setAttribute('opacity', String(v)); nome.setAttribute('transform', `translate(${-22 * (1 - sai(v))} 0)`); }],
		[1.5, 0.35, v => frase.setAttribute('opacity', String(v * 0.8))],
		[IRIS, DURA, v => {
			if (!v) { return; }
			const c = lugar(1), r = (Math.hypot(Math.max(c.x, L - c.x), Math.max(c.y, A - c.y)) + 4) * v * v * (3 - 2 * v);
			raiz.style.pointerEvents = 'none';
			for (const o of [furo, aro]) { o.setAttribute('cx', String(c.x)); o.setAttribute('cy', String(c.y)); o.setAttribute('r', String(r)); }
			aro.setAttribute('stroke-width', String(18 * (1 - v)));
		}],
	];

	let t = 0, antes = 0, acabou = false, pulou = false;
	const pula = () => { pulou = true; };
	const fim = () => {
		if (acabou) { return; }
		acabou = true;
		raiz.remove();
		janela.removeEventListener('keydown', pula, true);
		janela.removeEventListener('resize', fim);
	};
	raiz.addEventListener('click', pula);
	janela.addEventListener('keydown', pula, true);
	janela.addEventListener('resize', fim);
	const comeco = Date.now();
	janela.setTimeout(fim, 7000);
	const quadro = (agora: number) => {
		if (acabou) { return; }
		// Enquanto o editor carrega os quadros atrasam: a conta anda no máximo 50 ms por quadro, para o traço não pular.
		const d = antes ? Math.min(0.05, (agora - antes) / 1000) : 0;
		antes = agora;
		if (pulou && t < IRIS && pronto()) { t = IRIS; }
		if (t < IRIS && t + d >= IRIS && !pronto() && Date.now() - comeco < 6000) { t = IRIS - 0.001; } else { t += d; }
		for (const [de, dura, faz] of passos) { faz(lim((t - de) / dura)); }
		if (t >= IRIS + DURA) { fim(); } else { janela.requestAnimationFrame(quadro); }
	};
	for (const [, , faz] of passos) { faz(0); }
	janela.requestAnimationFrame(quadro);
	return true;
}
