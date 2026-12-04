import type { Proposta, TemaId } from "../lib/tipos";
import { TEMAS } from "../lib/temas";
import { Area, Campo, Secao } from "./Campos";
import { Itens } from "./Itens";

type Props = { p: Proposta; set: (c: Partial<Proposta>) => void };

export function Formulario({ p, set }: Props) {
  return (
    <div className="space-y-4">
      <Secao titulo="Aparência">
        <div className="grid grid-cols-2 gap-2">
          {(Object.keys(TEMAS) as TemaId[]).map((id) => (
            <button key={id} onClick={() => set({ tema: id })}
              className={`flex h-11 items-center gap-2 rounded-lg border px-3 text-left text-sm ${
                p.tema === id ? "border-[var(--accent)] text-[var(--ink)]" : "border-[var(--border-soft)] text-[var(--ink-dim)]"}`}>
              <span className="h-4 w-4 shrink-0 rounded-full border border-white/20"
                style={{ background: `linear-gradient(135deg, ${TEMAS[id].vars["--paper"]} 50%, ${TEMAS[id].vars["--accent"]} 50%)` }} />
              {TEMAS[id].nome}
            </button>
          ))}
        </div>
      </Secao>
      <Secao titulo="Sua empresa">
        <Campo rotulo="Nome da empresa" valor={p.empresaNome} onChange={(v) => set({ empresaNome: v })} />
        <Campo rotulo="Contato (e-mail, telefone)" valor={p.empresaContato} onChange={(v) => set({ empresaContato: v })} />
      </Secao>
      <Secao titulo="Cliente">
        <Campo rotulo="Nome do cliente" valor={p.clienteNome} onChange={(v) => set({ clienteNome: v })} />
        <Campo rotulo="Empresa do cliente" valor={p.clienteEmpresa} onChange={(v) => set({ clienteEmpresa: v })} />
        <Campo rotulo="WhatsApp do cliente (com DDD)" valor={p.clienteTelefone} tipo="tel" placeholder="11999990000"
          onChange={(v) => set({ clienteTelefone: v })} />
      </Secao>
      <Secao titulo="Texto da proposta">
        <Campo rotulo="Título" valor={p.titulo} onChange={(v) => set({ titulo: v })} />
        <Area rotulo="Apresentação" valor={p.apresentacao} onChange={(v) => set({ apresentacao: v })} />
        <Area rotulo="Entendimento do desafio" valor={p.problema} onChange={(v) => set({ problema: v })} />
        <Area rotulo="Solução proposta" valor={p.solucao} onChange={(v) => set({ solucao: v })} />
      </Secao>
      <Secao titulo="Investimento">
        <Itens itens={p.itens} onChange={(itens) => set({ itens })} />
        <Campo rotulo="Desconto (%)" tipo="number" valor={p.desconto || ""} placeholder="0"
          onChange={(v) => set({ desconto: Math.min(100, Math.max(0, Number(v) || 0)) })} />
      </Secao>
      <Secao titulo="Prazo e condições">
        <Area rotulo="Prazo de entrega" linhas={2} valor={p.prazo} onChange={(v) => set({ prazo: v })} />
        <Area rotulo="Forma de pagamento" linhas={2} valor={p.pagamento} onChange={(v) => set({ pagamento: v })} />
        <Campo rotulo="Validade da proposta (dias)" tipo="number" valor={p.validade || ""}
          onChange={(v) => set({ validade: Number(v) || 0 })} />
        <Area rotulo="Condições gerais" valor={p.condicoes} onChange={(v) => set({ condicoes: v })} />
      </Secao>
    </div>
  );
}
