import {execFile} from "node:child_process";
import {createRequire} from "node:module";
import {fileURLToPath} from "node:url";
import {promisify} from "node:util";
import {expect, test} from "vitest";

test("loads the preview decorator through the public entry point in native Node ESM", async () => {
  const runNode = promisify(execFile);
  const cwd = fileURLToPath(new URL("../", import.meta.url));
  const tsc = createRequire(import.meta.url).resolve("typescript/bin/tsc");
  await runNode(process.execPath, [tsc, "--project", "tsconfig.build.esm.json"], {cwd});

  const {stdout: previewDecoratorType} = await runNode(
    process.execPath,
    [
      "--input-type=module",
      "--eval",
      `import preview from "storybook-addon-deep-controls/preview";
       process.stdout.write(typeof preview.decorators?.[0]);`,
    ],
    {cwd},
  );

  expect(previewDecoratorType).toBe("function");
}, 30_000);
