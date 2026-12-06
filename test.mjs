import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const outDir = mkdtempSync(join(tmpdir(), 'python-line-'));
execFileSync(process.execPath, ['main.ts'], {
  cwd: new URL('.', import.meta.url).pathname,
  env: { ...process.env, MAKEFUN_OUTPUT_DIR: outDir },
  stdio: 'inherit',
});
const text = readFileSync(join(outDir, 'entry.txt'), 'utf8').replace(/\n$/, '');
const ok = [...text].length >= 1 && [...text].length <= 500 && !text.includes('\n');
console.log(`${ok ? 'PASS' : 'FAIL'} one line within 500 characters`);
console.log(`${[...text].length} characters: ${text}`);
if (!ok) process.exit(1);
