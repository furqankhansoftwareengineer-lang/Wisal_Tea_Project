from rest_framework import permissions, response, views

from .serializers import UserSerializer
from .services import get_user_profile


class ProfileView(views.APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        user = get_user_profile(request.user.id)
        return response.Response(UserSerializer(user).data)
