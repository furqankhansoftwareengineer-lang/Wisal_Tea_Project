import PageMeta from '@/components/seo/PageMeta';

export default function CheckoutPage() {
  return (
    <section className="container page-section">
      <PageMeta title="Checkout" description="Secure checkout for your Wisal Tea order." />
      <h1>Checkout</h1>
      <p>Checkout flow will be connected to the payments API.</p>
    </section>
  );
}
