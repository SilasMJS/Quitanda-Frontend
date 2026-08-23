# Quitanda.com - Frontend Web

[![Vue.js](https://img.shields.io/badge/Vue.js-3.4-4FC08D?style=for-the-badge&logo=vue.js&logoColor=white)]()
[![Vite](https://img.shields.io/badge/Vite-5.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)]()
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-3178C6?style=for-the-badge&logo=typescript&logoColor=white)]()
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.x-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)]()

O front-end Web do **Quitanda.com** é um marketplace construído para conectar vendedores autônomos locais com a comunidade, oferecendo produtos frescos e de qualidade. O objetivo é criar uma interface amigável e reativa que permita aos usuários navegar por produtos, gerenciar seus carrinhos de compras e interagir com diferentes vendedores de forma rápida.

**Destaque do Fluxo de Compras:** O sistema conta com um **Checkout Dinâmico (Sem Login)**, onde o cliente adiciona os itens à sacola e finaliza a reserva enviando apenas Nome, Telefone e uma Observação opcional. Ao finalizar, o Backend dispara **notificações Push em tempo real** para o aplicativo mobile dos respectivos vendedores.

---

## 📖 Índice
- [Ecossistema do Projeto](#ecossistema-do-projeto)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Configuração Inicial](#configuração-inicial)
- [Executando o Projeto](#executando-o-projeto)
- [Estrutura do Projeto](#estrutura-do-projeto)

---

## 🌍 Ecossistema do Projeto

Este Front-end não trabalha de forma isolada. Ele faz parte de um ecossistema completo que compõe a plataforma Quitanda.com:

- **Frontend Web (Este repositório)**: Plataforma web voltada para o cliente final, onde é possível visualizar produtos e realizar o checkout.
- **Backend API**: O núcleo de regras de negócios, validações, integrações e banco de dados.
- **App Quitanda (Mobile)**: Aplicativo voltado para os **vendedores** gerenciarem seus pedidos, receberem alertas de novas compras e administrarem suas lojas virtuais.

---

## 🚀 Tecnologias Utilizadas

Este projeto foi construído utilizando as mais modernas tecnologias do ecossistema JavaScript/TypeScript:

- **Vue.js 3**: Framework principal, utilizando a Composition API (<script setup>).
- **Vite**: Ferramenta de build extremamente rápida.
- **TypeScript**: Para tipagem estática e maior segurança de código.
- **Tailwind CSS**: Estilização baseada em utilitários de alta produtividade.
- **Pinia**: Gerenciamento de estado global e reativo.
- **Vue Router**: Roteamento de páginas (SPA - Single Page Application).
- **Axios**: Cliente HTTP para consumir os dados da Backend API.
- **Leaflet**: Renderização de mapas interativos para localizar comunidades e vendedores.
- **Lucide Vue**: Biblioteca de ícones moderna e leve.

---

## ⚙️ Configuração Inicial

Siga os passos abaixo para preparar o projeto no seu ambiente de desenvolvimento.

### Pré-requisitos
- [Node.js](https://nodejs.org/en/) (versão 18.x ou superior)
- 
pm ou yarn

### Instalação

1. Acesse a pasta raiz do projeto:
   `ash
   cd Quitanda-Frontend
   `

2. Instale todas as dependências:
   `ash
   npm install
   `

3. Configure as variáveis de ambiente baseando-se no arquivo de exemplo:
   `ash
   cp .env.example .env
   `
   > Certifique-se de que a variável VITE_API_BASE_URL aponte corretamente para o Backend local (por padrão, http://localhost:8000).

---

## 💻 Executando o Projeto

1. Inicie o servidor de desenvolvimento do Vite:
   `ash
   npm run dev
   `

2. O site estará disponível instantaneamente no seu navegador, geralmente acessível pela porta 5173:
   - 🌐 [http://localhost:5173/](http://localhost:5173/)

---

## 📁 Estrutura do Projeto

O código-fonte do frontend está organizado de forma modular. Para explorar mais, você pode verificar nossos documentos técnicos:

- 📐 **[Arquitetura e Fluxo de Dados](./docs/ARQUITETURA.md)**

### Resumo das Pastas

- src/views/: Telas principais da aplicação web.
- src/components/: Componentes Vue reutilizáveis.
- src/stores/: Gerenciamento do estado (Pinia) da aplicação (como Carrinho de Compras).
- src/services/: Módulos que realizam comunicação direta via Axios com a API.
