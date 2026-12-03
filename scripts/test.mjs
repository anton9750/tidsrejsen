// Runs the unit tests with Node's built-in test runner.
// Test files are bundled with esbuild first, so TypeScript and extensionless imports work.
import { build } from 'esbuild';
import { readdirSync, statSync, rmSync } from 'node:fs';
import { join, relative } from 'node:path';
import { spawnSync } from 'node:child_process';

function findTests(dir) {
  return readdirSync(dir).flatMap(name => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return findTests(path);
    return path.endsWith('.test.ts') ? [path] : [];
  });
}

const OUT = '.tests';
rmSync(OUT, { recursive: true, force: true });

const tests = findTests('src');
await build({
  entryPoints: tests,
  bundle: true,
  platform: 'node',
  format: 'esm',
  outdir: OUT,
  outbase: 'src',
  logLevel: 'warning',
});

const outputs = tests.map(file => join(OUT, relative('src', file)).replace(/\.ts$/, '.js'));
const result = spawnSync(process.execPath, ['--test', ...outputs], { stdio: 'inherit' });
rmSync(OUT, { recursive: true, force: true });
process.exit(result.status ?? 1);
