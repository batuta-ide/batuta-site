'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

/** Um observador só: revela ao rolar, move o fundo e enche o trilho da esquerda. */
export function Efeitos() {
	const rota = usePathname();
	useEffect(() => {
		const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
		const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('ok'); o.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
		document.querySelectorAll('.r:not(.ok)').forEach(e => o.observe(e));
		const fundos = [...document.querySelectorAll<HTMLElement>('.fundo')]; let q = 0;
		const rola = () => { q = 0; const h = document.documentElement, v = innerHeight; h.style.setProperty('--rolado', String(Math.min(1, scrollY / Math.max(1, h.scrollHeight - v)))); document.querySelector('.top')?.classList.toggle('s', scrollY > 40); if (!calmo) { fundos.forEach(f => { const r = f.parentElement!.getBoundingClientRect(); if (r.bottom > 0 && r.top < v) { f.style.setProperty('--y', ((r.top + r.height / 2 - v / 2) * -.16).toFixed(1)); } }); } };
		const pede = () => { q ||= requestAnimationFrame(rola); };
		rola(); addEventListener('scroll', pede, { passive: true }); addEventListener('resize', pede);
		return () => { o.disconnect(); removeEventListener('scroll', pede); removeEventListener('resize', pede); cancelAnimationFrame(q); };
	}, [rota]);
	return <div className="trilho" aria-hidden="true"><i /></div>;
}

const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const COMUM = 'precision highp float;uniform vec2 r;uniform float t;uniform vec2 m;';
/** Piso de hexágonos em perspectiva, com ondas de luz: cada onda é um agente que passa. */
const HEX = COMUM + `
vec4 hexa(vec2 p){vec2 s=vec2(1.,1.7320508);vec4 c=floor(vec4(p,p-vec2(.5,1.))/s.xyxy)+.5;vec4 h=vec4(p-c.xy*s,p-(c.zw+.5)*s);return dot(h.xy,h.xy)<dot(h.zw,h.zw)?vec4(h.xy,c.xy):vec4(h.zw,c.zw+.5);}
float borda(vec2 p){p=abs(p);return max(dot(p,vec2(.5,.8660254)),p.x);}
float ac(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){vec2 u=(gl_FragCoord.xy-.5*r)/r.y;u.x+=(m.x-.5)*.05;vec3 cor=vec3(.063,.078,.208);
 for(int k=0;k<2;k++){float s=k==0?-1.:1.;float y=s*(u.y+s*.09)+(k==0?.06:.02);if(y<=.015)continue;
  float z=.52/y;vec2 q=vec2(u.x*z*1.05+sin(t*.05)*.7,z*1.2+t*.13);vec4 h=hexa(q*2.3);float d=.5-borda(h.xy);
  float fio=smoothstep(.05,.0,d)*.8+smoothstep(.16,.0,d)*.24;float n=ac(h.zw);
  float o1=exp(-pow(abs(fract(q.y*.055-t*.075+q.x*.03)-.5)*7.,2.));float o2=exp(-pow(abs(fract(q.x*.09+t*.05)-.5)*8.,2.));
  vec3 a=mix(vec3(.18,.36,.95),vec3(.55,.28,1.),smoothstep(-1.4,1.4,u.x+sin(t*.2)));float neb=exp(-z*.11)*smoothstep(.0,.16,y);
  cor+=a*fio*(.24+o1*1.5+o2*.5)*neb;cor+=a*smoothstep(.88,1.,n)*(.12+.3*o1)*neb;cor+=vec3(1.,.72,.2)*smoothstep(.975,1.,n)*(.25+.75*sin(t*1.4+n*60.))*.4*neb;}
 cor+=vec3(.46,.3,.94)*.2*exp(-dot(u,u)*3.);gl_FragColor=vec4(cor,1.);}`;
/** Fios de pauta que ondulam. */
const PAUTA = COMUM + `
void main(){vec2 u=(gl_FragCoord.xy-.5*r)/r.y;vec3 cor=vec3(.063,.078,.208);
 for(int i=0;i<15;i++){float f=float(i);float x=u.x*1.1;float y=.21*sin(x*1.7+t*.24+f*.16)*sin(x*.6-t*.11+f*.05)+(f-7.)*.021*(1.+.9*sin(x*1.2+t*.17));
  float d=abs(u.y-y);vec3 a=mix(vec3(.16,.42,1.),vec3(.6,.3,1.),.5+.5*sin(f*.4+x));cor+=a*(.0016/(d+.0016))*.5+a*exp(-d*26.)*.022;
  float g=fract(t*.035+f*.137)*3.6-1.8;cor+=vec3(1.,.8,.4)*.0009/(length(vec2(u.x-g,u.y-y))+.0012);}
 gl_FragColor=vec4(cor,1.);}`;

export function Fundo({ tipo }: { tipo: 'hex' | 'pauta' }) {
	const ref = useRef<HTMLCanvasElement>(null);
	useEffect(() => {
		const c = ref.current!, g = c.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
		if (!g) { return; }
		const s = (k: number, f: string) => { const x = g.createShader(k)!; g.shaderSource(x, f); g.compileShader(x); return x; };
		const p = g.createProgram(); g.attachShader(p, s(g.VERTEX_SHADER, VS)); g.attachShader(p, s(g.FRAGMENT_SHADER, tipo === 'hex' ? HEX : PAUTA)); g.linkProgram(p);
		if (!g.getProgramParameter(p, g.LINK_STATUS)) { return; }
		g.useProgram(p); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.bindAttribLocation(p, 0, 'p'); const l = g.getAttribLocation(p, 'p'); g.enableVertexAttribArray(l); g.vertexAttribPointer(l, 2, g.FLOAT, false, 0, 0);
		const U = (n: string) => g.getUniformLocation(p, n), ur = U('r'), ut = U('t'), um = U('m'), calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
		let q = 0, vis = false, mx = .5, ax = .5; const t0 = performance.now() - 9000;
		const pinta = () => { q = 0; ax += (mx - ax) * .05; g.uniform2f(ur, c.width, c.height); g.uniform1f(ut, (performance.now() - t0) / 1000); g.uniform2f(um, ax, 0); g.drawArrays(g.TRIANGLES, 0, 3); if (vis && !calmo) { q = requestAnimationFrame(pinta); } };
		const mede = () => { const e = Math.min(devicePixelRatio || 1, 1.5) * (innerWidth > 1700 ? .8 : 1); c.width = Math.round(c.clientWidth * e); c.height = Math.round(c.clientHeight * e); g.viewport(0, 0, c.width, c.height); q ||= requestAnimationFrame(pinta); };
		const ro = new ResizeObserver(mede), io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis) { q ||= requestAnimationFrame(pinta); } }), mv = (e: PointerEvent) => { mx = e.clientX / innerWidth; };
		ro.observe(c); io.observe(c); addEventListener('pointermove', mv, { passive: true });
		return () => { ro.disconnect(); io.disconnect(); removeEventListener('pointermove', mv); cancelAnimationFrame(q); };
	}, [tipo]);
	return <canvas ref={ref} aria-hidden="true" />;
}
