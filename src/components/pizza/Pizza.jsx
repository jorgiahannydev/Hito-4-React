import { useEffect, useState } from 'react';
import { formatPrice } from '../../utils/formatPrice';
import { ensureArray } from '../../utils/ensureArray';
import { fetchPizzaById } from '../../api/pizzasApi';
import './Pizza.css';

const Pizza = ({
  pizzaId = 'p001',
  ingredientsLabel = 'Ingredientes:',
  loadingText = 'Cargando...',
  errorText = 'No se pudo cargar la pizza.',
  addToCartText = 'Añadir al carrito 🛒',
}) => {
  const [pizza, setPizza] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPizzaById(pizzaId)
      .then(setPizza)
      .catch(() => setPizza(null))
      .finally(() => setLoading(false));
  }, [pizzaId]);

  const ingredients = ensureArray(pizza?.ingredients);

  if (loading) {
    return (
      <div className="container my-5">
        <p className="text-center">{loadingText}</p>
      </div>
    );
  }

  if (!pizza) {
    return (
      <div className="container my-5">
        <p className="text-center text-danger">{errorText}</p>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <div className="card pizza-detail">
        <div className="row g-0">
          <div className="col-md-6">
            <img
              src={pizza.img}
              className="img-fluid rounded-start pizza-detail-img"
              alt={pizza.name}
            />
          </div>
          <div className="col-md-6">
            <div className="card-body d-flex flex-column h-100">
              <h2 className="card-title text-capitalize">{pizza.name}</h2>
              <p className="card-text">{pizza.desc}</p>
              <div className="mb-3">
                <h5>{ingredientsLabel}</h5>
                <ul className="list-unstyled">
                  {ingredients.map((ingredient, index) => (
                    <li key={index}>🍕 {ingredient}</li>
                  ))}
                </ul>
              </div>
              <div className="mt-auto">
                <h3 className="text-primary fw-bold mb-3">
                  Precio: ${formatPrice(pizza.price)}
                </h3>
                <button className="btn btn-primary btn-lg w-100">
                  {addToCartText}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pizza;
