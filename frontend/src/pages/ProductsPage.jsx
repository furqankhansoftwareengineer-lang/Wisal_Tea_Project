import PageMeta from '@/components/seo/PageMeta';
import ProductGrid from '@/features/products/components/ProductGrid';
import { useProducts } from '@/features/products/hooks/useProducts';

export default function ProductsPage() {
  const { products, loading, error } = useProducts();

  return (
    <>
      <PageMeta
        title="Products"
        description="Browse loose leaf teas, wellness blends, and gift-worthy tea selections from Wisal Tea."
      />
      <section className="container page-section">
        <h1>Products</h1>
        {loading && <p>Loading products...</p>}
        {error && <p>{error}</p>}
        {!loading && !error && <ProductGrid products={products} />}
      </section>
    </>
  );
}
