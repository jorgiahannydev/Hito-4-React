const API_BASE = 'http://localhost:5000/api/pizzas';

/**
 * Obtiene el listado de pizzas desde la API.
 * @returns {Promise<Array>} Array de pizzas
 */
export const fetchPizzas = () =>
  fetch(API_BASE)
    .then((response) => response.json())
    .catch((error) => {
      console.error('Error al cargar las pizzas:', error);
      throw error;
    });

/**
 * Obtiene una pizza por su id desde la API.
 * @param {string} id - ID de la pizza (ej: 'p001')
 * @returns {Promise<Object>} Pizza
 */
export const fetchPizzaById = (id) =>
  fetch(`${API_BASE}/${id}`)
    .then((response) => response.json())
    .catch((error) => {
      console.error('Error al cargar la pizza:', error);
      throw error;
    });
