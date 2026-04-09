import { useSelector } from 'react-redux';
import PageMeta from '@/components/seo/PageMeta';

export default function CartPage() {
  const items = useSelector((state) => state.cart.items);

  return (
    <section className="container page-section">
      <PageMeta title="Cart" description="Review the tea products currently in your cart." />
      <h1>Cart</h1>
      <p>Total line items: {items.length}</p>
    </section>
  );
}
