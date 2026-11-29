# Technical decisions

| Decision | Rationale | Consequence | Status |
|---|---|---|---|
| One universal Expo Router codebase | Share navigation, data, auth and domain behavior across web and native | Local adapters address platform differences | Required |
| Preserve existing auth and separate visual changes | Existing work may already handle session lifecycle | Confirm code and regression baseline before redesign | Awaiting checkout |
| Runtime permission gates | Back-office role definitions are dynamic | Use session authorities and explicit action checks; refresh them when stale | Proposed |
| Server-owned query cache and transient local state | Avoid conflicting cart, order and permissions state | TanStack Query for server data; Zustand where local state needs sharing | Proposed, verify existing usage |
| Route reads and writes from source contracts | Several planned features lack reads or data fields | Track those tasks as blocked and gate release of incomplete actions | Drawn from source review |
| Separate payment status from provider callback | Provider handoff can complete before backend settlement | Pending state until authoritative confirmation | Proposed with backend gate |
| Original brand direction with distinct portal density | Retail and operator tasks need different hierarchy | Shared colors, controls and typography with different layout density | Awaiting approval |
| Styling system | Existing stack is unavailable | Retain compatible existing approach if coherent; defer new dependencies until approval | Pending audit |
