from django.shortcuts import get_object_or_404

from .models import Product


def list_active_products():
    return Product.objects.select_related('category').filter(is_active=True)


def get_product_by_slug(slug):
    return get_object_or_404(Product.objects.select_related('category'), slug=slug, is_active=True)
