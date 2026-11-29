# Country Chicken development roadmap

29 phases from audit through deployment. Individual rows are the approval unit. Dependencies below are minimum entry criteria. Tasks whose scopes share a route also depend on its relevant contract and reusable component. Feature risks and integration blocks are tracked in PROJECT_PROGRESS.md and API_INTEGRATION.md. See SCREEN_INVENTORY.md for route mapping.

Milestones are approved visual design (2), validated browse-to-order path (15), authorized operator workflows (26), platform acceptance (27) and signed release readiness (28).

## Phase 0 — Existing project audit and redesign planning

| Chunk | Scope | Entry dependency | Acceptance |
|---|---|---|---|
| FE-AUDIT-001 | Inspect existing repository and documentation | Source inputs in initial review | Locate the existing Expo checkout and read its routing, dependency and progress files before proposing changes. |
| FE-AUDIT-002 | Review Expo configuration and dependencies | FE-AUDIT-001 | Record evidence for review expo configuration and dependencies and classify any failed or untested case. |
| FE-AUDIT-003 | Review architecture and routing | FE-AUDIT-001 | Record evidence for review architecture and routing and classify any failed or untested case. |
| FE-AUDIT-004 | Audit existing UI and reusable components | FE-AUDIT-001 | Record evidence for audit existing ui and reusable components and classify any failed or untested case. |
| FE-AUDIT-005 | Audit existing authentication implementation | FE-AUDIT-001 | Record evidence for audit existing authentication implementation and classify any failed or untested case. |
| FE-AUDIT-006 | Inspect backend modules and API contracts | Source inputs in initial review | Match Bruno operation pairs against Spring controller mappings and flag access and DTO gaps. |
| FE-AUDIT-007 | Identify technical debt and missing functionality | FE-AUDIT-001 | Deliver identify technical debt and missing functionality with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-AUDIT-008 | Produce complete UI redesign proposal | Source inputs in initial review | Deliver produce complete ui redesign proposal with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-AUDIT-009 | Define complete screen inventory | Source inputs in initial review | Deliver define complete screen inventory with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-AUDIT-010 | Generate complete roadmap and progress tracker | Source inputs in initial review | Deliver generate complete roadmap and progress tracker with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |

## Phase 1 — Project foundation

| Chunk | Scope | Entry dependency | Acceptance |
|---|---|---|---|
| FE-SETUP-001 | Verify existing Expo project | FE-AUDIT-001 | Deliver verify existing expo project with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-SETUP-002 | Review and configure dependencies | FE-AUDIT-001 | Record evidence for review and configure dependencies and classify any failed or untested case. |
| FE-SETUP-003 | Establish feature-based folder structure | FE-AUDIT-001 | Deliver establish feature-based folder structure with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-SETUP-004 | Configure TypeScript and path aliases | FE-AUDIT-001 | Deliver configure typescript and path aliases with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-SETUP-005 | Configure Expo Router | FE-AUDIT-001 | Deliver configure expo router with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-SETUP-006 | Configure environments and Git | FE-AUDIT-001 | Deliver configure environments and git with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-SETUP-007 | Verify platform compatibility | FE-AUDIT-001 | Deliver verify platform compatibility with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-SETUP-008 | Configure linting and formatting | FE-AUDIT-001 | Deliver configure linting and formatting with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-SETUP-009 | Configure testing infrastructure | FE-AUDIT-001 | Record evidence for configure testing infrastructure and classify any failed or untested case. |
| FE-SETUP-010 | Configure application providers | FE-AUDIT-001 | Deliver configure application providers with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |

## Phase 2 — Brand identity and design system

| Chunk | Scope | Entry dependency | Acceptance |
|---|---|---|---|
| FE-DESIGN-001 | Define brand identity and visual direction | FE-DESIGN-014 (implementation only) | Deliver define brand identity and visual direction with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-DESIGN-002 | Define color and semantic tokens | FE-DESIGN-014 (implementation only) | Deliver define color and semantic tokens with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-DESIGN-003 | Define typography system | FE-DESIGN-014 (implementation only) | Deliver define typography system with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-DESIGN-004 | Define spacing and layout tokens | FE-DESIGN-014 (implementation only) | Deliver define spacing and layout tokens with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-DESIGN-005 | Define responsive breakpoints | FE-DESIGN-014 (implementation only) | Deliver define responsive breakpoints with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-DESIGN-006 | Define elevation, borders and radii | FE-DESIGN-014 (implementation only) | Deliver define elevation, borders and radii with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-DESIGN-007 | Define iconography | FE-DESIGN-014 (implementation only) | Deliver define iconography with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-DESIGN-008 | Define imagery and product photography standards | FE-DESIGN-014 (implementation only) | Deliver define imagery and product photography standards with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-DESIGN-009 | Define interaction and animation standards | FE-DESIGN-014 (implementation only) | Deliver define interaction and animation standards with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-DESIGN-010 | Define accessibility standards | FE-DESIGN-014 (implementation only) | Deliver define accessibility standards with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-DESIGN-011 | Create customer design specifications | FE-DESIGN-014 (implementation only) | Deliver create customer design specifications with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-DESIGN-012 | Create administration design specifications | FE-DESIGN-014 (implementation only) | Deliver create administration design specifications with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-DESIGN-013 | Produce representative screen compositions | FE-DESIGN-014 (implementation only) | Deliver produce representative screen compositions with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-DESIGN-014 | Review and approve visual direction | FE-DESIGN-014 (implementation only) | Record evidence for review and approve visual direction and classify any failed or untested case. |

## Phase 3 — Reusable component library

| Chunk | Scope | Entry dependency | Acceptance |
|---|---|---|---|
| FE-UI-001 | Layout primitives | FE-DESIGN-014, FE-SETUP-001 | Deliver layout primitives with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-UI-002 | Typography components | FE-DESIGN-014, FE-SETUP-001 | Deliver typography components with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-UI-003 | Button and action components | FE-DESIGN-014, FE-SETUP-001 | Deliver button and action components with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-UI-004 | Text and password inputs | FE-DESIGN-014, FE-SETUP-001 | Deliver text and password inputs with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-UI-005 | Search and numeric inputs | FE-DESIGN-014, FE-SETUP-001 | Deliver search and numeric inputs with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-UI-006 | Select and multi-select components | FE-DESIGN-014, FE-SETUP-001 | Deliver select and multi-select components with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-UI-007 | Checkbox, radio and switch components | FE-DESIGN-014, FE-SETUP-001 | Deliver checkbox, radio and switch components with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-UI-008 | Date and date-range components | FE-DESIGN-014, FE-SETUP-001 | Deliver date and date-range components with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-UI-009 | Form wrappers and validation messages | FE-DESIGN-014, FE-SETUP-001 | Deliver form wrappers and validation messages with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-UI-010 | Cards, surfaces and dividers | FE-DESIGN-014, FE-SETUP-001 | Deliver cards, surfaces and dividers with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-UI-011 | Badges and status indicators | FE-DESIGN-014, FE-SETUP-001 | Deliver badges and status indicators with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-UI-012 | Loading and skeleton components | FE-DESIGN-014, FE-SETUP-001 | Deliver loading and skeleton components with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-UI-013 | Empty, error and offline states | FE-DESIGN-014, FE-SETUP-001 | Deliver empty, error and offline states with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-UI-014 | Toast and alert system | FE-DESIGN-014, FE-SETUP-001 | Deliver toast and alert system with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-UI-015 | Dialog and confirmation components | FE-DESIGN-014, FE-SETUP-001 | Deliver dialog and confirmation components with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-UI-016 | Bottom sheets and drawers | FE-DESIGN-014, FE-SETUP-001 | Deliver bottom sheets and drawers with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-UI-017 | Dropdowns, popovers and tooltips | FE-DESIGN-014, FE-SETUP-001 | Deliver dropdowns, popovers and tooltips with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-UI-018 | Tabs, breadcrumbs and steppers | FE-DESIGN-014, FE-SETUP-001 | Deliver tabs, breadcrumbs and steppers with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-UI-019 | Pagination components | FE-DESIGN-014, FE-SETUP-001 | Deliver pagination components with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-UI-020 | Image and file upload components | FE-DESIGN-014, FE-SETUP-001 | Deliver image and file upload components with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-UI-021 | Responsive data table | FE-DESIGN-014, FE-SETUP-001 | Deliver responsive data table with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-UI-022 | Table filters and bulk actions | FE-DESIGN-014, FE-SETUP-001 | Deliver table filters and bulk actions with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-UI-023 | Metric and chart components | FE-DESIGN-014, FE-SETUP-001 | Deliver metric and chart components with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-UI-024 | Development component showcase | FE-DESIGN-014, FE-SETUP-001 | Deliver development component showcase with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-UI-025 | Component accessibility and visual verification | FE-DESIGN-014, FE-SETUP-001, relevant FE-UI chunks | Record evidence for component accessibility and visual verification and classify any failed or untested case. |

