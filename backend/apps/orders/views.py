from rest_framework import permissions, response, status, views

from .serializers import OrderSerializer
from .services import create_order


class OrderCreateView(views.APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        order = create_order(user=request.user, items=request.data.get('items', []))
        return response.Response(OrderSerializer(order).data, status=status.HTTP_201_CREATED)
