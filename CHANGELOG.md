## 0.11.1

- Fix `ERR_MODULE_NOT_FOUND` when importing `storybook-addon-deep-controls/preview` in native Node.js ESM ([#75](https://github.com/eliasm307/storybook-addon-deep-controls/issues/75))
- Add native Node.js tests for the ESM and CommonJS preview exports

## 0.11.0

- Update supported versions to include Storybook 11

## 0.10.0

- Add `storybook` v10 to supported versions and add tests, to resolve [#68](https://github.com/eliasm307/storybook-addon-deep-controls/issues/68)
- Update module to esnext and moduleResolution to Bundler for ESM build tsconfig.json
- Update package.json exports to default to ESM

## 0.9.5

- Update `storybook` peer dependency version range to prevent `npm install` error, to resolve [#66](https://github.com/eliasm307/storybook-addon-deep-controls/issues/66)
- Update Readme documentation

## 0.9.4

- Add `storybook` v9 to supported versions and add tests, to resolve [#52](https://github.com/eliasm307/storybook-addon-deep-controls/issues/52)

## 0.9.3

- Update `PartialStrictInputType` to resolve [#54](https://github.com/eliasm307/storybook-addon-deep-controls/issues/54)

## 0.9.2

- Set tsconfig.json build target to `ES2020`

## 0.9.1

- Define `package.json` exports
- Add vite builder support and tests

## 0.9.0

- Fix `react-native` support