## Phase 4 — API and application infrastructure

| Chunk | Scope | Entry dependency | Acceptance |
|---|---|---|---|
| FE-CORE-001 | Environment configuration | FE-SETUP-001 | Deliver environment configuration with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-CORE-002 | Axios API client | FE-SETUP-001 | Map source inputs, successful DTO and failure states for axios api client; exercise the documented route in staging. |
| FE-CORE-003 | Request and response handling | FE-SETUP-001 | Deliver request and response handling with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-CORE-004 | Error normalization | FE-SETUP-001 | Deliver error normalization with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-CORE-005 | TanStack Query configuration | FE-SETUP-001 | Deliver tanstack query configuration with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-CORE-006 | Zustand configuration | FE-SETUP-001 | Deliver zustand configuration with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-CORE-007 | Platform storage adapters | FE-SETUP-001 | Deliver platform storage adapters with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-CORE-008 | Network connectivity handling | FE-SETUP-001 | Deliver network connectivity handling with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-CORE-009 | Logging and diagnostics | FE-SETUP-001 | Deliver logging and diagnostics with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-CORE-010 | API contract and shared type definitions | FE-SETUP-001 | Map source inputs, successful DTO and failure states for api contract and shared type definitions; exercise the documented route in staging. |
| FE-CORE-011 | Verify browser API connectivity and deployment origin | FE-SETUP-001 | Verify browser preflight or an approved same-origin route on a running environment. |

## Phase 5 — Authentication and authorization

| Chunk | Scope | Entry dependency | Acceptance |
|---|---|---|---|
| FE-AUTH-001 | Audit and preserve existing authentication logic | FE-AUTH-001, FE-CORE-003 | Record existing login, register, verification, recovery, refresh and logout behavior and reusable code before UI edits. |
| FE-AUTH-002 | Authentication API contracts | FE-AUTH-001, FE-CORE-003 | Map source inputs, successful DTO and failure states for authentication api contracts; exercise the documented route in staging. |
| FE-AUTH-003 | Session and token management | FE-AUTH-001, FE-CORE-003 | Deliver session and token management with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-AUTH-004 | Refresh token integration | FE-AUTH-001, FE-CORE-003, relevant FE-AUTH chunks | Concurrent 401s share one refresh; retry eligible requests once; failed refresh clears session and protected caches. |
| FE-AUTH-005 | Premium login screen redesign | FE-AUTH-001, FE-CORE-003 | Keep existing session actions; verify labeled inputs, password visibility, pending submit, failure and keyboard behavior. |
| FE-AUTH-006 | Premium registration screen redesign | FE-AUTH-001, FE-CORE-003 | Deliver premium registration screen redesign with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-AUTH-007 | Forgot-password flow | FE-AUTH-001, FE-CORE-003 | Deliver forgot-password flow with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-AUTH-008 | Reset-password flow | FE-AUTH-001, FE-CORE-003 | Deliver reset-password flow with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-AUTH-009 | Account verification | FE-AUTH-001, FE-CORE-003, relevant FE-AUTH chunks | Record evidence for account verification and classify any failed or untested case. |
| FE-AUTH-010 | Logout and session expiration | FE-AUTH-001, FE-CORE-003 | Deliver logout and session expiration with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-AUTH-011 | Protected route implementation | FE-AUTH-001, FE-CORE-003 | Deliver protected route implementation with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-AUTH-012 | Dynamic permission resolution | FE-AUTH-001, FE-CORE-003 | Load runtime permissions from /users/me/authorities and test both direct routes and control visibility. |
| FE-AUTH-013 | Permission-aware components | FE-AUTH-001, FE-CORE-003 | Deliver permission-aware components with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-AUTH-014 | Unauthorized and forbidden screens | FE-AUTH-001, FE-CORE-003 | Deliver unauthorized and forbidden screens with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-AUTH-015 | Authentication and authorization testing | FE-AUTH-001, FE-CORE-003, relevant FE-AUTH chunks | Record evidence for authentication and authorization testing and classify any failed or untested case. |

## Phase 6 — Customer application shell

| Chunk | Scope | Entry dependency | Acceptance |
|---|---|---|---|
| FE-SHELL-001 | Customer root layout | FE-SETUP-005, FE-UI-001 | Deliver customer root layout with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-SHELL-002 | Desktop header | FE-SETUP-005, FE-UI-001 | Deliver desktop header with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-SHELL-003 | Desktop category navigation | FE-SETUP-005, FE-UI-001 | Deliver desktop category navigation with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-SHELL-004 | Mobile header | FE-SETUP-005, FE-UI-001 | Deliver mobile header with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-SHELL-005 | Mobile bottom navigation | FE-SETUP-005, FE-UI-001 | Deliver mobile bottom navigation with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-SHELL-006 | Delivery location selector | FE-SETUP-005, FE-UI-001 | Deliver delivery location selector with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-SHELL-007 | Customer footer | FE-SETUP-005, FE-UI-001 | Deliver customer footer with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-SHELL-008 | Responsive page containers | FE-SETUP-005, FE-UI-001 | Deliver responsive page containers with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-SHELL-009 | Splash and initialization experience | FE-SETUP-005, FE-UI-001 | Deliver splash and initialization experience with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-SHELL-010 | Navigation and deep-link verification | FE-SETUP-005, FE-UI-001, relevant FE-SHELL chunks | Record evidence for navigation and deep-link verification and classify any failed or untested case. |

## Phase 7 — Customer home page

| Chunk | Scope | Entry dependency | Acceptance |
|---|---|---|---|
| FE-HOME-001 | Home page composition and layout | FE-SHELL-001, FE-CATALOG-001 | Deliver home page composition and layout with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-HOME-002 | Premium hero section | FE-SHELL-001, FE-CATALOG-001 | Deliver premium hero section with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-HOME-003 | Responsive banner or carousel | FE-SHELL-001, FE-CATALOG-001 | Render a curated image hero with accessible controls and reduced motion; render a single frame when only one asset exists. |
| FE-HOME-004 | Category discovery section | FE-SHELL-001, FE-CATALOG-001 | Deliver category discovery section with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-HOME-005 | Featured product section | FE-SHELL-001, FE-CATALOG-001 | Merchandising selection, campaign and brand content inputs required. Confirm access and representative success/error responses before wiring featured product section. |
| FE-HOME-006 | Best-selling product section | FE-SHELL-001, FE-CATALOG-001 | Merchandising selection, campaign and brand content inputs required. Confirm access and representative success/error responses before wiring best-selling product section. |
| FE-HOME-007 | Promotional campaign section | FE-SHELL-001, FE-CATALOG-001 | Merchandising selection, campaign and brand content inputs required. Confirm access and representative success/error responses before wiring promotional campaign section. |
| FE-HOME-008 | Brand and quality information | FE-SHELL-001, FE-CATALOG-001 | Merchandising selection, campaign and brand content inputs required. Confirm access and representative success/error responses before wiring brand and quality information. |
| FE-HOME-009 | Rewards and referral promotion | FE-SHELL-001, FE-CATALOG-001 | Deliver rewards and referral promotion with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-HOME-010 | Recently viewed products | FE-SHELL-001, FE-CATALOG-001 | Deliver recently viewed products with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-HOME-011 | Home page API integration | FE-SHELL-001, FE-CATALOG-001, relevant FE-HOME chunks | Map source inputs, successful DTO and failure states for home page api integration; exercise the documented route in staging. |
| FE-HOME-012 | Home page responsive and visual verification | FE-SHELL-001, FE-CATALOG-001, relevant FE-HOME chunks | Record evidence for home page responsive and visual verification and classify any failed or untested case. |

## Phase 8 — Product discovery and catalogue

