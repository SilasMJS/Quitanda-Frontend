import api from './api';

export const vendedorService = {
  listarTodos: async () => {
    const response = await api.get('/vendedores/');
    return response.data;
  },
  getPorId: async (id: string) => {
    const response = await api.get(`/vendedores/${id}/produtos`);
    return response.data;
  }
};
