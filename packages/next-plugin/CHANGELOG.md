# @kuma-ui/next-plugin

## 1.5.0

### Minor Changes

- [#461](https://github.com/kuma-ui/kuma-ui/pull/461) [`5bf111f0b2dc8a37d9e66be85e7a0bcccf24f6e2`](https://github.com/kuma-ui/kuma-ui/commit/5bf111f0b2dc8a37d9e66be85e7a0bcccf24f6e2) Thanks [@refirst11](https://github.com/refirst11)! - Support Turbopack in `withKumaUI`
  - `@kuma-ui/turbopack-loader`: new package with the Turbopack loaders used by `withKumaUI`
  - `@kuma-ui/next-plugin`: add `turbopack.rules` and the user theme when Turbopack is used
  - `@kuma-ui/webpack-plugin`: export `getUserTheme` and `findUserConfig`
  - `@kuma-ui/sheet`: accept the user theme as a JSON string

### Patch Changes

- Updated dependencies [[`5bf111f0b2dc8a37d9e66be85e7a0bcccf24f6e2`](https://github.com/kuma-ui/kuma-ui/commit/5bf111f0b2dc8a37d9e66be85e7a0bcccf24f6e2)]:
  - @kuma-ui/webpack-plugin@1.6.0
  - @kuma-ui/core@1.6.5

## 1.4.2

### Patch Changes

- [#458](https://github.com/kuma-ui/kuma-ui/pull/458) [`4a822027e29928221917ab474c0a75c2e6142949`](https://github.com/kuma-ui/kuma-ui/commit/4a822027e29928221917ab474c0a75c2e6142949) Thanks [@thomaslindstrom](https://github.com/thomaslindstrom)! - Update & publish `next-plugin`.

## 1.4.1

### Patch Changes

- [#443](https://github.com/kuma-ui/kuma-ui/pull/443) [`a443bcaf29cb8088ee94c6d291bb7b9211d70d4b`](https://github.com/kuma-ui/kuma-ui/commit/a443bcaf29cb8088ee94c6d291bb7b9211d70d4b) Thanks [@thomaslindstrom](https://github.com/thomaslindstrom)! - Allow @types/react >=18

- Updated dependencies [[`a443bcaf29cb8088ee94c6d291bb7b9211d70d4b`](https://github.com/kuma-ui/kuma-ui/commit/a443bcaf29cb8088ee94c6d291bb7b9211d70d4b), [`fe3a2b4ce1ecba3e065a73db9c4e5661aba14a39`](https://github.com/kuma-ui/kuma-ui/commit/fe3a2b4ce1ecba3e065a73db9c4e5661aba14a39)]:
  - @kuma-ui/core@1.6.2

## 1.4.0

### Minor Changes

- [#436](https://github.com/kuma-ui/kuma-ui/pull/436) [`cf584edc22c09f6cf50215494e0481e391c7a899`](https://github.com/kuma-ui/kuma-ui/commit/cf584edc22c09f6cf50215494e0481e391c7a899) Thanks [@thomaslindstrom](https://github.com/thomaslindstrom)! - Type improvements and linter fixes

### Patch Changes

- [#433](https://github.com/kuma-ui/kuma-ui/pull/433) [`6a146f31b00975a14e500c8251d7e6fcfafc5b82`](https://github.com/kuma-ui/kuma-ui/commit/6a146f31b00975a14e500c8251d7e6fcfafc5b82) Thanks [@thomaslindstrom](https://github.com/thomaslindstrom)! - Run `audit --fix` and update packages

- [#434](https://github.com/kuma-ui/kuma-ui/pull/434) [`4d5f124115f0b9a9d6a345c69954c52fa739af54`](https://github.com/kuma-ui/kuma-ui/commit/4d5f124115f0b9a9d6a345c69954c52fa739af54) Thanks [@thomaslindstrom](https://github.com/thomaslindstrom)! - Update pnpm version

- Updated dependencies [[`6a146f31b00975a14e500c8251d7e6fcfafc5b82`](https://github.com/kuma-ui/kuma-ui/commit/6a146f31b00975a14e500c8251d7e6fcfafc5b82), [`4d5f124115f0b9a9d6a345c69954c52fa739af54`](https://github.com/kuma-ui/kuma-ui/commit/4d5f124115f0b9a9d6a345c69954c52fa739af54), [`cf584edc22c09f6cf50215494e0481e391c7a899`](https://github.com/kuma-ui/kuma-ui/commit/cf584edc22c09f6cf50215494e0481e391c7a899)]:
  - @kuma-ui/core@1.6.0
  - @kuma-ui/webpack-plugin@1.5.0

## 1.3.3

### Patch Changes

- Updated dependencies [[`ba2e216`](https://github.com/kuma-ui/kuma-ui/commit/ba2e216832663f7a303ff1e4445389b1122825a1)]:
  - @kuma-ui/core@1.5.9
  - @kuma-ui/webpack-plugin@1.4.3

## 1.3.2

### Patch Changes

- Updated dependencies [[`67c9006`](https://github.com/kuma-ui/kuma-ui/commit/67c9006b1b196e94c6e05eab45ac315caf557742), [`6055686`](https://github.com/kuma-ui/kuma-ui/commit/60556869e5c3ceecd8fa2ef9c52dd90dd4be4ad1)]:
  - @kuma-ui/core@1.5.8
  - @kuma-ui/webpack-plugin@1.4.2

## 1.3.1

### Patch Changes

- [#412](https://github.com/kuma-ui/kuma-ui/pull/412) [`708638a`](https://github.com/kuma-ui/kuma-ui/commit/708638a245406b520768bee4a994a87a3e4aa8b8) Thanks [@taishinaritomi](https://github.com/taishinaritomi)! - fix wasm package

- Updated dependencies [[`708638a`](https://github.com/kuma-ui/kuma-ui/commit/708638a245406b520768bee4a994a87a3e4aa8b8)]:
  - @kuma-ui/webpack-plugin@1.4.1
  - @kuma-ui/core@1.5.7

## 1.3.0

### Minor Changes

- [#410](https://github.com/kuma-ui/kuma-ui/pull/410) [`46bb83b`](https://github.com/kuma-ui/kuma-ui/commit/46bb83bc2c861b21504574495259985adc361fa9) Thanks [@poteboy](https://github.com/poteboy)! - Introduce a Rust Based Compiler

### Patch Changes

- Updated dependencies [[`46bb83b`](https://github.com/kuma-ui/kuma-ui/commit/46bb83bc2c861b21504574495259985adc361fa9)]:
  - @kuma-ui/webpack-plugin@1.4.0

## 1.2.1

### Patch Changes

- [#399](https://github.com/kuma-ui/kuma-ui/pull/399) [`b93fba3`](https://github.com/kuma-ui/kuma-ui/commit/b93fba38c8fba03803324d6ec892cb71f714ee09) Thanks [@poteboy](https://github.com/poteboy)! - Temporary Workaround for HMR in Next.js Client Components with Real CSS Output

- Updated dependencies [[`b93fba3`](https://github.com/kuma-ui/kuma-ui/commit/b93fba38c8fba03803324d6ec892cb71f714ee09)]:
  - @kuma-ui/webpack-plugin@1.3.1

## 1.2.0

### Minor Changes

- [#397](https://github.com/kuma-ui/kuma-ui/pull/397) [`d146a12`](https://github.com/kuma-ui/kuma-ui/commit/d146a1241afc2be8298c93e48e1dffa0d713694b) Thanks [@taishinaritomi](https://github.com/taishinaritomi)! - Fix the issue with HMR not working when styles are changed in Next.js v13.5 and later

### Patch Changes

- Updated dependencies [[`08632b1`](https://github.com/kuma-ui/kuma-ui/commit/08632b17471b62da3d2e3c0d6fec0097ee1cd514), [`d146a12`](https://github.com/kuma-ui/kuma-ui/commit/d146a1241afc2be8298c93e48e1dffa0d713694b)]:
  - @kuma-ui/core@1.5.6
  - @kuma-ui/webpack-plugin@1.3.0

## 1.1.15

### Patch Changes

- [#389](https://github.com/kuma-ui/kuma-ui/pull/389) [`51e773e`](https://github.com/kuma-ui/kuma-ui/commit/51e773e37644325dadd9c747f84241809c1f83af) Thanks [@taishinaritomi](https://github.com/taishinaritomi)! - fix: support esm with next.config.js

- Updated dependencies [[`407a55e`](https://github.com/kuma-ui/kuma-ui/commit/407a55e4b2e4f814fd4a3ea3539044bb2d5d0937), [`51e773e`](https://github.com/kuma-ui/kuma-ui/commit/51e773e37644325dadd9c747f84241809c1f83af)]:
  - @kuma-ui/core@1.5.5
  - @kuma-ui/webpack-plugin@1.2.7

## 1.1.14

### Patch Changes

- Updated dependencies [[`d2fe302`](https://github.com/kuma-ui/kuma-ui/commit/d2fe302a0d841c19cd628a94e12423a89599f3cc)]:
  - @kuma-ui/core@1.5.4
  - @kuma-ui/webpack-plugin@1.2.6

## 1.1.13

### Patch Changes

- Updated dependencies [[`3840e83`](https://github.com/kuma-ui/kuma-ui/commit/3840e835ed3c3c6bb707a565ecec91f2e737eb18)]:
  - @kuma-ui/core@1.5.3
  - @kuma-ui/webpack-plugin@1.2.5

## 1.1.12

### Patch Changes

- Updated dependencies []:
  - @kuma-ui/core@1.5.2
  - @kuma-ui/webpack-plugin@1.2.4

## 1.1.11

### Patch Changes

- Updated dependencies [[`69b90fa`](https://github.com/kuma-ui/kuma-ui/commit/69b90fadedd338d552aa6c128226ea7732f7fafa), [`e8e5195`](https://github.com/kuma-ui/kuma-ui/commit/e8e5195706f90e99a0236d76c5825e5060425b7a)]:
  - @kuma-ui/core@1.5.1
  - @kuma-ui/webpack-plugin@1.2.3

## 1.1.10

### Patch Changes

- Updated dependencies [[`1e31d15`](https://github.com/kuma-ui/kuma-ui/commit/1e31d159d968e87054bb64155be1618d568be172), [`2c3da38`](https://github.com/kuma-ui/kuma-ui/commit/2c3da38efccea069e9a4ac8e4fa7f5e7d50d0db6)]:
  - @kuma-ui/core@1.5.0
  - @kuma-ui/webpack-plugin@1.2.2

## 1.1.9

### Patch Changes

- [#337](https://github.com/kuma-ui/kuma-ui/pull/337) [`59f8338`](https://github.com/kuma-ui/kuma-ui/commit/59f833827ed72505bfe09c4f07bf75fa6cc684ae) Thanks [@taishinaritomi](https://github.com/taishinaritomi)! - refactor(next): Liberation from the curse of '.next/cache/kuma/\*.css'

- Updated dependencies [[`59f8338`](https://github.com/kuma-ui/kuma-ui/commit/59f833827ed72505bfe09c4f07bf75fa6cc684ae)]:
  - @kuma-ui/webpack-plugin@1.2.1
  - @kuma-ui/core@1.4.1

## 1.1.8

### Patch Changes

- Updated dependencies [[`1b7982e`](https://github.com/kuma-ui/kuma-ui/commit/1b7982e5d8b9ab4f862d1ff113353380b411129e), [`417b7ed`](https://github.com/kuma-ui/kuma-ui/commit/417b7ed02205c3e98b86684dfa9c95744be1ab23), [`4073398`](https://github.com/kuma-ui/kuma-ui/commit/4073398d58e011f0afb351025e9b326ff56c0e36), [`8e1a211`](https://github.com/kuma-ui/kuma-ui/commit/8e1a211860281f2fb7eb94bb2f8680300ebf7b7c), [`0fc8f4d`](https://github.com/kuma-ui/kuma-ui/commit/0fc8f4d86972517052aacb982fb9c9d94788353a), [`f441c1d`](https://github.com/kuma-ui/kuma-ui/commit/f441c1d0b3a5e2e13d83aeff4984ad64702b69d9)]:
  - @kuma-ui/core@1.4.0
  - @kuma-ui/webpack-plugin@1.2.0

## 1.1.7

### Patch Changes

- Updated dependencies [[`638d61d`](https://github.com/kuma-ui/kuma-ui/commit/638d61df0a6dd355d8bb4847e5752877a9895d71)]:
  - @kuma-ui/core@1.3.0
  - @kuma-ui/webpack-plugin@1.1.7

## 1.1.6

### Patch Changes

- Updated dependencies [[`bc1a7f9`](https://github.com/kuma-ui/kuma-ui/commit/bc1a7f979f5539a4e2d1d2785dc2a893eee076eb), [`144e1d0`](https://github.com/kuma-ui/kuma-ui/commit/144e1d01a852ca21fc4a89da7f5da2a1f0a4f955), [`10f9811`](https://github.com/kuma-ui/kuma-ui/commit/10f98111d542f1fa45a6cda18ac872bec7b40910), [`066d043`](https://github.com/kuma-ui/kuma-ui/commit/066d04383d3f4e19fb0460b184e8aa9ed67ae41d)]:
  - @kuma-ui/core@1.2.0
  - @kuma-ui/webpack-plugin@1.1.6

## 1.1.5

### Patch Changes

- Updated dependencies [[`e276aea`](https://github.com/kuma-ui/kuma-ui/commit/e276aea4dbd933800de5237d0411df9097451dfe), [`a03add5`](https://github.com/kuma-ui/kuma-ui/commit/a03add5b2a0b4ec9bcd6d2fd636c6d03a14f1636), [`2329a1d`](https://github.com/kuma-ui/kuma-ui/commit/2329a1d9ea2fe4cf2d61cdf4ea87983c75b0d8fb)]:
  - @kuma-ui/core@1.1.3
  - @kuma-ui/webpack-plugin@1.1.5

## 1.1.4

### Patch Changes

- Updated dependencies []:
  - @kuma-ui/core@1.1.2
  - @kuma-ui/webpack-plugin@1.1.4

## 1.1.3

### Patch Changes

- Updated dependencies []:
  - @kuma-ui/core@1.1.1
  - @kuma-ui/webpack-plugin@1.1.3

## 1.1.2

### Patch Changes

- Updated dependencies []:
  - @kuma-ui/webpack-plugin@1.1.2

## 1.1.1

### Patch Changes

- Updated dependencies []:
  - @kuma-ui/webpack-plugin@1.1.1

## 1.1.0

### Minor Changes

- [#224](https://github.com/poteboy/kuma-ui/pull/224) [`b9110d7`](https://github.com/poteboy/kuma-ui/commit/b9110d7e17c7ad16b70604f2272adb53c96c5544) Thanks [@rabitarochan](https://github.com/rabitarochan)! - fix: resolving paths on Windows

### Patch Changes

- Updated dependencies [[`b9110d7`](https://github.com/poteboy/kuma-ui/commit/b9110d7e17c7ad16b70604f2272adb53c96c5544)]:
  - @kuma-ui/core@1.1.0
  - @kuma-ui/webpack-plugin@1.1.0

## 1.0.3

### Patch Changes

- Updated dependencies []:
  - @kuma-ui/core@1.0.1
  - @kuma-ui/webpack-plugin@1.0.2

## 1.0.2

### Patch Changes

- Updated dependencies [[`0024b53`](https://github.com/poteboy/kuma-ui/commit/0024b53c53e0bec25fc108dac0e8289a456fc8f7)]:
  - @kuma-ui/webpack-plugin@1.0.1

## 1.0.1

### Patch Changes

- [#201](https://github.com/poteboy/kuma-ui/pull/201) [`f2ddb97`](https://github.com/poteboy/kuma-ui/commit/f2ddb976adf44e7cdeb313b2913b6ebc81a2110f) Thanks [@kotarella1110](https://github.com/kotarella1110)! - feat(next-plugin): remove experimental.appDir option requirement

## 1.0.0

### Major Changes

- [`8ada2cd`](https://github.com/poteboy/kuma-ui/commit/8ada2cd64f144103cf611fc0990f4f74bcc19969) Thanks [@poteboy](https://github.com/poteboy)! - 🐻‍❄️

### Patch Changes

- Updated dependencies [[`8ada2cd`](https://github.com/poteboy/kuma-ui/commit/8ada2cd64f144103cf611fc0990f4f74bcc19969)]:
  - @kuma-ui/core@1.0.0
  - @kuma-ui/webpack-plugin@1.0.0

## 0.9.0-next.1

### Minor Changes

- [#126](https://github.com/poteboy/kuma-ui/pull/126) [`c4b7318`](https://github.com/poteboy/kuma-ui/commit/c4b73184ca8e9c659734f9547143806a3a7d222a) Thanks [@poteboy](https://github.com/poteboy)! - Introducing Theming, Hybrid CSS-in-JS, and Universal UI Components

### Patch Changes

- Updated dependencies [[`c4b7318`](https://github.com/poteboy/kuma-ui/commit/c4b73184ca8e9c659734f9547143806a3a7d222a)]:
  - @kuma-ui/webpack-plugin@0.8.0-next.1
  - @kuma-ui/core@0.6.0-next.1

## 0.9.0-next.0

### Minor Changes

- [#126](https://github.com/poteboy/kuma-ui/pull/126) [`c89e97c`](https://github.com/poteboy/kuma-ui/commit/c89e97c2f2d3fc56586d0e02d5d8ff873b9eee6a) Thanks [@poteboy](https://github.com/poteboy)! - Introducing Theming, Hybrid CSS-in-JS, and Universal UI Components in @kuma-ui/core

### Patch Changes

- Updated dependencies [[`c89e97c`](https://github.com/poteboy/kuma-ui/commit/c89e97c2f2d3fc56586d0e02d5d8ff873b9eee6a)]:
  - @kuma-ui/core@0.6.0-next.0
  - @kuma-ui/webpack-plugin@0.8.0-next.0

## 0.8.0

### Minor Changes

- [#139](https://github.com/poteboy/kuma-ui/pull/139) [`6d0ba6d`](https://github.com/poteboy/kuma-ui/commit/6d0ba6db946f38de2bb3ea51b288daddfbb67196) Thanks [@poteboy](https://github.com/poteboy)! - Pre-release Bug Fix: Limit style props extraction to Kuma UI components

### Patch Changes

- Updated dependencies [[`6d0ba6d`](https://github.com/poteboy/kuma-ui/commit/6d0ba6db946f38de2bb3ea51b288daddfbb67196)]:
  - @kuma-ui/webpack-plugin@0.7.0

## 0.7.2

### Patch Changes

- Updated dependencies []:
  - @kuma-ui/webpack-plugin@0.6.4

## 0.7.1

### Patch Changes

- 8af4f8d: chore: Automate synchronization of README.md across packages.
- Updated dependencies [8af4f8d]
  - @kuma-ui/webpack-plugin@0.6.3

## 0.7.0

### Minor Changes

- 59b643c: feat(babel-plugin): support jsx runtime automatic

### Patch Changes

- @kuma-ui/webpack-plugin@0.6.2

## 0.6.1

### Patch Changes

- @kuma-ui/webpack-plugin@0.6.1

## 0.6.0

### Minor Changes

- Fully support RSC & Fully support pseudo elements & classes & throw an error when accessing any property of 'k' at runtime

### Patch Changes

- Updated dependencies
  - @kuma-ui/webpack-plugin@0.6.0

## 0.5.1

### Patch Changes

- @kuma-ui/webpack-plugin@0.5.1

## 0.5.0

### Minor Changes

- Documentation site

### Patch Changes

- Updated dependencies
  - @kuma-ui/webpack-plugin@0.5.0

## 0.4.1

### Patch Changes

- @kuma-ui/webpack-plugin@0.4.1

## 0.4.0

### Minor Changes

- improve Style Props

### Patch Changes

- Updated dependencies
  - @kuma-ui/webpack-plugin@0.4.0

## 0.3.1

### Patch Changes

- @kuma-ui/webpack-plugin@0.3.3

## 0.3.0

### Minor Changes

- Added js-doc to css props type & Add css Function

### Patch Changes

- Updated dependencies
  - @kuma-ui/webpack-plugin@0.3.2

## 0.2.1

### Patch Changes

- @kuma-ui/webpack-plugin@0.3.1

## 0.2.0

### Minor Changes

- experimental support for Next.js 13.4 App Router and React Server Components

### Patch Changes

- Updated dependencies
  - @kuma-ui/webpack-plugin@0.3.0

## 0.1.3

### Patch Changes

- Updated dependencies
  - @kuma-ui/webpack-plugin@0.2.0

## 0.1.2

### Patch Changes

- Overriding styles defined within tagged template literals using style props
- Updated dependencies
  - @kuma-ui/webpack-plugin@0.1.2

## 0.1.1

### Patch Changes

- @kuma-ui/webpack-plugin@0.1.1

## 0.1.0

### Minor Changes

- 60d3551: Next.js support & optimize runtime css injection & add utility props

### Patch Changes

- Updated dependencies [60d3551]
  - @kuma-ui/webpack-plugin@0.1.0