| Chunk | Scope | Entry dependency | Acceptance |
|---|---|---|---|
| FE-CATALOG-001 | Category API integration | FE-SHELL-001, FE-CORE-005 | Map source inputs, successful DTO and failure states for category api integration; exercise the documented route in staging. |
| FE-CATALOG-002 | Category browsing screen | FE-SHELL-001, FE-CORE-005 | Deliver category browsing screen with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-CATALOG-003 | Product API integration | FE-SHELL-001, FE-CORE-005, relevant FE-CATALOG chunks | Map source inputs, successful DTO and failure states for product api integration; exercise the documented route in staging. |
| FE-CATALOG-004 | Premium reusable product card | FE-SHELL-001, FE-CORE-005 | Deliver premium reusable product card with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-CATALOG-005 | Responsive product grid | FE-SHELL-001, FE-CORE-005 | Deliver responsive product grid with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-CATALOG-006 | Product listing screen | FE-SHELL-001, FE-CORE-005 | Deliver product listing screen with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-CATALOG-007 | Search input and suggestions | FE-SHELL-001, FE-CORE-005 | Confirm supported filter/suggestion contract or approve a scoped local interaction. Confirm access and representative success/error responses before wiring search input and suggestions. |
| FE-CATALOG-008 | Search results screen | FE-SHELL-001, FE-CORE-005 | Deliver search results screen with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-CATALOG-009 | Product sorting | FE-SHELL-001, FE-CORE-005 | Deliver product sorting with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-CATALOG-010 | Desktop filtering | FE-SHELL-001, FE-CORE-005 | Confirm supported filter/suggestion contract or approve a scoped local interaction. Confirm access and representative success/error responses before wiring desktop filtering. |
| FE-CATALOG-011 | Mobile filter sheet | FE-SHELL-001, FE-CORE-005 | Confirm supported filter/suggestion contract or approve a scoped local interaction. Confirm access and representative success/error responses before wiring mobile filter sheet. |
| FE-CATALOG-012 | Pagination and infinite scrolling | FE-SHELL-001, FE-CORE-005 | Deliver pagination and infinite scrolling with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-CATALOG-013 | Catalogue loading and empty states | FE-SHELL-001, FE-CORE-005 | Deliver catalogue loading and empty states with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-CATALOG-014 | Wishlist integration where supported | FE-SHELL-001, FE-CORE-005, relevant FE-CATALOG chunks | Map source inputs, successful DTO and failure states for wishlist integration where supported; exercise the documented route in staging. |
| FE-CATALOG-015 | Catalogue testing and verification | FE-SHELL-001, FE-CORE-005, relevant FE-CATALOG chunks | Verify search, page reset, result ordering, clear query, loading, error and empty responses. |
| FE-CATALOG-016 | Wishlist screen with removal and product navigation | FE-SHELL-001, FE-CORE-005 | Deliver wishlist screen with removal and product navigation with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |

## Phase 9 — Product details

| Chunk | Scope | Entry dependency | Acceptance |
|---|---|---|---|
| FE-PRODUCT-001 | Product details API integration | FE-CATALOG-003 | Map source inputs, successful DTO and failure states for product details api integration; exercise the documented route in staging. |
| FE-PRODUCT-002 | Product image gallery | FE-CATALOG-003 | Product images or related-product source required. Confirm access and representative success/error responses before wiring product image gallery. |
| FE-PRODUCT-003 | Product information and description | FE-CATALOG-003 | Deliver product information and description with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-PRODUCT-004 | Product pricing component | FE-CATALOG-003 | Deliver product pricing component with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-PRODUCT-005 | Variant and weight selection | FE-CATALOG-003 | Selected active variant drives displayed weight and price; changing variant updates purchase action. |
| FE-PRODUCT-006 | Quantity and availability controls | FE-CATALOG-003 | Deliver quantity and availability controls with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-PRODUCT-007 | Delivery information | FE-CATALOG-003 | Deliver delivery information with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-PRODUCT-008 | Add-to-cart and purchase actions | FE-CATALOG-003 | Deliver add-to-cart and purchase actions with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-PRODUCT-009 | Related product recommendations | FE-CATALOG-003 | Product images or related-product source required. Confirm access and representative success/error responses before wiring related product recommendations. |
| FE-PRODUCT-010 | Responsive product details composition | FE-CATALOG-003 | Deliver responsive product details composition with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-PRODUCT-011 | Product details testing | FE-CATALOG-003, relevant FE-PRODUCT chunks | Record evidence for product details testing and classify any failed or untested case. |
| FE-PRODUCT-012 | Approved reviews and rating summary | FE-CATALOG-003 | Record evidence for approved reviews and rating summary and classify any failed or untested case. |
| FE-PRODUCT-013 | Signed-in review submission | FE-CATALOG-003 | Verify authenticated submit, one-review handling, and pending moderation feedback. |

## Phase 10 — Shopping cart

| Chunk | Scope | Entry dependency | Acceptance |
|---|---|---|---|
| FE-CART-001 | Cart API contracts | FE-CORE-005, FE-AUTH-011 | Map source inputs, successful DTO and failure states for cart api contracts; exercise the documented route in staging. |
| FE-CART-002 | Cart query and mutation hooks | FE-CORE-005, FE-AUTH-011 | Deliver cart query and mutation hooks with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-CART-003 | Add-to-cart integration | FE-CORE-005, FE-AUTH-011, relevant FE-CART chunks | Map source inputs, successful DTO and failure states for add-to-cart integration; exercise the documented route in staging. |
| FE-CART-004 | Reusable cart item | FE-CORE-005, FE-AUTH-011 | Deliver reusable cart item with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-CART-005 | Quantity modification | FE-CORE-005, FE-AUTH-011 | Deliver quantity modification with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-CART-006 | Item removal | FE-CORE-005, FE-AUTH-011 | Deliver item removal with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-CART-007 | Cart summary and pricing | FE-CORE-005, FE-AUTH-011 | Deliver cart summary and pricing with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-CART-008 | Coupon application | FE-CORE-005, FE-AUTH-011 | Retain optional coupon draft through checkout and display server validation on submit. |
| FE-CART-009 | Stock and price-change handling | FE-CORE-005, FE-AUTH-011 | Deliver stock and price-change handling with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-CART-010 | Empty cart experience | FE-CORE-005, FE-AUTH-011 | Deliver empty cart experience with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-CART-011 | Responsive cart screen | FE-CORE-005, FE-AUTH-011 | Deliver responsive cart screen with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-CART-012 | Cart integration testing | FE-CORE-005, FE-AUTH-011, relevant FE-CART chunks | Record evidence for cart integration testing and classify any failed or untested case. |

## Phase 11 — Addresses and delivery

| Chunk | Scope | Entry dependency | Acceptance |
|---|---|---|---|
| FE-ADDRESS-001 | Address API integration | FE-AUTH-011, FE-CORE-005 | Map source inputs, successful DTO and failure states for address api integration; exercise the documented route in staging. |
| FE-ADDRESS-002 | Address card | FE-AUTH-011, FE-CORE-005 | Deliver address card with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-ADDRESS-003 | Address listing | FE-AUTH-011, FE-CORE-005 | Deliver address listing with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-ADDRESS-004 | Add-address form | FE-AUTH-011, FE-CORE-005 | Deliver add-address form with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-ADDRESS-005 | Edit-address form | FE-AUTH-011, FE-CORE-005 | Deliver edit-address form with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-ADDRESS-006 | Default address and deletion | FE-AUTH-011, FE-CORE-005 | Deliver default address and deletion with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-DELIVERY-001 | Delivery availability integration | FE-AUTH-011, FE-CORE-005 | Map source inputs, successful DTO and failure states for delivery availability integration; exercise the documented route in staging. |
| FE-DELIVERY-002 | Delivery method selection | FE-AUTH-011, FE-CORE-005 | Delivery method or slot contract required. Confirm access and representative success/error responses before wiring delivery method selection. |
| FE-DELIVERY-003 | Delivery fees and estimates | FE-AUTH-011, FE-CORE-005 | Deliver delivery fees and estimates with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-DELIVERY-004 | Delivery slot selection | FE-AUTH-011, FE-CORE-005 | Delivery method or slot contract required. Confirm access and representative success/error responses before wiring delivery slot selection. |
| FE-DELIVERY-005 | Address and delivery verification | FE-AUTH-011, FE-CORE-005 | Record evidence for address and delivery verification and classify any failed or untested case. |

## Phase 12 — Customer discounts, rewards and referrals

