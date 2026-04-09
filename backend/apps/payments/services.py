from .models import Payment


def initialize_payment(*, order, provider):
    return Payment.objects.create(order=order, provider=provider)
