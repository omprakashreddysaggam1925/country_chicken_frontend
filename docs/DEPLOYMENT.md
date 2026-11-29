# Deployment

| Area | Release work |
|---|---|
| Environments | Identify local, staging and production API origins. Validate approved HTTPS/same-origin strategy and browser headers. Keep server, signing, and provider secrets outside client config. |
| Web | Detect installed Expo SDK and method of export; run production build and verify asset loading, route reload, redirects and recovery links on target host. |
| Android | Confirm application ID, signing, SDK compatibility and environment, app links, payment return and release testing. |
| iOS | Confirm bundle ID, provisioning, universal links, provider return and TestFlight/device checks. |
| CI/CD | Use locked dependencies. Run lint, type checks, tests and production export/build checks. Promote a tested artifact with explicit environment configuration. |
| Observability | Collect sanitized errors and build IDs. Verify secrets, addresses, provider payloads and tokens are excluded. |
| Rollback | Retain prior web artifacts/config. Record mobile release/build identifiers and store controls. Validate API compatibility and fallback behavior. |
| Acceptance | Verify purchase and authorization journeys in staging, payment settlement and reconciliation, browser/network recovery, platform matrix, and release notes. |

No deployment targets, release accounts or signing profiles have been verified in Phase 0.

## API origin

For local development, copy `.env.example` to `.env.local`. The example targets a backend running on port 8080. Use localhost for desktop web, 10.0.2.2 for the standard Android emulator, or the computer's LAN address for a physical phone. The backend must be reachable from that device.

For staging and production, set EXPO_PUBLIC_API_ORIGIN to the target backend's HTTPS origin in the build environment before exporting the app. API callers can read `process.env.EXPO_PUBLIC_API_ORIGIN` and append the documented /api/v1 paths. Expo embeds public variables in the client bundle. Keep credentials on the backend.