| Chunk | Scope | Entry dependency | Acceptance |
|---|---|---|---|
| FE-DISCOUNT-001 | Promotion API integration | FE-AUTH-011, FE-CORE-005 | Public promotion/eligibility contract required. Confirm access and representative success/error responses before wiring promotion api integration. |
| FE-DISCOUNT-002 | Available promotions screen | FE-AUTH-011, FE-CORE-005 | Public promotion/eligibility contract required. Confirm access and representative success/error responses before wiring available promotions screen. |
| FE-DISCOUNT-003 | Coupon validation and feedback | FE-AUTH-011, FE-CORE-005 | Deliver coupon validation and feedback with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-DISCOUNT-004 | Discount eligibility information | FE-AUTH-011, FE-CORE-005 | Public promotion/eligibility contract required. Confirm access and representative success/error responses before wiring discount eligibility information. |
| FE-REWARDS-001 | Rewards API integration | FE-AUTH-011, FE-CORE-005 | Map source inputs, successful DTO and failure states for rewards api integration; exercise the documented route in staging. |
| FE-REWARDS-002 | Rewards balance dashboard | FE-AUTH-011, FE-CORE-005 | Deliver rewards balance dashboard with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-REWARDS-003 | Reward transaction history | FE-AUTH-011, FE-CORE-005 | Loyalty ledger, expiry or redemption contract required. Confirm access and representative success/error responses before wiring reward transaction history. |
| FE-REWARDS-004 | Expiry and redemption information | FE-AUTH-011, FE-CORE-005 | Loyalty ledger, expiry or redemption contract required. Confirm access and representative success/error responses before wiring expiry and redemption information. |
| FE-REWARDS-005 | Checkout reward redemption | FE-AUTH-011, FE-CORE-005 | Loyalty ledger, expiry or redemption contract required. Confirm access and representative success/error responses before wiring checkout reward redemption. |
| FE-REFERRAL-001 | Referral API integration | FE-AUTH-011, FE-CORE-005 | Map source inputs, successful DTO and failure states for referral api integration; exercise the documented route in staging. |
| FE-REFERRAL-002 | Referral dashboard | FE-AUTH-011, FE-CORE-005 | Deliver referral dashboard with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-REFERRAL-003 | Referral code and sharing | FE-AUTH-011, FE-CORE-005 | Deliver referral code and sharing with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-REFERRAL-004 | Referral history and status | FE-AUTH-011, FE-CORE-005 | Referral history contract required. Confirm access and representative success/error responses before wiring referral history and status. |
| FE-REFERRAL-005 | Discount, reward and referral verification | FE-AUTH-011, FE-CORE-005 | Record evidence for discount, reward and referral verification and classify any failed or untested case. |

## Phase 13 — Checkout

| Chunk | Scope | Entry dependency | Acceptance |
|---|---|---|---|
| FE-CHECKOUT-001 | Checkout API contract review | FE-CART-011, FE-ADDRESS-003, FE-DELIVERY-001 | Record evidence for checkout api contract review and classify any failed or untested case. |
| FE-CHECKOUT-002 | Checkout state and validation | FE-CART-011, FE-ADDRESS-003, FE-DELIVERY-001 | Deliver checkout state and validation with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-CHECKOUT-003 | Customer information | FE-CART-011, FE-ADDRESS-003, FE-DELIVERY-001 | Deliver customer information with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-CHECKOUT-004 | Address selection | FE-CART-011, FE-ADDRESS-003, FE-DELIVERY-001 | Deliver address selection with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-CHECKOUT-005 | Delivery selection | FE-CART-011, FE-ADDRESS-003, FE-DELIVERY-001 | Checkout DTO lacks this selection. Confirm access and representative success/error responses before wiring delivery selection. |
| FE-CHECKOUT-006 | Coupon and rewards integration | FE-CART-011, FE-ADDRESS-003, FE-DELIVERY-001 | Map source inputs, successful DTO and failure states for coupon and rewards integration; exercise the documented route in staging. |
| FE-CHECKOUT-007 | Payment method selection | FE-CART-011, FE-ADDRESS-003, FE-DELIVERY-001 | Checkout DTO lacks this selection. Confirm access and representative success/error responses before wiring payment method selection. |
| FE-CHECKOUT-008 | Order review | FE-CART-011, FE-ADDRESS-003, FE-DELIVERY-001 | Record evidence for order review and classify any failed or untested case. |
| FE-CHECKOUT-009 | Order submission | FE-CART-011, FE-ADDRESS-003, FE-DELIVERY-001 | Send addressId and optional couponCode, show server order totals and reconcile uncertain results via order history. |
| FE-CHECKOUT-010 | Duplicate submission protection | FE-CART-011, FE-ADDRESS-003, FE-DELIVERY-001 | Prevent concurrent submits and preserve explicit recovery when a request outcome is unknown. |
| FE-CHECKOUT-011 | Responsive checkout layout | FE-CART-011, FE-ADDRESS-003, FE-DELIVERY-001 | Deliver responsive checkout layout with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-CHECKOUT-012 | Checkout failure and recovery states | FE-CART-011, FE-ADDRESS-003, FE-DELIVERY-001 | Deliver checkout failure and recovery states with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-CHECKOUT-013 | Checkout integration testing | FE-CART-011, FE-ADDRESS-003, FE-DELIVERY-001, relevant FE-CHECKOUT chunks | Record evidence for checkout integration testing and classify any failed or untested case. |

## Phase 14 — Payments

| Chunk | Scope | Entry dependency | Acceptance |
|---|---|---|---|
| FE-PAYMENT-001 | Payment contract and provider review | FE-CHECKOUT-009 | Record evidence for payment contract and provider review and classify any failed or untested case. |
| FE-PAYMENT-002 | Platform payment adapters | FE-CHECKOUT-009 | Deliver platform payment adapters with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-PAYMENT-003 | Online payment initiation | FE-CHECKOUT-009 | Send orderId and stable idempotency key per attempt; pass approved provider configuration through the platform adapter. |
| FE-PAYMENT-004 | Cash-on-delivery flow | FE-CHECKOUT-009 | Confirm provider settlement, verified order status propagation and supported methods. Confirm access and representative success/error responses before wiring cash-on-delivery flow. |
| FE-PAYMENT-005 | Backend payment confirmation | FE-CHECKOUT-009 | Client callback leads to pending UI; show paid only after a trusted server state confirms capture. |
| FE-PAYMENT-006 | Payment pending state | FE-CHECKOUT-009 | Confirm provider settlement, verified order status propagation and supported methods. Confirm access and representative success/error responses before wiring payment pending state. |
| FE-PAYMENT-007 | Payment failure and retry | FE-CHECKOUT-009 | Deliver payment failure and retry with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-PAYMENT-008 | Payment cancellation | FE-CHECKOUT-009 | Deliver payment cancellation with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-PAYMENT-009 | Payment security verification | FE-CHECKOUT-009, relevant FE-PAYMENT chunks | Confirm provider settlement, verified order status propagation and supported methods. Confirm access and representative success/error responses before wiring payment security verification. |
| FE-PAYMENT-010 | Payment integration testing | FE-CHECKOUT-009 | Confirm provider settlement, verified order status propagation and supported methods. Confirm access and representative success/error responses before wiring payment integration testing. |
| FE-PAYMENT-011 | Verify signed provider webhook reaches backend in sandbox | FE-CHECKOUT-009 | A signed sandbox provider callback reaches the handler and updates the owning order; failed signatures are rejected. |

## Phase 15 — Customer orders

| Chunk | Scope | Entry dependency | Acceptance |
|---|---|---|---|
| FE-ORDER-001 | Order API integration | FE-AUTH-011, FE-CORE-005 | Map source inputs, successful DTO and failure states for order api integration; exercise the documented route in staging. |
| FE-ORDER-002 | Order confirmation screen | FE-AUTH-011, FE-CORE-005 | Deliver order confirmation screen with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-ORDER-003 | Order history | FE-AUTH-011, FE-CORE-005 | Deliver order history with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-ORDER-004 | Order card | FE-AUTH-011, FE-CORE-005 | Deliver order card with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-ORDER-005 | Order details | FE-AUTH-011, FE-CORE-005 | Deliver order details with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-ORDER-006 | Order status timeline | FE-AUTH-011, FE-CORE-005 | Deliver order status timeline with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-ORDER-007 | Delivery tracking | FE-AUTH-011, FE-CORE-005 | Deliver delivery tracking with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-ORDER-008 | Invoice access | FE-AUTH-011, FE-CORE-005 | Invoice, return or refund tracking contract required. Confirm access and representative success/error responses before wiring invoice access. |
| FE-ORDER-009 | Order cancellation | FE-AUTH-011, FE-CORE-005 | Only eligible pending orders show cancellation; refresh authoritative order state after confirmation. |
| FE-ORDER-010 | Return requests | FE-AUTH-011, FE-CORE-005 | Invoice, return or refund tracking contract required. Confirm access and representative success/error responses before wiring return requests. |
| FE-ORDER-011 | Refund tracking | FE-AUTH-011, FE-CORE-005 | Invoice, return or refund tracking contract required. Confirm access and representative success/error responses before wiring refund tracking. |
| FE-ORDER-012 | Reorder functionality | FE-AUTH-011, FE-CORE-005 | Deliver reorder functionality with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-ORDER-013 | Order lifecycle testing | FE-AUTH-011, FE-CORE-005, relevant FE-ORDER chunks | Record evidence for order lifecycle testing and classify any failed or untested case. |

## Phase 16 — Customer account

