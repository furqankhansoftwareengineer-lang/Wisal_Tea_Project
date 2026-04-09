import { Helmet } from 'react-helmet-async';
import { env } from '@/config/env';

export default function PageMeta({ title, description }) {
  const fullTitle = title ? `${title} | ${env.appName}` : env.appName;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
    </Helmet>
  );
}
