import { formatPrice } from '../../utils/formatPrice';
import { ensureArray } from '../../utils/ensureArray';
import './CardPizza.css';

const CardPizza = ({
  name,
  price,
  ingredients,
  img,
  ingredientsLabel = 'Ingredientes:',
  viewMoreText = 'Ver más',
  addText = 'Añadir',
}) => {
  const ingredientsList = ensureArray(ingredients);
  return (
    <div className="card card-pizza h-100">
      <img src={img} className="card-img-top" alt={name} />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{name}</h5>
        <div className="card-text">
          <strong>{ingredientsLabel}</strong>
          <ul className="list-unstyled mb-0 mt-1">
            {ingredientsList.map((ing, i) => (
              <li key={i}>{ing}</li>
            ))}
          </ul>
        </div>
        <p className="card-text fw-bold text-primary fs-5">
          ${formatPrice(price)}
        </p>
        <div className="mt-auto d-flex gap-2">
          <button className="btn btn-outline-primary flex-grow-1">
            {viewMoreText}
          </button>
          <button className="btn btn-primary flex-grow-1">{addText}</button>
        </div>
      </div>
    </div>
  );
};

export default CardPizza;
