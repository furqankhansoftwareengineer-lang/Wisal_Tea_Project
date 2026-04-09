# Architecture Overview

## 1. High-Level Design

This project follows a loosely coupled, API-driven architecture:

- `frontend/` renders the UI and never touches the database directly.
- `backend/` exposes REST endpoints and owns business rules.
- `database/` is accessed only by the backend.

```text
React App -> API Service Layer -> Django REST API -> Service Layer -> Models -> MySQL
```

## 2. Why This Is Loosely Coupled

- Frontend pages do not know how data is stored.
- Frontend components use service functions instead of calling `fetch` everywhere.
- Django views stay thin and delegate business work to services.
- Apps like `orders` and `products` communicate through stable domain interfaces and foreign keys, not direct UI assumptions.

## 3. Clean Architecture Mapping

- Presentation: React pages/components, DRF views/serializers
- Application: frontend services/hooks/store, backend services
- Domain: models and business rules
- Infrastructure: Vite config, Django settings, MySQL, JWT, environment files

## 4. Path Consistency

To keep the project portable across machines:

- No hardcoded machine-specific file paths
- Frontend API base URL comes from environment variables
- Backend settings are split into `base`, `development`, and `production`
- Frontend imports use aliases like `@/components/...`

## 5. SEO Strategy

Current implementation supports:

- semantic HTML
- clean route organization
- page-level meta tags using `react-helmet-async`

Limitations of Vite SPA SEO:

- Search engines may not fully index content that depends on client-side rendering
- Social previews can be limited if meta tags depend on runtime rendering

Optional enhancements:

- pre-render selected pages using a prerender tool
- move to SSR later with a framework like Next.js if SEO becomes critical
- server-side render product/category pages for stronger indexing
