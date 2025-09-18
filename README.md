# 🍓 Quitanda.com - Frontend

![Logo do Quitanda.com](httpsaqui_o_link_para_sua_logo.svg)

O front-end do Quitanda.com, um marketplace vibrante construído para conectar vendedores autônomos locais com a comunidade, oferecendo produtos frescos e de qualidade.

[![Status da Build](https://img.shields.io/badge/build-passing-brightgreen)](https://github.com/seu-usuario/quitanda-com-frontend/actions)
[![Licença](https://img.shields.io/badge/licença-MIT-blue)](/LICENSE)

---

## 📖 Sobre o Projeto

Quitanda.com é uma plataforma de marketplace desenvolvida como um projeto de extensão. O objetivo é criar uma interface amigável e reativa que permita aos usuários navegar por produtos, gerenciar seus carrinhos de compras e interagir com diferentes vendedores. Este repositório contém todo o código-fonte da aplicação front-end.

---

## ✨ Features

- [ ] 👤 **Autenticação de Usuários:** Login e Cadastro.
- [ ] 🛍️ **Catálogo de Produtos:** Visualização de produtos com listagem e paginação.
- [ ] 🔍 **Busca e Filtros:** Pesquisa de produtos por nome e filtros por categoria ou vendedor.
- [ ] 🛒 **Carrinho de Compras:** Adicionar, remover e visualizar itens no carrinho.
- [ ] 🏪 **Página do Vendedor:** Visualização de perfil e produtos de um vendedor específico.
- [ ] 👤 **Painel do Usuário:** Gerenciamento de perfil e histórico de pedidos.

---

## 🚀 Tecnologias Utilizadas

Este projeto foi construído utilizando as mais modernas tecnologias do ecossistema JavaScript:

- **Framework Principal:** [Vue.js 3](https://vuejs.org/) (com Composition API e `<script setup>`)
- **Ferramenta de Build:** [Vite](https://vitejs.dev/)
- **Roteamento:** [Vue Router](https://router.vuejs.org/)
- **Gerenciamento de Estado:** [Pinia](https://pinia.vuejs.org/)
- **Estilização:** [Tailwind CSS](https://tailwindcss.com/)
- **Qualidade de Código:** [ESLint](https://eslint.org/) e [Prettier](https://prettier.io/)
- **Cliente HTTP:** [Axios](https://axios-http.com/)

---

## 📂 Estrutura de Pastas

O projeto segue uma arquitetura modular e escalável, com uma clara separação de responsabilidades:

- `src/assets`: Arquivos estáticos como CSS e imagens.
- `src/components`: Componentes Vue reutilizáveis (UI, Layout, etc.).
- `src/views`: As páginas da aplicação.
- `src/router`: Configurações das rotas.
- `src/stores`: Módulos de estado do Pinia (ex: carrinho, autenticação).
- `src/services`: Camada de comunicação com a API back-end.
- `src/utils`: Funções utilitárias genéricas.

---

## 🏁 Começando

Siga os passos abaixo para executar o projeto em seu ambiente de desenvolvimento local.

### Pré-requisitos

- [Node.js](https://nodejs.org/en/) (versão 18.x ou superior)
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)

### Instalação

1.  **Clone o repositório:**
    ```sh
    git clone [https://github.com/seu-usuario/quitanda-com-frontend.git](https://github.com/seu-usuario/quitanda-com-frontend.git)
    ```

2.  **Navegue até o diretório do projeto:**
    ```sh
    cd quitanda-com-frontend
    ```

3.  **Instale as dependências:**
    ```sh
    npm install
    ```

4.  **Configure as variáveis de ambiente:**
    Copie o arquivo de exemplo `.env.example` para um novo arquivo chamado `.env` e configure a URL da sua API.
    ```sh
    cp .env.example .env
    ```
    Dentro do `.env`, você encontrará algo como:
    ```
    VITE_API_BASE_URL=http://localhost:8000/api
    ```

### Executando o Projeto

Para iniciar o servidor de desenvolvimento, execute:

```sh
npm run dev
