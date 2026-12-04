import { useCallback, useEffect, useRef, useState } from "react";
import { db } from "./nucleo";
import type { Proposta } from "./lib/tipos";
import { novaProposta } from "./lib/modelos";
import { Home } from "./telas/Home";
import { Editor } from "./telas/Editor";

const col = db.colecao<Proposta>("propostas");

export default function App() {
  const [lista, setLista] = useState<Proposta[]>([]);
  const [aberta, setAberta] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const iniciou = useRef(false);

  const carregar = useCallback(async () => {
    setLista(await col.listar());
  }, []);

  useEffect(() => {
    if (iniciou.current) return;
    iniciou.current = true;
    (async () => {
      try {
        let itens = await col.listar();
        if (itens.length === 0) {
          const ex = await col.criar(novaProposta("servicos", true));
          itens = [ex];
        }
        setLista(itens);
        setAberta(itens[0].id);
      } catch {
        setErro("Não foi possível carregar suas propostas. Recarregue a página.");
      } finally {
        setCarregando(false);
      }
    })();
  }, []);

  const agir = async (fn: () => Promise<void>) => {
    try {
      setErro("");
      await fn();
    } catch {
      setErro("Algo deu errado ao salvar. Tente de novo.");
    }
  };

  const nova = (modelo: string) =>
    agir(async () => {
      const criada = await col.criar(novaProposta(modelo));
      await carregar();
      setAberta(criada.id);
    });

  const apagar = (id: string) => agir(async () => { await col.remover(id); await carregar(); });

  const apagarExemplos = () =>
    agir(async () => {
      for (const p of lista.filter((x) => x.exemplo)) await col.remover(p.id);
      await carregar();
    });

  if (carregando) {
    return <main className="flex min-h-screen items-center justify-center bg-neutral-950 text-neutral-300">Carregando...</main>;
  }

  const atual = lista.find((p) => p.id === aberta);
  if (atual) {
    return (
      <Editor key={atual.id} inicial={atual}
        onVoltar={() => agir(async () => { await carregar(); setAberta(null); })} />
    );
  }

  return (
    <>
      {erro && <p className="bg-red-900 p-3 text-center text-sm text-red-100">{erro}</p>}
      <Home propostas={lista} onNova={nova} onAbrir={setAberta} onApagar={apagar} onApagarExemplos={apagarExemplos} />
    </>
  );
}
