import apiClient from './api';
import { API_ENDPOINTS } from '@/config/api';

/**
 * Servicio para gestionar actividades
 * Nota: Este endpoint puede necesitar ajustarse según la implementación real del backend
 */
export const actividadService = {
  /**
   * Listar actividades disponibles
   * @param {Object} params - Parámetros de consulta
   * @returns {Promise} Respuesta de la API
   */
  async listar(params = {}) {
    try {
      const response = await apiClient.get(API_ENDPOINTS.actividades, { params });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  },

  /**
   * Manejo centralizado de errores
   * @param {Error} error - Error de la petición
   * @returns {Object} Error formateado
   */
  handleError(error) {
    if (error.response) {
      return {
        message: error.response.data?.message || 'Error al cargar actividades',
        errors: error.response.data?.errors || {},
        status: error.response.status,
      };
    } else if (error.request) {
      return {
        message: 'Error de conexión. Verifica tu conexión a internet.',
        errors: {},
        status: null,
      };
    } else {
      return {
        message: error.message || 'Error desconocido',
        errors: {},
        status: null,
      };
    }
  },
};