| Chunk | Scope | Entry dependency | Acceptance |
|---|---|---|---|
| FE-ACCOUNT-001 | Customer profile API integration | FE-AUTH-011, FE-ADDRESS-001 | Map source inputs, successful DTO and failure states for customer profile api integration; exercise the documented route in staging. |
| FE-ACCOUNT-002 | Account dashboard | FE-AUTH-011, FE-ADDRESS-001 | Deliver account dashboard with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-ACCOUNT-003 | Personal information | FE-AUTH-011, FE-ADDRESS-001 | Deliver personal information with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-ACCOUNT-004 | Profile editing | FE-AUTH-011, FE-ADDRESS-001 | Deliver profile editing with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-ACCOUNT-005 | Profile image management | FE-AUTH-011, FE-ADDRESS-001 | Profile media, password/settings, preferences or account lifecycle contract required. Confirm access and representative success/error responses before wiring profile image management. |
| FE-ACCOUNT-006 | Password change | FE-AUTH-011, FE-ADDRESS-001 | Profile media, password/settings, preferences or account lifecycle contract required. Confirm access and representative success/error responses before wiring password change. |
| FE-ACCOUNT-007 | Address management integration | FE-AUTH-011, FE-ADDRESS-001 | Map source inputs, successful DTO and failure states for address management integration; exercise the documented route in staging. |
| FE-ACCOUNT-008 | Notification preferences | FE-AUTH-011, FE-ADDRESS-001 | Profile media, password/settings, preferences or account lifecycle contract required. Confirm access and representative success/error responses before wiring notification preferences. |
| FE-ACCOUNT-009 | Account settings | FE-AUTH-011, FE-ADDRESS-001 | Profile media, password/settings, preferences or account lifecycle contract required. Confirm access and representative success/error responses before wiring account settings. |
| FE-ACCOUNT-010 | Account deletion where supported | FE-AUTH-011, FE-ADDRESS-001 | Profile media, password/settings, preferences or account lifecycle contract required. Confirm access and representative success/error responses before wiring account deletion where supported. |
| FE-ACCOUNT-011 | Account functionality testing | FE-AUTH-011, FE-ADDRESS-001 | Record evidence for account functionality testing and classify any failed or untested case. |

## Phase 17 — Notifications and support

| Chunk | Scope | Entry dependency | Acceptance |
|---|---|---|---|
| FE-NOTIFY-001 | Notification API integration | FE-SHELL-001 | Map source inputs, successful DTO and failure states for notification api integration; exercise the documented route in staging. |
| FE-NOTIFY-002 | Notification center | FE-SHELL-001 | Deliver notification center with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-NOTIFY-003 | Notification read and unread states | FE-SHELL-001 | Read-state or push registration/consent contract required. Confirm access and representative success/error responses before wiring notification read and unread states. |
| FE-NOTIFY-004 | Notification deep links | FE-SHELL-001 | Deliver notification deep links with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-NOTIFY-005 | Native push notification integration | FE-SHELL-001, relevant FE-NOTIFY chunks | Read-state or push registration/consent contract required. Confirm access and representative success/error responses before wiring native push notification integration. |
| FE-NOTIFY-006 | Web notification integration where supported | FE-SHELL-001 | Read-state or push registration/consent contract required. Confirm access and representative success/error responses before wiring web notification integration where supported. |
| FE-SUPPORT-001 | Help center | FE-SHELL-001 | Approved content/channel or support API required. Confirm access and representative success/error responses before wiring help center. |
| FE-SUPPORT-002 | Frequently asked questions | FE-SHELL-001 | Approved content/channel or support API required. Confirm access and representative success/error responses before wiring frequently asked questions. |
| FE-SUPPORT-003 | Contact and support forms | FE-SHELL-001 | Approved content/channel or support API required. Confirm access and representative success/error responses before wiring contact and support forms. |
| FE-SUPPORT-004 | Business policies | FE-SHELL-001 | Approved content/channel or support API required. Confirm access and representative success/error responses before wiring business policies. |
| FE-SUPPORT-005 | Notifications and support verification | FE-SHELL-001 | Approved content/channel or support API required. Confirm access and representative success/error responses before wiring notifications and support verification. |

## Phase 18 — Administration foundation

| Chunk | Scope | Entry dependency | Acceptance |
|---|---|---|---|
| FE-ADMIN-001 | Administration root layout | FE-AUTH-012, FE-UI-021 | Deliver administration root layout with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-ADMIN-002 | Desktop sidebar | FE-AUTH-012, FE-UI-021 | Deliver desktop sidebar with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-ADMIN-003 | Administration topbar | FE-AUTH-012, FE-UI-021 | Deliver administration topbar with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-ADMIN-004 | Mobile administration drawer | FE-AUTH-012, FE-UI-021 | Deliver mobile administration drawer with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-ADMIN-005 | Permission-aware navigation | FE-AUTH-012, FE-UI-021 | Deliver permission-aware navigation with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-ADMIN-006 | Administration page templates | FE-AUTH-012, FE-UI-021 | Deliver administration page templates with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-ADMIN-007 | Administration table patterns | FE-AUTH-012, FE-UI-021 | Deliver administration table patterns with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-ADMIN-008 | Administration form patterns | FE-AUTH-012, FE-UI-021 | Deliver administration form patterns with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-ADMIN-009 | Dashboard API integration | FE-AUTH-012, FE-UI-021, relevant FE-ADMIN chunks | Map source inputs, successful DTO and failure states for dashboard api integration; exercise the documented route in staging. |
| FE-ADMIN-010 | Dashboard metric cards | FE-AUTH-012, FE-UI-021 | Exactly four live metric cards map to users, active products, paid orders and delivered orders. |
| FE-ADMIN-011 | Dashboard charts | FE-AUTH-012, FE-UI-021 | Time series or recent activity feed required. Confirm access and representative success/error responses before wiring dashboard charts. |
| FE-ADMIN-012 | Recent activity and alerts | FE-AUTH-012, FE-UI-021 | Time series or recent activity feed required. Confirm access and representative success/error responses before wiring recent activity and alerts. |
| FE-ADMIN-013 | Administration dashboard composition | FE-AUTH-012, FE-UI-021 | Deliver administration dashboard composition with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-ADMIN-014 | Administration responsive verification | FE-AUTH-012, FE-UI-021, relevant FE-ADMIN chunks | Record evidence for administration responsive verification and classify any failed or untested case. |

## Phase 19 — Administration users and RBAC

| Chunk | Scope | Entry dependency | Acceptance |
|---|---|---|---|
| FE-USER-001 | User management API integration | FE-ADMIN-001, FE-AUTH-012 | Map source inputs, successful DTO and failure states for user management api integration; exercise the documented route in staging. |
| FE-USER-002 | User listing and filters | FE-ADMIN-001, FE-AUTH-012 | Admin directory/detail or create/edit contract required. Confirm access and representative success/error responses before wiring user listing and filters. |
| FE-USER-003 | User details | FE-ADMIN-001, FE-AUTH-012 | Admin directory/detail or create/edit contract required. Confirm access and representative success/error responses before wiring user details. |
| FE-USER-004 | User creation and editing | FE-ADMIN-001, FE-AUTH-012 | Admin directory/detail or create/edit contract required. Confirm access and representative success/error responses before wiring user creation and editing. |
| FE-USER-005 | User status management | FE-ADMIN-001, FE-AUTH-012 | Deliver user status management with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-USER-006 | User-role assignments | FE-ADMIN-001, FE-AUTH-012 | Deliver user-role assignments with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-RBAC-001 | Role and permission API integration | FE-ADMIN-001, FE-AUTH-012 | Map source inputs, successful DTO and failure states for role and permission api integration; exercise the documented route in staging. |
| FE-RBAC-002 | Role listing | FE-ADMIN-001, FE-AUTH-012 | Deliver role listing with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-RBAC-003 | Role creation | FE-ADMIN-001, FE-AUTH-012 | Deliver role creation with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-RBAC-004 | Role editing and deletion | FE-ADMIN-001, FE-AUTH-012 | Deliver role editing and deletion with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-RBAC-005 | Permission listing | FE-ADMIN-001, FE-AUTH-012 | Deliver permission listing with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-RBAC-006 | Permission matrix | FE-ADMIN-001, FE-AUTH-012 | Display current permission IDs and replace atomically after confirmation; denied actions surface a 403 state. |
| FE-RBAC-007 | Effective permission inspection | FE-ADMIN-001, FE-AUTH-012 | Arbitrary-user effective authority lookup required. Confirm access and representative success/error responses before wiring effective permission inspection. |
| FE-RBAC-008 | RBAC integration and access testing | FE-ADMIN-001, FE-AUTH-012 | Record evidence for rbac integration and access testing and classify any failed or untested case. |

## Phase 20 — Administration catalogue

