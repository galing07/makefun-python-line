// Ten largest files, one line.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = "from pathlib import Path; print('\\n'.join(f'{p.stat().st_size/1e6:8.2f} MB  {p}' for p in sorted((p for p in Path('.').rglob('*') if p.is_file()),key=lambda p:p.stat().st_size,reverse=True)[:10]))";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${line}\n`, 'utf8');
