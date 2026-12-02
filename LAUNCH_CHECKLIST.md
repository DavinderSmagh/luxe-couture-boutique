# Launch Readiness Checklist

Known pending work identified during the repository review on 2026-12-02. This is a working checklist, not a claim that every deployment setting has been inspected.

## P0 — Resolve before public launch

- [ ] **Choose and align the frontend deployment target.** The deployment guide describes Vercel, while [the frontend workflow](./.github/workflows/deploy-frontend.yml) deploys to GitHub Pages and [Vite config](./frontend/vite.config.js) uses a GitHub Pages base path. Update the guide, workflow, and base path to match the chosen host.
- [ ] **Configure the production API URL.** The frontend defaults API requests to `http://localhost:5000` in [API config](./frontend/src/config/api.js), and the deployment workflow does not provide `VITE_API_URL`. Ensure every API caller uses the production URL at build time, including auth and newsletter requests. Verify the deployed site makes no requests to localhost.
- [ ] **Require a real JWT secret.** [The auth controller](./backend/controllers/userController.js) and [auth middleware](./backend/middleware/authMiddleware.js) fall back to `fallback_secret`. Remove the fallback and fail startup when `JWT_SECRET` is missing. Add the variable to [the environment example](./backend/.env.example) and deployment instructions, and set it in the production secret manager.
- [ ] **Secure order creation and order lookup.** [Order routes](./backend/routes/orderRoutes.js) currently allow public order creation and public lookup by ID. Decide whether guest checkout is supported, then ensure only the appropriate customer or staff can access order details.
- [ ] **Calculate order values on the server.** [The order controller](./backend/controllers/orderController.js) saves prices and totals received from the client. Load current product prices and validate quantities, stock, shipping, tax, and totals server-side before accepting an order.
- [ ] **Restrict production CORS origins.** [The Express server](./backend/server.js) currently enables unrestricted CORS. Allow only the deployed storefront origin(s) in production.

## P1 — Confirm product scope and release coverage

- [ ] **Confirm payment scope.** Checkout currently hard-codes Cash on Delivery in [PlaceOrder](./frontend/src/pages/PlaceOrder.jsx). If launch is COD-only, state that clearly in the UI and customer-facing policies; otherwise integrate and test a payment provider before launch.
- [ ] **Decide whether cart and address data must follow an account.** The frontend cart and saved shipping address are stored in browser `localStorage` ([CartContext](./frontend/src/context/CartContext.jsx)). The backend has cart endpoints, but the frontend checkout flow uses local state/storage. Connect these to customer accounts if cross-device persistence is required.
- [ ] **Add automated tests and CI checks.** Neither package currently defines a test script. Add coverage for registration/login, product loading, cart operations, address persistence, order validation, and checkout; run the checks before deployment.
- [ ] **Resolve existing frontend lint failures.** The repository-wide `npm run lint` check reports existing errors across frontend components and pages. Fix them and require lint to pass in CI.
- [ ] **Verify production operations.** Confirm the production MongoDB URI and network access, database backups, HTTPS, logs/alerts, and a health check. Test a real end-to-end order in the production-like environment before announcing launch.

## P2 — Documentation and polish

- [ ] **Bring setup docs in sync with the app.** [README](./README.md) has incomplete setup/license content and endpoint descriptions that do not match current route access. Update it after deciding the deployment target and payment scope.
- [ ] **Update deployment instructions.** [DEPLOYMENT.md](./DEPLOYMENT.md) includes a direct API URL edit in `Products.jsx`; the app now uses shared API configuration in several places. Replace the stale instruction with the selected host's environment-variable setup.
- [ ] **Review the production bundle-size warning.** The Vite build succeeds, but reports a JavaScript chunk over 500 kB. Consider code splitting and verify load performance on mobile.

## Current verification notes

- Frontend production build: passed during review; Vite reports a large-chunk warning.
- Targeted checkout lint: passed during review.
- Repository-wide frontend lint: failed with existing errors during review.
- Automated test scripts: none defined in the frontend or backend package scripts.
