import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function Header() {
  const itemCount = useSelector((state) => state.cart.items.reduce((sum, item) => sum + item.quantity, 0));

  return (
    <header className="site-header">
      <div className="container nav-row">
        <Link className="brand" to="/">
          Wisal Tea
        </Link>
        <nav aria-label="Main navigation">
          <ul className="nav-list">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/cart">Cart ({itemCount})</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
