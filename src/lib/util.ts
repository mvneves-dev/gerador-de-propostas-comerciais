import { addDays, format, parseISO } from "date-fns";
import type { Item, Proposta } from "./tipos";

export const brl = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const subtotal = (itens: Item[]) =>
  itens.reduce((s, i) => s + (i.qtd || 0) * (i.preco || 0), 0);

export const valorDesconto = (p: Pick<Proposta, "itens" | "desconto">) =>
  subtotal(p.itens) * Math.min(Math.max(p.desconto || 0, 0), 100) / 100;

export const totalFinal = (p: Pick<Proposta, "itens" | "desconto">) =>
  subtotal(p.itens) - valorDesconto(p);

export const hoje = () => format(new Date(), "dd/MM/yyyy");
export const emissao = (p: Proposta) => p.emitida_em || p.criado_em?.slice(0, 10) || format(new Date(), "yyyy-MM-dd");
export const datasProposta = (p: Proposta) => {
  const dia = parseISO(emissao(p));
  return { emitida: format(dia, "dd/MM/yyyy"), vence: format(addDays(dia, Math.max(0, p.validade || 0)), "dd/MM/yyyy") };
};

export const novoId = () => Math.random().toString(36).slice(2, 10);

export const linkWhatsApp = (p: Proposta) => {
  const tel = p.clienteTelefone.replace(/\D/g, "");
  const nome = p.clienteNome || "tudo bem";
  const msg = `Olá, ${nome}! Segue o resumo da proposta "${p.titulo}".\n\n${p.solucao}\n\nInvestimento: ${brl(totalFinal(p))}\nPrazo: ${p.prazo}\nPagamento: ${p.pagamento}\nVálida até ${datasProposta(p).vence}.\n\nPosso tirar alguma dúvida?`;
  const base = tel ? `https://wa.me/${tel.length <= 11 ? "55" + tel : tel}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(msg)}`;
};
