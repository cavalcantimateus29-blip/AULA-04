# PTAC2 — Aula 04: Renderização Condicional, Composição e Lifting State Up

Trabalho da Aula 04 de PTAC2 (Programação e Tecnologias para Aplicações Cliente 2), feito com React + Vite.

## Como rodar

```bash
npm install
npm run dev
```

Depois abra o endereço que o Vite mostrar no terminal (normalmente http://localhost:5173).

## Exercícios

1. **Notificacao** (`src/aula04/Notificacao.jsx`) — recebe a prop `mensagens` (array). Array vazio usa early return e mostra "Nenhuma notificação nova."; caso contrário, mostra a quantidade no singular ou plural com ternário. Na tela aparecem os casos 0, 1 e mais de 1.
2. **rotuloDoStatus** (`src/utils/statusPedido.js`) — módulo utilitário que traduz status para texto amigável usando um objeto como tabela de tradução, sem cadeia de if/else if. Status desconhecido cai no texto de segurança pelo `??`. Na tela são testados entregue, atrasado, em_transito, preparando e um status desconhecido.
3. **Lifting state up** (`src/aula04/SeletorDeTema.jsx`, `BotoesDeTema.jsx`, `Previa.jsx`) — o estado `tema` mora no pai comum `SeletorDeTema` e desce como props para os dois irmãos: `BotoesDeTema` só dispara a troca e `Previa` só exibe. Nenhum dos dois tem useState próprio para esse dado; mudar nos botões reflete na prévia.
