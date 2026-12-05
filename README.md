> **Aplicação online:** [https://mvneves-dev.github.io/gerador-de-propostas-comerciais/](https://mvneves-dev.github.io/gerador-de-propostas-comerciais/)

﻿# Gerador de Propostas Comerciais

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react&logoColor=111)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6.3-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4.19-646CFF?logo=vite&logoColor=white)](https://vite.dev/)

Um editor local-first para montar propostas comerciais, revisar valores e condições, visualizar a folha A4 e exportar o documento em PDF pelo navegador.

## O Problema & A Solução

Criar cada proposta do zero consome tempo e facilita erros em quantidades, descontos, prazos ou condições. O sistema oferece modelos editáveis para serviços, consultoria, marketing, sites, eventos e reformas; calcula os valores automaticamente e centraliza a revisão antes do compartilhamento. O PDF é gerado pela função de impressão do navegador, e o link do WhatsApp prepara uma mensagem para revisão e envio manual.

## Arquitetura & Decisões Técnicas

- **Local-first:** propostas, configurações de integração e imagens ficam no `localStorage` deste navegador. Eventos `StorageEvent` avisam as outras abas quando os dados mudam.
- **Domínio e interface separados:** `src/lib/` contém tipos, modelos, temas e cálculos comerciais; `src/telas/` organiza listagem e edição; `src/components/` reúne os componentes reutilizáveis do formulário e da prévia.
- **TypeScript estrito:** propriedades do domínio são tipadas e o compilador roda em modo `strict`.
- **Adaptador de IA agnóstico:** `src/nucleo.ts` usa o formato Chat Completions compatível com OpenAI. Base URL e modelo aceitam OpenAI, Groq, OpenRouter ou servidores compatíveis, incluindo Ollama. A sugestão de texto é sempre revisada pelo usuário antes de ser aplicada.
- **Privacidade e disponibilidade:** sem chave configurada, os fluxos locais continuam funcionando e a interface explica como habilitar a integração. Credenciais salvas no navegador são específicas deste perfil e origem.

```mermaid
flowchart LR
  U[Usuário] --> H[Home: modelos e propostas]
  H --> E[Editor]
  E --> F[Formulário e validação comercial]
  E --> P[Prévia A4 e impressão PDF]
  E --> W[Mensagem preparada para WhatsApp]
  E --> I[Integrações / API]
  F --> L[src/lib: tipos, modelos e cálculos]
  E --> N[src/nucleo.ts]
  N --> S[(localStorage)]
  I --> N
  N --> A[API compatível com OpenAI]
```

## Funcionalidades & Fluxos Principais

- **Home:** cria propostas a partir de seis modelos, lista rascunhos salvos, abre ou remove propostas e permite remover o registro de exemplo.
- **Editor:** altera identidade visual, dados da empresa e cliente, narrativa comercial, itens, quantidades, preços, desconto, prazo, pagamento, validade e condições.
- **Revisão comercial:** destaca campos essenciais pendentes e mostra o total calculado.
- **Assistente de redação:** solicita à API uma sugestão de apresentação; o usuário pode aplicar ou descartar o texto.
- **Prévia e PDF:** acompanha a folha A4 e abre a caixa de impressão do navegador para salvar como PDF.
- **Compartilhamento:** prepara uma mensagem com investimento, prazo, pagamento e validade no WhatsApp; o usuário confere e envia.
- **Integrações / API:** salva API Key, Base URL e modelo no navegador e testa a conexão.
- **Persistência de imagens:** `arquivos.enviar` lê imagens permitidas como Data URL via `FileReader` e as mantém no armazenamento local.

## Stack Tecnológica

| Tecnologia | Papel | Justificativa |
|---|---|---|
| React 18 | Interface e estado | Componentes e fluxos interativos do editor. |
| TypeScript 5.6 | Tipagem | Tipos explícitos para propostas, itens e temas. |
| Vite 5 | Desenvolvimento e build | Servidor rápido e empacotamento estático. |
| React Router DOM 6 | Dependência de navegação | Disponível para evolução da navegação; o fluxo atual é controlado pelo estado React. |
| Lucide React | Ícones | Ícones vetoriais consistentes na interface. |
| date-fns 3 | Datas | Formatação e cálculo de validade das propostas. |
| Recharts 2 | Gráficos | Dependência disponível; o fluxo atual não apresenta gráficos. |
| clsx e tailwind-merge | Classes | Utilitários de composição de classes disponíveis na stack. |
| Tailwind CSS via CDN | Estilos | Classes utilitárias usadas nas telas sem etapa de compilação CSS própria. |

## Estrutura do Projeto

```text
src/
├── App.tsx                    # Inicialização e listagem das propostas
├── main.tsx                   # Entrada React do Vite
├── nucleo.ts                  # Persistência local e adaptador de API
├── components/
│   ├── Campos.tsx             # Campos e seções de formulário
│   ├── EstilosImpressao.tsx   # Regras de impressão da folha A4
│   ├── Formulario.tsx         # Edição dos dados da proposta
│   ├── Itens.tsx              # Itens, quantidades e preços
│   ├── Preview.tsx            # Documento de pré-visualização
│   └── RevisaoComercial.tsx   # Pendências e assistente de redação
├── lib/
│   ├── modelos.ts             # Modelos iniciais de proposta
│   ├── temas.ts               # Temas e variáveis visuais
│   ├── tipos.ts               # Tipos do domínio
│   └── util.ts                # Totais, datas e mensagem WhatsApp
└── telas/
    ├── Editor.tsx             # Edição, integração e navegação
    └── Home.tsx               # Modelos e propostas salvas
```

## Como Executar Localmente

Requer Node.js 20 ou superior.

```bash
git clone <URL_DO_REPOSITORIO>
cd gerador-de-propostas-comerciais
npm install
```

Copie `.env.example` para `.env.local` apenas se quiser fornecer configuração de API em desenvolvimento. A chave também pode ser cadastrada em **Integrações / API**; não publique credenciais reais.

```bash
npm run dev
npm run build
```

O build gera o site estático em `dist/`. Os dados locais ficam no navegador e não acompanham outro perfil, dispositivo ou origem.

## Roadmap de Evolução

1. Adicionar importação e exportação de backup JSON com validação de esquema.
2. Implementar estados comerciais e histórico de versões da proposta.
3. Criar testes unitários para descontos, datas de validade e migrações locais.
4. Adicionar um backend opcional para sincronização multiusuário e gestão segura de segredos.
