const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const ts = require('typescript');
const Module = require('node:module');
const source = path.resolve(__dirname, '../components/admin/services/serviceSchema.ts');
const unitsFile = path.resolve(__dirname, '../types/types.ts');
const compile = file => ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true } }).outputText;
const mod = new Module(source, module); mod.filename = source; mod.paths = module.paths;
const normalRequire = mod.require.bind(mod);
mod.require = id => {
  if (id === '@/types/types') {
    // The TS file exports type-only imports as well. Load its unit values without other app dependencies.
    const match = fs.readFileSync(unitsFile, 'utf8').match(/export const UNITS_ARRAY = \[([\s\S]*?)\] as const;/);
    assert.ok(match);
    return { UNITS_ARRAY: [...match[1].matchAll(/"([^"\n]+)"/g)].map(m => m[1]) };
  }
  return normalRequire(id);
};
mod._compile(compile(source), source);
const { serviceSchema } = mod.exports;
const service = { title: 'Montaż gniazdka', description: 'Montaż i podłączenie', price_from: 60, price_to: null, unit: 'szt.', sort_order: 0 };

test('optional upper price remains null, not zero', () => assert.equal(serviceSchema.parse(service).price_to, null));
test('a valid price range and trimmed text are accepted', () => assert.deepEqual(serviceSchema.parse({...service, title: '  Montaż gniazdka  ', price_to: 90}), {...service, price_to: 90}));
test('a lower maximum price, negative price and invalid numbers are rejected', () => {
  for (const data of [{price_to:40},{price_from:-1},{price_from:NaN},{price_to:Infinity},{sort_order:0.5}]) assert.equal(serviceSchema.safeParse({...service,...data}).success,false);
});
test('short titles and invalid units are rejected', () => {
  assert.equal(serviceSchema.safeParse({...service,title:'a'}).success,false);
  assert.equal(serviceSchema.safeParse({...service,unit:'nieznana'}).success,false);
});
