from .models import Review


def list_product_reviews(product_id):
    return Review.objects.filter(product_id=product_id).select_related('user', 'product')
