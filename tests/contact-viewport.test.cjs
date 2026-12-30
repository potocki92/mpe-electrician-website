const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
const vm = require('node:vm');

function fixture() {
  const viewport = Object.assign(new EventTarget(), { height: 844, offsetTop: 0 });
  const window = Object.assign(new EventTarget(), { visualViewport: viewport, innerHeight: 844, setTimeout: () => 1 });
  const panel = { style: { setProperty(key,value) { this[key]=value; } }, toggleAttribute(_, active) { this.compact = active; } };
  const top = () => parseFloat(panel.style.top) + (panel.compact ? 68 : 116);
  const bottom = () => parseFloat(panel.style.top) + parseFloat(panel.style.height);
  const scroller = Object.assign(new EventTarget(), {
    closest: () => panel, contains: field => field.inside, scrollTop: 0,
    getBoundingClientRect: () => ({ top: top(), bottom: bottom() })
  });
  class Input {
    constructor(y, height) { Object.assign(this, { y, height, inside: true }); }
    getBoundingClientRect() {
      const fieldTop = top() + this.y - scroller.scrollTop;
      return { top: fieldTop, height: this.height, bottom: fieldTop + this.height };
    }
  }
  const document = { activeElement: null };
  const context = { window, document, HTMLInputElement: Input, HTMLTextAreaElement: class extends Input {},
    exports: {}, clearTimeout, requestAnimationFrame: cb => { cb(); return 1; }, cancelAnimationFrame: () => {} };
  const src = fs.readFileSync(require.resolve('../components/layout/dialog/contact-viewport.ts'), 'utf8');
  vm.runInNewContext(ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText, context);
  const cleanup = context.exports.bindContactViewport(scroller);
  return { viewport, panel, document, scroller, cleanup, top, bottom, Input, Area: context.HTMLTextAreaElement };
}
test('keyboard resize, Safari pan and closing keep the panel aligned', () => {
  const f = fixture();
  f.document.activeElement = new f.Area(485,128);
  f.viewport.height = 351;
  f.viewport.dispatchEvent(new Event('resize'));
  assert.equal(f.bottom(),351);
  assert.ok(f.document.activeElement.getBoundingClientRect().bottom <= 335);
  f.viewport.offsetTop = 90;
  f.viewport.dispatchEvent(new Event('scroll'));
  assert.equal(f.bottom(),441);
  Object.assign(f.viewport,{height:844,offsetTop:0});
  f.viewport.dispatchEvent(new Event('resize'));
  assert.equal(f.bottom(),844);
  assert.equal(f.panel.compact,false);
  f.cleanup();
  f.viewport.height=350;
  f.viewport.dispatchEvent(new Event('resize'));
  assert.equal(f.bottom(),844);
});
test('switching fields scrolls in both directions without resizing the keyboard', () => {
  const f=fixture();
  f.viewport.height=310;
  for (const y of [540,110,700]) {
    const field = f.document.activeElement = new f.Input(y,48);
    f.scroller.dispatchEvent(new Event('focusin'));
    assert.ok(field.getBoundingClientRect().top >= f.top()+12);
    assert.ok(field.getBoundingClientRect().bottom <= f.bottom()-16);
  }
  f.cleanup();
});

test('confirmation gets the full visible height and pan offset while the form keeps its inset', () => {
  const f = fixture();
  for (const [height,offsetTop] of [[351,90],[844,0],[320,0]]) {
    Object.assign(f.viewport,{height,offsetTop});
    f.viewport.dispatchEvent(new Event('resize'));
    assert.equal(f.panel.style['--contact-height'],height+'px');
    assert.equal(f.panel.style['--contact-top'],offsetTop+'px');
    assert.equal(parseFloat(f.panel.style.height),height-Math.round(height*0.05));
  }
  f.cleanup();
});
