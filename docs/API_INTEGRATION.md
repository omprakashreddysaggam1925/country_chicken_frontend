# API integration

## Evidence and access

The imported OpenAPI 3.0.3 collection defines 73 operations on 59 paths. Controller annotations corroborate operation mappings. The matrix records declared response status and descriptions, plus source-derived access. Live integration and provider sandbox tests are pending. Configuration files containing environment secrets are outside this review.

- Login and refresh return userId, accessToken, refreshToken, tokenType and expiresAt. Authorities return roles and permissions. Send bearer credentials on protected calls. Treat runtime permissions as the authorization basis for navigation and controls. The server must enforce action-level access.
- Standard successful JSON uses ApiResponse with data. Handle 204 before parsing. Normalize server field errors and 401, 403, 404, conflict, throttling, transport failure and server errors. Capture actual response and error fixtures in staging.
- Catalog returns ProductResponse with categoryId, name, slug, description, status and variants. VariantResponse has id/SKU/weightGrams/price/active. There is no product image or variant stock count in these DTOs. Products document search, page, size and sort. Confirm exact server filters before offering them.
- Cart returns item variantId, SKU, quantity, unitPrice, lineTotal and subtotal. Product names and images require an independently valid data source. OrderResponse adds shippingFee, discountAmount, total, currency, addressId, status and item snapshots. Checkout accepts addressId and optional couponCode (max 64); verify server reconciliation after uncertain submission.
- PaymentResponse includes providerOrderId, amount, currency and status. Payment creation requires orderId and idempotencyKey. Razorpay posts directly to the backend. The collection declares signature-only webhook access, while SecurityConfig falls through to authenticated for that path. Provider settlement is gated on a signed sandbox callback and authoritative status propagation. Confirm service-level refund access and policy before exposing it.
- The JWT config disables Spring Security CORS handling. Browser development and production require verified cross-origin responses or an approved same-origin route. The shipping quote falls under authenticated routes. Product review submission consumes a principal, while the product path matcher broadly permits requests. Verify anonymous POST is rejected cleanly before shipment.
- Reward response contains a balance only. Referral response contains referralCode and optional referring user/status. Notifications contain delivery status, not a read receipt. DashboardResponse contains users, activeProducts, paidOrders and deliveredOrders.
- Use the collection and Java DTO annotations as paired contract sources. Collection responses frequently contain descriptions only. Evolve typed parsers from verified Spring DTOs and staging fixtures. Business rules in backend documentation are intent until the exposed API and runtime behavior support them.

## Operation index