| Chunk | Scope | Entry dependency | Acceptance |
|---|---|---|---|
| FE-APRODUCT-001 | Admin product API integration | FE-ADMIN-001, FE-AUTH-012 | Map source inputs, successful DTO and failure states for admin product api integration; exercise the documented route in staging. |
| FE-APRODUCT-002 | Product management table | FE-ADMIN-001, FE-AUTH-012 | Admin product read/list, media, variant management or bulk contract required. Confirm access and representative success/error responses before wiring product management table. |
| FE-APRODUCT-003 | Product creation form | FE-ADMIN-001, FE-AUTH-012 | Deliver product creation form with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-APRODUCT-004 | Product editing | FE-ADMIN-001, FE-AUTH-012 | Deliver product editing with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-APRODUCT-005 | Product details | FE-ADMIN-001, FE-AUTH-012 | Admin product read/list, media, variant management or bulk contract required. Confirm access and representative success/error responses before wiring product details. |
| FE-APRODUCT-006 | Product image management | FE-ADMIN-001, FE-AUTH-012 | Admin product read/list, media, variant management or bulk contract required. Confirm access and representative success/error responses before wiring product image management. |
| FE-APRODUCT-007 | Product variant management | FE-ADMIN-001, FE-AUTH-012 | Admin product read/list, media, variant management or bulk contract required. Confirm access and representative success/error responses before wiring product variant management. |
| FE-APRODUCT-008 | Weight and pricing management | FE-ADMIN-001, FE-AUTH-012 | Admin product read/list, media, variant management or bulk contract required. Confirm access and representative success/error responses before wiring weight and pricing management. |
| FE-APRODUCT-009 | Product status and availability | FE-ADMIN-001, FE-AUTH-012 | Admin product read/list, media, variant management or bulk contract required. Confirm access and representative success/error responses before wiring product status and availability. |
| FE-APRODUCT-010 | Product bulk actions where supported | FE-ADMIN-001, FE-AUTH-012 | Admin product read/list, media, variant management or bulk contract required. Confirm access and representative success/error responses before wiring product bulk actions where supported. |
| FE-ACATEGORY-001 | Category management API integration | FE-ADMIN-001, FE-AUTH-012 | Map source inputs, successful DTO and failure states for category management api integration; exercise the documented route in staging. |
| FE-ACATEGORY-002 | Category listing | FE-ADMIN-001, FE-AUTH-012 | Deliver category listing with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-ACATEGORY-003 | Category creation and editing | FE-ADMIN-001, FE-AUTH-012 | Deliver category creation and editing with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-ACATEGORY-004 | Category hierarchy and ordering | FE-ADMIN-001, FE-AUTH-012 | Ordering and image contracts required; hierarchy and active fields are available. Confirm access and representative success/error responses before wiring category hierarchy and ordering. |
| FE-ACATEGORY-005 | Category image and status management | FE-ADMIN-001, FE-AUTH-012 | Ordering and image contracts required; hierarchy and active fields are available. Confirm access and representative success/error responses before wiring category image and status management. |
| FE-ACATEGORY-006 | Administration catalogue testing | FE-ADMIN-001, FE-AUTH-012 | Record evidence for administration catalogue testing and classify any failed or untested case. |
| FE-APRODUCT-011 | Admin review moderation action by verified review ID | FE-ADMIN-001, FE-AUTH-012 | Record evidence for admin review moderation action by verified review id and classify any failed or untested case. |
| FE-APRODUCT-012 | Admin moderation queue and review detail | FE-ADMIN-001, FE-AUTH-012 | Admin product read/list, media, variant management or bulk contract required. Confirm access and representative success/error responses before wiring admin moderation queue and review detail. |
| FE-APRODUCT-013 | Add product variant by verified product ID | FE-ADMIN-001, FE-AUTH-012 | Create an active/inactive variant with valid SKU, weight and price for a verified product ID. |

## Phase 21 — Administration inventory

| Chunk | Scope | Entry dependency | Acceptance |
|---|---|---|---|
| FE-INVENTORY-001 | Inventory API integration | FE-ADMIN-001, FE-AUTH-012 | Map source inputs, successful DTO and failure states for inventory api integration; exercise the documented route in staging. |
| FE-INVENTORY-002 | Inventory overview | FE-ADMIN-001, FE-AUTH-012 | Inventory-wide list/report contract required. Confirm access and representative success/error responses before wiring inventory overview. |
| FE-INVENTORY-003 | Inventory listing | FE-ADMIN-001, FE-AUTH-012 | Inventory-wide list/report contract required. Confirm access and representative success/error responses before wiring inventory listing. |
| FE-INVENTORY-004 | Stock details and reservations | FE-ADMIN-001, FE-AUTH-012 | Deliver stock details and reservations with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-INVENTORY-005 | Stock adjustment forms | FE-ADMIN-001, FE-AUTH-012 | Deliver stock adjustment forms with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-INVENTORY-006 | Inventory movement history | FE-ADMIN-001, FE-AUTH-012 | Deliver inventory movement history with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-INVENTORY-007 | Low-stock alerts | FE-ADMIN-001, FE-AUTH-012 | Deliver low-stock alerts with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-INVENTORY-008 | Inventory filtering and reporting | FE-ADMIN-001, FE-AUTH-012 | Inventory-wide list/report contract required. Confirm access and representative success/error responses before wiring inventory filtering and reporting. |
| FE-INVENTORY-009 | Inventory management testing | FE-ADMIN-001, FE-AUTH-012 | Record evidence for inventory management testing and classify any failed or untested case. |

## Phase 22 — Administration orders and payments

| Chunk | Scope | Entry dependency | Acceptance |
|---|---|---|---|
| FE-AORDER-001 | Administration order API integration | FE-ADMIN-001, FE-AUTH-012 | Admin order lifecycle or authorized refund workflow required. Confirm access and representative success/error responses before wiring administration order api integration. |
| FE-AORDER-002 | Order management table | FE-ADMIN-001, FE-AUTH-012 | Admin order lifecycle or authorized refund workflow required. Confirm access and representative success/error responses before wiring order management table. |
| FE-AORDER-003 | Order filters and search | FE-ADMIN-001, FE-AUTH-012 | Admin order lifecycle or authorized refund workflow required. Confirm access and representative success/error responses before wiring order filters and search. |
| FE-AORDER-004 | Administrative order details | FE-ADMIN-001, FE-AUTH-012 | Admin order lifecycle or authorized refund workflow required. Confirm access and representative success/error responses before wiring administrative order details. |
| FE-AORDER-005 | Order status management | FE-ADMIN-001, FE-AUTH-012 | Admin order lifecycle or authorized refund workflow required. Confirm access and representative success/error responses before wiring order status management. |
| FE-AORDER-006 | Fulfillment operations | FE-ADMIN-001, FE-AUTH-012 | Admin order lifecycle or authorized refund workflow required. Confirm access and representative success/error responses before wiring fulfillment operations. |
| FE-AORDER-007 | Cancellation management | FE-ADMIN-001, FE-AUTH-012 | Admin order lifecycle or authorized refund workflow required. Confirm access and representative success/error responses before wiring cancellation management. |
| FE-AORDER-008 | Return management | FE-ADMIN-001, FE-AUTH-012 | Admin order lifecycle or authorized refund workflow required. Confirm access and representative success/error responses before wiring return management. |
| FE-AORDER-009 | Refund operations | FE-ADMIN-001, FE-AUTH-012 | Admin order lifecycle or authorized refund workflow required. Confirm access and representative success/error responses before wiring refund operations. |
| FE-APAYMENT-001 | Administration payment API integration | FE-ADMIN-001, FE-AUTH-012 | Admin transactions/reconciliation and safe refund contract required. Confirm access and representative success/error responses before wiring administration payment api integration. |
| FE-APAYMENT-002 | Payment transaction table | FE-ADMIN-001, FE-AUTH-012 | Admin transactions/reconciliation and safe refund contract required. Confirm access and representative success/error responses before wiring payment transaction table. |
| FE-APAYMENT-003 | Transaction details | FE-ADMIN-001, FE-AUTH-012 | Admin transactions/reconciliation and safe refund contract required. Confirm access and representative success/error responses before wiring transaction details. |
| FE-APAYMENT-004 | Failed payment management | FE-ADMIN-001, FE-AUTH-012 | Admin transactions/reconciliation and safe refund contract required. Confirm access and representative success/error responses before wiring failed payment management. |
| FE-APAYMENT-005 | Refund transaction management | FE-ADMIN-001, FE-AUTH-012 | Admin transactions/reconciliation and safe refund contract required. Confirm access and representative success/error responses before wiring refund transaction management. |
| FE-APAYMENT-006 | Payment reconciliation where supported | FE-ADMIN-001, FE-AUTH-012 | Admin transactions/reconciliation and safe refund contract required. Confirm access and representative success/error responses before wiring payment reconciliation where supported. |
| FE-APAYMENT-007 | Administrative order and payment testing | FE-ADMIN-001, FE-AUTH-012 | Admin transactions/reconciliation and safe refund contract required. Confirm access and representative success/error responses before wiring administrative order and payment testing. |

