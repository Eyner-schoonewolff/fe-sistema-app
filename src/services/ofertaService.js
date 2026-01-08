import apiClient from './api';
import { API_ENDPOINTS } from '@/config/api';

/**
 * Servicio para gestionar ofertas
 */
export const ofertaService = {
  /**
   * Listar ofertas con filtros y paginación
   * @param {Object} params - Parámetros de consulta (page, per_page, estado, fecha_inicio, etc.)
   * @returns {Promise} Respuesta de la API
   */
  async listar(params = {}) {
    try {
      const response = await apiClient.get(API_ENDPOINTS.ofertas, { params });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  },

  /**
   * Obtener detalle de una oferta por ID
   * @param {string} id - ID de la oferta
   * @returns {Promise} Respuesta de la API
   */
  async obtenerPorId(id) {
    try {
      const response = await apiClient.get(API_ENDPOINTS.ofertaById(id));
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  },

  /**
   * Crear una nueva oferta
   * @param {Object} ofertaData - Datos de la oferta
   * @returns {Promise} Respuesta de la API
   */
  async crear(ofertaData) {
    try {
      const response = await apiClient.post(API_ENDPOINTS.ofertas, ofertaData);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  },

  /**
   * Actualizar una oferta existente
   * @param {string} id - ID de la oferta
   * @param {Object} ofertaData - Datos actualizados de la oferta
   * @returns {Promise} Respuesta de la API
   */
  async actualizar(id, ofertaData) {
    try {
      const response = await apiClient.put(API_ENDPOINTS.ofertaById(id), ofertaData);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  },

  /**
   * Subir un documento a una oferta
   * @param {string} ofertaId - ID de la oferta
   * @param {File} archivo - Archivo a subir
   * @param {string} titulo - Título del documento
   * @param {string} descripcion - Descripción del documento
   * @returns {Promise} Respuesta de la API
   */
  async subirDocumento(ofertaId, archivo, titulo, descripcion) {
    try {
      const formData = new FormData();
      formData.append('archivo', archivo);
      formData.append('titulo', titulo);
      formData.append('descripcion', descripcion);

      const response = await apiClient.post(
        API_ENDPOINTS.ofertaDocumentos(ofertaId),
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  },

  /**
   * Exportar ofertas a Excel
   * @param {Object} params - Parámetros de filtro (opcional)
   * @returns {Promise} Blob del archivo Excel
   */
  async exportarExcel(params = {}) {
    try {
      const response = await apiClient.get(API_ENDPOINTS.ofertasExport, {
        params,
        responseType: 'blob',
      });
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
      // Error con respuesta del servidor
      return {
        message: error.response.data?.message || 'Error en la petición',
        errors: error.response.data?.errors || {},
        status: error.response.status,
      };
    } else if (error.request) {
      // Error de red
      return {
        message: 'Error de conexión. Verifica tu conexión a internet.',
        errors: {},
        status: null,
      };
    } else {
      // Error al configurar la petición
      return {
        message: error.message || 'Error desconocido',
        errors: {},
        status: null,
      };
    }
  },
};