| Method and path | Purpose | Request fields, parameters or schema | Declared responses | Access |
|---|---|---|---|---|
| POST /api/v1/auth/register | Register customer | RegisterUserRequest | 201 Registered | Public route; body token where applicable |
| POST /api/v1/auth/verify-email/{userId} | Verify email | UserId; token | 200 Verified | Public route; body token where applicable |
| GET /api/v1/auth/verify-email/{userId} | Verify email from link | UserId, token | 200 Verified | Public route; body token where applicable |
| POST /api/v1/auth/login | Login | LoginRequest | 200 Tokens returned | Public route; body token where applicable |
| POST /api/v1/auth/refresh | Rotate refresh token | RefreshTokenRequest | 200 Tokens returned | Public route; body token where applicable |
| POST /api/v1/auth/logout | Revoke refresh token | RefreshTokenRequest | 200 Logged out | Public route; body token where applicable |
| POST /api/v1/auth/forgot-password | Request password reset | ForgotPasswordRequest | 200 Password reset email queued when account exists | Public route; body token where applicable |
| POST /api/v1/auth/reset-password | Reset password | ResetPasswordRequest | 200 Password reset | Public route; body token where applicable |
| GET /api/v1/users/me | Get profile | — | 200 Profile | Bearer; owner scope where applicable |
| PATCH /api/v1/users/me | Update profile | mobileNumber, firstName, lastName | 200 Updated | Bearer; owner scope where applicable |
| GET /api/v1/users/me/authorities | Get profile authorities | — | 200 Current user's roles and permissions | Bearer; owner scope where applicable |
| GET /api/v1/categories | List active categories | — | 200 Categories | Public |
| GET /api/v1/products | List products | search, page, size, sort | 200 Products | Public |
| GET /api/v1/products/{id} | Get product | Id | 200 Product | Public |
| GET /api/v1/account/addresses | List addresses | — | 200 Addresses | Bearer; owner scope where applicable |
| POST /api/v1/account/addresses | Create address | AddressRequest | 201 Address | Bearer; owner scope where applicable |
| PUT /api/v1/account/addresses/{id} | Update address | Id; AddressRequest | 200 Address | Bearer; owner scope where applicable |
| DELETE /api/v1/account/addresses/{id} | Delete address | Id | 204 Deleted | Bearer; owner scope where applicable |
| POST /api/v1/account/addresses/{id}/default | Set default address | Id | 200 Address | Bearer; owner scope where applicable |
| GET /api/v1/cart | Get cart | — | 200 Cart | Bearer; owner scope where applicable |
| POST /api/v1/cart/items | Add cart item | CartItemRequest | 200 Cart | Bearer; owner scope where applicable |
| PUT /api/v1/cart/items/{variantId} | Update cart item | VariantId; CartItemRequest | 200 Cart | Bearer; owner scope where applicable |
| DELETE /api/v1/cart/items/{variantId} | Remove cart item | VariantId | 200 Cart | Bearer; owner scope where applicable |
| POST /api/v1/orders/checkout | Checkout | CheckoutRequest | 201 Order | Bearer; owner scope where applicable |
| GET /api/v1/orders | List my orders | — | 200 Orders | Bearer; owner scope where applicable |
| GET /api/v1/orders/{orderId} | Get my order | OrderId | 200 Order | Bearer; owner scope where applicable |
| POST /api/v1/orders/{orderId}/cancel | Cancel pending order | OrderId | 200 Order | Bearer; owner scope where applicable |
| POST /api/v1/payments | Create Razorpay payment order | PaymentRequest | 201 Payment | Bearer; owner scope where applicable |
| POST /api/v1/payments/{paymentId}/refund | Refund payment | PaymentId; RefundRequest | 200 Payment | Bearer; verify refund policy before exposure |
| POST /api/v1/payments/webhooks/razorpay | Receive Razorpay webhook | X-Razorpay-Signature | 200 Webhook accepted; 401 Invalid signature | Provider signature; security filter discrepancy |
| GET /api/v1/shipping/quote | Get shipping quote | postalCode | 200 Quote | Bearer; owner scope where applicable |
| GET /api/v1/shipping/orders/{orderId} | Track my shipment | OrderId | 200 Shipment | Bearer; owner scope where applicable |
| GET /api/v1/account/loyalty/rewards | Get reward balance | — | 200 Rewards | Bearer; owner scope where applicable |
| GET /api/v1/account/loyalty/referral | Get referral details | — | 200 Referral | Bearer; owner scope where applicable |
| GET /api/v1/account/notifications | List notifications | — | 200 Notifications | Bearer; owner scope where applicable |
| GET /api/v1/account/wishlist | List wishlist | — | 200 Wishlist | Bearer; owner scope where applicable |
| POST /api/v1/account/wishlist/{productId} | Add wishlist item | ProductId | 201 Wishlist item | Bearer; owner scope where applicable |
| DELETE /api/v1/account/wishlist/{productId} | Remove wishlist item | ProductId | 204 Deleted | Bearer; owner scope where applicable |
| GET /api/v1/products/{productId}/reviews | List approved reviews | ProductId | 200 Reviews | Public |
| POST /api/v1/products/{productId}/reviews | Submit product review | ProductId; ReviewRequest | 201 Review | Customer session expected; test anonymous POST |
| GET /api/v1/products/{productId}/reviews/summary | Get product rating | ProductId | 200 Rating | Public |
| GET /api/v1/admin/categories | List all categories | — | 200 Categories | CATEGORY_READ |
| POST /api/v1/admin/categories | Create category | CategoryRequest | 201 Category | CATEGORY_CREATE |
| PUT /api/v1/admin/categories/{id} | Update category | Id; CategoryRequest | 200 Category | CATEGORY_UPDATE |
| DELETE /api/v1/admin/categories/{id} | Delete category | Id | 204 Deleted | CATEGORY_DELETE |
| POST /api/v1/admin/products | Create product | ProductRequest | 201 Product | PRODUCT_CREATE |
| PUT /api/v1/admin/products/{id} | Update product | Id; ProductRequest | 200 Product | PRODUCT_UPDATE |
| DELETE /api/v1/admin/products/{id} | Delete product | Id | 204 Deleted | PRODUCT_DELETE |
| POST /api/v1/admin/products/{id}/variants | Add product variant | Id; VariantRequest | 201 Variant | PRODUCT_UPDATE |
| GET /api/v1/admin/inventory/{variantId} | Get inventory | VariantId | 200 Inventory | INVENTORY_READ |
| GET /api/v1/admin/inventory/low-stock | List low stock | — | 200 Inventory | INVENTORY_READ |
| GET /api/v1/admin/inventory/{variantId}/movements | List inventory movements | VariantId | 200 Movements | INVENTORY_READ |
| POST /api/v1/admin/inventory/{variantId}/adjustments | Adjust inventory | VariantId; InventoryAdjustmentRequest | 200 Inventory | INVENTORY_UPDATE |
| POST /api/v1/admin/inventory/{variantId}/reservations | Reserve inventory | VariantId; ReserveStockRequest | 201 Reservation | INVENTORY_UPDATE |
| POST /api/v1/admin/inventory/reservations/{reservationId}/release | Release reservation | ReservationId | 200 Reservation | INVENTORY_UPDATE |
| POST /api/v1/admin/inventory/reservations/{reservationId}/commit | Commit reservation | ReservationId | 200 Reservation | INVENTORY_UPDATE |
| GET /api/v1/admin/shipping/zones | List delivery zones | — | 200 Zones | SHIPPING_READ |
| POST /api/v1/admin/shipping/zones | Create delivery zone | DeliveryZoneRequest | 201 Zone | SHIPPING_CREATE |
| PUT /api/v1/admin/shipping/zones/{zoneId} | Update delivery zone | ZoneId; DeliveryZoneRequest | 200 Zone | SHIPPING_UPDATE |
| POST /api/v1/admin/shipping/shipments/{shipmentId}/status | Update shipment status | ShipmentId; status | 200 Shipment | SHIPPING_UPDATE |
| GET /api/v1/admin/promotions/coupons | List coupons | — | 200 Coupons | PROMOTION_READ |
| POST /api/v1/admin/promotions/coupons | Create coupon | CouponRequest | 201 Coupon | PROMOTION_CREATE |
| GET /api/v1/admin/roles | List roles | — | 200 Roles | ROLE_READ |
| POST /api/v1/admin/roles | Create role | name, description | 201 Role | ROLE_CREATE |
| PUT /api/v1/admin/roles/{roleId}/permissions | Replace role permissions | RoleId; permissionIds | 200 Role | ROLE_UPDATE |
| DELETE /api/v1/admin/roles/{roleId} | Delete role | RoleId | 204 Deleted | ROLE_DELETE |
| GET /api/v1/admin/permissions | List permissions | — | 200 Permissions | PERMISSION_READ |
| POST /api/v1/admin/permissions | Create permission | name, resource, operation, description | 201 Permission | PERMISSION_CREATE |
| DELETE /api/v1/admin/permissions/{permissionId} | Delete permission | PermissionId | 204 Deleted | PERMISSION_DELETE |
| PATCH /api/v1/admin/users/{userId}/status | Update user status | UserId; status | 200 User | USER_UPDATE |
| PUT /api/v1/admin/users/{userId}/roles | Replace user roles | UserId; roleIds | 200 User | USER_UPDATE |
| GET /api/v1/admin/reports/dashboard | Dashboard metrics | — | 200 Metrics | REPORT_READ |
| PUT /api/v1/admin/reviews/{reviewId}/status | Moderate review | ReviewId, status | 200 Review | REVIEW_MODERATE |

