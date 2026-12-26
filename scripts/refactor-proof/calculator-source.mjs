// Where tests find the calculator text: calculator.ts first, then every file under components/calculators/.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));

function read(dir, ext) {
  const main = join(ROOT, dir, 'calculator' + ext);
  const split = join(ROOT, dir, 'calculators');
  const more = existsSync(split)
    ? readdirSync(split, { recursive: true }).filter((f) => f.endsWith(ext)).sort().map((f) => join(split, f))
    : [];
  return [main, ...more].map((f) => readFileSync(f, 'utf8')).join('\n');
}

/** TypeScript source. */
export const calculatorSource = () => read('src/components', '.ts');
/** Compiled JavaScript in docs/. */
export const calculatorCompiled = () => read('docs/components', '.js');
