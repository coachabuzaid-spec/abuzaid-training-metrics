import test from 'node:test';
import assert from 'node:assert/strict';
import {summarizeSession} from '../src/index.mjs';
const s=(id,extra={})=>({id,status:'completed',exercise:'squat',kind:'working',loadKg:50,repetitions:8,...extra});
test('explicit completed skipped pending and volume',()=>{const x=summarizeSession([s('1',{rpe:8}),s('2'),s('3',{kind:'warmup'}),{id:'4',status:'skipped'},{id:'5',status:'pending'}]);assert.deepEqual([x.planned,x.completed,x.skipped,x.pending,x.workingSets,x.volumeLoadKgReps],[5,3,1,1,2,800]);assert.equal(x.completionRate,.6);assert.equal(x.meanWorkingRpe,8);assert.deepEqual(x.rpeCoverage,{rated:1,working:2});});
test('missing data never becomes intensity',()=>{const x=summarizeSession([s('1')]);assert.equal(x.meanWorkingRpe,null);assert.equal(summarizeSession([]).completionRate,null);});
test('reject duplicates and sparse sets',()=>{for(const a of [[s('1'),s('1')],Array(1),[{id:'a',status:'unknown'}]])assert.throws(()=>summarizeSession(a),TypeError);});
test('skipped and pending never add training volume',()=>{const x=summarizeSession([{...s('1'),status:'skipped'},{...s('2'),status:'pending'}]);assert.equal(x.volumeLoadKgReps,0);assert.equal(x.completed,0);});
test('completed requires valid actual performance',()=>{assert.throws(()=>summarizeSession([s('1',{repetitions:0})]),RangeError);});