/**
 * Garantiza que el valor sea un array seguro para iterar.
 * @param {*} value - Valor a validar (puede ser array, null, undefined, etc.)
 * @returns {Array} Array vacío si el valor no es válido, o el array original
 */
export const ensureArray = (value) =>
  Array.isArray(value) ? value : [];
