import type { Proposta } from "../lib/tipos";
import { brl, datasProposta, subtotal, totalFinal, valorDesconto } from "../lib/util";

function Bloco({ n, titulo, texto }: { n: string; titulo: string; texto: string }) {
  if (!texto.trim()) return null;
  return (
    <section style={{ breakInside: "avoid" }}>
      <h2 className="mb-2 flex items-baseline gap-3 text-[15px] font-semibold uppercase tracking-wider" style={{ color: "var(--accent)" }}>
        <span className="text-xs opacity-70">{n}</span>{titulo}
      </h2>
      <p className="whitespace-pre-line text-[13px] leading-relaxed">{texto}</p>
    </section>
  );
}

export function Preview({ p }: { p: Proposta }) {
  const desc = valorDesconto(p);
  return (
    <div className="a4-fora min-w-0 w-full">
      <div id="a4-print" className="a4-papel mx-auto w-full max-w-[794px] break-words p-4 sm:p-8 lg:p-12"
        style={{ background: "var(--paper)", color: "var(--ink)" }}>
        <header className="mb-8 border-b pb-6" style={{ borderColor: "var(--accent)" }}>
          <p className="text-sm font-semibold uppercase tracking-[0.2em]" style={{ color: "var(--accent)" }}>
            {p.empresaNome || "Sua empresa"}
          </p>
          <h1 className="mt-3 text-2xl font-semibold sm:text-[34px] leading-tight">{p.titulo || "Título da proposta"}</h1>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-between text-xs" style={{ color: "var(--ink-dim)" }}>
            <span>Para: {[p.clienteNome, p.clienteEmpresa].filter(Boolean).join(" | ") || "Nome do cliente"}</span>
            <span>Emissão: {datasProposta(p).emitida} | Válida até {datasProposta(p).vence}</span>
          </div>
        </header>
        <div className="space-y-7">
          <Bloco n="01" titulo="Apresentação" texto={p.apresentacao} />
          <Bloco n="02" titulo="Entendimento do desafio" texto={p.problema} />
          <Bloco n="03" titulo="Solução proposta" texto={p.solucao} />
          <section style={{ breakInside: "avoid" }}>
            <h2 className="mb-2 flex items-baseline gap-3 text-[15px] font-semibold uppercase tracking-wider" style={{ color: "var(--accent)" }}>
              <span className="text-xs opacity-70">04</span>Investimento
            </h2>
            <div className="overflow-x-auto print:overflow-visible"><table className="w-full text-xs sm:text-[13px]">
              <thead>
                <tr className="text-left text-[11px] uppercase" style={{ color: "var(--ink-dim)", borderBottom: "1px solid var(--border-soft)" }}>
                  <th className="py-2">Item</th><th className="px-2 text-center sm:w-12">Qtd</th>
                  <th className="px-2 text-right sm:w-28">Unitário</th><th className="px-2 text-right sm:w-28">Total</th>
                </tr>
              </thead>
              <tbody>
                {p.itens.map((i) => (
                  <tr key={i.id} style={{ borderBottom: "1px solid var(--border-soft)" }}>
                    <td className="py-2 pr-2">{i.descricao || "-"}</td>
                    <td className="text-center">{i.qtd}</td>
                    <td className="text-right">{brl(i.preco)}</td>
                    <td className="text-right">{brl(i.qtd * i.preco)}</td>
                  </tr>
                ))}
              </tbody>
            </table></div>
            <div className="mt-3 space-y-1 text-right text-[13px]">
              {desc > 0 && (
                <>
                  <p style={{ color: "var(--ink-dim)" }}>Subtotal: {brl(subtotal(p.itens))}</p>
                  <p style={{ color: "var(--ink-dim)" }}>Desconto ({p.desconto}%): -{brl(desc)}</p>
                </>
              )}
              <p className="text-xl font-semibold" style={{ color: "var(--accent)" }}>Total: {brl(totalFinal(p))}</p>
            </div>
          </section>
          <Bloco n="05" titulo="Prazo" texto={p.prazo} />
          <Bloco n="06" titulo="Forma de pagamento" texto={p.pagamento} />
          <Bloco n="07" titulo="Condições gerais" texto={p.condicoes} />
          <section className="grid grid-cols-2 gap-4 sm:gap-10 pt-10 text-center text-xs" style={{ breakInside: "avoid", color: "var(--ink-dim)" }}>
            <div className="border-t pt-2" style={{ borderColor: "var(--ink-dim)" }}>{p.empresaNome || "Empresa"}</div>
            <div className="border-t pt-2" style={{ borderColor: "var(--ink-dim)" }}>{p.clienteNome || "Cliente"}</div>
          </section>
          {p.empresaContato && (
            <p className="text-center text-[11px]" style={{ color: "var(--ink-dim)" }}>{p.empresaContato}</p>
          )}
        </div>
      </div>
    </div>
  );
}
