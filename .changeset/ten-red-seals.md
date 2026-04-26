---
'@repo/hooks': patch
'@repo/i18n': patch
'@repo/icons': patch
'@repo/platform': patch
'@repo/request': patch
'@repo/router': patch
'@repo/store': patch
'@repo/ui': patch
'@repo/tsconfig': patch
'@repo/vite-config': patch
---

Upgrade the shared React stack to React 19 compatibility and align workspace build tooling.

- widen internal package React peer ranges to support React 19
- fix shared router, i18n, and persisted store typing for the upgraded toolchain
- update shared TypeScript and Vite config packages for the new React/Vite setup
- support stable `@repo/*` package-style imports, including `@repo/theme/globals.css`, across web and desktop builds
