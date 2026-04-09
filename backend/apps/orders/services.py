from decimal import Decimal

from django.db import transaction

from apps.products.models import Product

from .models import Order, OrderItem


@transaction.atomic
def create_order(*, user, items):
    order = Order.objects.create(user=user)
    subtotal = Decimal('0.00')

    for item in items:
        product = Product.objects.select_for_update().get(id=item['product_id'], is_active=True)
        quantity = int(item['quantity'])
        line_total = product.price * quantity
        subtotal += line_total

        OrderItem.objects.create(
            order=order,
            product=product,
            quantity=quantity,
            unit_price=product.price,
            line_total=line_total,
        )

    order.subtotal = subtotal
    order.total = subtotal
    order.save(update_fields=['subtotal', 'total'])
    return order
