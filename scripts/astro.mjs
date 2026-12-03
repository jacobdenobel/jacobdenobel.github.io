import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

process.env.ASTRO_TELEMETRY_DISABLED = '1';
const require = createRequire(import.meta.url);
const manifest = require.resolve('astro/package.json');
const bin = JSON.parse(readFileSync(manifest, 'utf8')).bin.astro;
await import(pathToFileURL(resolve(dirname(manifest), bin)).href);
