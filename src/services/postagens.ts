import api from './api';

export interface Postagem {
  id: string;
  usuario_id: string;
  legenda: string;
  imagem_url: string;
  tipo_midia: string;
  criado_em: string;
  usuario_nome: string;
}

export const postagemService = {
  listarTodas: async (): Promise<Postagem[]> => {
    const response = await api.get('/postagens/');
    return response.data;
  }
};