## Named request schemas

| Schema | Required fields | Properties |
|---|---|---|
| RegisterUserRequest | email, password, firstName | email (string, email), mobileNumber (string), password (string), firstName (string), lastName (string), referralCode (string) |
| LoginRequest | email, password | email (string, email), password (string) |
| RefreshTokenRequest | refreshToken | refreshToken (string) |
| ForgotPasswordRequest | email | email (string, email) |
| ResetPasswordRequest | token, newPassword | token (string), newPassword (string) |
| CategoryRequest | name | name (string), description (string), parentId (string, uuid), active (boolean) |
| ProductRequest | categoryId, name, status | categoryId (string, uuid), name (string), slug (string), description (string), status (string) |
| VariantRequest | sku, weightGrams, price | sku (string), weightGrams (integer), price (number, double), active (boolean) |
| AddressRequest | label, recipientName, line1, city, state, postalCode, country, phone | label (string), recipientName (string), line1 (string), line2 (string), city (string), state (string), postalCode (string), country (string), phone (string), defaultAddress (boolean) |
| CartItemRequest | variantId, quantity | variantId (string, uuid), quantity (integer) |
| CheckoutRequest | addressId | addressId (string, uuid), couponCode (string) |
| PaymentRequest | orderId, idempotencyKey | orderId (string, uuid), idempotencyKey (string) |
| RefundRequest | amount | amount (number, double) |
| InventoryAdjustmentRequest | quantityDelta, movementType | quantityDelta (integer), movementType (string), reason (string), lowStockThreshold (integer) |
| ReserveStockRequest | quantity, expiresAt | quantity (integer), expiresAt (string, date-time) |
| DeliveryZoneRequest | code, name, postalCodePrefix, shippingFee, estimatedDeliveryDays | code (string), name (string), postalCodePrefix (string), shippingFee (number), estimatedDeliveryDays (integer), active (boolean) |
| CouponRequest | code, discountType, discountValue, minimumSubtotal, startsAt, endsAt, perCustomerLimit | code (string), discountType (string), discountValue (number), minimumSubtotal (number), maximumDiscount (number), startsAt (string, date-time), endsAt (string, date-time), usageLimit (integer), perCustomerLimit (integer), active (boolean) |
| ReviewRequest | rating | rating (integer), comment (string) |
| Id | — | — |

