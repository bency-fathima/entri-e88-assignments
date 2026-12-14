# Simple Shop — React E-Commerce App

A responsive React shopping app built with Vite, React Router, Axios, and Context API.

## Requirements

- Node.js 18+
- npm

## Run locally

```bash
npm install
cp .env.example .env
npm run dev
```

Open the local URL printed by Vite.

## Backend API

By default, the app uses `https://fakestoreapi.com` and requests:

- `GET /products`
- `GET /products/:id`

To use your own backend, create `.env` and set:

```env
VITE_API_BASE_URL=https://your-api.example.com
```

The app expects product objects with `id`, `title`, `price`, `description`,
`category`, and `image` fields. If your backend uses a different response shape,
adapt `src/services/api.js`.

## Build check

```bash
npm run build
npm run preview
```

## Deploy to Netlify

1. Push this project to a GitHub repository.
2. In Netlify, choose **Add new site → Import an existing project**.
3. Select the repository.
4. Build command: `npm run build`
5. Publish directory: `dist`
6. If using a custom API, add `VITE_API_BASE_URL` under **Site configuration → Environment variables**.
7. Deploy. The included `netlify.toml` also configures the SPA fallback so dynamic routes work after refresh.

Netlify will generate the live URL after deployment. Replace this README's deployment note
with that URL once the site is published.

## Assessment checklist

- React Router routes: `/`, `/products`, `/products/:id`, `/cart`, `/contact`
- Context API cart state: add, remove, and quantity updates
- Axios + `useEffect` with loading and friendly error states
- Reusable `Navbar`, `ProductCard`, `ProductGrid`, `CartItem`, and `CategoryFilter`
- Responsive layout and Netlify SPA configuration
