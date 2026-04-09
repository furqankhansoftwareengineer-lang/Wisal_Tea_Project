# Frontend Guide

## Why Redux Toolkit

Redux Toolkit is used instead of Context API because:

- eCommerce state grows quickly: cart, auth, checkout, product filters, async API state
- it gives a clear structure for scaling
- it avoids prop drilling and context overuse
- async workflows stay more predictable

Context API is still fine for small UI concerns like theme or modal state.

## Frontend Folder Strategy

The frontend uses a domain-oriented structure:

- `pages/` for route-level screens
- `features/` for domain logic like cart and products
- `components/` for reusable UI
- `services/` for API communication
- `hooks/` for reusable behavior
- `store/` for global state
- `layouts/` for shared page frames

## Absolute Imports

`vite.config.js` and `jsconfig.json` define the alias:

```js
@ -> ./src
```

That makes imports portable:

```js
import Button from '@/components/ui/Button';
```

instead of:

```js
import Button from '../../../components/ui/Button';
```
