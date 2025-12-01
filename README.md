🧠 Projeto Fastify API — Backend em TypeScript
Este projeto é uma API backend construída com Fastify, organizada de forma modular e com foco em simplicidade e desempenho.
A validação de dados é feita com Zod, enquanto a persistência utiliza QuickDB, um banco de dados leve baseado em SQLite.
O objetivo principal é demonstrar na prática o uso das tecnologias modernas do ecossistema Node.js e TypeScript, aplicando boas práticas de organização, tipagem e validação.

🚀 Tecnologias utilizadas
Principais

- TypeScript — tipagem estática e segurança no desenvolvimento
- Node.js — ambiente de execução
- Fastify — framework web rápido e escalável
  Auxiliares
- @fastify/cors — habilitação de CORS
- @fastify/autoload — carregamento automático de rotas e plugins
- Consola — logging estilizado
- Chalk — estilização de mensagens no terminal
- Zod — validação de esquemas e tipagem
- http-status-codes — constantes para códigos HTTP
- QuickDB — banco de dados simples baseado em SQLite

📦 Funcionalidades implementadas

- ✅ Listagem de tarefas (GET /tasks)
- ✅ Busca de tarefa por ID (GET /tasks/:id)
- ✅ Criação de nova tarefa (POST /tasks)
- ✅ Atualização de tarefa existente (PATCH /tasks/:id)
- ✅ Exclusão de tarefa (DELETE /tasks/:id)
- ✅ Rota inicial de teste (GET /)

🎯 Objetivo do projeto
O foco principal deste projeto é demonstrar domínio técnico sobre:

- Integração entre Fastify e TypeScript
- Uso de validação com Zod
- Persistência simples com QuickDB
- Organização modular de rotas e serviços
- Boas práticas de logging e tratamento de erros

🛡️ Tratamento de erros
Os erros são centralizados pelo errorHandler e retornam respostas padronizadas. Cada rota é validada com Zod, garantindo integridade dos dados recebidos.

👨‍💻 Sobre mim
Este projeto foi desenvolvido por jean Kazuki como parte do portfólio técnico. O foco é mostrar domínio prático das tecnologias MERN e boas práticas de desenvolvimento web.

⚙️ Instalação e execução

# Clonar o repositório

git clone https://github.com/seu-usuario/seu-projeto.git

# Entrar na pasta

cd seu-projeto

# Instalar dependências

npm install

# Executar em modo desenvolvimento

npm run dev

# Build para produção

npm run build
npm start
