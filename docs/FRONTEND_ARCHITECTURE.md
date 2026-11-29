# Frontend architecture

## Current evidence

The selected Windows workspace contains no application code, Git checkout, package manifest, Expo config, routes, dependency lockfile or old frontend tracker. Targeted checks of common user project folders did not locate the referenced Expo checkout. Spring source was found under IdeaProjects/Country_Chicken/CountryChicken and audited read-only. Existing frontend framework versions, route names, screens, package choices, state, duplication and auth behavior require a checkout.

## Proposed structure

| Boundary | Responsibility |
|---|---|
| app/ | Expo Router, shared startup/layout providers, auth/customer groups and protected admin segment |
| src/features/ | Auth, catalog, cart, checkout, account, loyalty and admin domains, each with UI, hooks, schemas and API adapters as needed |
| src/shared/ui/ | Portable visual primitives, form controls, feedback, navigation and data display |
| src/shared/theme/ | Design tokens, typography, spacing and responsive styles |
| src/shared/api/ | Axios instance, DTO parsers, envelope/error normalization, controlled retry and session bridge |
| src/shared/platform/ | Native/browser storage, links, notifications, sharing, file selection and payments where necessary |

Keep a single Expo and React Native Web application. Confirm the installed Expo SDK, compatible React Native dependencies and actual route conventions before adjusting tooling. Feature screens orchestrate forms and server state. TanStack Query owns API reads and invalidation. Zustand holds transient UI or draft state. React Hook Form plus Zod owns forms; backend validation remains authoritative. Prefer whichever existing styling system is coherent and Expo-compatible after review.

Bootstrap restores or clears the session before protected routes resolve. A central transport coordinates one refresh across concurrent failures, updates the rotated token atomically and clears protected state on session loss. Platform storage is an adapter. Review current browser token storage before settling its replacement or retention. Do not assume the backend can issue HttpOnly cookies. Resolve admin/action access from the authority endpoint and keep server enforcement authoritative.

Public browse, account, checkout and operations modules share primitives. A browser data table and native list may have platform-specific renderers over shared row data and actions. Payments use platform adapters over one server-driven order state. Changes to product stock, order totals and discounts render from the API response or refetch.

## Implemented feature structure

The root route in app/index.tsx exports src/features/home/HomeScreen.tsx. Keep route entry points in app/ and place screen implementation alongside its feature.
