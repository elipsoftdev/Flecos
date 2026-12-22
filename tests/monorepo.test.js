const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = p => JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));

test('workspaces privados con dependencias internas declaradas', () => {
  const rootPackage = read('package.json');
  assert.equal(rootPackage.private, true);
  assert.deepEqual(rootPackage.workspaces, ['apps/*','packages/*']);
  const web = read('apps/web/package.json');
  const worker = read('apps/worker/package.json');
  const foundation = read('packages/foundation/package.json');
  assert.equal(new Set([web.name,worker.name,foundation.name]).size,3);
  for (const app of [web,worker]) {
    assert.equal(app.private,true);
    assert.equal(app.dependencies[foundation.name],'*');
  }
  for (const file of Object.values(foundation.exports))
    assert.ok(fs.existsSync(path.join(root,'packages/foundation',file)),file);
});

test('archivos de entrada y migraciones presentes', () => {
  for (const file of ['apps/web/app/layout.tsx','apps/web/app/api/health/route.ts',
    'apps/web/app/api/ready/route.ts','apps/worker/src/outbox.ts',
    'migrations/001_foundation.up.sql','migrations/001_foundation.down.sql',
    'scripts/migrate.mjs','compose.coolify.yaml','Dockerfile'])
    assert.ok(fs.existsSync(path.join(root,file)),file);
});

test('importaciones relativas de aplicaciones y paquete resuelven', () => {
  function walk(dir) {
    for (const entry of fs.readdirSync(dir,{withFileTypes:true})) {
      if (['node_modules','.next'].includes(entry.name)) continue;
      // Next generates imports under .next; these do not exist before the build.
      if (entry.name === 'next-env.d.ts') continue;
      const file=path.join(dir,entry.name);
      if (entry.isDirectory()) walk(file);
      else if (/\.(ts|tsx|mjs)$/.test(file)) {
        const text=fs.readFileSync(file,'utf8');
        for (const match of text.matchAll(/(?:from\s*|import\s*)["'](\.[^"']+)["']/g))
          assert.ok(fs.existsSync(path.resolve(path.dirname(file),match[1])),file+' -> '+match[1]);
      }
    }
  }
  for (const dir of ['apps','packages','scripts','tests/foundation','tests/integration'])
    walk(path.join(root,dir));
});