# 🍓 Quitanda.com - Frontend Web

[![Status da Build](https://img.shields.io/badge/build-passing-brightgreen)](https://github.com/seu-usuario/quitanda-com-frontend/actions)
[![Vue.js](https://img.shields.io/badge/Vue.js-3.4-4FC08D?style=for-the-badge&logo=vue.js&logoColor=white)]()
[![Vite](https://img.shields.io/badge/Vite-5.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)]()

O front-end Web do Quitanda.com, um marketplace vibrante construído para conectar vendedores autônomos locais com a comunidade, oferecendo produtos frescos e de qualidade. O objetivo é criar uma interface amigável e reativa que permita aos usuários navegar por produtos, gerenciar seus carrinhos de compras e interagir com diferentes vendedores.

**Destaque do Fluxo de Compras:** O sistema permite um fluxo de **Checkout Sem Login** altamente simplificado, no qual o cliente adiciona os itens à sacola e finaliza a reserva enviando apenas Nome, Telefone, e uma Observação/Recado opcional. Ao finalizar o pedido na Web, o sistema dispara **notificações Push em tempo real** para o aplicativo mobile dos respectivos vendedores.

## 🚀 Tecnologias Utilizadas

Este projeto foi construído utilizando as mais modernas tecnologias do ecossistema JavaScript:

- **Vue.js 3**: Framework principal, utilizando a Composition API (`<script setup>`).
- **Vite**: Ferramenta de build super rápida.
- **TypeScript**: Para tipagem estática e segurança do código.
- **Tailwind CSS**: Estilização baseada em utilitários.
- **Pinia**: Gerenciamento de estado global (substituto do Vuex).
- **Vue Router**: Para roteamento de páginas (SPA).
- **Axios**: Cliente HTTP para consumir o Backend API.
- **Leaflet**: Para renderização de mapas interativos.
- **Lucide Vue**: Biblioteca de ícones.

## 🏃 Como Inicializar o Projeto

Siga os passos abaixo para executar o projeto em seu ambiente de desenvolvimento local.

### Pré-requisitos
- [Node.js](https://nodejs.org/en/) (versão 18.x ou superior)
- [npm](https://www.npmjs.com/) ou yarn

### Instalação

1. Navegue até o diretório do frontend:
   ```bash
   cd Quitanda-Frontend
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Configure as variáveis de ambiente:
   - Crie um arquivo `.env` na raiz do projeto (se aplicável) e aponte para sua API backend local:
     ```env
     VITE_API_BASE_URL=http://localhost:8000
     ```

4. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

O site estará disponível localmente, geralmente no endereço `http://localhost:5173/`.

## 📖 Documentação

O código-fonte do frontend está organizado de forma modular. Para explorar mais, você pode verificar nossos documentos técnicos:

- [Arquitetura e Fluxo de Dados](./docs/ARQUITETURA.md)

### Resumo das Pastas

- `src/views`: Telas principais da aplicação web.
- `src/components`: Componentes Vue reutilizáveis.
- `src/stores`: Gerenciamento do estado (Pinia) da aplicação.
- `src/services`: Módulos que realizam comunicação direta com a API.