import api from './api';

export const produtoService = {
  listarBase: async () => {
    const response = await api.get('/produtos/');
    return response.data;
  },
  listarTodos: async () => {
    try {
      const response = await api.get('/public/produtos');
      return response.data || [];
    } catch (error) {
      return [];
    }
  }
};

export const pedidoService = {
  criar: async (dados: any) => {
    const response = await api.post('/pedidos/', dados);
    return response.data;
  },
  criarPublico: async (dados: { nome: string; telefone: string; forma_pagamento: string; data_retirada: string; observacao?: string; itens: any[] }) => {
    const response = await api.post('/public/checkout', dados);
    return response.data;
  },
  meusPedidos: async () => {
    const response = await api.get('/pedidos/me');
    return response.data;
  }
};
