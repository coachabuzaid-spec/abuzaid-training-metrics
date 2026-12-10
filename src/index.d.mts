export interface TrainingSet { exercise:string;kind:'warmup'|'working';loadKg:number;repetitions:number;rpe?:number;rir?:number }
export interface SetTotals { workingSets:number;repetitions:number;volumeLoadKgReps:number }
export function estimate1RM(input:{loadKg:number;repetitions:number}):{kg:number;method:string;estimated:true};
export function summarizeWorkingSets(sets:TrainingSet[]):SetTotals & {byExercise:Record<string,SetTotals>};

export type SessionSet = ({id:string;status:'completed'} & TrainingSet) | {id:string;status:'pending'|'skipped'};
export function summarizeSession(sets:SessionSet[]):ReturnType<typeof summarizeWorkingSets> & {planned:number;completed:number;skipped:number;pending:number;completionRate:number|null;meanWorkingRpe:number|null;rpeCoverage:{rated:number;working:number}};
