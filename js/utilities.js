// js/utilities.js

/**
 * Formatea un número como Peso Chileno (CLP)
 * Ejemplo: 1299990 -> $1.299.990
 * @param {number} amount - Cantidad a formatear
 * @returns {string} - Cadena formateada
 */
export function formatCLP(amount) {
    return new Intl.NumberFormat('es-CL', {
        style: 'currency',
        currency: 'CLP',
        minimumFractionDigits: 0 
    }).format(amount);
}