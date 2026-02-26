import './Header.css';

const Header = ({
  title = '¡Pizzería Mamma Mia!',
  subtitle = '¡Tenemos las mejores pizzas que podrás encontrar!',
}) => (
  <header className="header-pizza">
    <div className="header-content">
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </div>
  </header>
);

export default Header;
