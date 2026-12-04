import type { NovaProposta } from "./tipos";
import { novoId } from "./util";

type Modelo = {
  id: string;
  nome: string;
  descricao: string;
  base: Omit<NovaProposta, "tema" | "modelo" | "empresaNome" | "empresaContato" | "clienteNome" | "clienteEmpresa" | "clienteTelefone" | "itens"> & {
    itens: [string, number, number][];
  };
};

const comum = {
  desconto: 0,
  validade: 15,
  pagamento: "50% na aprovação e 50% na entrega.",
  condicoes:
    "Alterações fora do escopo combinado serão orçadas à parte. O prazo começa a contar após a aprovação e o recebimento das informações necessárias.",
};

export const MODELOS: Modelo[] = [
  {
    id: "servicos", nome: "Prestação de serviços", descricao: "Para autônomos e pequenas empresas de serviço.",
    base: { ...comum, titulo: "Proposta de Prestação de Serviços",
      apresentacao: "Somos uma equipe focada em entregar resultado com clareza e pontualidade. Preparamos esta proposta pensando no que é importante para o seu negócio.",
      problema: "Hoje a rotina da sua empresa perde tempo e dinheiro com tarefas que poderiam ser feitas de forma mais organizada e profissional.",
      solucao: "Vamos assumir o serviço de ponta a ponta, com acompanhamento próximo, relatórios simples e um responsável direto pelo seu atendimento.",
      prazo: "Início em até 5 dias úteis após a aprovação.",
      itens: [["Diagnóstico inicial", 1, 450], ["Execução do serviço mensal", 3, 1200], ["Relatório de resultados", 1, 300]] },
  },
  {
    id: "consultoria", nome: "Consultoria", descricao: "Diagnóstico, plano de ação e acompanhamento.",
    base: { ...comum, titulo: "Proposta de Consultoria Empresarial", validade: 10,
      apresentacao: "Esta proposta apresenta como podemos apoiar sua empresa a tomar decisões melhores e crescer com segurança.",
      problema: "Faltam processos claros e números confiáveis, o que deixa as decisões baseadas em achismo.",
      solucao: "Fazemos um diagnóstico, montamos um plano de ação com metas e acompanhamos a execução em encontros periódicos.",
      prazo: "Duração de 3 meses, com encontros quinzenais.",
      itens: [["Diagnóstico completo", 1, 2500], ["Plano de ação com metas", 1, 1800], ["Encontros de acompanhamento", 6, 600]] },
  },
  {
    id: "marketing", nome: "Marketing digital", descricao: "Redes sociais, anúncios e conteúdo.",
    base: { ...comum, titulo: "Proposta de Marketing Digital", pagamento: "Mensalidade paga todo dia 5, via Pix ou boleto.",
      apresentacao: "Vamos colocar sua marca na frente de quem já procura o que você vende, com presença constante e foco em contatos reais.",
      problema: "Sua empresa posta sem estratégia e os contatos que chegam não acompanham o esforço.",
      solucao: "Planejamento mensal de conteúdo, gestão de anúncios e relatório simples com o que gerou conversa e venda.",
      prazo: "Contrato inicial de 3 meses, com primeira entrega em 7 dias.",
      itens: [["Gestão de redes sociais (12 posts)", 1, 1500], ["Gestão de anúncios", 1, 900], ["Relatório mensal", 1, 200]] },
  },
  {
    id: "site", nome: "Criação de site", descricao: "Site institucional ou loja virtual.",
    base: { ...comum, titulo: "Proposta de Criação de Site", validade: 20,
      apresentacao: "Vamos criar um site rápido, bonito e pensado para transformar visitas em pedidos de orçamento.",
      problema: "Sem um site profissional, clientes novos não encontram sua empresa e perdem confiança.",
      solucao: "Site responsivo com páginas essenciais, botão de WhatsApp, formulário de contato e orientação para aparecer no Google.",
      prazo: "Entrega em 20 dias úteis após o envio dos textos e imagens.",
      itens: [["Design e desenvolvimento do site", 1, 3200], ["Configuração de domínio e e-mail", 1, 400], ["Treinamento de uso", 1, 300]] },
  },
  {
    id: "eventos", nome: "Eventos", descricao: "Festas, formaturas e eventos corporativos.",
    base: { ...comum, titulo: "Proposta para Realização de Evento", pagamento: "30% para reservar a data e o restante até 7 dias antes do evento.",
      apresentacao: "Cuidamos de cada detalhe para que você aproveite o seu evento sem preocupação.",
      problema: "Organizar um evento exige muitos fornecedores, prazos e imprevistos que tomam o seu tempo.",
      solucao: "Coordenamos buffet, decoração, som e equipe, com cronograma combinado e um responsável no dia.",
      prazo: "Montagem no dia do evento, com chegada 4 horas antes.",
      itens: [["Coordenação do evento", 1, 2000], ["Decoração", 1, 2800], ["Equipe de apoio (diária)", 4, 250]] },
  },
  {
    id: "obras", nome: "Reformas e obras", descricao: "Orçamento de mão de obra e materiais.",
    base: { ...comum, titulo: "Proposta de Reforma", validade: 7,
      pagamento: "30% de entrada, 40% na metade da obra e 30% na entrega.",
      apresentacao: "Apresentamos o orçamento da reforma com materiais, mão de obra e cronograma, sem surpresas no caminho.",
      problema: "Reformas costumam estourar prazo e custo quando o escopo não está claro desde o início.",
      solucao: "Escopo detalhado, visitas de acompanhamento semanais e fotos do andamento enviadas pelo WhatsApp.",
      prazo: "Execução em 30 dias corridos após a compra dos materiais.",
      itens: [["Mão de obra", 1, 6500], ["Materiais de construção", 1, 8200], ["Limpeza final", 1, 450]] },
  },
];

export function novaProposta(modeloId: string, exemplo = false): NovaProposta {
  const m = MODELOS.find((x) => x.id === modeloId) ?? MODELOS[0];
  const { itens, ...resto } = m.base;
  return {
    ...resto,
    modelo: m.id,
    emitida_em: new Date().toLocaleDateString("sv-SE"),
    tema: "dark-gold",
    empresaNome: exemplo ? "Studio Horizonte" : "",
    empresaContato: exemplo ? "contato@studiohorizonte.com.br | (11) 98888-7777" : "",
    clienteNome: exemplo ? "Mariana Souza" : "",
    clienteEmpresa: exemplo ? "Padaria Pão Quente" : "",
    clienteTelefone: exemplo ? "11999990000" : "",
    itens: itens.map(([descricao, qtd, preco]) => ({ id: novoId(), descricao, qtd, preco })),
    exemplo,
  };
}
