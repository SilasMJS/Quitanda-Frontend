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
  // Este endpoint retorna o catálogo agrupado por produto base
  listarCatalogo: async (id: string) => {
    const response = await api.get(`/comunidades/${id}/produtos`);
    return response.data;
  }
};
