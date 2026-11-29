# UI and interaction specification

The storefront uses cream surfaces, editorial headings, forest-green purchase controls and tight product cards. Admin uses near-white surfaces, Inter, hairline dividers, readable density and action-level permissions. Both share tokens and patterns. See SCREEN_INVENTORY.md for the full route map.

## Representative compositions

| Screen | Desktop composition | Mobile and native composition | Critical states |
|---|---|---|---|
| Login | Left brand/photo panel with a short product-context line; uncluttered right form with heading, email, password, recovery, submit and register link | Centered single column, short wordmark, no decorative panel; keyboard-aware form | Wrong credentials, unverified email, validation, pending, signed-in redirect |
| Home | Utility header with search, Shop and Cart; split editorial hero and licensed product photo; category rail then curated product grid | Search near top, hero image with title and primary action, horizontally scrollable categories, two-column cards; Home/Shop/Cart/Account navigation | Media fallback, accessible slide controls, empty category and grid |
| Catalogue | Search results title and count when provided, sort control, applied filters, results grid; side controls only for supported filtering | Search row, sticky sort/filter controls where useful, sheet, two-column cards, pagination or load more | Pending, empty search, clear search, fetch recovery |
| Product details | Gallery on left; name, weight, active variant price, quantity and Add to cart on right; reviews below | Full-width photo, details and variant stack, safe-area purchase bar; reviews after details | Missing media, variant unavailable, denied/failed add, verified review status |
| Cart | Editable item rows left; sticky subtotal and checkout action right with coupon draft and delivery context | Item list, inline quantity, order summary and safe-area checkout | Empty, item removed, stock/price conflict, retry without double mutation |
| Checkout | Address and delivery quote on left, sticky order summary and submission on right. Payment follows order creation | Single flow with review action and expandable summary; address form can return to checkout | Out-of-zone, coupon error, uncertain order, pending payment, duplicate-submit prevention |
| Admin dashboard | Sidebar, topbar, page heading, four real metrics, permission-aware shortcuts | Drawer, 2×2 metric grid at sufficient width, one column at narrow widths, shortcuts below | Loading, 403, metric failure; chart space appears only when a series is available |
| Admin products | Heading, create button if authorized, table with catalogue search and row actions when admin read is supported; focused edit form | Stacked row list and focused form; variant and image panels when contracts exist | Access denied, validation errors, no matching rows, unsaved changes and destructive confirmation |

Navigation priorities are Shop, Search, Cart, Account and delivery where available. Keep the admin portal distinct with permission-aware groups for Catalogue, Operations, Customers and Access, and Reports. At intermediate widths collapse filters and sidebar before reducing readable text. Avoid stacked sticky controls on narrow viewports. On payment return, show pending until an authoritative server state confirms payment.

Request approved business copy, product photography, offer merchandising criteria, support channels and published policies before surfacing claims. Review 360/390, 768, 1024, 1440 widths and real device safe areas. Check typography hierarchy, durable focus, button reach, copy, alignment, layout shift, overlay dismissal and recovery from failed fetches.
