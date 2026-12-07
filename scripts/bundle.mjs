// Builds the npm package that Activepieces installs from Settings -> My Pieces -> Install Piece.
// Like the official piece packages, it is a single CommonJS bundle with no runtime dependencies.
import { build } from 'esbuild';
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pieceDir = join(root, 'packages/pieces/community/opendata-best');
const out = join(root, 'dist-npm');
const rootPkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));

rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, 'src'), { recursive: true });

await build({
  entryPoints: [join(pieceDir, 'src/index.ts')],
  outfile: join(out, 'src/index.js'),
  bundle: true,
  platform: 'node',
  target: 'node18',
  format: 'cjs',
  minify: true,
  legalComments: 'none',
  logLevel: 'warning',
});

const pkg = {
  name: rootPkg.name,
  version: rootPkg.version,
  description: rootPkg.description,
  license: rootPkg.license,
  homepage: rootPkg.homepage,
  repository: rootPkg.repository,
  keywords: rootPkg.keywords,
  main: './src/index.js',
  dependencies: {},
  files: ['src/index.js', 'package.json', 'README.md', 'LICENSE'],
};
writeFileSync(join(out, 'package.json'), `${JSON.stringify(pkg, null, 2)}\n`);
copyFileSync(join(pieceDir, 'README.md'), join(out, 'README.md'));
copyFileSync(join(root, 'LICENSE'), join(out, 'LICENSE'));
console.log(`dist-npm/ ready: ${pkg.name}@${pkg.version}`);
