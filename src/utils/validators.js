/**
 * Utilidades de validación para el formulario de ofertas
 */

/**
 * Valida que un campo sea obligatorio
 * @param {string} value - Valor a validar
 * @param {string} fieldName - Nombre del campo para el mensaje de error
 * @returns {string|null} Mensaje de error o null si es válido
 */
export function validateRequired(value, fieldName) {
  if (!value || (typeof value === 'string' && value.trim() === '')) {
    return `${fieldName} es obligatorio`;
  }
  return null;
}

/**
 * Valida la longitud máxima de un campo
 * @param {string} value - Valor a validar
 * @param {number} maxLength - Longitud máxima permitida
 * @param {string} fieldName - Nombre del campo para el mensaje de error
 * @returns {string|null} Mensaje de error o null si es válido
 */
export function validateMaxLength(value, maxLength, fieldName) {
  if (value && value.length > maxLength) {
    return `${fieldName} no puede exceder ${maxLength} caracteres`;
  }
  return null;
}

/**
 * Valida que el presupuesto sea mayor a 0
 * @param {number} value - Valor a validar
 * @returns {string|null} Mensaje de error o null si es válido
 */
export function validatePresupuesto(value) {
  if (!value || value <= 0) {
    return 'El presupuesto debe ser mayor a 0';
  }
  return null;
}

/**
 * Valida el formato de fecha (YYYY-MM-DD)
 * @param {string} date - Fecha a validar
 * @returns {string|null} Mensaje de error o null si es válido
 */
export function validateDateFormat(date) {
  if (!date) return null;
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateRegex.test(date)) {
    return 'El formato de fecha debe ser YYYY-MM-DD';
  }
  return null;
}

/**
 * Valida el formato de hora (HH:MM)
 * @param {string} time - Hora a validar
 * @returns {string|null} Mensaje de error o null si es válido
 */
export function validateTimeFormat(time) {
  if (!time) return null;
  const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;
  if (!timeRegex.test(time)) {
    return 'El formato de hora debe ser HH:MM (24 horas)';
  }
  return null;
}

/**
 * Valida que la fecha y hora de inicio sean menores a la fecha y hora de cierre
 * @param {string} fechaInicio - Fecha de inicio
 * @param {string} horaInicio - Hora de inicio
 * @param {string} fechaCierre - Fecha de cierre
 * @param {string} horaCierre - Hora de cierre
 * @returns {string|null} Mensaje de error o null si es válido
 */
export function validateFechaHoraCronograma(fechaInicio, horaInicio, fechaCierre, horaCierre) {
  if (!fechaInicio || !horaInicio || !fechaCierre || !horaCierre) {
    return null; // Las validaciones individuales se encargarán de esto
  }

  const inicioDateTime = new Date(`${fechaInicio}T${horaInicio}`);
  const cierreDateTime = new Date(`${fechaCierre}T${horaCierre}`);

  if (inicioDateTime >= cierreDateTime) {
    return 'La fecha y hora de inicio deben ser menores a la fecha y hora de cierre';
  }

  return null;
}

/**
 * Valida el tipo de archivo (solo PDF o ZIP)
 * @param {File} file - Archivo a validar
 * @returns {string|null} Mensaje de error o null si es válido
 */
export function validateFileType(file) {
  if (!file) return null;

  const allowedTypes = ['application/pdf', 'application/zip', 'application/x-zip-compressed'];
  const fileExtension = file.name.split('.').pop()?.toLowerCase();

  if (!allowedTypes.includes(file.type) && !['pdf', 'zip'].includes(fileExtension)) {
    return 'Solo se permiten archivos PDF o ZIP';
  }

  return null;
}

/**
 * Valida que una oferta tenga al menos un documento (para edición)
 * @param {Array} documentos - Array de documentos
 * @returns {string|null} Mensaje de error o null si es válido
 */
export function validateDocumentosEnEdicion(documentos) {
  if (!documentos || documentos.length === 0) {
    return 'La oferta debe tener al menos un documento cargado para poder editarse';
  }
  return null;
}
