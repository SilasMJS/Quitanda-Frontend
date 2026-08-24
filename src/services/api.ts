import axios from 'axios';

// Para o site rodando no navegador do seu computador, 'localhost' é o ideal.
export const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

console.log('Site conectando à API em:', API_URL);

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para Token (usado quando o cliente se identifica no checkout)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Helper para montar URLs de imagens absolutas.
// Retorna undefined quando não há imagem, para os componentes caírem no
// avatar de iniciais em vez de tentar carregar um placeholder morto.
export const getImageUrl = (path: string | null | undefined): string | undefined => {
  if (!path) return undefined;
  if (path.startsWith('http')) return path; // Já é absoluto (ex: unsplash)
  return `${API_URL}${path.startsWith('/') ? path : '/' + path}`;
};

export default api;
