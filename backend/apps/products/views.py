from rest_framework import generics

from .serializers import ProductSerializer
from .services import get_product_by_slug, list_active_products


class ProductListView(generics.ListAPIView):
    serializer_class = ProductSerializer

    def get_queryset(self):
        return list_active_products()


class ProductDetailView(generics.RetrieveAPIView):
    serializer_class = ProductSerializer
    lookup_field = 'slug'

    def get_object(self):
        return get_product_by_slug(self.kwargs['slug'])
