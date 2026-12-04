const base =
  "w-full rounded-lg border border-[var(--border-soft)] bg-[var(--paper-2)] px-3 text-base text-[var(--ink)] placeholder:text-[var(--ink-dim)] focus:border-[var(--accent)] focus:outline-none";

export function Campo(p: {
  rotulo: string; valor: string | number; onChange: (v: string) => void;
  tipo?: string; placeholder?: string;
}) {
  return (
    <label className="block space-y-1">
      <span className="text-xs font-medium text-[var(--ink-dim)]">{p.rotulo}</span>
      <input
        className={`${base} h-11`} type={p.tipo ?? "text"} value={p.valor}
        inputMode={p.tipo === "number" ? "decimal" : undefined}
        placeholder={p.placeholder} onChange={(e) => p.onChange(e.target.value)}
      />
    </label>
  );
}

export function Area(p: { rotulo: string; valor: string; onChange: (v: string) => void; linhas?: number }) {
  return (
    <label className="block space-y-1">
      <span className="text-xs font-medium text-[var(--ink-dim)]">{p.rotulo}</span>
      <textarea
        className={`${base} py-2 leading-relaxed`} rows={p.linhas ?? 4}
        value={p.valor} onChange={(e) => p.onChange(e.target.value)}
      />
    </label>
  );
}

export function Secao({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3 rounded-xl border border-[var(--border-soft)] bg-[var(--paper)] p-4">
      <h3 className="text-sm font-semibold text-[var(--accent)]">{titulo}</h3>
      {children}
    </section>
  );
}
