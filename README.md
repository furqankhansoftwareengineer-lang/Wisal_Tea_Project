# Wisal Tea

Scalable, SEO-aware eCommerce starter structure for a tea brand using:

- Frontend: React + Vite
- Backend: Django + Django REST Framework
- Database: MySQL

This repository is organized to keep modules loosely coupled, highly cohesive, and easy to understand.

## Structure

```text
Wisal_Tea_Project/
├── docs/
├── frontend/
└── backend/
```

## Key Decisions

- Frontend and backend are fully separated and communicate only through REST APIs.
- Frontend uses absolute imports through `@` aliases to avoid fragile relative paths.
- Backend business logic lives in `services/`, not in views.
- Environment variables are used for URLs, secrets, and deployment-specific settings.
- API URLs are versioned under `/api/v1/`.
- Redux Toolkit is used for predictable, scalable state management.

## Learning Path

If you want to understand how this project is built, read these in order:

1. [Architecture Overview](./docs/architecture-overview.md)
2. [Frontend Guide](./docs/frontend-guide.md)
3. [Backend Guide](./docs/backend-guide.md)
4. [Database Design](./docs/database-design.md)

## Environment Files

- Frontend template: `frontend/.env.example`
- Backend template: `backend/.env.example`

## Notes On SEO

This frontend is built as a Vite SPA. That gives fast development and deployment, but SPAs have SEO limitations for content that depends on JavaScript execution. See [Architecture Overview](./docs/architecture-overview.md) for optional improvements like pre-rendering or SSR migration.
