# TrainingMetrics — Coach Abuzaid Open Source Labs
Experimental public alpha. Transparent arithmetic for training logs. Volume load is external load multiplied by repetitions; it is not a universal measure of stimulus, fatigue, or mechanical work. For unilateral exercises, record the load and reps consistently; this module does not infer per-side or bodyweight conventions. Warm-up sets can be excluded by explicitly marking kind. The e1RM estimate is an Epley heuristic, not a measured maximum; estimates can be unreliable and are not a recommendation to attempt a maximum. RPE and RIR are subjective; this project does not prescribe loads.

Node 20+, no dependencies. Run `npm test`. All loads must be supplied in kilograms. No real athlete data in tests. Scientific and owner review required before a stable release.

## Release status
This repository is an early open-source preview by Coach Abuzaid Open Source Labs. The current functionality is deliberately limited to the documented scope. Passing unit tests is not evidence of clinical safety, security certification, browser compatibility or production readiness. No package has been published to npm. No guarantees are made.

## License and attribution
Source code is licensed under Apache-2.0; see LICENSE and NOTICE. The Coach Abuzaid name and branding are not licensed for implying endorsement. Project website: https://coachabuzaid.uk.

## Alpha.3 changes
Adds TypeScript declarations and regression coverage for empty, sparse and overflowing training logs. Metrics remain descriptive arithmetic, not a measure of physiological adaptation or a prescription.

### Installation (after publication)
`npm install abuzaid-training-metrics@0.1.0-alpha.3`

```js
import { summarizeWorkingSets } from 'abuzaid-training-metrics';
console.log(summarizeWorkingSets([{exercise:'Example',kind:'working',loadKg:20,repetitions:10}]));
```
