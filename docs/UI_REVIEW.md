# UI review and redesign priorities

## Audit status

Current Expo screen and source review are blocked by the missing checkout. The brief reports that the existing UI is basic. There is no direct evidence to attribute a specific defect to the current implementation. Phase 0 review will capture auth routes, screenshot each state at narrow and wide widths, inspect current themes, component reuse and keyboard interactions, and reconcile the old tracker when source becomes available.

## Prioritized review and redesign

| Priority | Review first | Proposed acceptance |
|---|---|---|
| 1 | Login and registration logic, visual hierarchy, form errors | Reuse existing mutations and session flow; visible labels, clear submit/recovery, keyboard-safe layout, consistent brand and focus |
| 2 | Typography, palette, spacing and component duplication | Shared tokens, verified contrast, repeatable component states and clear page-level hierarchy |
| 3 | Storefront navigation, catalogue density and purchase actions | Search is easy to find; weight and price visible; purchase control stays reachable without covering content |
| 4 | Cart and checkout interaction and recovery | Summary reflects backend, empty/error states guide next action, retry avoids duplicate checkout |
| 5 | Admin hierarchy, responsiveness and table interactions | Authority-based nav and controls, useful real metrics, responsive rows and clear edit/delete confirmation |

## Reference evidence

The four embedded preview URLs and the earlier ChatGPT conversation were inaccessible in this environment. The proposal uses the supplied descriptions, a Freshora project listing for mobile grocery context, and SquareSoul's published product-page description for weight selection and purchase hierarchy. Proposed compositions are original. Review the actual four images once accessible.

- [Storefront reference](https://images.openai.com/static-rsc-4/5_j227oK_scNFlBwErDByrLBt2vZwHrmcCbpSvxGhqEfuabTzGHxxF5IefHQTKUbJRhppYx3Rd2Z9dPfOhkOFLAuBfFYBUivpb6UTw36UdA6lC1QNvLylCPKs01rE5ipnXrAv-YQ9w84EQG8Sud11tYkHpIeY8d9IGJXQWu-tNc?purpose=inline)
- [Freshora mobile project](https://www.behance.net/gallery/243569925/Freshora-Grocery-Shopping-Mobile-AppUIUX-Design)
- [SquareSoul product detail reference](https://dribbble.com/shots/27121874-Product-details-page-design)
- [Admin dashboard reference](https://images.openai.com/static-rsc-4/jdbXWZYfYU2Qv_mfBi-xldT3Ughrzha4TsmGyOoFLPHY1cymSxn0Y20AuTbU7otWEBsJMv4UrLZpitMT0Xx0BOnXr260XlgbqvzDRen1gdolz47xeHHJynz1wtlTLsuCq8lLou0GxrYDyWKp0fFCzJ1I4yI2LKGm6Yk2OmK7tB4?purpose=inline)
