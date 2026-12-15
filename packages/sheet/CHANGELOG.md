# @kuma-ui/sheet

## 1.5.3

### Patch Changes

- [#461](https://github.com/kuma-ui/kuma-ui/pull/461) [`5bf111f0b2dc8a37d9e66be85e7a0bcccf24f6e2`](https://github.com/kuma-ui/kuma-ui/commit/5bf111f0b2dc8a37d9e66be85e7a0bcccf24f6e2) Thanks [@refirst11](https://github.com/refirst11)! - Support Turbopack in `withKumaUI`
  - `@kuma-ui/turbopack-loader`: new package with the Turbopack loaders used by `withKumaUI`
  - `@kuma-ui/next-plugin`: add `turbopack.rules` and the user theme when Turbopack is used
  - `@kuma-ui/webpack-plugin`: export `getUserTheme` and `findUserConfig`
  - `@kuma-ui/sheet`: accept the user theme as a JSON string

## 1.5.2

### Patch Changes

- [#456](https://github.com/kuma-ui/kuma-ui/pull/456) [`8c6a3dbdc2a2cc33a511a8f93b34026414b6bdcc`](https://github.com/kuma-ui/kuma-ui/commit/8c6a3dbdc2a2cc33a511a8f93b34026414b6bdcc) Thanks [@thomaslindstrom](https://github.com/thomaslindstrom)! - Fix global selector parsing when using selector groups

## 1.5.1

### Patch Changes

- [#442](https://github.com/kuma-ui/kuma-ui/pull/442) [`fe3a2b4ce1ecba3e065a73db9c4e5661aba14a39`](https://github.com/kuma-ui/kuma-ui/commit/fe3a2b4ce1ecba3e065a73db9c4e5661aba14a39) Thanks [@thomaslindstrom](https://github.com/thomaslindstrom)! - Re-publish packages

## 1.5.0

### Minor Changes

- [#438](https://github.com/kuma-ui/kuma-ui/pull/438) [`19bd4481ae6333cc5800d890d42645ae533233ee`](https://github.com/kuma-ui/kuma-ui/commit/19bd4481ae6333cc5800d890d42645ae533233ee) Thanks [@thomaslindstrom](https://github.com/thomaslindstrom)! - Implement support for global styles using :global

## 1.4.0

### Minor Changes

- [#436](https://github.com/kuma-ui/kuma-ui/pull/436) [`cf584edc22c09f6cf50215494e0481e391c7a899`](https://github.com/kuma-ui/kuma-ui/commit/cf584edc22c09f6cf50215494e0481e391c7a899) Thanks [@thomaslindstrom](https://github.com/thomaslindstrom)! - Type improvements and linter fixes

### Patch Changes

- [#433](https://github.com/kuma-ui/kuma-ui/pull/433) [`6a146f31b00975a14e500c8251d7e6fcfafc5b82`](https://github.com/kuma-ui/kuma-ui/commit/6a146f31b00975a14e500c8251d7e6fcfafc5b82) Thanks [@thomaslindstrom](https://github.com/thomaslindstrom)! - Run `audit --fix` and update packages

- [#434](https://github.com/kuma-ui/kuma-ui/pull/434) [`4d5f124115f0b9a9d6a345c69954c52fa739af54`](https://github.com/kuma-ui/kuma-ui/commit/4d5f124115f0b9a9d6a345c69954c52fa739af54) Thanks [@thomaslindstrom](https://github.com/thomaslindstrom)! - Update pnpm version

- [#433](https://github.com/kuma-ui/kuma-ui/pull/433) [`6a146f31b00975a14e500c8251d7e6fcfafc5b82`](https://github.com/kuma-ui/kuma-ui/commit/6a146f31b00975a14e500c8251d7e6fcfafc5b82) Thanks [@thomaslindstrom](https://github.com/thomaslindstrom)! - Allow custom production class name prefix

## 1.3.1

### Patch Changes

- [#412](https://github.com/kuma-ui/kuma-ui/pull/412) [`708638a`](https://github.com/kuma-ui/kuma-ui/commit/708638a245406b520768bee4a994a87a3e4aa8b8) Thanks [@taishinaritomi](https://github.com/taishinaritomi)! - fix wasm package

## 1.3.0

### Minor Changes

- [#292](https://github.com/kuma-ui/kuma-ui/pull/292) [`8d68550`](https://github.com/kuma-ui/kuma-ui/commit/8d685505e17beceafd43d9d3618342e1246032e4) Thanks [@nojiritakeshi](https://github.com/nojiritakeshi)! - In the vite project, kuma.config.ts will be HMR

- [#327](https://github.com/kuma-ui/kuma-ui/pull/327) [`031bc85`](https://github.com/kuma-ui/kuma-ui/commit/031bc851c140d5fbbd7a6b40116c2b894113940e) Thanks [@seagullua](https://github.com/seagullua)! - Added placeholder support for tokens in css t("colors.primary")

- [#321](https://github.com/kuma-ui/kuma-ui/pull/321) [`8e1a211`](https://github.com/kuma-ui/kuma-ui/commit/8e1a211860281f2fb7eb94bb2f8680300ebf7b7c) Thanks [@yukukotani](https://github.com/yukukotani)! - Introduce `defaultProps` in component theme

## 1.2.0

### Minor Changes

- [#293](https://github.com/kuma-ui/kuma-ui/pull/293) [`638d61d`](https://github.com/kuma-ui/kuma-ui/commit/638d61df0a6dd355d8bb4847e5752877a9895d71) Thanks [@yukukotani](https://github.com/yukukotani)! - Add support for z-index token

### Patch Changes

- [#298](https://github.com/kuma-ui/kuma-ui/pull/298) [`3414300`](https://github.com/kuma-ui/kuma-ui/commit/341430056cff0e4097e0b066726e5c110219eac9) Thanks [@myzkyy](https://github.com/myzkyy)! - Remove regex lookbehinds to support Safari <= 16.3 and some refactoring

## 1.1.0

### Minor Changes

- [#274](https://github.com/kuma-ui/kuma-ui/pull/274) [`bc1a7f9`](https://github.com/kuma-ui/kuma-ui/commit/bc1a7f979f5539a4e2d1d2785dc2a893eee076eb) Thanks [@yukukotani](https://github.com/yukukotani)! - Add support for spacing theme token

- [#289](https://github.com/kuma-ui/kuma-ui/pull/289) [`10f9811`](https://github.com/kuma-ui/kuma-ui/commit/10f98111d542f1fa45a6cda18ac872bec7b40910) Thanks [@yukukotani](https://github.com/yukukotani)! - Add support for size token

- [#291](https://github.com/kuma-ui/kuma-ui/pull/291) [`066d043`](https://github.com/kuma-ui/kuma-ui/commit/066d04383d3f4e19fb0460b184e8aa9ed67ae41d) Thanks [@yukukotani](https://github.com/yukukotani)! - Add support for radius token

## 1.0.2

### Patch Changes

- [#272](https://github.com/kuma-ui/kuma-ui/pull/272) [`2329a1d`](https://github.com/kuma-ui/kuma-ui/commit/2329a1d9ea2fe4cf2d61cdf4ea87983c75b0d8fb) Thanks [@taishinaritomi](https://github.com/taishinaritomi)! - feat: support font theme tokens

## 1.0.1

### Patch Changes

- [#216](https://github.com/poteboy/kuma-ui/pull/216) [`ee93574`](https://github.com/poteboy/kuma-ui/commit/ee9357493694118f6c9c829c9107221688a65ab8) Thanks [@poteboy](https://github.com/poteboy)! - Preventing 'Cannot convert undefined or null to object' error when using responsive styles without defined breakpoints

## 1.0.0

### Major Changes

- [`8ada2cd`](https://github.com/poteboy/kuma-ui/commit/8ada2cd64f144103cf611fc0990f4f74bcc19969) Thanks [@poteboy](https://github.com/poteboy)! - 🐻‍❄️

## 0.6.0-next.1

### Minor Changes

- [#126](https://github.com/poteboy/kuma-ui/pull/126) [`c4b7318`](https://github.com/poteboy/kuma-ui/commit/c4b73184ca8e9c659734f9547143806a3a7d222a) Thanks [@poteboy](https://github.com/poteboy)! - Introducing Theming, Hybrid CSS-in-JS, and Universal UI Components

## 0.6.0-next.0

### Minor Changes

- [#126](https://github.com/poteboy/kuma-ui/pull/126) [`c89e97c`](https://github.com/poteboy/kuma-ui/commit/c89e97c2f2d3fc56586d0e02d5d8ff873b9eee6a) Thanks [@poteboy](https://github.com/poteboy)! - Introducing Theming, Hybrid CSS-in-JS, and Universal UI Components in @kuma-ui/core

## 0.5.1

### Patch Changes

- 8af4f8d: chore: Automate synchronization of README.md across packages.

## 0.5.0

### Minor Changes

- 558823e: fix classname hash

## 0.4.0

### Minor Changes

- Fully support RSC & Fully support pseudo elements & classes & throw an error when accessing any property of 'k' at runtime

## 0.3.0

### Minor Changes

- Enable parsing of @media and pseudo elements/classes in styled function

## 0.2.0

### Minor Changes

- Documentation site

## 0.1.1

### Patch Changes

- Added js-doc to css props type & Add css Function

## 0.1.0

### Minor Changes

- - Improved HMR handling
  - Fixed CSS accumulation

## 0.0.4

### Patch Changes

- Overriding styles defined within tagged template literals using style props

## 0.0.3

### Patch Changes

- Replace global whitespace removal regex with more specific regex for CSS properties #23
  Refactor HTML Tags. #24
  Fix incorrect setup example for Next.js #25
  fix position 'bottom, inset' css prop values #26

## 0.0.2

### Patch Changes

- initial release of kuma-ui packages
