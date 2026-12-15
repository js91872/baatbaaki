import test from 'node:test';import assert from 'node:assert/strict';import {tools} from '../src/tools.mjs';import {convert} from '../src/engine.mjs';
for(const t of tools){test(t.title+' documented example',()=>assert.equal(convert(t.slug,t.sample),t.expected));test(t.title+' empty input',()=>assert.equal(convert(t.slug,''),''));}
test('Kruti multiline',()=>assert.equal(convert('kruti-dev-to-unicode','Hkkjr\nHkkjr'),'भारत\nभारत'));
test('unknown engine rejected',()=>assert.throws(()=>convert('unknown','abc')));