## Phase 23 — Administration shipping

| Chunk | Scope | Entry dependency | Acceptance |
|---|---|---|---|
| FE-SHIPPING-001 | Shipping API integration | FE-ADMIN-001, FE-AUTH-012 | Map source inputs, successful DTO and failure states for shipping api integration; exercise the documented route in staging. |
| FE-SHIPPING-002 | Shipping zone management | FE-ADMIN-001, FE-AUTH-012 | Deliver shipping zone management with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-SHIPPING-003 | Delivery fee configuration | FE-ADMIN-001, FE-AUTH-012 | Deliver delivery fee configuration with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-SHIPPING-004 | Delivery method management | FE-ADMIN-001, FE-AUTH-012 | Method/slot or admin shipment list/detail contract required. Confirm access and representative success/error responses before wiring delivery method management. |
| FE-SHIPPING-005 | Delivery slot management | FE-ADMIN-001, FE-AUTH-012 | Method/slot or admin shipment list/detail contract required. Confirm access and representative success/error responses before wiring delivery slot management. |
| FE-SHIPPING-006 | Shipment management | FE-ADMIN-001, FE-AUTH-012 | Method/slot or admin shipment list/detail contract required. Confirm access and representative success/error responses before wiring shipment management. |
| FE-SHIPPING-007 | Tracking and delivery status | FE-ADMIN-001, FE-AUTH-012 | Deliver tracking and delivery status with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-SHIPPING-008 | Shipping functionality testing | FE-ADMIN-001, FE-AUTH-012, relevant FE-SHIPPING chunks | Record evidence for shipping functionality testing and classify any failed or untested case. |
| FE-SHIPPING-009 | Shipment status transition by verified shipment ID | FE-ADMIN-001, FE-AUTH-012 | Use a known shipment ID, show only confirmed transitions and retain a clear error state. |

## Phase 24 — Administration discounts

| Chunk | Scope | Entry dependency | Acceptance |
|---|---|---|---|
| FE-ADISCOUNT-001 | Discount management API integration | FE-ADMIN-001, FE-AUTH-012 | Map source inputs, successful DTO and failure states for discount management api integration; exercise the documented route in staging. |
| FE-ADISCOUNT-002 | Discount listing | FE-ADMIN-001, FE-AUTH-012 | Deliver discount listing with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-ADISCOUNT-003 | Discount creation form | FE-ADMIN-001, FE-AUTH-012 | Deliver discount creation form with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-ADISCOUNT-004 | Discount editing | FE-ADMIN-001, FE-AUTH-012 | Coupon update, targeting or reporting contract required. Confirm access and representative success/error responses before wiring discount editing. |
| FE-ADISCOUNT-005 | Coupon management | FE-ADMIN-001, FE-AUTH-012 | Deliver coupon management with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-ADISCOUNT-006 | Product and category discount rules | FE-ADMIN-001, FE-AUTH-012 | Coupon update, targeting or reporting contract required. Confirm access and representative success/error responses before wiring product and category discount rules. |
| FE-ADISCOUNT-007 | Cart and first-order discount rules | FE-ADMIN-001, FE-AUTH-012 | Coupon update, targeting or reporting contract required. Confirm access and representative success/error responses before wiring cart and first-order discount rules. |
| FE-ADISCOUNT-008 | Eligibility and usage restrictions | FE-ADMIN-001, FE-AUTH-012 | Deliver eligibility and usage restrictions with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-ADISCOUNT-009 | Validity dates and stacking rules | FE-ADMIN-001, FE-AUTH-012 | Deliver validity dates and stacking rules with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-ADISCOUNT-010 | Discount status and reporting | FE-ADMIN-001, FE-AUTH-012 | Coupon update, targeting or reporting contract required. Confirm access and representative success/error responses before wiring discount status and reporting. |
| FE-ADISCOUNT-011 | Discount management testing | FE-ADMIN-001, FE-AUTH-012 | Record evidence for discount management testing and classify any failed or untested case. |

## Phase 25 — Administration rewards and referrals

| Chunk | Scope | Entry dependency | Acceptance |
|---|---|---|---|
| FE-AREWARD-001 | Rewards administration API integration | FE-ADMIN-001, FE-AUTH-012 | Rewards administration contract required. Confirm access and representative success/error responses before wiring rewards administration api integration. |
| FE-AREWARD-002 | Rewards configuration | FE-ADMIN-001, FE-AUTH-012 | Rewards administration contract required. Confirm access and representative success/error responses before wiring rewards configuration. |
| FE-AREWARD-003 | Earning rules | FE-ADMIN-001, FE-AUTH-012 | Rewards administration contract required. Confirm access and representative success/error responses before wiring earning rules. |
| FE-AREWARD-004 | Redemption and expiry rules | FE-ADMIN-001, FE-AUTH-012 | Rewards administration contract required. Confirm access and representative success/error responses before wiring redemption and expiry rules. |
| FE-AREWARD-005 | Customer reward balances | FE-ADMIN-001, FE-AUTH-012 | Rewards administration contract required. Confirm access and representative success/error responses before wiring customer reward balances. |
| FE-AREWARD-006 | Reward transaction ledger | FE-ADMIN-001, FE-AUTH-012 | Rewards administration contract required. Confirm access and representative success/error responses before wiring reward transaction ledger. |
| FE-AREWARD-007 | Authorized adjustments and reversals | FE-ADMIN-001, FE-AUTH-012 | Rewards administration contract required. Confirm access and representative success/error responses before wiring authorized adjustments and reversals. |
| FE-AREWARD-008 | Rewards reporting | FE-ADMIN-001, FE-AUTH-012 | Rewards administration contract required. Confirm access and representative success/error responses before wiring rewards reporting. |
| FE-AREFERRAL-001 | Referral administration API integration | FE-ADMIN-001, FE-AUTH-012 | Referral administration contract required. Confirm access and representative success/error responses before wiring referral administration api integration. |
| FE-AREFERRAL-002 | Referral program configuration | FE-ADMIN-001, FE-AUTH-012 | Referral administration contract required. Confirm access and representative success/error responses before wiring referral program configuration. |
| FE-AREFERRAL-003 | Referral reward rules | FE-ADMIN-001, FE-AUTH-012 | Referral administration contract required. Confirm access and representative success/error responses before wiring referral reward rules. |
| FE-AREFERRAL-004 | Referral listing and details | FE-ADMIN-001, FE-AUTH-012 | Referral administration contract required. Confirm access and representative success/error responses before wiring referral listing and details. |
| FE-AREFERRAL-005 | Referral status and eligibility | FE-ADMIN-001, FE-AUTH-012 | Referral administration contract required. Confirm access and representative success/error responses before wiring referral status and eligibility. |
| FE-AREFERRAL-006 | Referral reporting | FE-ADMIN-001, FE-AUTH-012 | Referral administration contract required. Confirm access and representative success/error responses before wiring referral reporting. |
| FE-AREFERRAL-007 | Rewards and referral management testing | FE-ADMIN-001, FE-AUTH-012 | Referral administration contract required. Confirm access and representative success/error responses before wiring rewards and referral management testing. |

## Phase 26 — Administration notifications, reports and settings

