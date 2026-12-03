# Storybook 11 Generic Example

Stories and Playwright coverage for the Storybook 11 examples. The suite uses Google Chrome 147+ and requires Node.js 22.12+.

From the repo root, install dependencies with Yarn and run:

```sh
npm --prefix packages/example-v11-vite run test
```

Playwright starts the Vite example on port 6300. To build the static example separately, run:

```sh
npm --prefix packages/example-v11-vite run build
```

Storybook 11.0.0 can show an earlier dotted control's initial value after another
dotted control is edited. The preview keeps both edits. The suite tracks the
manager behavior as an expected failure and verifies arg reset separately.
