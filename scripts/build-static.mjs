import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';
import { readFile, copyFile } from 'node:fs/promises';

const require = createRequire(import.meta.url);
const canonical = await readFile('uxui-source/pet-nika-uxui-source.html');
if (!canonical.equals(await readFile('public/index.html'))) throw new Error('Approved UX/UI source mismatch');
const result = spawnSync(process.execPath, [require.resolve('next/dist/bin/next'), 'build'], {
  env: { ...process.env, PET_NIKA_STATIC_EXPORT: '1' }, stdio: 'inherit', windowsHide: true,
});
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);
// Next's root route redirects to /index.html. Serve the approved HTML itself at
// the root, avoiding a redirect loop when Static Assets canonicalizes index.html.
await copyFile('public/index.html', 'out/index.html');
if (!canonical.equals(await readFile('out/index.html'))) throw new Error('Static root differs from approved HTML');
console.log('Static root matches approved UX/UI bytes; /miniapp is pre-rendered.');
