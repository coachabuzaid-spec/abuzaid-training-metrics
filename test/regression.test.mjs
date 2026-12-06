import test from 'node:test';import assert from 'node:assert/strict';import {estimate1RM,summarizeWorkingSets} from '../src/index.mjs';
test('empty logs have zero totals',()=>{const s=summarizeWorkingSets([]);assert.equal(s.workingSets,0);assert.equal(s.volumeLoadKgReps,0)});
test('sparse logs are rejected',()=>assert.throws(()=>summarizeWorkingSets(Array(1))));
test('load multiplication overflow is rejected',()=>assert.throws(()=>summarizeWorkingSets([{exercise:'Test',kind:'working',loadKg:Number.MAX_VALUE,repetitions:2}])));
test('estimated maximum overflow is rejected',()=>assert.throws(()=>estimate1RM({loadKg:Number.MAX_VALUE,repetitions:10})));
