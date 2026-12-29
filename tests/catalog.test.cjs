const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const ts = require('typescript');
const Module = require('node:module');
const filename = path.resolve(__dirname, '../lib/services/catalog.ts');
const compiled = ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true } }).outputText;
const mod = new Module(filename, module);
mod.filename = filename;
mod.paths = module.paths;
mod._compile(compiled, filename);
const { bundledCatalog, parseCatalog, readCachedCatalog, writeCachedCatalog, toggleCatalogService } = mod.exports;
const single = bundledCatalog.filter(s => s.type === 'single');
const packages = bundledCatalog.filter(s => s.type === 'complex');

test('snapshot contains only active mounting services and keeps UUIDs and original prices', () => {
  assert.equal(bundledCatalog.length, 9);
  assert.equal(single.length, 7);
  assert.equal(packages.length, 2);
  assert.equal(bundledCatalog.find(s => s.title === 'Układanie przewodów').price_from, 10);
  assert.equal(new Set(bundledCatalog.map(s => s.id)).size, 9);
  assert.ok(bundledCatalog.some(s => s.title.includes('gniazdek oraz łączników')));
  assert.ok(bundledCatalog.every(s => !/pomiary elektryczne|przemysł i biura/i.test(s.title)));
});
test('an empty live result is valid and does not restore old entries', () => {
  assert.deepEqual(parseCatalog([]), []);
  let value;
  const storage = { getItem: () => value ?? null, setItem: (_, v) => { value = v; } };
  writeCachedCatalog(storage, []);
  assert.deepEqual(readCachedCatalog(storage), []);
});
test('last valid result survives a refresh failure, malformed caches are ignored', () => {
  let value;
  const storage = { getItem: () => value ?? null, setItem: (_, v) => { value = v; } };
  writeCachedCatalog(storage, bundledCatalog);
  assert.equal(JSON.stringify(readCachedCatalog(storage)), JSON.stringify(bundledCatalog));
  value = 'broken';
  assert.equal(readCachedCatalog(storage), null);
  assert.throws(() => parseCatalog([{...single[0], is_active: false}]));
});
test('sort order is respected and duplicate IDs rejected', () => {
  assert.equal(parseCatalog([{...single[0], sort_order: 2}, {...single[1], sort_order: 1}])[0].id, single[1].id);
  assert.throws(() => parseCatalog([single[0], single[0]]));
});
test('single-service selections combine and package selections replace them', () => {
  const [a,b] = single;
  const [p] = packages;
  assert.deepEqual(toggleCatalogService(bundledCatalog, [a.id], b.id), [a.id,b.id]);
  assert.deepEqual(toggleCatalogService(bundledCatalog, [a.id,b.id], p.id), [p.id]);
  assert.deepEqual(toggleCatalogService(bundledCatalog, [p.id], a.id), [a.id]);
  assert.deepEqual(toggleCatalogService(bundledCatalog, [p.id], p.id), []);
});
