## Repository snapshot

- Angular 20 application (non-standalone components) with Firebase (Realtime DB + Auth) integration.
- Build/test: `npm start` (dev server / `ng serve`), `npm run build` (production), `npm test` (Karma/Jasmine).
- Hosting target: Firebase Hosting (see `firebase.json` -> `public: dist/healtheat/browser`).

## Big picture — what this app is

- Single-page Angular app bootstrapped from `src/main.ts` -> `AppModule` (`src/app/app-module.ts`).
- UI: Bootstrap 4 + ng-bootstrap; some legacy jQuery is included (`angular.json` scripts).
- Firebase integration via `@angular/fire`:
  - App initialization: `provideFirebaseApp(() => initializeApp(environment.firebase))` (in `AppModule`).
  - Auth: `provideAuth` + `Auth` service uses Google sign-in (see `src/app/auth.ts`).
  - Realtime DB: `provideDatabase` and services use `ref`, `push`, `update`, `objectVal` (see `src/app/userService.ts` & `src/app/shopping-cart.ts`).

## Key files to inspect first (quick links)

- `src/main.ts` — app bootstrap.
- `src/app/app-module.ts` — declarations, RouterModule.forRoot([...]) (routes are declared here, not in AppRoutingModule).
- `src/app/app.ts` — root component; listens to `auth.user$` and saves users.
- `src/app/auth.ts` — Firebase Auth wrapper: `login()` uses `signInWithPopup`, `appUser$` maps Firebase user -> `AppUser`.
- `src/app/userService.ts` — writes/reads `/user/{uid}` in Realtime DB.
- `src/app/shopping-cart.ts` — cart flows: creates `/shopping-carts` entries, uses `localStorage.cartId`, and stores items under `/shopping-carts/{cartId}/items/{productId}`.
- `firebase.json` — hosting config (dist path used for `firebase deploy`).
- `package.json` & `angular.json` — npm scripts and build/serve/test configuration.

## Patterns and conventions specific to this repo

- Components are declared in `AppModule` (not using Angular standalone components). When adding a component, register it in `app-module.ts` and add routes in the RouterModule.forRoot in that file.
- Route guards: `AuthGuard` and `AdminAuthGuard` are applied in route defs in `app-module.ts`. Check `Auth.appUser$` when debugging permission flows.
- Persistence: `localStorage` is used for two keys the code relies on:
  - `cartId` — shopping cart id created in Realtime DB (see `ShoppingCart.getOrCreateCartId`).
  - `returnUrl` — used during login redirect flow (see `App` and `Auth.login`).
- Firebase data layout (observable convention):
  - Users: `/user/{uid}`
  - Shopping carts: `/shopping-carts/{cartId}/items/{productId}`
  Use `objectVal<T>(ref)` and RxJS observables where present.
- Services: many are provided at root via `@Injectable({providedIn: 'root'})`, but still listed in `AppModule.providers`; inspect `app-module.ts` for global providers.

## Developer workflows (concrete commands)

- Start dev server (hot reload):

  npm start

- Build production bundle (writes `dist/healtheat/browser`):

  npm run build

- Run unit tests (Karma/Jasmine):

  npm test

- Deploy to Firebase Hosting (not scripted; requires Firebase CLI login & project setup):

  # login & select project (one-time):
  npx firebase login; npx firebase use --add

  # build then deploy:
  npm run build; npx firebase deploy --only hosting

Note: `firebase-tools` is already a dependency; local `npx` usage avoids global installs.

## Things an AI agent should check first when editing code

- Always open `src/app/app-module.ts` first — it contains routing and central providers that affect behavior across the app.
- When modifying auth/user logic, inspect `src/app/auth.ts` and `src/app/userService.ts` together; auth user observable is transformed into an `AppUser` and persisted under `/user/{uid}`.
- For changes that touch shopping cart behavior, search for `cartId` and `/shopping-carts` to find all consumers; key logic is in `src/app/shopping-cart.ts` and `src/app/shopping-cart/shopping-cart.ts` component.
- Templates live next to components (`*.html`/`*.css`); tests live alongside (`*.spec.ts`). Use the existing spec files as a style guide.

## Common pitfalls / gotchas

- Routes are declared in `AppModule` — adding routes to `AppRoutingModule` (which is empty) will not affect the app unless you move the RouterModule config. Prefer editing `AppModule`'s RouterModule.forRoot([...]) for consistency.
- Firebase environment keys live in `src/environments/environment.ts` and `environment.prod.ts` — ensure correct project keys before deploying.
- The project includes jQuery in `angular.json`. Avoid introducing DOM-manipulating code that conflicts with Angular's change detection unless absolutely necessary.

## If you need to run tests or builds in CI

- Use the npm scripts in `package.json` (start/build/test). For CI builds, run `npm ci` then `npm run build` and point Firebase deploy to the built folder.

---
If you'd like, I can (a) merge different wording, (b) add short examples of editing a route or adding a Firebase-backed service, or (c) create a small checklist for PR reviewers. What would you like next?
