// src/services/api.js
import axios from 'axios';

// ============================================================
// CONFIGURATION DE BASE
// ============================================================
const api = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  timeout: 30000, // 30 secondes
});

// ============================================================
// INTERCEPTEURS
// ============================================================

// --- Intercepteur de requête : Ajoute le token ---
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// --- Intercepteur de réponse : Gère les erreurs ---
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Gérer les erreurs 401 (Non authentifié)
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      // Rediriger vers login si pas déjà dessus
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login';
      }
    }
    
    // Gérer les erreurs 500 (Erreur serveur)
    if (error.response?.status === 500) {
      console.error('Erreur serveur:', error.response?.data);
    }
    
    return Promise.reject(error);
  }
);

// ============================================================
// AUTHENTIFICATION
// ============================================================

/**
 * Connexion de l'admin
 * @param {string} email - Email de l'admin
 * @param {string} password - Mot de passe
 * @returns {Promise<{user: Object, token: string}>}
 */
export const login = async (email, password) => {
  try {
    const response = await api.post('/login', { email, password });
    // Sauvegarder le token et l'utilisateur
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  } catch (error) {
    console.error('Erreur de connexion:', error);
    throw error;
  }
};

/**
 * Déconnexion
 * @returns {Promise<{message: string}>}
 */
export const logout = async () => {
  try {
    const response = await api.post('/logout');
    return response.data;
  } catch (error) {
    console.error('Erreur de déconnexion:', error);
    throw error;
  } finally {
    // Toujours nettoyer le localStorage même en cas d'erreur
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
};

/**
 * Vérifier si l'utilisateur est connecté
 * @returns {boolean}
 */
export const isAuthenticated = () => {
  const token = localStorage.getItem('token');
  const user = localStorage.getItem('user');
  return !!(token && user);
};

/**
 * Récupérer l'utilisateur connecté
 * @returns {Object|null}
 */
export const getCurrentUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

// ============================================================
// COMMANDES
// ============================================================

/**
 * Soumettre une nouvelle commande (public)
 * @param {Object} data - Données de la commande
 * @param {string} data.client_nom - Nom du client
 * @param {string} data.client_telephone - Téléphone du client
 * @param {string} data.client_email - Email du client (optionnel)
 * @param {string} data.service_demande - Service demandé
 * @param {string} data.description - Description (optionnel)
 * @returns {Promise<{message: string, commande: Object}>}
 */
export const soumettreCommande = async (data) => {
  try {
    const response = await api.post('/commandes', data);
    return response.data;
  } catch (error) {
    console.error('Erreur lors de la soumission de la commande:', error);
    throw error;
  }
};

/**
 * Récupérer toutes les commandes (admin)
 * @param {string} statut - Filtrer par statut (en_attente, vue, confirmee, terminee)
 * @returns {Promise<Array>}
 */
export const getCommandes = async (statut = '') => {
  try {
    const url = statut ? `/commandes?statut=${statut}` : '/commandes';
    const response = await api.get(url);
    return response.data;
  } catch (error) {
    console.error('Erreur lors de la récupération des commandes:', error);
    throw error;
  }
};

/**
 * Mettre à jour le statut d'une commande (admin)
 * @param {number} id - ID de la commande
 * @param {string} statut - Nouveau statut
 * @returns {Promise<Object>}
 */
export const updateStatutCommande = async (id, statut) => {
  try {
    const response = await api.patch(`/commandes/${id}/statut`, { statut });
    return response.data;
  } catch (error) {
    console.error('Erreur lors de la mise à jour du statut:', error);
    throw error;
  }
};

/**
 * Supprimer une commande (admin)
 * @param {number} id - ID de la commande
 * @returns {Promise<{message: string}>}
 */
export const deleteCommande = async (id) => {
  try {
    const response = await api.delete(`/commandes/${id}`);
    return response.data;
  } catch (error) {
    console.error('Erreur lors de la suppression de la commande:', error);
    throw error;
  }
};

// ============================================================
// SERVICES
// ============================================================

/**
 * Récupérer tous les services (public)
 * @returns {Promise<Array>}
 */
export const getServices = async () => {
  try {
    const response = await api.get('/services');
    return response.data;
  } catch (error) {
    console.error('Erreur lors de la récupération des services:', error);
    throw error;
  }
};

/**
 * Récupérer un service spécifique (public)
 * @param {number} id - ID du service
 * @returns {Promise<Object>}
 */
export const getService = async (id) => {
  try {
    const response = await api.get(`/services/${id}`);
    return response.data;
  } catch (error) {
    console.error('Erreur lors de la récupération du service:', error);
    throw error;
  }
};

/**
 * Créer un nouveau service (admin)
 * @param {FormData} formData - Données du service avec image
 * @returns {Promise<Object>}
 */
export const createService = async (formData) => {
  try {
    const response = await api.post('/services', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    console.error('Erreur lors de la création du service:', error);
    throw error;
  }
};

/**
 * Mettre à jour un service (admin)
 * @param {number} id - ID du service
 * @param {FormData} formData - Données du service avec image
 * @returns {Promise<Object>}
 */
export const updateService = async (id, formData) => {
  try {
    // Laravel requiert _method=PUT pour les requêtes avec fichiers
    formData.append('_method', 'PUT');
    
    const response = await api.post(`/services/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    console.error('Erreur lors de la mise à jour du service:', error);
    throw error;
  }
};

/**
 * Supprimer un service (admin)
 * @param {number} id - ID du service
 * @returns {Promise<{message: string}>}
 */
export const deleteService = async (id) => {
  try {
    const response = await api.delete(`/services/${id}`);
    return response.data;
  } catch (error) {
    console.error('Erreur lors de la suppression du service:', error);
    throw error;
  }
};

// ============================================================
// EXPORT PAR DÉFAUT
// ============================================================
export default api;