## Backend dependencies for planned scope

- **HOME** — Merchandising selection, campaign and brand content inputs required. See corresponding task statuses.
- **CATALOG** — Confirm supported filter/suggestion contract or approve a scoped local interaction. See corresponding task statuses.
- **PRODUCT** — Product images or related-product source required. See corresponding task statuses.
- **DELIVERY** — Delivery method or slot contract required. See corresponding task statuses.
- **DISCOUNT** — Public promotion/eligibility contract required. See corresponding task statuses.
- **REWARDS** — Loyalty ledger, expiry or redemption contract required. See corresponding task statuses.
- **REFERRAL** — Referral history contract required. See corresponding task statuses.
- **CHECKOUT** — Checkout DTO lacks this selection. See corresponding task statuses.
- **PAYMENT** — Confirm provider settlement, verified order status propagation and supported methods. See corresponding task statuses.
- **ORDER** — Invoice, return or refund tracking contract required. See corresponding task statuses.
- **ACCOUNT** — Profile media, password/settings, preferences or account lifecycle contract required. See corresponding task statuses.
- **NOTIFY** — Read-state or push registration/consent contract required. See corresponding task statuses.
- **SUPPORT** — Approved content/channel or support API required. See corresponding task statuses.
- **ADMIN** — Time series or recent activity feed required. See corresponding task statuses.
- **USER** — Admin directory/detail or create/edit contract required. See corresponding task statuses.
- **RBAC** — Arbitrary-user effective authority lookup required. See corresponding task statuses.
- **APRODUCT** — Admin product read/list, media, variant management or bulk contract required. See corresponding task statuses.
- **ACATEGORY** — Ordering and image contracts required; hierarchy and active fields are available. See corresponding task statuses.
- **INVENTORY** — Inventory-wide list/report contract required. See corresponding task statuses.
- **AORDER** — Admin order lifecycle or authorized refund workflow required. See corresponding task statuses.
- **APAYMENT** — Admin transactions/reconciliation and safe refund contract required. See corresponding task statuses.
- **SHIPPING** — Method/slot or admin shipment list/detail contract required. See corresponding task statuses.
- **ADISCOUNT** — Coupon update, targeting or reporting contract required. See corresponding task statuses.
- **AREWARD** — Rewards administration contract required. See corresponding task statuses.
- **AREFERRAL** — Referral administration contract required. See corresponding task statuses.
- **ANOTIFY** — Notification administration contract required. See corresponding task statuses.
- **REPORT** — Detailed reporting, filters or export contract required. See corresponding task statuses.
- **AUDITLOG** — Audit read API required. See corresponding task statuses.
- **SETTINGS** — Settings API required. See corresponding task statuses.
