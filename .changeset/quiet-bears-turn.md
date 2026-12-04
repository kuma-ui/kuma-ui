---
"@kuma-ui/turbopack-loader": minor
"@kuma-ui/next-plugin": minor
"@kuma-ui/webpack-plugin": minor
"@kuma-ui/sheet": patch
---

Support Turbopack in `withKumaUI`

- `@kuma-ui/turbopack-loader`: new package with the Turbopack loaders used by `withKumaUI`
- `@kuma-ui/next-plugin`: add `turbopack.rules` and the user theme when Turbopack is used
- `@kuma-ui/webpack-plugin`: export `getUserTheme` and `findUserConfig`
- `@kuma-ui/sheet`: accept the user theme as a JSON string
