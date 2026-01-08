/**
 * Configuración de la API
 * La URL base se obtiene de las variables de entorno o usa un valor por defecto
 */
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

/**
 * Endpoints de la API
 */
export const API_ENDPOINTS = {
  ofertas: '/ofertas',
  ofertaById: (id) => `/ofertas/${id}`,
  ofertaDocumentos: (id) => `/ofertas/${id}/documentos`,
  ofertasExport: '/ofertas/export/excel',
  actividades: '/actividades', // Asumiendo que existe este endpoint para cargar actividades
};
