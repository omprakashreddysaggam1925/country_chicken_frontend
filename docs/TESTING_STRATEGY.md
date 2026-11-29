# Testing strategy

- Unit coverage targets error normalization, permission decisions, token refresh concurrency, field validation, cart draft persistence and payable-status mapping.
- Component coverage targets form labels/errors, variant selection, empty or stale results, confirmation dialogs, keyboard/focus behavior and denied actions.
- Integration tests exercise known REST mappings, envelope/no-body responses, expiry and refresh, owner scope, 403, validation, stock, coupon, order submission, unknown checkout outcome and payment retries. Use isolated staging accounts and provider sandbox.
- End-to-end flows cover browse-to-order, recovery links, account/address lifecycle, wishlist, reviews, customer cancellation/tracking, and authorized operator flows. Cover deep links and direct unauthorized routes.
- Visual review covers the eight proposed layouts and every implemented route, including loading, error, empty and permissions states. Compare visual evidence at 360/390, 768 and 1440 widths; repeat with font scaling. Verify keyboard and focus on web, TalkBack/VoiceOver on native, reduced motion and contrast.
- Record date, environment, build revision, case and pass/fail per platform. Pending or blocked checks keep the chunk in review. No app or live API tests ran during this planning pass.
