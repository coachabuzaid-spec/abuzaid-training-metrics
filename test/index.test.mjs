import test from 'node:test';import assert from 'node:assert/strict';import {estimate1RM,summarizeWorkingSets} from '../src/index.mjs';
test('Epley estimate',()=>assert.equal(estimate1RM({loadKg:100,repetitions:6}).kg,120));
test('single rep identity',()=>assert.equal(estimate1RM({loadKg:100,repetitions:1}).kg,100));
test('reject unsupported range',()=>{assert.throws(()=>estimate1RM({loadKg:100,repetitions:11}));assert.throws(()=>estimate1RM({loadKg:NaN,repetitions:5}));});
test('working sets exclude warmup',()=>{const x=summarizeWorkingSets([{exercise:'Squat',kind:'warmup',loadKg:20,repetitions:10},{exercise:'Squat',kind:'working',loadKg:50,repetitions:5},{exercise:'Row',kind:'working',loadKg:30,repetitions:10}]);assert.equal(x.workingSets,2);assert.equal(x.repetitions,15);assert.equal(x.volumeLoadKgReps,550);assert.equal(x.byExercise.Squat.volumeLoadKgReps,250);});
test('zero external load is not zero effort',()=>assert.equal(summarizeWorkingSets([{exercise:'Push-up',kind:'working',loadKg:0,repetitions:8}]).workingSets,1));
test('rejects malformed input',()=>{assert.throws(()=>summarizeWorkingSets([null]));assert.throws(()=>summarizeWorkingSets([{exercise:'Row',kind:'working',loadKg:10,repetitions:3,rpe:11}]));});
test('safe exercise keys',()=>assert.equal(summarizeWorkingSets([{exercise:'__proto__',kind:'working',loadKg:10,repetitions:3}]).byExercise['__proto__'].workingSets,1));
