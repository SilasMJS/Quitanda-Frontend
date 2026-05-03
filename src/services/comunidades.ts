import api from './api';

export const comunidadeService = {
  listarTodas: async () => {
    const response = await api.get('/comunidades/');
    return response.data;
  },
  getPorId: async (id: string) => {
    const response = await api.get(`/comunidades/${id}`);
    return response.data;
  },
  listarProdutos: async (id: string) => {
    const response = await api.get(`/comunidades/${id}/produtos`);
    return response.data;
  }
};
