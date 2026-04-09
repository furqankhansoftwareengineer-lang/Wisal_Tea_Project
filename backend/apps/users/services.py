from .models import User


def get_user_profile(user_id):
    return User.objects.get(id=user_id)
