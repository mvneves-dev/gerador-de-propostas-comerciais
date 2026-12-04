import { Plus, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Item } from "../lib/tipos";
import { brl, novoId } from "../lib/util";

const inp =
  "h-11 w-full rounded-lg border border-[var(--border-soft)] bg-[var(--paper-2)] px-3 text-base text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none";

function Numero({ valor, onChange, placeholder }: { valor: number; onChange: (n: number) => void; placeholder: string }) {
  const [texto, setTexto] = useState(valor ? String(valor).replace(".", ",") : "");
  const editando = useRef(false);
  useEffect(() => { if (!editando.current) setTexto(valor ? String(valor).replace(".", ",") : ""); }, [valor]);
  const normalizar = (s: string) => s.includes(",") ? s.replace(/\./g, "").replace(",", ".") : s;
  const valido = !texto || /^\d+(?:[.,]\d{0,6})?$/.test(normalizar(texto));
  return <input className={inp} inputMode="decimal" value={texto} placeholder={placeholder} aria-invalid={!valido}
    onFocus={() => { editando.current = true; }} onChange={e => {
      editando.current = true; setTexto(e.target.value);
      const n = normalizar(e.target.value.trim().replace(/R\$|\s/g, ""));
      if (!n) onChange(0);
      else if (/^\d+(?:\.\d{0,6})?$/.test(n)) onChange(Number(n));
    }} onBlur={() => { editando.current = false; }} />;
}

export function Itens({ itens, onChange }: { itens: Item[]; onChange: (i: Item[]) => void }) {
  const mudar = (id: string, campo: Partial<Item>) =>
    onChange(itens.map((i) => (i.id === id ? { ...i, ...campo } : i)));
  return (
    <div className="space-y-3">
      {itens.length === 0 && (
        <p className="text-sm text-[var(--ink-dim)]">Nenhum item ainda. Adicione o primeiro serviço ou produto.</p>
      )}
      {itens.map((i) => (
        <div key={i.id} className="space-y-2 rounded-lg border border-[var(--border-soft)] p-3">
          <input className={inp} placeholder="Descrição do item" value={i.descricao}
            onChange={(e) => mudar(i.id, { descricao: e.target.value })} />
          <div className="flex items-end gap-2">
            <label className="w-20 space-y-1">
              <span className="text-xs text-[var(--ink-dim)]">Qtd</span>
              <Numero valor={i.qtd} placeholder="1" onChange={qtd => mudar(i.id, { qtd })} />
            </label>
            <label className="flex-1 space-y-1">
              <span className="text-xs text-[var(--ink-dim)]">Valor unitário (R$)</span>
              <Numero valor={i.preco} placeholder="0,00" onChange={preco => mudar(i.id, { preco })} />
            </label>
            <button aria-label="Remover item" onClick={() => onChange(itens.filter((x) => x.id !== i.id))}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--border-soft)] text-[var(--ink-dim)] hover:text-red-400">
              <Trash2 size={18} />
            </button>
          </div>
          <p className="text-right text-xs text-[var(--ink-dim)]">Subtotal: {brl((i.qtd || 0) * (i.preco || 0))}</p>
        </div>
      ))}
      <button onClick={() => onChange([...itens, { id: novoId(), descricao: "", qtd: 1, preco: 0 }])}
        className="flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-dashed border-[var(--accent)] text-sm font-medium text-[var(--accent)]">
        <Plus size={18} /> Adicionar item
      </button>
    </div>
  );
}
