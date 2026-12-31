import type { Metadata } from 'next'; import { AGENTES } from '@/lib/dados'; import { Botao } from '@/componentes/moldura';
export const metadata: Metadata = { title: 'Os onze agentes', description: 'O que cada agente da Batuta faz, o que ele pode mudar e como criar os seus em .batuta/agentes.json.', alternates: { canonical: '/agentes/' } };
const EX = `{
  "agentes": [
    {
      "nome": "Banco",
      "descricao": "Cuida das migrações e das consultas",
      "instrucoes": "Toda mudança de tabela vem com a volta. Nunca apague coluna.",
      "ferramentas": ["read_file", "search", "edit_file", "run_command"]
    }
  ]
}`;
export default () => <><div className="ph"><div className="c"><span className="sub">Agentes</span><h1 className="g">Onze papéis, uma conversa</h1><p>Você fala com o Regente. Ele chama os outros quando ajuda, ou você escolhe direto quem responde.</p></div></div><section style={{ paddingTop: 0 }}><div className="c">{AGENTES.map(a => <div className="linha-a" id={a.id} key={a.id}><img className="r e" src={`/arte/${a.id}.webp`} alt="" width={640} height={640} loading="lazy" /><div className="r"><h2>{a.nome}</h2><p style={{ color: '#fff', fontWeight: 700 }}>{a.muda}</p><p style={{ marginTop: 10, fontSize: 17 }}>{a.texto}</p><div className="fala1">{a.peca}</div></div></div>)}</div></section><section style={{ paddingTop: 0 }}><div className="c tx"><h2>Crie os seus</h2><p>Ponha um arquivo em <code>.batuta/agentes.json</code> e o agente aparece na lista de quem abrir o projeto. O editor completa os campos enquanto você escreve.</p><pre tabIndex={0}><code>{EX}</code></pre><Botao href="/docs/agentes/" t="Ler a documentação" /></div></section></>;
