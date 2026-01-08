/**
 * Utilidades para formatear datos
 */

/**
 * Formatea un número como moneda
 * @param {number} amount - Cantidad a formatear
 * @param {string} currency - Código de moneda (COP, USD, etc.)
 * @returns {string} Cantidad formateada
 */
export function formatCurrency(amount, currency = 'COP') {
  if (!amount && amount !== 0) return '-';

  const formatter = new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

  return formatter.format(amount);
}

/**
 * Formatea una fecha a formato legible
 * @param {string} dateString - Fecha en formato ISO
 * @returns {string} Fecha formateada
 */
export function formatDate(dateString) {
  if (!dateString) return '-';

  const date = new Date(dateString);
  return new Intl.DateTimeFormat('es-CO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

/**
 * Formatea fecha y hora a formato legible
 * @param {string} dateString - Fecha en formato ISO
 * @param {string} timeString - Hora en formato HH:MM
 * @returns {string} Fecha y hora formateadas
 */
export function formatDateTime(dateString, timeString) {
  if (!dateString || !timeString) return '-';

  const date = new Date(`${dateString}T${timeString}`);
  return new Intl.DateTimeFormat('es-CO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

/**
 * Obtiene el texto del estado de la oferta
 * @param {string} estado - Estado de la oferta
 * @returns {string} Texto del estado
 */
export function getEstadoText(estado) {
  const estados = {
    BORRADOR: 'Borrador',
    ACTIVA: 'Activa',
    CERRADA: 'Cerrada',
    CANCELADA: 'Cancelada',
  };
  return estados[estado] || estado;
}

/**
 * Obtiene las clases CSS para el badge del estado
 * @param {string} estado - Estado de la oferta
 * @returns {string} Clases CSS
 */
export function getEstadoBadgeClasses(estado) {
  const classes = {
    BORRADOR: 'bg-gray-100 text-gray-800',
    ACTIVA: 'bg-green-100 text-green-800',
    CERRADA: 'bg-blue-100 text-blue-800',
    CANCELADA: 'bg-red-100 text-red-800',
  };
  return classes[estado] || 'bg-gray-100 text-gray-800';
}
