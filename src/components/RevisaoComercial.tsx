import type { Proposta } from "../lib/tipos";
import { totalFinal, brl } from "../lib/util";
import { ia } from "../nucleo";
import { useState } from "react";
export default function RevisaoComercial({ p }: { p: Proposta }) {
  const [gerando, setGerando] = useState(false);
  const [mensagem, setMensagem] = useState("");
  const gerarSugestao = async () => {
    setGerando(true); setMensagem("");
    try {
      const texto = await ia.perguntar(`Crie uma apresentação comercial curta e profissional para uma proposta de ${p.modelo}. Cliente: ${p.clienteNome || "não informado"}. Empresa fornecedora: ${p.empresaNome || "não informada"}. Solução: ${p.solucao || "a definir"}. Retorne somente o texto, em português brasileiro.`);
      window.dispatchEvent(new CustomEvent("proposta:sugestao", { detail: texto }));
      setMensagem("Sugestão pronta. Revise e aplique no campo Apresentação.");
    } catch (erro) { setMensagem(erro instanceof Error ? erro.message : "Não foi possível gerar a sugestão."); }
    finally { setGerando(false); }
  };
  const itens = [
    ["Cliente identificado", !!p.clienteNome.trim()], ["Sua empresa e contato", !!p.empresaNome.trim() && !!p.empresaContato.trim()],
    ["Escopo da entrega", !!p.solucao.trim()], ["Itens com valor", p.itens.length > 0 && p.itens.every(i => i.descricao.trim() && i.qtd > 0 && i.preco > 0)],
    ["Prazo e pagamento", !!p.prazo.trim() && !!p.pagamento.trim()],
  ] as const;
  const faltam = itens.filter(([,ok]) => !ok).length;
  return <section className="mb-5 border-b border-[var(--border-soft)] pb-4 print:hidden">
    <div className="flex flex-wrap items-baseline justify-between gap-2"><h2 className="font-semibold">Revisão antes de enviar</h2><span className="text-lg text-[var(--accent)]">{brl(totalFinal(p))}</span></div>
    <p className="mt-1 text-xs text-[var(--ink-dim)]">{faltam ? `${faltam} pontos para completar` : "Campos essenciais preenchidos. Confira o conteúdo e as condições."}</p>
    <ul className="mt-2 divide-y divide-[var(--border-soft)] text-sm">{itens.map(([rotulo,ok]) => <li key={rotulo} className="flex justify-between gap-2 py-2"><span>{rotulo}</span><span className="text-[var(--ink-dim)]">{ok ? "Preenchido" : "Pendente"}</span></li>)}</ul>
    <details className="mt-2"><summary className="min-h-11 cursor-pointer py-3 text-sm font-medium">Assistente de redação</summary><p className="text-xs text-[var(--ink-dim)]">Gera uma sugestão de apresentação com base nos dados atuais. Revise antes de copiar para a proposta.</p><button disabled={gerando} onClick={() => void gerarSugestao()} className="mt-3 min-h-11 w-full rounded-lg border border-[var(--border-soft)] px-3 text-sm text-[var(--accent)] disabled:opacity-50">{gerando ? "Gerando sugestão…" : "Gerar sugestão com IA"}</button>{mensagem && <p role="status" className="mt-2 text-xs text-[var(--ink-dim)]">{mensagem}</p>}</details>
  </section>;
}
