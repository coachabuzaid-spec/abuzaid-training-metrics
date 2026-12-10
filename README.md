# TrainingMetrics — Coach Abuzaid Open Source Labs
Stable calculation API within the documented scope. Transparent arithmetic for training logs. Volume load is external load multiplied by repetitions; it is not a universal measure of stimulus, fatigue, or mechanical work. For unilateral exercises, record the load and reps consistently; this module does not infer per-side or bodyweight conventions. Warm-up sets can be excluded by explicitly marking kind. The e1RM estimate is an Epley heuristic, not a measured maximum; estimates can be unreliable and are not a recommendation to attempt a maximum. RPE and RIR are subjective; this project does not prescribe loads.

Node 20+, no dependencies. Run `npm test`. All loads must be supplied in kilograms. No real athlete data in tests. Independent scientific validation is not established.

## Release status

Stable arithmetic API for training-log aggregation and Epley estimates within the documented repetition range. Estimated 1RM is not measured strength or advice to attempt a maximum; volume load is not mechanical work or physiological stimulus. No independent scientific validation.

Scope: stable public functions for the narrow documented API, not a certification of a complete application or independent security or clinical validation. Source logic unchanged from qualified alpha.3. Tested on Windows, Linux and macOS with Node 20, 22 and 24; Node 20 is a legacy compatibility test, use a currently supported runtime. Browser checks on Chrome, Edge, Firefox and WebKit; no claim of native device or email-client support.

Qualification: https://github.com/coachabuzaid-spec/abuzaid-intelligent-training-system/actions/runs/47681002368

Local source screening, artifact integrity and targeted adversarial checks passed. Future changes will follow semantic versioning for the documented API. No production guarantees. Use bounded inputs; callers own security boundaries and integration testing.

Installation from this GitHub release: npm install https://github.com/coachabuzaid-spec/abuzaid-training-metrics/releases/download/v1.0.0/abuzaid-training-metrics-1.0.0.tgz
Registry publication is separate and not yet confirmed.


## License and attribution
Source code is licensed under Apache-2.0; see LICENSE and NOTICE. The Coach Abuzaid name and branding are not licensed for implying endorsement. Project website: https://coachabuzaid.uk.

## Alpha.3 changes
Adds TypeScript declarations and regression coverage for empty, sparse and overflowing training logs. Metrics remain descriptive arithmetic, not a measure of physiological adaptation or a prescription.

### Installation
`npm install https://github.com/coachabuzaid-spec/abuzaid-training-metrics/releases/download/v1.0.0/abuzaid-training-metrics-1.0.0.tgz`

Registry publication is separate.

```js
import { summarizeWorkingSets } from 'abuzaid-training-metrics';
console.log(summarizeWorkingSets([{exercise:'Example',kind:'working',loadKg:20,repetitions:10}]));
```

## 1.1.0-beta.1: status-aware session summary. Explicit planned/completed/skipped/pending IDs, completed working-set volume, mean recorded working RPE and coverage. Missing RPE or an empty denominator returns null, not an invented zero. Warmups count as completed when explicitly logged but do not enter working volume. No bodyweight load inference or readiness score.
