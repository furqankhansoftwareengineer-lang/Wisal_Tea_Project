import { Link } from 'react-router-dom';
import PageMeta from '@/components/seo/PageMeta';
import Button from '@/components/ui/Button';

export default function HomePage() {
  return (
    <>
      <PageMeta
        title="Home"
        description="Explore Wisal Tea's premium collection of wellness, herbal, and black tea blends."
      />
      <section className="hero">
        <div className="container">
          <h1>Tea crafted for ritual, wellness, and everyday comfort.</h1>
          <p>Build an SEO-friendly tea store with clean architecture and room to scale.</p>
          <Link to="/products">
            <Button>Shop Now</Button>
          </Link>
        </div>
      </section>
    </>
  );
}
