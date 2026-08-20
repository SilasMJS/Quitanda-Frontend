import api from './api';

export const comunidadeService = {
  listarTodas: async () => {
    const response = await api.get('/public/comunidades');
    return response.data;
  },
  getPorId: async (id: string) => {
    const response = await api.get(`/public/comunidades/${id}`);
    return response.data;
  },
  // Este endpoint retorna o catálogo agrupado por produto base
  listarCatalogo: async (id: string) => {
    const response = await api.get(`/public/comunidades/${id}/produtos`);
    return response.data;
  }
};
