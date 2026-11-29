# Design system

## Brand tokens

| Token | Hex | Role |
|---|---|---|
| Forest green | #214E34 | Primary actions, links, active borders |
| Deep green | #153925 | Dark header accents, strong contrast surfaces |
| Harvest gold | #C58B45 | Small warm accents, use dark text if a filled surface is needed |
| Warm cream | #F8F7F3 | Storefront page canvas |
| Soft sage | #E8F1E9 | Subdued selected state and secondary surfaces |
| Charcoal | #17231B | Primary text and body copy |
| White | #FFFFFF | Form cards, tables, raised surfaces |

Use an approved contrast-checked semantic palette for failure, success and warning, with labels accompanying color. On storefront use editorial Fraunces for hero, collection and product headings, proposed alongside Inter for navigation, form text and price. Admin uses Inter throughout, with tabular figures in metrics and tables. Fallback system fonts apply if font loading fails. Proposed scale in logical units is display 56/60 web and 36/40 mobile, H1 36/42, H2 28/34, body 16/24, utility 14/20 and metadata 12/16. Respect native dynamic type and browser zoom.

Use 4, 8, 12, 16, 24, 32, 48, 64 and 96 spacing steps. Page gutters 16 mobile, 24 tablet and 48 wide; max storefront width 1280. Reflow at roughly 600 and 1024 logical units; tune with actual text and breakpoints determined by content. Use 8-radius fields, 12-radius cards, 16-radius editorial surfaces, restrained elevation only for overlays or elevation changes, and visible borders on controls. Use one stroke icon family with accessible action names. Minimum primary touch target 48 logical units; respect safe areas.

Photography should use consistent crops, accurate product identification and approved source assets. Use a calm neutral placeholder for missing product imagery. Provide meaningful image descriptions for product decisions; decorative imagery stays hidden from assistive technology. Use compact motion with reduced-motion fallback, explicit carousel controls, visible focus, keyboard navigation and clear hover, pressed, loading, disabled and error states.

## Reusable component inventory

| Family | Items | Acceptance focus |
|---|---|---|
| Foundation | Page, stack, grid, responsive container, section, text, surface, separator | Insets, reflow and text scaling |
| Actions | Primary/secondary/ghost/destructive buttons, icon button, link, quantity stepper | Touch, focus, loading and disabled |
| Forms | Text, password, search, numeric, select, multiselect, checkbox, radio, switch, date/range, form field/error, file upload | Persistent labels, field error association, keyboard behavior |
| Feedback | Status badge, skeleton, spinner, alert/toast, empty/error/offline state | Announcements, readable status text, useful retry |
| Overlays | Dialog, confirm dialog, drawer, bottom sheet, menu, popover, tooltip | Dismiss, focus transfer/return and scroll |
| Navigation | Retail header, tab bar, sidebar, admin topbar, breadcrumbs, tabs, pagination, checkout steps | Current route, deep links, permission-aware destinations |
| Storefront | Hero, category rail, product card/grid, image gallery, variant picker, availability, address card, cart row, order summary/timeline, review block | Truthful data states, clear price/weight, recoverable actions |
| Admin | Metric card, data table, stacked row, filters, bulk-action bar, chart, permission matrix, edit form | Sort semantics, compact hierarchy, selected count, permission-sensitive actions |
| Verification | Component showcase and state matrix | Desktop, mobile web, Android and iOS review |
