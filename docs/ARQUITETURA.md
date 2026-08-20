# Arquitetura do Frontend (Quitanda.com)

A aplicação web foi desenvolvida com foco em modularidade, reatividade e performance utilizando **Vue 3** com a **Composition API**. Abaixo estão detalhadas as principais escolhas arquiteturais e a organização do código.

## 🏗 Estrutura de Diretórios

- **`src/views/`**: Contém as páginas principais da aplicação. Cada arquivo Vue aqui representa uma rota do sistema (ex: `HomeView.vue`, `CartView.vue`).
- **`src/components/`**: Componentes de interface reutilizáveis (ex: `QProductCard.vue`, `Header.vue`). Projetados para serem isolados e reaproveitáveis.
- **`src/stores/`**: Gerenciamento de estado global utilizando **Pinia**. Aqui ficam os dados que precisam ser acessados por múltiplos componentes ao mesmo tempo, como o `cart.ts` (estado da sacola de compras).
- **`src/services/`**: Camada de integração com a API Backend. Utiliza o Axios para encapsular as chamadas HTTP (ex: `api.ts`, `produtos.ts`). Isso isola a lógica de rede da lógica de interface.
- **`src/router/`**: Configuração do Vue Router, definindo o mapeamento entre URLs e as `views`.

## 🎨 Estilização
Utilizamos **Tailwind CSS** para uma estilização baseada em utilitários diretamente no HTML dos componentes Vue, proporcionando desenvolvimento rápido e consistente.

## 🔄 Fluxo de Dados (Estado)
O fluxo de dados segue o padrão unidirecional suportado pelo Vue. Componentes chamam funções das `stores` (Pinia), que por sua vez fazem chamadas assíncronas aos `services`. O estado reativo global é atualizado e reflete automaticamente nos componentes visuais.
