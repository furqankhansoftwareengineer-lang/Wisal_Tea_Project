# Backend Guide

## Modular Django Apps

The backend is divided into cohesive apps:

- `users`
- `products`
- `orders`
- `payments`
- `reviews`

Each app contains its own:

- `models.py`
- `serializers.py`
- `views.py`
- `services.py`
- `urls.py`

## Thin Views

Views should only:

- validate incoming requests
- call a service layer
- return serialized responses

Business logic such as placing an order or calculating totals should stay in `services.py`.

## API Versioning

All endpoints are grouped under:

```text
/api/v1/
```

That makes future evolution safer without breaking current clients.

## Settings Split

- `config/settings/base.py` contains shared settings
- `config/settings/development.py` contains local development config
- `config/settings/production.py` contains production config

This avoids mixing environment-specific behavior in one file.
