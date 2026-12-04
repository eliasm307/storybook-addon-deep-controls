import {execFile} from "node:child_process";
import {createRequire} from "node:module";
import {fileURLToPath} from "node:url";
import {promisify} from "node:util";
import {expect, test} from "vitest";

test.each([
  {
    format: "ESM",
    buildConfig: "tsconfig.build.esm.json",
    inputType: "module",
    loadPreview: 'import preview from "storybook-addon-deep-controls/preview";',
  },
  {
    format: "CommonJS",
    buildConfig: "tsconfig.build.cjs.json",
    inputType: "commonjs",
    loadPreview: 'const {default: preview} = require("storybook-addon-deep-controls/preview");',
  },
])(
  "loads the preview decorator through the public entry point in native Node $format",
  async ({buildConfig, inputType, loadPreview}) => {
    const runNode = promisify(execFile);
    const cwd = fileURLToPath(new URL("../", import.meta.url));
    const tsc = createRequire(import.meta.url).resolve("typescript/bin/tsc");
    await runNode(process.execPath, [tsc, "--project", buildConfig], {cwd});

    const {stdout: previewDecoratorType} = await runNode(
      process.execPath,
      [
        `--input-type=${inputType}`,
        "--eval",
        `${loadPreview}\nprocess.stdout.write(typeof preview.decorators?.[0]);`,
      ],
      {cwd},
    );

    expect(previewDecoratorType).toBe("function");
  },
  30_000,
);
