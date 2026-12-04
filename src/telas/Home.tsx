import { FilePlus2, FileText, Trash2 } from "lucide-react";
import type { Proposta } from "../lib/tipos";
import { MODELOS } from "../lib/modelos";
import { varsDoTema } from "../lib/temas";
import { brl, totalFinal } from "../lib/util";
import { format } from "date-fns";

type Props = {
  propostas: Proposta[];
  onNova: (modelo: string) => void;
  onAbrir: (id: string) => void;
  onApagar: (id: string) => void;
  onApagarExemplos: () => void;
};

export function Home({ propostas, onNova, onAbrir, onApagar, onApagarExemplos }: Props) {
  const temExemplo = propostas.some((p) => p.exemplo);
  const apagar = (p: Proposta) => {
    if (window.confirm(`Apagar a proposta "${p.titulo}"? Não dá para desfazer.`)) onApagar(p.id);
  };
  return (
    <div style={varsDoTema("dark-gold")} className="min-h-screen bg-[var(--app-bg)] text-[var(--ink)]">
      <aside className="fixed inset-y-0 left-0 hidden w-60 flex-col border-r border-[var(--border-soft)] bg-[var(--paper)] lg:flex">
        <p className="border-b border-[var(--border-soft)] px-5 py-5 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
          Gerador de Propostas
        </p>
        <nav className="p-3">
          <span className="flex h-11 items-center gap-3 rounded-lg border border-[var(--accent)] px-3 text-sm font-semibold text-[var(--accent)]">
            <FileText size={18} /> Suas propostas
          </span>
        </nav>
      </aside>

      <div className="lg:pl-60">
        <header className="border-b border-[var(--border-soft)] px-4 py-4 lg:hidden">
          <p className="mx-auto max-w-4xl text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            Gerador de Propostas
          </p>
        </header>
        <main className="mx-auto max-w-4xl space-y-8 p-4 py-8 lg:max-w-6xl lg:p-8">
          <section className="rounded-2xl border border-[var(--border-soft)] bg-[var(--paper)] p-5 sm:p-8">
            <h1 className="text-2xl font-semibold sm:text-3xl">Monte uma proposta comercial em minutos</h1>
            <p className="mt-2 text-sm text-[var(--ink-dim)]">
              Escolha um modelo, ajuste os textos e os valores, veja a folha A4 ao vivo e salve em PDF.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {MODELOS.map((m) => (
                <button key={m.id} onClick={() => onNova(m.id)}
                  className="min-h-[88px] rounded-xl border border-[var(--border-soft)] bg-[var(--paper-2)] p-4 text-left transition hover:border-[var(--accent)]">
                  <FileText size={20} className="text-[var(--accent)]" />
                  <p className="mt-2 font-semibold">{m.nome}</p>
                  <p className="text-xs text-[var(--ink-dim)]">{m.descricao}</p>
                </button>
              ))}
            </div>
            <button onClick={() => onNova("servicos")}
              className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent)] font-semibold text-[var(--on-accent)] sm:w-auto sm:px-6">
              <FilePlus2 size={18} /> Nova proposta
            </button>
            <p className="mt-4 text-xs text-[var(--ink-dim)]">
              Os textos de cada modelo já vêm prontos e você edita à vontade. Não há I.A. escrevendo sozinha aqui.
            </p>
          </section>

          {propostas.length > 0 && (
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold">Suas propostas</h2>
                {temExemplo && (
                  <button onClick={onApagarExemplos} className="h-11 text-sm text-[var(--accent)] underline">
                    Apagar exemplos
                  </button>
                )}
              </div>

              <div className="space-y-3 lg:hidden">
                {propostas.map((p) => (
                  <div key={p.id} className="flex items-center gap-2 rounded-xl border border-[var(--border-soft)] bg-[var(--paper)] p-2">
                    <button onClick={() => onAbrir(p.id)} className="min-h-[44px] min-w-0 flex-1 px-2 text-left">
                      <p className="truncate font-medium">
                        {p.titulo || "Sem título"}
                        {p.exemplo && <span className="ml-2 rounded bg-[var(--paper-2)] px-1.5 py-0.5 text-[10px] text-[var(--accent)]">EXEMPLO</span>}
                      </p>
                      <p className="truncate text-xs text-[var(--ink-dim)]">
                        {p.clienteNome || "Sem cliente"} | {brl(totalFinal(p))} | {format(new Date(p.atualizado_em), "dd/MM/yyyy")}
                      </p>
                    </button>
                    <button aria-label="Apagar proposta" onClick={() => apagar(p)}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-[var(--ink-dim)] hover:text-red-400">
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>

              <div className="hidden overflow-hidden rounded-xl border border-[var(--border-soft)] bg-[var(--paper)] lg:block">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[var(--border-soft)] text-left text-xs uppercase text-[var(--ink-dim)]">
                      <th className="px-4 py-3">Proposta</th>
                      <th className="px-4 py-3">Cliente</th>
                      <th className="px-4 py-3 text-right">Total</th>
                      <th className="px-4 py-3">Atualizada em</th>
                      <th className="w-14 px-4 py-3"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {propostas.map((p) => (
                      <tr key={p.id} onClick={() => onAbrir(p.id)}
                        className="cursor-pointer border-b border-[var(--border-soft)] last:border-0 hover:bg-[var(--paper-2)]">
                        <td className="max-w-xs truncate px-4 py-3 font-medium">
                          {p.titulo || "Sem título"}
                          {p.exemplo && <span className="ml-2 rounded bg-[var(--paper-2)] px-1.5 py-0.5 text-[10px] text-[var(--accent)]">EXEMPLO</span>}
                        </td>
                        <td className="px-4 py-3 text-[var(--ink-dim)]">{p.clienteNome || "Sem cliente"}</td>
                        <td className="px-4 py-3 text-right">{brl(totalFinal(p))}</td>
                        <td className="px-4 py-3 text-[var(--ink-dim)]">{format(new Date(p.atualizado_em), "dd/MM/yyyy")}</td>
                        <td className="px-4 py-2">
                          <button aria-label="Apagar proposta" onClick={(e) => { e.stopPropagation(); apagar(p); }}
                            className="flex h-11 w-11 items-center justify-center rounded-lg text-[var(--ink-dim)] hover:text-red-400">
                            <Trash2 size={18} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
