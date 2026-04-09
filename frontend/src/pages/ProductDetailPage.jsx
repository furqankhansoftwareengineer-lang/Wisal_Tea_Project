import { useParams } from 'react-router-dom';
import PageMeta from '@/components/seo/PageMeta';

export default function ProductDetailPage() {
  const { slug } = useParams();

  return (
    <section className="container page-section">
      <PageMeta
        title="Product Detail"
        description="View tea details, ingredients, tasting notes, and pricing."
      />
      <h1>Product Detail</h1>
      <p>Dynamic product page for slug: {slug}</p>
    </section>
  );
}
