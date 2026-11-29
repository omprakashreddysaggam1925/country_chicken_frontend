# Platform compatibility

| Surface | Expected behavior | Verification |
|---|---|---|
| Desktop web | Full header/sidebar, tab order, focus, responsive tables, browser Back and reload | Pending checkout and running web build |
| Mobile web | Touch navigation, viewport and safe areas, input zoom and keyboard, details purchase bar | Pending mobile Chromium/Safari |
| Tablet web | Reflowed grid, adaptable filter/sidebar, portrait and landscape | Pending |
| Android phone/tablet | Android Back, safe areas, keyboard, TalkBack, storage and provider app return | Pending Android SDK/emulator or device |
| iPhone/iPad | Dynamic type, VoiceOver, safe area, link routing, payment return | Pending simulator or physical devices |
| All | Offline/slow network, accessible forms, token expiry, failure and recovery | Pending |

Use shared features and breakpoints, with platform adapters for secure storage, linking, sharing, device push and payments. Verify approved environment-specific origins and local-device access to the backend. The browser, Android emulator and physical phone resolve localhost differently. Document the final supported device/browser matrix after the SDK audit.
## FE-SETUP-007 verification on Expo SDK 58

TypeScript passed. Expo produced production bundles for web, Android and iOS from the shared Router entry, including web chunks for the home and fallback routes. The headless Chrome check did not confirm a rendered page. Browser rendering and native device behavior remain unverified for this SDK. To check the current scaffold, open the home screen on each target. On web, open an unknown path and follow the return link back to the home heading.
