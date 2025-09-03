import axios from 'axios';

const API_BASE = 'https://jsonplaceholder.typicode.com';

export const api = {
  // Récupérer tous les articles
  getPosts: () => axios.get(`${API_BASE}/posts`),
  
  // Récupérer un article spécifique
  getPost: (id) => axios.get(`${API_BASE}/posts/${id}`),
  
  // Récupérer les commentaires d'un article
  getComments: (postId) => axios.get(`${API_BASE}/posts/${postId}/comments`),
  
  // Créer un nouvel article
  createPost: (post) => axios.post(`${API_BASE}/posts`, post),
};