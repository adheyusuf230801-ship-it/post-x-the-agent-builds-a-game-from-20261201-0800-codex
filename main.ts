import { copyFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
// Relative overrides are anchored to this repository, independent of the caller.
const botDir = resolve(root, process.env.MAKEFUN_BOT_DIR || '/bot');
const outputDir = resolve(root, process.env.MAKEFUN_OUTPUT_DIR || '/output');
try {
  await mkdir(outputDir, { recursive: true });
  const source = resolve(botDir, 'POST.json');
  const destination = resolve(outputDir, 'POST.json');
  // A caller may choose the repository itself as output; no copy is needed then.
  if (source !== destination) await copyFile(source, destination);
} catch (error) {
  console.error('Unable to copy POST.json:', error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
