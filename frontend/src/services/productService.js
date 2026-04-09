import httpClient from '@/services/httpClient';

export async function getProducts() {
  const { data } = await httpClient.get('/products/');
  return data;
}

export async function getProductBySlug(slug) {
  const { data } = await httpClient.get(`/products/${slug}/`);
  return data;
}
