import RevisaoComercial from "../components/RevisaoComercial";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Check, Eye, FileDown, Loader2, MessageCircle, Pencil, Settings } from "lucide-react";
import { db, ia, lerConfiguracaoApi, salvarConfiguracaoApi, testarConexaoApi } from "../nucleo";
import type { Proposta } from "../lib/tipos";
import { varsDoTema } from "../lib/temas";
import { linkWhatsApp } from "../lib/util";
import { Formulario } from "../components/Formulario";
import { Preview } from "../components/Preview";
import { EstilosImpressao } from "../components/EstilosImpressao";

const col = db.colecao<Proposta>("propostas");

const ITENS_MENU = [["editar", "Editar", Pencil], ["ver", "Visualizar", Eye]] as const;

export function Editor({ inicial, onVoltar }: { inicial: Proposta; onVoltar: () => void }) {
  const [p, setP] = useState<Proposta>(inicial);
  const [aba, setAba] = useState<"editar" | "ver">("editar");
  const [estado, setEstado] = useState<"salvo" | "salvando" | "erro">("salvo");
  const atual = useRef(inicial);
  const revisao = useRef(0);
  const salva = useRef(0);
  const filaDeGravacao = useRef<Promise<boolean>>(Promise.resolve(true));
  const [saindo, setSaindo] = useState(false);
  const [ajustes, setAjustes] = useState(false);
  const [api, setApi] = useState(() => lerConfiguracaoApi());
  const [apiStatus, setApiStatus] = useState("");
  const [sugestao, setSugestao] = useState("");

  const set = (c: Partial<Proposta>) => {
    revisao.current++;
    atual.current = { ...atual.current, ...c, exemplo: false };
    setEstado("salvando");
    setP(atual.current);
  };

  const salvar = (proposta: Proposta, numero: number): Promise<boolean> => {
    // A gravação anterior termina antes da próxima; uma resposta lenta nunca sobrescreve a revisão nova.
    const tarefa = filaDeGravacao.current.then(async () => {
      if (salva.current >= numero) return true;
      try {
        const { id, criado_em, atualizado_em, ...resto } = proposta;
        await col.atualizar(id, resto);
        salva.current = numero;
        if (revisao.current === numero) setEstado("salvo");
        return true;
      } catch {
        if (revisao.current === numero) setEstado("erro");
        return false;
      }
    });
    filaDeGravacao.current = tarefa;
    return tarefa;
  };

  useEffect(() => {
    if (revisao.current === salva.current) return;
    const numero = revisao.current;
    const t = setTimeout(() => { void salvar(p, numero); }, 700);
    return () => clearTimeout(t);
  }, [p]);

  useEffect(() => {
    const antesDeSair = (evento: BeforeUnloadEvent) => {
      if (revisao.current === salva.current) return;
      evento.preventDefault();
      evento.returnValue = "";
    };
    window.addEventListener("beforeunload", antesDeSair);
    return () => window.removeEventListener("beforeunload", antesDeSair);
  }, []);

  useEffect(() => {
    const receber = (evento: Event) => setSugestao((evento as CustomEvent<string>).detail);
    window.addEventListener("proposta:sugestao", receber);
    return () => window.removeEventListener("proposta:sugestao", receber);
  }, []);

  const testarApi = async () => {
    try { salvarConfiguracaoApi(api); setApiStatus(`Conexão funcionando: ${await testarConexaoApi()}`); }
    catch (erro) { setApiStatus(erro instanceof Error ? erro.message : "Falha ao testar a API."); }
  };

  const voltar = async () => {
    if (saindo) return;
    setSaindo(true);
    if (await salvar(atual.current, revisao.current)) onVoltar();
    else setSaindo(false);
  };

  const exportar = () => {
    setAba("ver");
    setTimeout(() => window.print(), 400);
  };

  return (
    <div style={varsDoTema(p.tema)} className="min-h-screen bg-[var(--app-bg)] pb-[calc(5rem+env(safe-area-inset-bottom))] text-[var(--ink)] lg:pb-0">
      <EstilosImpressao />

      <aside className="fixed inset-y-0 left-0 z-20 hidden w-60 flex-col border-r border-[var(--border-soft)] bg-[var(--paper)] lg:flex">
        <p className="border-b border-[var(--border-soft)] px-5 py-5 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
          Gerador de Propostas
        </p>
        <nav className="space-y-1 p-3">
          <button onClick={() => void voltar()} disabled={saindo}
            className="flex h-11 w-full items-center gap-3 rounded-lg px-3 text-sm text-[var(--ink-dim)] hover:text-[var(--ink)]">
            <ArrowLeft size={18} /> Suas propostas
          </button>
          {ITENS_MENU.map(([id, nome, Icone]) => (
            <button key={id} aria-pressed={aba === id} onClick={() => setAba(id)}
              className={`flex h-11 w-full items-center gap-3 rounded-lg px-3 text-sm lg:border ${
                aba === id ? "border-[var(--accent)] font-semibold text-[var(--accent)]" : "border-transparent text-[var(--ink-dim)] hover:text-[var(--ink)]"}`}>
              <Icone size={18} /> {nome}
            </button>
          ))}
        </nav>
      </aside>

      <div className="lg:pl-60">
        <header className="sticky top-0 z-10 flex items-center gap-2 border-b border-[var(--border-soft)] bg-[var(--app-bg)] px-3 py-2 lg:px-6">
          <button onClick={() => void voltar()} disabled={saindo} aria-label="Voltar ao início"
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-soft)] lg:hidden">
            <ArrowLeft size={18} />
          </button>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{p.titulo || "Proposta"}</p>
            <p className="flex items-center gap-1 text-xs text-[var(--ink-dim)]">
              {estado === "salvando" && <><Loader2 size={12} className="animate-spin" /> Salvando</>}
              {estado === "salvo" && <><Check size={12} /> Salvo</>}
              {estado === "erro" && <button type="button" onClick={() => void salvar(atual.current, revisao.current)} className="min-h-11 text-red-400 underline">Erro ao salvar. Tentar de novo</button>}
            </p>
          </div>
          <a href={linkWhatsApp(p)} target="_blank" rel="noreferrer" aria-label="Enviar pelo WhatsApp"
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-soft)] text-[var(--accent)]">
            <MessageCircle size={18} />
          </a>
          <button onClick={exportar}
            className="flex h-11 items-center gap-2 rounded-lg bg-[var(--accent)] px-4 text-sm font-semibold text-[var(--on-accent)]">
            <FileDown size={18} /> <span className="hidden sm:inline">Exportar</span> PDF
          </button>
          <button onClick={() => { setApi(lerConfiguracaoApi()); setAjustes(true); }} aria-label="Integrações e API" className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-soft)]"><Settings size={18} /></button>
        </header>

        <main className="mx-auto grid max-w-7xl gap-6 p-3 lg:grid-cols-[420px_minmax(0,1fr)] lg:items-start lg:p-6">
          <div className={aba === "editar" ? "block" : "hidden lg:block"}>
            {p.exemplo && (
              <p className="mb-3 rounded-lg border border-[var(--accent)] p-3 text-sm text-[var(--ink-dim)]">
                Esta é uma proposta de exemplo. Mude qualquer campo e ela vira sua.
              </p>
            )}
            <RevisaoComercial p={p} />
            {sugestao && <section className="mb-4 rounded-xl border border-[var(--accent)] bg-[var(--paper)] p-4"><h3 className="font-semibold">Sugestão de apresentação</h3><p className="mt-2 whitespace-pre-line text-sm">{sugestao}</p><div className="mt-3 flex gap-2"><button className="min-h-11 rounded-lg bg-[var(--accent)] px-3 text-sm text-[var(--on-accent)]" onClick={() => { set({ apresentacao: sugestao }); setSugestao(""); }}>Aplicar no campo</button><button className="min-h-11 px-3 text-sm underline" onClick={() => setSugestao("")}>Descartar</button></div></section>}
            <Formulario p={p} set={set} />
          </div>
          <div className={aba === "ver" ? "block" : "hidden lg:block"}>
            <div className="mb-3 space-y-1 rounded-lg border border-[var(--border-soft)] p-3 text-xs text-[var(--ink-dim)]">
              <p>Para salvar em PDF: toque em Exportar PDF e, na janela que abrir, escolha "Salvar como PDF".</p>
              <p>O botão do WhatsApp abre a conversa com a mensagem pronta. O PDF você anexa à mão.</p>
            </div>
            <Preview p={p} />
          </div>
        </main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 pb-[env(safe-area-inset-bottom)] z-10 grid grid-cols-2 border-t border-[var(--border-soft)] bg-[var(--app-bg)] lg:hidden">
        {ITENS_MENU.map(([id, nome, Icone]) => (
          <button key={id} aria-pressed={aba === id} onClick={() => setAba(id)}
            className={`flex h-14 items-center justify-center gap-2 text-sm ${aba === id ? "font-semibold text-[var(--accent)]" : "text-[var(--ink-dim)]"}`}>
            <Icone size={18} /> {nome}
          </button>
        ))}
      </nav>
      {ajustes && <div role="dialog" aria-modal="true" aria-labelledby="api-title" className="fixed inset-0 z-30 flex items-center justify-center bg-black/70 p-4"><section className="w-full max-w-lg space-y-4 rounded-2xl border border-[var(--border-soft)] bg-[var(--paper)] p-5"><div className="flex items-center justify-between"><h2 id="api-title" className="text-lg font-semibold">Integrações / API</h2><button onClick={() => setAjustes(false)} className="min-h-11 px-3">Fechar</button></div><p className="text-sm text-[var(--ink-dim)]">Compatível com APIs OpenAI, Groq, OpenRouter e Ollama. A chave fica neste navegador; em desenvolvimento, também pode usar variáveis VITE_OPENAI_*.</p><label className="block space-y-1 text-sm"><span>API Key</span><input type="password" autoComplete="off" value={api.apiKey} onChange={e => setApi({ ...api, apiKey: e.target.value })} className="h-11 w-full rounded-lg border border-[var(--border-soft)] bg-[var(--paper-2)] px-3" placeholder="Chave da API" /></label><label className="block space-y-1 text-sm"><span>Base URL</span><input value={api.baseUrl} onChange={e => setApi({ ...api, baseUrl: e.target.value })} className="h-11 w-full rounded-lg border border-[var(--border-soft)] bg-[var(--paper-2)] px-3" /></label><label className="block space-y-1 text-sm"><span>Modelo</span><input value={api.model} onChange={e => setApi({ ...api, model: e.target.value })} className="h-11 w-full rounded-lg border border-[var(--border-soft)] bg-[var(--paper-2)] px-3" /></label>{apiStatus && <p role="status" className="text-sm text-[var(--ink-dim)]">{apiStatus}</p>}<div className="flex flex-wrap gap-2"><button onClick={() => { try { salvarConfiguracaoApi(api); setApiStatus("Configurações salvas neste navegador."); } catch (erro) { setApiStatus(erro instanceof Error ? erro.message : "Não foi possível salvar."); } }} className="min-h-11 rounded-lg bg-[var(--accent)] px-4 font-semibold text-[var(--on-accent)]">Salvar</button><button onClick={() => void testarApi()} className="min-h-11 rounded-lg border border-[var(--border-soft)] px-4">Salvar e testar conexão</button></div></section></div>}
    </div>
  );
}
