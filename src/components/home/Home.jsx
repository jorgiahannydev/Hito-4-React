import { useEffect, useState } from 'react';
import Header from '../layout/Header';
import CardPizza from './CardPizza';
import { fetchPizzas } from '../../api/pizzasApi';
import { ensureArray } from '../../utils/ensureArray';

const Home = () => {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPizzas()
      .then((data) => setPizzas(ensureArray(data)))
      .finally(() => setLoading(false));
  }, []);

  const pizzasList = ensureArray(pizzas);

  return (
    <main>
      <Header />
      <section className="container my-5 h-100">
        <h2 className="text-center mb-4">Nuestras Pizzas</h2>
        {loading ? (
          <p className="text-center">Cargando pizzas...</p>
        ) : (
          <div className="row g-4">
            {pizzasList.map((pizza) => (
            <div key={pizza.id} className="col-12 col-md-6 col-lg-4">
              <CardPizza
                name={pizza.name}
                price={pizza.price}
                ingredients={pizza.ingredients}
                img={pizza.img}
              />
            </div>
          ))}
          </div>
        )}
      </section>
    </main>
  );
};

export default Home;
