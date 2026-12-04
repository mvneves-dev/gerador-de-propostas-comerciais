export type TemaId = "dark-gold" | "dark-indigo" | "light-editorial" | "light-emerald";

export type Item = { id: string; descricao: string; qtd: number; preco: number };

export type Proposta = {
  id: string;
  criado_em: string;
  atualizado_em: string;
  modelo: string;
  tema: TemaId;
  titulo: string;
  empresaNome: string;
  empresaContato: string;
  clienteNome: string;
  clienteEmpresa: string;
  clienteTelefone: string;
  apresentacao: string;
  problema: string;
  solucao: string;
  itens: Item[];
  desconto: number;
  prazo: string;
  pagamento: string;
  validade: number;
  emitida_em?: string;
  condicoes: string;
  exemplo?: boolean;
};

export type NovaProposta = Omit<Proposta, "id" | "criado_em" | "atualizado_em">;
