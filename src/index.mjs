function number(name,v,min,max=Infinity){if(typeof v!=='number'||!Number.isFinite(v)||v<min||v>max)throw new RangeError(name+' out of range');return v;}
function reps(v){number('repetitions',v,1);if(!Number.isSafeInteger(v))throw new RangeError('Reps must be a positive integer');return v;}
export function estimate1RM({loadKg,repetitions}){number('loadKg',loadKg,0.01);reps(repetitions);if(repetitions>10)throw new RangeError('Initial Epley implementation limited to 1–10 reps');const kg=repetitions===1?loadKg:loadKg*(1+repetitions/30);if(!Number.isFinite(kg))throw new RangeError('overflow');return {kg,method:'Epley (single-rep identity)',estimated:true};}
export function summarizeWorkingSets(sets){
 if(!Array.isArray(sets))throw new TypeError('Expected an array');const result={workingSets:0,repetitions:0,volumeLoadKgReps:0,byExercise:Object.create(null)};
 for(const s of sets){if(!s||typeof s.exercise!=='string'||!s.exercise.trim()||!['warmup','working'].includes(s.kind))throw new TypeError('Invalid exercise or set kind');
 number('loadKg',s.loadKg,0);reps(s.repetitions);if(s.rpe!==undefined)number('rpe',s.rpe,1,10);if(s.rir!==undefined)number('rir',s.rir,0,10);
 if(s.kind==='warmup')continue;const v=s.loadKg*s.repetitions;const e=result.byExercise[s.exercise]??={workingSets:0,repetitions:0,volumeLoadKgReps:0};
 for(const row of [result,e]){row.workingSets++;row.repetitions+=s.repetitions;row.volumeLoadKgReps+=v;if(!Number.isFinite(row.volumeLoadKgReps)||!Number.isSafeInteger(row.repetitions))throw new RangeError('overflow');}
 }return result;
}

// Status-aware summary; no inferred completion, intensity or load for missing logs.
export function summarizeSession(sets){
 if(!Array.isArray(sets)||sets.length>10000)throw new TypeError('bounded array required');
 const seen=new Set(),done=[];let completed=0,skipped=0,pending=0;
 for(const s of sets){
  if(!s||typeof s.id!=='string'||!s.id.trim()||s.id.length>128||seen.has(s.id)||!['completed','skipped','pending'].includes(s.status))throw new TypeError('invalid or duplicate set');
  seen.add(s.id);
  if(s.status==='completed'){completed++;done.push(s);}
  else if(s.status==='skipped')skipped++;
  else pending++;
 }
 const totals=summarizeWorkingSets(done);
 const rated=done.filter(s=>s.kind==='working'&&s.rpe!==undefined);
 return {planned:sets.length,completed,skipped,pending,completionRate:sets.length?completed/sets.length:null,...totals,meanWorkingRpe:rated.length?rated.reduce((a,s)=>a+s.rpe,0)/rated.length:null,rpeCoverage:{rated:rated.length,working:totals.workingSets}};
}