| Chunk | Scope | Entry dependency | Acceptance |
|---|---|---|---|
| FE-ANOTIFY-001 | Notification management API integration | FE-ADMIN-001, FE-AUTH-012 | Notification administration contract required. Confirm access and representative success/error responses before wiring notification management api integration. |
| FE-ANOTIFY-002 | Notification template management | FE-ADMIN-001, FE-AUTH-012 | Notification administration contract required. Confirm access and representative success/error responses before wiring notification template management. |
| FE-ANOTIFY-003 | Notification history | FE-ADMIN-001, FE-AUTH-012 | Notification administration contract required. Confirm access and representative success/error responses before wiring notification history. |
| FE-ANOTIFY-004 | Notification campaigns | FE-ADMIN-001, FE-AUTH-012 | Notification administration contract required. Confirm access and representative success/error responses before wiring notification campaigns. |
| FE-ANOTIFY-005 | Notification delivery status | FE-ADMIN-001, FE-AUTH-012 | Notification administration contract required. Confirm access and representative success/error responses before wiring notification delivery status. |
| FE-REPORT-001 | Reporting API integration | FE-ADMIN-001, FE-AUTH-012 | Map source inputs, successful DTO and failure states for reporting api integration; exercise the documented route in staging. |
| FE-REPORT-002 | Sales reports | FE-ADMIN-001, FE-AUTH-012 | Detailed reporting, filters or export contract required. Confirm access and representative success/error responses before wiring sales reports. |
| FE-REPORT-003 | Order reports | FE-ADMIN-001, FE-AUTH-012 | Detailed reporting, filters or export contract required. Confirm access and representative success/error responses before wiring order reports. |
| FE-REPORT-004 | Product reports | FE-ADMIN-001, FE-AUTH-012 | Detailed reporting, filters or export contract required. Confirm access and representative success/error responses before wiring product reports. |
| FE-REPORT-005 | Inventory reports | FE-ADMIN-001, FE-AUTH-012 | Detailed reporting, filters or export contract required. Confirm access and representative success/error responses before wiring inventory reports. |
| FE-REPORT-006 | Customer reports | FE-ADMIN-001, FE-AUTH-012 | Detailed reporting, filters or export contract required. Confirm access and representative success/error responses before wiring customer reports. |
| FE-REPORT-007 | Payment reports | FE-ADMIN-001, FE-AUTH-012 | Detailed reporting, filters or export contract required. Confirm access and representative success/error responses before wiring payment reports. |
| FE-REPORT-008 | Discount reports | FE-ADMIN-001, FE-AUTH-012 | Detailed reporting, filters or export contract required. Confirm access and representative success/error responses before wiring discount reports. |
| FE-REPORT-009 | Rewards and referral reports | FE-ADMIN-001, FE-AUTH-012 | Detailed reporting, filters or export contract required. Confirm access and representative success/error responses before wiring rewards and referral reports. |
| FE-REPORT-010 | Report filters and export | FE-ADMIN-001, FE-AUTH-012 | Detailed reporting, filters or export contract required. Confirm access and representative success/error responses before wiring report filters and export. |
| FE-AUDITLOG-001 | Audit API integration | FE-ADMIN-001, FE-AUTH-012 | Audit read API required. Confirm access and representative success/error responses before wiring audit api integration. |
| FE-AUDITLOG-002 | Audit log table | FE-ADMIN-001, FE-AUTH-012 | Audit read API required. Confirm access and representative success/error responses before wiring audit log table. |
| FE-AUDITLOG-003 | Audit log details and filtering | FE-ADMIN-001, FE-AUTH-012 | Audit read API required. Confirm access and representative success/error responses before wiring audit log details and filtering. |
| FE-SETTINGS-001 | Settings API integration | FE-ADMIN-001, FE-AUTH-012 | Settings API required. Confirm access and representative success/error responses before wiring settings api integration. |
| FE-SETTINGS-002 | Business information settings | FE-ADMIN-001, FE-AUTH-012 | Settings API required. Confirm access and representative success/error responses before wiring business information settings. |
| FE-SETTINGS-003 | Store and localization settings | FE-ADMIN-001, FE-AUTH-012 | Settings API required. Confirm access and representative success/error responses before wiring store and localization settings. |
| FE-SETTINGS-004 | Payment and delivery settings | FE-ADMIN-001, FE-AUTH-012 | Settings API required. Confirm access and representative success/error responses before wiring payment and delivery settings. |
| FE-SETTINGS-005 | Notification settings | FE-ADMIN-001, FE-AUTH-012 | Settings API required. Confirm access and representative success/error responses before wiring notification settings. |
| FE-SETTINGS-006 | Feature and policy configuration | FE-ADMIN-001, FE-AUTH-012 | Settings API required. Confirm access and representative success/error responses before wiring feature and policy configuration. |
| FE-SETTINGS-007 | Administrative reporting and settings verification | FE-ADMIN-001, FE-AUTH-012 | Settings API required. Confirm access and representative success/error responses before wiring administrative reporting and settings verification. |

## Phase 27 — Quality assurance and application hardening

| Chunk | Scope | Entry dependency | Acceptance |
|---|---|---|---|
| FE-QA-001 | Complete unit test review | Feature or release candidate under test | Record evidence for complete unit test review and classify any failed or untested case. |
| FE-QA-002 | Component integration testing | Feature or release candidate under test | Record evidence for component integration testing and classify any failed or untested case. |
| FE-QA-003 | API integration testing | Feature or release candidate under test | Record evidence for api integration testing and classify any failed or untested case. |
| FE-QA-004 | Authentication lifecycle testing | Feature or release candidate under test | Record evidence for authentication lifecycle testing and classify any failed or untested case. |
| FE-QA-005 | RBAC testing | Feature or release candidate under test | Record evidence for rbac testing and classify any failed or untested case. |
| FE-QA-006 | Customer purchase journey testing | Feature or release candidate under test | Record evidence for customer purchase journey testing and classify any failed or untested case. |
| FE-QA-007 | Payment and refund testing | Feature or release candidate under test | Record evidence for payment and refund testing and classify any failed or untested case. |
| FE-QA-008 | Administration workflow testing | Feature or release candidate under test | Record evidence for administration workflow testing and classify any failed or untested case. |
| FE-QA-009 | Responsive web testing | Feature or release candidate under test | Record evidence for responsive web testing and classify any failed or untested case. |
| FE-QA-010 | Android testing | Feature or release candidate under test | Record evidence for android testing and classify any failed or untested case. |
| FE-QA-011 | iOS testing | Feature or release candidate under test | Record evidence for ios testing and classify any failed or untested case. |
| FE-QA-012 | Accessibility audit | Feature or release candidate under test | Record evidence for accessibility audit and classify any failed or untested case. |
| FE-QA-013 | Visual regression review | Feature or release candidate under test | Record evidence for visual regression review and classify any failed or untested case. |
| FE-QA-014 | Network failure testing | Feature or release candidate under test | Record evidence for network failure testing and classify any failed or untested case. |
| FE-QA-015 | Performance profiling | Feature or release candidate under test | Deliver performance profiling with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-QA-016 | Security review | Feature or release candidate under test | Record evidence for security review and classify any failed or untested case. |
| FE-QA-017 | Dependency and bundle review | Feature or release candidate under test | Record evidence for dependency and bundle review and classify any failed or untested case. |
| FE-QA-018 | Cross-platform regression testing | Feature or release candidate under test | Record evidence for cross-platform regression testing and classify any failed or untested case. |
| FE-QA-019 | Final UI/UX consistency audit | Feature or release candidate under test | Record evidence for final ui/ux consistency audit and classify any failed or untested case. |

## Phase 28 — Production preparation and deployment

| Chunk | Scope | Entry dependency | Acceptance |
|---|---|---|---|
| FE-DEPLOY-001 | Production environment configuration | FE-QA-018, FE-QA-019 for release; build and CI setup may start earlier | Deliver production environment configuration with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-DEPLOY-002 | Web production build | FE-QA-018, FE-QA-019 for release; build and CI setup may start earlier | Deliver web production build with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-DEPLOY-003 | Web hosting and routing configuration | FE-QA-018, FE-QA-019 for release; build and CI setup may start earlier | Deliver web hosting and routing configuration with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-DEPLOY-004 | Android build configuration | FE-QA-018, FE-QA-019 for release; build and CI setup may start earlier | Deliver android build configuration with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-DEPLOY-005 | Android production build | FE-QA-018, FE-QA-019 for release; build and CI setup may start earlier | Deliver android production build with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-DEPLOY-006 | iOS build configuration | FE-QA-018, FE-QA-019 for release; build and CI setup may start earlier | Deliver ios build configuration with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-DEPLOY-007 | iOS production build | FE-QA-018, FE-QA-019 for release; build and CI setup may start earlier | Deliver ios production build with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-DEPLOY-008 | Application icons and splash assets | FE-QA-018, FE-QA-019 for release; build and CI setup may start earlier | Deliver application icons and splash assets with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-DEPLOY-009 | Web SEO and metadata review | FE-QA-018, FE-QA-019 for release; build and CI setup may start earlier | Record evidence for web seo and metadata review and classify any failed or untested case. |
| FE-DEPLOY-010 | Error monitoring and observability | FE-QA-018, FE-QA-019 for release; build and CI setup may start earlier | Deliver error monitoring and observability with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-DEPLOY-011 | CI/CD pipeline | FE-QA-018, FE-QA-019 for release; build and CI setup may start earlier | Deliver ci/cd pipeline with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-DEPLOY-012 | Release verification | FE-QA-018, FE-QA-019 for release; build and CI setup may start earlier | Smoke test a deployed web build and signed device builds against staging before promotion. |
| FE-DEPLOY-013 | Deployment documentation | FE-QA-018, FE-QA-019 for release; build and CI setup may start earlier | Deliver deployment documentation with its agreed data and permissions, responsive behavior, and applicable empty, pending and failure states. |
| FE-DEPLOY-014 | Final production readiness review | FE-QA-018, FE-QA-019 for release; build and CI setup may start earlier | Record evidence for final production readiness review and classify any failed or untested case. |