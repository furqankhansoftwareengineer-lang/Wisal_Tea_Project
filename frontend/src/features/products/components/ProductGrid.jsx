import { Link } from 'react-router-dom';
import Button from '@/components/ui/Button';

export default function ProductGrid({ products }) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <article className="product-card" key={product.id}>
          <h2>{product.name}</h2>
          <p>{product.short_description}</p>
          <p>PKR {product.price}</p>
          <Link to={`/products/${product.slug}`}>
            <Button variant="secondary">View Product</Button>
          </Link>
        </article>
      ))}
    </div>
  );
}
