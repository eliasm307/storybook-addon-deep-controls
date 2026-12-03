import {defineConfig} from "vite-plus";

export default defineConfig({
  lint: {
    categories: {correctness: "error"},
    plugins: [
      "unicorn",
      "typescript",
      "oxc",
      "react",
      "vitest",
      "import",
      "jsx-a11y",
      "promise",
      "node",
    ],
    // Keep vendored tools and generated output out of source linting.
    ignorePatterns: ["**/.yarn/**", "**/node_modules/**", "**/dist/**"],
    rules: {
      "jsx-a11y/alt-text": "error",
      "jsx-a11y/aria-props": "error",
      "jsx-a11y/role-has-required-aria-props": "error",
      "node/no-exports-assign": "error",
      // The addon tests also assert through a recursive equality helper.
      "vitest/expect-expect": [
        "error",
        {
          assertFunctionNames: [
            "expect",
            "expectTypeOf",
            "assert",
            "assertType",
            "assertDeepEqual",
          ],
        },
      ],
    },
    overrides: [
      {
        // These published entry points are intentionally empty.
        files: [
          "packages/addon/index.js",
          "packages/addon/index.mjs",
          "packages/addon/register.js",
        ],
        rules: {"unicorn/no-empty-file": "off"},
      },
    ],
  },
  fmt: {
    bracketSpacing: false,
    endOfLine: "lf",
    jsxSingleQuote: true,
    printWidth: 100,
    sortPackageJson: false,
    // Keep generated Yarn files and the existing Netlify config outside formatting.
    ignorePatterns: [".yarn/**", "yarn.lock", "netlify.toml"],
  },
});
