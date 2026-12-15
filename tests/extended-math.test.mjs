import {test} from 'node:test';
import assert from 'node:assert/strict';
import {calculateBatchGauge} from '../batch-gauge/batch-gauge.js';
import {calculateRepeatability} from '../repeatability/repeatability.js';
import {calculateStackLimits} from '../stack-limits/stack-limits.js';
import {calculateShimStack} from '../shim-stack/shim-stack.js';
import {calculatePinGauge} from '../pin-gauge/pin-gauge.js';
import {calculateZeroCorrection} from '../zero-correction/zero-correction.js';
import {calculatePatternSpacing} from '../pattern-spacing/pattern-spacing.js';
test('batch uses inclusive boundaries in integer micrometers',()=>{
 const r=calculateBatchGauge({nominal:'24',tolerance:'.05',measurements:'23.949,23.95,24,24.05,24.051'});
 assert.equal(r.passed,3);assert.equal(r.failed,2);
});
test('repeatability keeps the actual span and does not round the mean before deviation',()=>{
 const r=calculateRepeatability({readings:'24.021,24.017,24.023,24.016'});
 assert.equal(r.span,7);assert.equal(r.mean,24019.25);assert.equal(r.worst,3.75);
});
test('asymmetric stack tracks distinct signed bounds and rejects unequal list sizes',()=>{
 const r=calculateStackLimits({nominal:'20,10,6',minus:'0.1,0.05,0.02',plus:'0.2,0.05,0.04'});
 assert.deepEqual([r.lower,r.nominal,r.upper],[35830,36000,36290]);
 assert.throws(()=>calculateStackLimits({nominal:'20,10',minus:'.1',plus:'.05,.04'}),/equal list/);
});
test('shim stack prefers undershoot on equal error and does not reuse a shim',()=>{
 const r=calculateShimStack({target:'.40',shims:'.35,.45'});
 assert.deepEqual(r.parts,[350]);assert.equal(r.error,50);
 assert.equal(calculateShimStack({target:'.20',shims:'.1'}).total,100);
 assert.equal(calculateShimStack({target:'.20',shims:'.1,.1'}).total,200);
});
test('pin may match exactly; no fit yields null rather than zero',()=>{
 assert.equal(calculatePinGauge({bore:'8.025',catalog:'7.9,8,8.025,8.03'}).clearance,0);
 assert.equal(calculatePinGauge({bore:'7.8',catalog:'7.9,8'}).pin,null);
});
test('positive and negative zero errors are treated algebraically',()=>{
 assert.equal(calculateZeroCorrection({reading:'24.006',zero:'0.008'}).corrected,23998);
 assert.equal(calculateZeroCorrection({reading:'24.006',zero:'-.008'}).corrected,24014);
});
test('center spacing preserves exact fixed endpoints and rejects impossible inputs',()=>{
 const r=calculatePatternSpacing({length:'96',left:'8',right:'12',count:'4'});
 assert.equal(r.centers[0],8000);assert.ok(Math.abs(r.centers.at(-1)-84000)<1e-9);
 assert.throws(()=>calculatePatternSpacing({length:'20',left:'12',right:'8',count:'4'}),/positive span/);
});
