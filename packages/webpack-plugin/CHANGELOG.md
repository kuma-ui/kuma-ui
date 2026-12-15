# @kuma-ui/webpack-plugin

## 1.6.0

### Minor Changes

- [#461](https://github.com/kuma-ui/kuma-ui/pull/461) [`5bf111f0b2dc8a37d9e66be85e7a0bcccf24f6e2`](https://github.com/kuma-ui/kuma-ui/commit/5bf111f0b2dc8a37d9e66be85e7a0bcccf24f6e2) Thanks [@refirst11](https://github.com/refirst11)! - Support Turbopack in `withKumaUI`
  - `@kuma-ui/turbopack-loader`: new package with the Turbopack loaders used by `withKumaUI`
  - `@kuma-ui/next-plugin`: add `turbopack.rules` and the user theme when Turbopack is used
  - `@kuma-ui/webpack-plugin`: export `getUserTheme` and `findUserConfig`
  - `@kuma-ui/sheet`: accept the user theme as a JSON string

### Patch Changes

- Updated dependencies [[`5bf111f0b2dc8a37d9e66be85e7a0bcccf24f6e2`](https://github.com/kuma-ui/kuma-ui/commit/5bf111f0b2dc8a37d9e66be85e7a0bcccf24f6e2)]:
  - @kuma-ui/sheet@1.5.3
  - @kuma-ui/system@1.8.4

## 1.5.0

### Minor Changes

- [#436](https://github.com/kuma-ui/kuma-ui/pull/436) [`cf584edc22c09f6cf50215494e0481e391c7a899`](https://github.com/kuma-ui/kuma-ui/commit/cf584edc22c09f6cf50215494e0481e391c7a899) Thanks [@thomaslindstrom](https://github.com/thomaslindstrom)! - Type improvements and linter fixes

### Patch Changes

- [#433](https://github.com/kuma-ui/kuma-ui/pull/433) [`6a146f31b00975a14e500c8251d7e6fcfafc5b82`](https://github.com/kuma-ui/kuma-ui/commit/6a146f31b00975a14e500c8251d7e6fcfafc5b82) Thanks [@thomaslindstrom](https://github.com/thomaslindstrom)! - Run `audit --fix` and update packages

- [#434](https://github.com/kuma-ui/kuma-ui/pull/434) [`4d5f124115f0b9a9d6a345c69954c52fa739af54`](https://github.com/kuma-ui/kuma-ui/commit/4d5f124115f0b9a9d6a345c69954c52fa739af54) Thanks [@thomaslindstrom](https://github.com/thomaslindstrom)! - Update pnpm version

- Updated dependencies [[`6a146f31b00975a14e500c8251d7e6fcfafc5b82`](https://github.com/kuma-ui/kuma-ui/commit/6a146f31b00975a14e500c8251d7e6fcfafc5b82), [`4d5f124115f0b9a9d6a345c69954c52fa739af54`](https://github.com/kuma-ui/kuma-ui/commit/4d5f124115f0b9a9d6a345c69954c52fa739af54), [`cf584edc22c09f6cf50215494e0481e391c7a899`](https://github.com/kuma-ui/kuma-ui/commit/cf584edc22c09f6cf50215494e0481e391c7a899), [`6a146f31b00975a14e500c8251d7e6fcfafc5b82`](https://github.com/kuma-ui/kuma-ui/commit/6a146f31b00975a14e500c8251d7e6fcfafc5b82)]:
  - @kuma-ui/compiler@1.4.0
  - @kuma-ui/sheet@1.4.0
  - @kuma-ui/system@1.8.0

## 1.4.3

### Patch Changes

- Updated dependencies [[`fa14ed8`](https://github.com/kuma-ui/kuma-ui/commit/fa14ed8039cd966d8cb7841c21bac45a6d5e16ed)]:
  - @kuma-ui/system@1.7.6
  - @kuma-ui/compiler@1.3.3

## 1.4.2

### Patch Changes

- Updated dependencies [[`fdba9cc`](https://github.com/kuma-ui/kuma-ui/commit/fdba9cc7c760a6652d2bb345867adfb5288946a3), [`2b1b7ce`](https://github.com/kuma-ui/kuma-ui/commit/2b1b7ce98c64a9fc7b59c99f381f8046cd306b3a), [`5b17f23`](https://github.com/kuma-ui/kuma-ui/commit/5b17f2397499f5f9e0eeacc4632201ac59b10f3b)]:
  - @kuma-ui/system@1.7.5
  - @kuma-ui/compiler@1.3.2

## 1.4.1

### Patch Changes

- [#412](https://github.com/kuma-ui/kuma-ui/pull/412) [`708638a`](https://github.com/kuma-ui/kuma-ui/commit/708638a245406b520768bee4a994a87a3e4aa8b8) Thanks [@taishinaritomi](https://github.com/taishinaritomi)! - fix wasm package

- Updated dependencies [[`708638a`](https://github.com/kuma-ui/kuma-ui/commit/708638a245406b520768bee4a994a87a3e4aa8b8)]:
  - @kuma-ui/compiler@1.3.1
  - @kuma-ui/system@1.7.4
  - @kuma-ui/sheet@1.3.1

## 1.4.0

### Minor Changes

- [#410](https://github.com/kuma-ui/kuma-ui/pull/410) [`46bb83b`](https://github.com/kuma-ui/kuma-ui/commit/46bb83bc2c861b21504574495259985adc361fa9) Thanks [@poteboy](https://github.com/poteboy)! - Introduce a Rust Based Compiler

### Patch Changes

- Updated dependencies [[`46bb83b`](https://github.com/kuma-ui/kuma-ui/commit/46bb83bc2c861b21504574495259985adc361fa9)]:
  - @kuma-ui/compiler@1.3.0

## 1.3.1

### Patch Changes

- [#399](https://github.com/kuma-ui/kuma-ui/pull/399) [`b93fba3`](https://github.com/kuma-ui/kuma-ui/commit/b93fba38c8fba03803324d6ec892cb71f714ee09) Thanks [@poteboy](https://github.com/poteboy)! - Temporary Workaround for HMR in Next.js Client Components with Real CSS Output

## 1.3.0

### Minor Changes

- [#397](https://github.com/kuma-ui/kuma-ui/pull/397) [`d146a12`](https://github.com/kuma-ui/kuma-ui/commit/d146a1241afc2be8298c93e48e1dffa0d713694b) Thanks [@taishinaritomi](https://github.com/taishinaritomi)! - Fix the issue with HMR not working when styles are changed in Next.js v13.5 and later

### Patch Changes

- Updated dependencies [[`b3490c1`](https://github.com/kuma-ui/kuma-ui/commit/b3490c10c30c9fa65167bb51554903397f4a90a5), [`a0dc9cd`](https://github.com/kuma-ui/kuma-ui/commit/a0dc9cda8ecfad419be8053c1237d4d6551ef77b)]:
  - @kuma-ui/system@1.7.3
  - @kuma-ui/babel-plugin@1.1.15

## 1.2.7

### Patch Changes

- [#389](https://github.com/kuma-ui/kuma-ui/pull/389) [`51e773e`](https://github.com/kuma-ui/kuma-ui/commit/51e773e37644325dadd9c747f84241809c1f83af) Thanks [@taishinaritomi](https://github.com/taishinaritomi)! - fix: support esm with next.config.js

- Updated dependencies [[`407a55e`](https://github.com/kuma-ui/kuma-ui/commit/407a55e4b2e4f814fd4a3ea3539044bb2d5d0937), [`2bb1f6d`](https://github.com/kuma-ui/kuma-ui/commit/2bb1f6d449f87d5fab6a1fd23cd1a2f925478c7d)]:
  - @kuma-ui/system@1.7.2
  - @kuma-ui/babel-plugin@1.1.14

## 1.2.6

### Patch Changes

- Updated dependencies [[`afd4d57`](https://github.com/kuma-ui/kuma-ui/commit/afd4d579af008fcd9fd8f602956ff665590ffca5)]:
  - @kuma-ui/system@1.7.1
  - @kuma-ui/babel-plugin@1.1.13

## 1.2.5

### Patch Changes

- Updated dependencies [[`25dd0b4`](https://github.com/kuma-ui/kuma-ui/commit/25dd0b41c8856504761234638709bcf99db5c6a1), [`d439b72`](https://github.com/kuma-ui/kuma-ui/commit/d439b72e9dd651ccd65a889c1dce5b3fc4e54a11), [`3840e83`](https://github.com/kuma-ui/kuma-ui/commit/3840e835ed3c3c6bb707a565ecec91f2e737eb18), [`aa23d92`](https://github.com/kuma-ui/kuma-ui/commit/aa23d92f93b0373b91c7b0d431a5745aa06380b9)]:
  - @kuma-ui/babel-plugin@1.1.12
  - @kuma-ui/system@1.7.0

## 1.2.4

### Patch Changes

- Updated dependencies [[`b5415ed`](https://github.com/kuma-ui/kuma-ui/commit/b5415ed684c5212a4dd6d6e10d43969164375233)]:
  - @kuma-ui/system@1.6.0
  - @kuma-ui/babel-plugin@1.1.11

## 1.2.3

### Patch Changes

- Updated dependencies [[`d8b82dc`](https://github.com/kuma-ui/kuma-ui/commit/d8b82dc7e851afa994eda664e09acff41d04ba6c), [`69b90fa`](https://github.com/kuma-ui/kuma-ui/commit/69b90fadedd338d552aa6c128226ea7732f7fafa)]:
  - @kuma-ui/system@1.5.2
  - @kuma-ui/babel-plugin@1.1.10

## 1.2.2

### Patch Changes

- Updated dependencies []:
  - @kuma-ui/babel-plugin@1.1.9

## 1.2.1

### Patch Changes

- [#337](https://github.com/kuma-ui/kuma-ui/pull/337) [`59f8338`](https://github.com/kuma-ui/kuma-ui/commit/59f833827ed72505bfe09c4f07bf75fa6cc684ae) Thanks [@taishinaritomi](https://github.com/taishinaritomi)! - refactor(next): Liberation from the curse of '.next/cache/kuma/\*.css'

- Updated dependencies [[`6bfcab7`](https://github.com/kuma-ui/kuma-ui/commit/6bfcab7b85de6ff020dec3e65cf936aebd14be54)]:
  - @kuma-ui/system@1.5.1
  - @kuma-ui/babel-plugin@1.1.8

## 1.2.0

### Minor Changes

- [#315](https://github.com/kuma-ui/kuma-ui/pull/315) [`417b7ed`](https://github.com/kuma-ui/kuma-ui/commit/417b7ed02205c3e98b86684dfa9c95744be1ab23) Thanks [@kotarella1110](https://github.com/kotarella1110)! - feat(webpack): enable automatic rebuild on kuma.config.ts changes

### Patch Changes

- Updated dependencies [[`8d68550`](https://github.com/kuma-ui/kuma-ui/commit/8d685505e17beceafd43d9d3618342e1246032e4), [`031bc85`](https://github.com/kuma-ui/kuma-ui/commit/031bc851c140d5fbbd7a6b40116c2b894113940e), [`8e1a211`](https://github.com/kuma-ui/kuma-ui/commit/8e1a211860281f2fb7eb94bb2f8680300ebf7b7c)]:
  - @kuma-ui/system@1.5.0
  - @kuma-ui/sheet@1.3.0
  - @kuma-ui/babel-plugin@1.1.7

## 1.1.7

### Patch Changes

- Updated dependencies [[`638d61d`](https://github.com/kuma-ui/kuma-ui/commit/638d61df0a6dd355d8bb4847e5752877a9895d71), [`3414300`](https://github.com/kuma-ui/kuma-ui/commit/341430056cff0e4097e0b066726e5c110219eac9), [`314096c`](https://github.com/kuma-ui/kuma-ui/commit/314096cde1d45ffa35c93ef49bddacb7e745606b)]:
  - @kuma-ui/system@1.4.0
  - @kuma-ui/sheet@1.2.0
  - @kuma-ui/babel-plugin@1.1.6

## 1.1.6

### Patch Changes

- Updated dependencies [[`bc1a7f9`](https://github.com/kuma-ui/kuma-ui/commit/bc1a7f979f5539a4e2d1d2785dc2a893eee076eb), [`10f9811`](https://github.com/kuma-ui/kuma-ui/commit/10f98111d542f1fa45a6cda18ac872bec7b40910), [`066d043`](https://github.com/kuma-ui/kuma-ui/commit/066d04383d3f4e19fb0460b184e8aa9ed67ae41d)]:
  - @kuma-ui/system@1.3.0
  - @kuma-ui/sheet@1.1.0
  - @kuma-ui/babel-plugin@1.1.5

## 1.1.5

### Patch Changes

- Updated dependencies [[`2329a1d`](https://github.com/kuma-ui/kuma-ui/commit/2329a1d9ea2fe4cf2d61cdf4ea87983c75b0d8fb)]:
  - @kuma-ui/sheet@1.0.2
  - @kuma-ui/system@1.2.1
  - @kuma-ui/babel-plugin@1.1.4

## 1.1.4

### Patch Changes

- Updated dependencies [[`022fdec`](https://github.com/kuma-ui/kuma-ui/commit/022fdecfd1c2494974e9965ddca31aebf03d1dc2), [`90a9e65`](https://github.com/kuma-ui/kuma-ui/commit/90a9e6504d9e11f164f2373a8968e8eef7130b9d)]:
  - @kuma-ui/system@1.2.0
  - @kuma-ui/babel-plugin@1.1.3

## 1.1.3

### Patch Changes

- Updated dependencies [[`8a42a22`](https://github.com/kuma-ui/kuma-ui/commit/8a42a225359bad6d2bf35a3c63d897ae02f59392)]:
  - @kuma-ui/system@1.1.0
  - @kuma-ui/babel-plugin@1.1.2

## 1.1.2

### Patch Changes

- Updated dependencies [[`439965c`](https://github.com/kuma-ui/kuma-ui/commit/439965c78ff2d1a6e2f4ac9225ad9a9067d36ee2)]:
  - @kuma-ui/babel-plugin@1.1.1

## 1.1.1

### Patch Changes

- Updated dependencies [[`79f318b`](https://github.com/poteboy/kuma-ui/commit/79f318bc2cbe17d96314f4194b890d66e6635438)]:
  - @kuma-ui/babel-plugin@1.1.0

## 1.1.0

### Minor Changes

- [#224](https://github.com/poteboy/kuma-ui/pull/224) [`b9110d7`](https://github.com/poteboy/kuma-ui/commit/b9110d7e17c7ad16b70604f2272adb53c96c5544) Thanks [@rabitarochan](https://github.com/rabitarochan)! - fix: resolving paths on Windows

### Patch Changes

- Updated dependencies []:
  - @kuma-ui/babel-plugin@1.0.2

## 1.0.2

### Patch Changes

- Updated dependencies [[`ee93574`](https://github.com/poteboy/kuma-ui/commit/ee9357493694118f6c9c829c9107221688a65ab8)]:
  - @kuma-ui/sheet@1.0.1
  - @kuma-ui/babel-plugin@1.0.1
  - @kuma-ui/system@1.0.1

## 1.0.1

### Patch Changes

- [#213](https://github.com/poteboy/kuma-ui/pull/213) [`0024b53`](https://github.com/poteboy/kuma-ui/commit/0024b53c53e0bec25fc108dac0e8289a456fc8f7) Thanks [@kotarella1110](https://github.com/kotarella1110)! - fix: fix exports field for typescript

## 1.0.0

### Major Changes

- [`8ada2cd`](https://github.com/poteboy/kuma-ui/commit/8ada2cd64f144103cf611fc0990f4f74bcc19969) Thanks [@poteboy](https://github.com/poteboy)! - 🐻‍❄️

### Patch Changes

- Updated dependencies [[`8ada2cd`](https://github.com/poteboy/kuma-ui/commit/8ada2cd64f144103cf611fc0990f4f74bcc19969)]:
  - @kuma-ui/babel-plugin@1.0.0
  - @kuma-ui/sheet@1.0.0
  - @kuma-ui/system@1.0.0

## 0.8.0-next.1

### Minor Changes

- [#126](https://github.com/poteboy/kuma-ui/pull/126) [`c4b7318`](https://github.com/poteboy/kuma-ui/commit/c4b73184ca8e9c659734f9547143806a3a7d222a) Thanks [@poteboy](https://github.com/poteboy)! - Introducing Theming, Hybrid CSS-in-JS, and Universal UI Components

### Patch Changes

- Updated dependencies [[`c4b7318`](https://github.com/poteboy/kuma-ui/commit/c4b73184ca8e9c659734f9547143806a3a7d222a)]:
  - @kuma-ui/babel-plugin@0.12.0-next.1
  - @kuma-ui/system@0.7.0-next.1
  - @kuma-ui/sheet@0.6.0-next.1

## 0.8.0-next.0

### Minor Changes

- [#126](https://github.com/poteboy/kuma-ui/pull/126) [`c89e97c`](https://github.com/poteboy/kuma-ui/commit/c89e97c2f2d3fc56586d0e02d5d8ff873b9eee6a) Thanks [@poteboy](https://github.com/poteboy)! - Introducing Theming, Hybrid CSS-in-JS, and Universal UI Components in @kuma-ui/core

### Patch Changes

- Updated dependencies [[`c89e97c`](https://github.com/poteboy/kuma-ui/commit/c89e97c2f2d3fc56586d0e02d5d8ff873b9eee6a)]:
  - @kuma-ui/babel-plugin@0.12.0-next.0
  - @kuma-ui/system@0.7.0-next.0
  - @kuma-ui/sheet@0.6.0-next.0

## 0.7.0

### Minor Changes

- [#139](https://github.com/poteboy/kuma-ui/pull/139) [`6d0ba6d`](https://github.com/poteboy/kuma-ui/commit/6d0ba6db946f38de2bb3ea51b288daddfbb67196) Thanks [@poteboy](https://github.com/poteboy)! - Pre-release Bug Fix: Limit style props extraction to Kuma UI components

### Patch Changes

- Updated dependencies [[`6d0ba6d`](https://github.com/poteboy/kuma-ui/commit/6d0ba6db946f38de2bb3ea51b288daddfbb67196)]:
  - @kuma-ui/babel-plugin@0.11.0

## 0.6.4

### Patch Changes

- Updated dependencies [[`9fc5b53`](https://github.com/poteboy/kuma-ui/commit/9fc5b53bc98e041496a9ea2e31265663fe986814)]:
  - @kuma-ui/babel-plugin@0.10.0

## 0.6.3

### Patch Changes

- 8af4f8d: chore: Automate synchronization of README.md across packages.
- Updated dependencies [8af4f8d]
  - @kuma-ui/babel-plugin@0.9.1
  - @kuma-ui/sheet@0.5.1

## 0.6.2

### Patch Changes

- Updated dependencies [59b643c]
  - @kuma-ui/babel-plugin@0.9.0

## 0.6.1

### Patch Changes

- Updated dependencies [558823e]
- Updated dependencies [05467cf]
- Updated dependencies [8c7f34d]
  - @kuma-ui/babel-plugin@0.8.0
  - @kuma-ui/sheet@0.5.0

## 0.6.0

### Minor Changes

- Fully support RSC & Fully support pseudo elements & classes & throw an error when accessing any property of 'k' at runtime

### Patch Changes

- Updated dependencies
  - @kuma-ui/babel-plugin@0.7.0
  - @kuma-ui/sheet@0.4.0

## 0.5.1

### Patch Changes

- Updated dependencies
  - @kuma-ui/babel-plugin@0.6.0
  - @kuma-ui/sheet@0.3.0

## 0.5.0

### Minor Changes

- Documentation site

### Patch Changes

- Updated dependencies
  - @kuma-ui/babel-plugin@0.5.0
  - @kuma-ui/sheet@0.2.0

## 0.4.1

### Patch Changes

- @kuma-ui/babel-plugin@0.4.1

## 0.4.0

### Minor Changes

- improve Style Props

### Patch Changes

- Updated dependencies
  - @kuma-ui/babel-plugin@0.4.0

## 0.3.3

### Patch Changes

- Updated dependencies
  - @kuma-ui/babel-plugin@0.3.0

## 0.3.2

### Patch Changes

- Added js-doc to css props type & Add css Function
- Updated dependencies
  - @kuma-ui/babel-plugin@0.2.0
  - @kuma-ui/sheet@0.1.1

## 0.3.1

### Patch Changes

- @kuma-ui/babel-plugin@0.1.2

## 0.3.0

### Minor Changes

- experimental support for Next.js 13.4 App Router and React Server Components

## 0.2.0

### Minor Changes

- - Improved HMR handling
  - Fixed CSS accumulation

### Patch Changes

- Updated dependencies
  - @kuma-ui/sheet@0.1.0
  - @kuma-ui/babel-plugin@0.1.1

## 0.1.2

### Patch Changes

- Overriding styles defined within tagged template literals using style props
- Updated dependencies
  - @kuma-ui/babel-plugin@0.1.0
  - @kuma-ui/sheet@0.0.4

## 0.1.1

### Patch Changes

- Updated dependencies
  - @kuma-ui/sheet@0.0.3
  - @kuma-ui/babel-plugin@0.0.4

## 0.1.0

### Minor Changes

- 60d3551: Next.js support & optimize runtime css injection & add utility props

### Patch Changes

- @kuma-ui/babel-plugin@0.0.3
